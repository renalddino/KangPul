'use strict';
const { Booking, GuardService, Category, User, UserProfile } = require('../models');
class BookingController {
  static async list(req, res) {
    const bookings = await Booking.findAll({
      where: { UserId: req.session.user.id },
      include: [{ model: GuardService, include: [Category, { model: User, attributes: ['id', 'username'], include: [UserProfile] }] }],
      order: [['createdAt', 'DESC']]
    });
    return res.render('bookings/index', { title: 'Booking saya', bookings });
  }
  static async create(req, res) {
    const service = await GuardService.findByPk(req.params.id);
    if (!service) return res.status(404).render('error', { title: 'Jasa tidak ditemukan', message: 'Jasa ini sudah tidak tersedia.' });
    if (service.UserId === req.session.user.id) return res.redirect(`/services/${service.id}?type=error&msg=` + encodeURIComponent('Kamu tidak dapat memesan jasa sendiri'));
    try {
      const booking = await Booking.create({ UserId: req.session.user.id, GuardServiceId: service.id, bookingDate: req.body.bookingDate, durationHours: req.body.durationHours, totalPrice: service.price * Number(req.body.durationHours), status: 'pending' });
      return res.redirect('/bookings?msg=' + encodeURIComponent(`Booking #${booking.id} berhasil dibuat`));
    } catch (error) {
      const message = (error.errors || []).map((item) => item.message).join(', ') || error.message;
      return res.redirect(`/services/${service.id}?type=error&msg=` + encodeURIComponent(message));
    }
  }
  static async updateStatus(req, res) {
    const booking = await Booking.findOne({ where: { id: req.params.id, UserId: req.session.user.id } });
    if (!booking) return res.status(404).render('error', { title: 'Booking tidak ditemukan', message: 'Booking ini tidak ditemukan.' });
    const transitions = { pay: ['pending', 'confirmed'], cancel: ['confirmed', 'cancelled'], delete: ['pending', null] };
    const [requiredStatus, nextStatus] = transitions[req.params.action] || [];
    if (!requiredStatus || booking.status !== requiredStatus) return res.redirect('/bookings?type=error&msg=' + encodeURIComponent('Status booking sudah berubah; tindakan tidak dapat dilakukan.'));
    if (req.params.action === 'delete') await booking.destroy();
    else await booking.update({ status: nextStatus });
    const messages = { pay: 'Pembayaran dicatat dan booking dikonfirmasi.', cancel: 'Booking dibatalkan.', delete: 'Booking dihapus.' };
    return res.redirect('/bookings?msg=' + encodeURIComponent(messages[req.params.action]));
  }
}
module.exports = BookingController;
