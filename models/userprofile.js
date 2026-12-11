'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class UserProfile extends Model {
    static associate(models) {
      UserProfile.belongsTo(models.User, {foreignKey: 'UserId'})
    }
  }
  UserProfile.init({
    UserId: DataTypes.INTEGER,
        fullName: {
      type: DataTypes.STRING,
      allowNull: false,
      validate: {
        notNull: {
          msg: 'Nama lengkap wajib diisi'
        },
        len: {
          args: [3, 100],
          msg: 'Nama lengkap harus 3 sampai 100 karakter'
        }
      }
    },
    phoneNumber: {
      type: DataTypes.STRING,
      allowNull: false,
      validate: {
        notNull: {
          msg: 'Nomor telepon wajib diisi'
        },
        isNumeric: {
          msg: 'Nomor telepon hanya boleh angka'
        },
        len: {
          args: [8, 15],
          msg: 'Nomor telepon harus 8 sampai 15 digit'
        }
      }
    },
    address: {
      type: DataTypes.STRING,
      allowNull: false,
      validate: {
        notNull: {
          msg: 'Alamat wajib diisi'
        },
        len: {
          args: [5, 200],
          msg: 'Alamat harus 5 sampai 200 karakter'
        }
      }
    }
  }, {
    sequelize,
    modelName: 'UserProfile',
  });
  return UserProfile;
};
