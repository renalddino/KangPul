'use strict';
/** ADD COLUMN: kolom "location" (area layanan, misal "Jakarta Selatan") di tabel GuardServices */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.addColumn('GuardServices', 'location', {
      type: Sequelize.STRING,
      allowNull: true
    });
  },
  async down(queryInterface) {
    await queryInterface.removeColumn('GuardServices', 'location');
  }
};
