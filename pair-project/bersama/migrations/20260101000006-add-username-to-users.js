'use strict';
/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.addColumn('Users', 'username', { type: Sequelize.STRING });
    await queryInterface.addConstraint('Users', {
      fields: ['username'],
      type: 'unique',
      name: 'Users_username_unique'
    });
  },
  async down(queryInterface) {
    await queryInterface.removeConstraint('Users', 'Users_username_unique');
    await queryInterface.removeColumn('Users', 'username');
  }
};
