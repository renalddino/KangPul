'use strict';
/** REMOVE COLUMN: nomor KTP tidak perlu disimpan aplikasi (data pribadi sensitif) */
module.exports = {
  async up(queryInterface) {
    await queryInterface.removeColumn('UserProfiles', 'idCardNumber');
  },
  async down(queryInterface, Sequelize) {
    await queryInterface.addColumn('UserProfiles', 'idCardNumber', {
      type: Sequelize.STRING
    });
  }
};
