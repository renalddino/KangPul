'use strict';
module.exports = {
  async up(queryInterface) {
    const now = new Date();
    await queryInterface.bulkInsert('Categories', [
      { name: 'Pengawalan Pribadi', createdAt: now, updatedAt: now },
      { name: 'Keamanan Acara', createdAt: now, updatedAt: now },
      { name: 'Keamanan Properti', createdAt: now, updatedAt: now }
    ]);
  },
  async down(queryInterface) {
    await queryInterface.bulkDelete('Categories', null, {});
  }
};
