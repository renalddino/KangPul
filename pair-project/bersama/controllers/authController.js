'use strict';
const bcrypt = require('bcryptjs');
const { User, UserProfile, GuardService, Booking } = require('../models');
const safeUser = (user) => ({ id: user.id, username: user.username, email: user.email, role: user.role });

class AuthController {
  static async landing(req, res) {
    try {
      const services = await GuardService.search({ sort: 'newest' });
      return res.render('landing', { title: 'Kang Pukul', services: services.slice(0, 3) });
    } catch (error) {
      return res.status(500).render('error', { title: 'Terjadi kesalahan', message: error.message });
    }
  }
  static registerForm(req, res) { res.render('auth/register', { title: 'Daftar', errors: [], values: {} }); }
  static async register(req, res) {
    const { username, fullName, email, password, phoneNumber, address, role } = req.body;
    const values = { username, fullName, email, phoneNumber, address, role };
    if (!username || !fullName || !email || !password || !['buyer', 'seller'].includes(role)) {
      return res.status(422).render('auth/register', { title: 'Daftar', values, errors: ['Lengkapi kolom wajib dan pilih peran pembeli atau penyedia.'] });
    }
    const transaction = await User.sequelize.transaction();
    try {
      const user = await User.create({ username, email, password, role }, { transaction });
      await UserProfile.create({ UserId: user.id, fullName, phoneNumber, address }, { transaction });
      await transaction.commit();
      req.session.user = safeUser(user);
      return res.redirect('/services?msg=' + encodeURIComponent('Akun berhasil dibuat'));
    } catch (error) {
      await transaction.rollback();
      const message = error.name === 'SequelizeUniqueConstraintError' ? 'Email atau username sudah digunakan.' : (error.errors || []).map((item) => item.message).join(', ') || error.message;
      return res.status(422).render('auth/register', { title: 'Daftar', values, errors: [message] });
    }
  }
  static loginForm(req, res) { res.render('auth/login', { title: 'Masuk', errorMessage: null, email: '' }); }
  static async login(req, res) {
    const { email, password } = req.body;
    const user = await User.findOne({ where: { email } });
    if (!user || !bcrypt.compareSync(password || '', user.password)) {
      return res.status(401).render('auth/login', { title: 'Masuk', email: email || '', errorMessage: 'Email atau kata sandi tidak cocok.' });
    }
    req.session.user = safeUser(user);
    return res.redirect('/services');
  }
  static logout(req, res, next) {
    req.session.destroy((error) => {
      if (error) return next(error);
      res.clearCookie('connect.sid');
      return res.redirect('/');
    });
  }
  static async profile(req, res) {
    const user = await User.findByPk(req.session.user.id, { include: [UserProfile], attributes: { exclude: ['password'] } });
    if (!user) return res.status(404).render('error', { title: 'Profil tidak ditemukan', message: 'Akun ini tidak ditemukan.' });
    const bookingCount = await Booking.count({ where: { UserId: user.id } });
    return res.render('auth/profile', { title: 'Profil', profile: user, bookingCount, errors: [] });
  }
  static async updateProfile(req, res) {
    const user = await User.findByPk(req.session.user.id, { include: [UserProfile] });
    if (!user) return res.status(404).render('error', { title: 'Profil tidak ditemukan', message: 'Akun ini tidak ditemukan.' });
    const { username, fullName, email, phoneNumber, address } = req.body;
    try {
      await user.update({ username, email });
      await user.UserProfile.update({ fullName, phoneNumber, address });
      req.session.user = safeUser(user);
      return res.redirect('/profile?msg=' + encodeURIComponent('Profil berhasil diperbarui'));
    } catch (error) {
      const message = error.name === 'SequelizeUniqueConstraintError' ? 'Email atau username sudah digunakan.' : (error.errors || []).map((item) => item.message).join(', ') || error.message;
      user.username = username; user.email = email;
      user.UserProfile.fullName = fullName; user.UserProfile.phoneNumber = phoneNumber; user.UserProfile.address = address;
      return res.status(422).render('auth/profile', { title: 'Profil', profile: user, bookingCount: await Booking.count({ where: { UserId: user.id } }), errors: [message] });
    }
  }
}
module.exports = AuthController;
