'use strict';
/** ADD CONSTRAINT: harga jasa minimal Rp 10.000, dijaga langsung oleh database */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.addConstraint('GuardServices', {
      fields: ['price'],
      type: 'check',
      name: 'GuardServices_price_min_check',
      where: { price: { [Sequelize.Op.gte]: 10000 } }
    });
  },
  async down(queryInterface) {
    await queryInterface.removeConstraint('GuardServices', 'GuardServices_price_min_check');
  }
};
