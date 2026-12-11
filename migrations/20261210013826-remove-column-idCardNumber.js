'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up (queryInterface, Sequelize) {
    await queryInterface.removeColumn("UserProfiles", "idCardNumber")
  },

  async down (queryInterface, Sequelize) {
    await queryInterface.addColumn("UserProfiles", "idCardNumber", Sequelize.STRING)
  }
};
