'use strict';
/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('Bookings', {
      id: { allowNull: false, autoIncrement: true, primaryKey: true, type: Sequelize.INTEGER },
      UserId: {
        type: Sequelize.INTEGER, allowNull: false,
        references: { model: 'Users', key: 'id' }, onUpdate: 'CASCADE', onDelete: 'CASCADE'
      },
      GuardServiceId: {
        type: Sequelize.INTEGER, allowNull: false,
        references: { model: 'GuardServices', key: 'id' }, onUpdate: 'CASCADE', onDelete: 'CASCADE'
      },
      bookingDate: { type: Sequelize.DATEONLY, allowNull: false },
      durationHours: { type: Sequelize.INTEGER, allowNull: false },
      totalPrice: { type: Sequelize.INTEGER, allowNull: false },
      status: { type: Sequelize.STRING, allowNull: false, defaultValue: 'pending' },
      createdAt: { allowNull: false, type: Sequelize.DATE },
      updatedAt: { allowNull: false, type: Sequelize.DATE }
    });
  },
  async down(queryInterface) {
    await queryInterface.dropTable('Bookings');
  }
};
