'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up (queryInterface, Sequelize) {
    await queryInterface.addConstraint("GuardServices", {
      fields: ['price'],
      type: 'check',
      name: 'min_price_check',
      where: {
        price: {
          [Sequelize.Op.gte]: 10000
        }
      }
    })
  },

  async down (queryInterface, Sequelize) {
    await queryInterface.removeConstraint("GuardServices", "min_price_check")
  }
};
