'use strict';
const bcrypt = require('bcryptjs');
const { Model } = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class User extends Model {
    static associate(models) {
      User.hasOne(models.UserProfile, { foreignKey: 'UserId' });
      User.hasMany(models.GuardService, { foreignKey: 'UserId' });
      User.hasMany(models.Booking, { foreignKey: 'UserId' });
    }
  }
  User.init({
    username: { type: DataTypes.STRING, allowNull: false, unique: true },
    email: { type: DataTypes.STRING, allowNull: false, unique: true, validate: { isEmail: true } },
    password: { type: DataTypes.STRING, allowNull: false },
    role: { type: DataTypes.STRING, allowNull: false, validate: { isIn: [['buyer', 'seller']] } }
  }, { sequelize, modelName: 'User', hooks: { beforeCreate(user) { user.password = bcrypt.hashSync(user.password, 10); } } });
  return User;
};
