'use strict';
const {
  Model
} = require('sequelize');
const bcrypt = require('bcryptjs');
module.exports = (sequelize, DataTypes) => {
  class User extends Model {
    static associate(models) {
      User.hasOne(models.UserProfile, {foreignKey: 'UserId'})
      User.hasMany(models.Booking, {foreignKey: 'UserId'})
      User.belongsToMany(models.GuardService, {
        through: models.Booking,
        foreignKey: 'UserId',
        otherKey: 'GuardServiceId'
      })
    }

    comparePassword(input) {
      return bcrypt.compareSync(input, this.password)
    }
  }
  User.init({
    username: {
      type: DataTypes.STRING,
      allowNull: false,
      unique: {
        msg: 'Username sudah dipakai'
      },
      validate: {
        notNull: {
          msg: 'Username wajib diisi'
        },
        notEmpty: {
          msg: 'Username wajib diisi'
        },
        len: {
          args: [3, 30],
          msg: 'Username harus 3 sampai 30 karakter'
        }
      }
    },
    email: {
      type: DataTypes.STRING,
      allowNull: false,
      unique: {
        msg: 'Email sudah terdaftar'
      },
      validate: {
        notNull: {
          msg: 'Email wajib diisi'
        },
        notEmpty: {
          msg: 'Email wajib diisi'
        },
        isEmail: {
          msg: 'Format email tidak valid'
        }
      }
    },
    password: {
      type: DataTypes.STRING,
      allowNull: false,
      validate: {
        notNull: {
          msg: 'Password wajib diisi'
        },
        notEmpty: {
          msg: 'Password wajib diisi'
        },
        len: {
          args: [8, 100],
          msg: 'Password minimal 8 karakter'
        }
      }
    },
    role: {
      type: DataTypes.STRING,
      allowNull: false,
      validate: {
        notNull: {
          msg: 'Role wajib dipilih'
        },
        isIn: {
          args: [['buyer', 'seller']],
          msg: 'Role harus buyer atau seller'
        }
      }
    }
  }, {
    hooks: {
      beforeCreate: (user) => {
        user.password = bcrypt.hashSync(user.password, 10)
      },
      afterCreate: (user) => {
        return sequelize.models.UserProfile.create({UserId: user.id})
      }
    },
    sequelize,
    modelName: 'User',
  });
  return User;
};
