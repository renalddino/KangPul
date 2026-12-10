'use strict';
const { Model } = require('sequelize');

module.exports = (sequelize, DataTypes) => {
  class Booking extends Model {
    static associate(models) {
      Booking.belongsTo(models.User);
      Booking.belongsTo(models.GuardService);
    }
  }
  Booking.init({
    // id ditulis eksplisit: kalau tidak, belongsToMany menjadikan (UserId + GuardServiceId) sebagai primary key
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    UserId: { type: DataTypes.INTEGER, allowNull: false },
    GuardServiceId: { type: DataTypes.INTEGER, allowNull: false },
    bookingDate: {
      type: DataTypes.DATEONLY,
      allowNull: false,
      validate: {
        notNull: { msg: 'Tanggal booking wajib diisi' },
        isDate: { msg: 'Format tanggal tidak valid' },
        notInPast(value) {
          const hariIni = new Date().toLocaleDateString('en-CA'); // YYYY-MM-DD
          if (value < hariIni) throw new Error('Tanggal booking tidak boleh di masa lalu');
        }
      }
    },
    durationHours: {
      type: DataTypes.INTEGER,
      allowNull: false,
      validate: {
        notNull: { msg: 'Durasi wajib diisi' },
        isInt: { msg: 'Durasi harus berupa angka bulat' },
        min: { args: [1], msg: 'Durasi minimal 1 jam' },
        max: { args: [24], msg: 'Durasi maksimal 24 jam' }
      }
    },
    totalPrice: { type: DataTypes.INTEGER, allowNull: false },
    status: {
      type: DataTypes.STRING,
      allowNull: false,
      defaultValue: 'pending',
      validate: { isIn: { args: [['pending', 'confirmed', 'cancelled']], msg: 'Status tidak valid' } }
    }
  }, { sequelize, modelName: 'Booking' });
  return Booking;
};
