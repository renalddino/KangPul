'use strict';
const { Model } = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class UserProfile extends Model {
    static associate(models) { UserProfile.belongsTo(models.User, { foreignKey: 'UserId' }); }
  }
  UserProfile.init({
    UserId: { type: DataTypes.INTEGER, allowNull: false, unique: true },
    fullName: { type: DataTypes.STRING, allowNull: false },
    phoneNumber: DataTypes.STRING,
    address: DataTypes.STRING
  }, { sequelize, modelName: 'UserProfile' });
  return UserProfile;
};
