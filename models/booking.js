'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class Booking extends Model {
    static associate(models) {
      Booking.belongsTo(models.User, {foreignKey: 'UserId'})
      Booking.belongsTo(models.GuardService, {foreignKey: 'GuardServiceId'})
    }
  }
  Booking.init({
     id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
    UserId: DataTypes.INTEGER,
    GuardServiceId: DataTypes.INTEGER,
    bookingDate: {
      type: DataTypes.DATEONLY,
      allowNull: false,
      validate: {
        notEmpty: {
          msg: 'Tanggal booking wajib diisi'
        },
        notNull: {
          msg: 'Tanggal booking wajib diisi'
        },
        isDate: {
          msg: 'Format tanggal tidak valid'
        },
        notInPast(value) {
          let today = new Date().toLocaleDateString('en-CA')
          if (value < today) {
            throw new Error('Tanggal booking tidak boleh di masa lalu')
          }
        }
      }
    },
    durationHours: {
      type: DataTypes.INTEGER,
      allowNull: false,
      validate: {
        notEmpty: {
          msg: 'Durasi wajib diisi'
        },
        notNull: {
          msg: 'Durasi wajib diisi'
        },
        isInt: {
          msg: 'Durasi harus berupa angka bulat'
        },
        min: {
          args: [1],
          msg: 'Durasi minimal 1 jam'
        },
        max: {
          args: [24],
          msg: 'Durasi maksimal 24 jam'
        }
      }
    },
    totalPrice: {
      type: DataTypes.INTEGER,
      allowNull: false
    },
    status: {
      type: DataTypes.STRING,
      defaultValue: 'pending',
      validate: {
        isIn: {
          args: [['pending', 'confirmed', 'cancelled']],
          msg: 'Status tidak valid'
        }
      }
    }
  }, {
    sequelize,
    modelName: 'Booking',
  });
  return Booking;
};
