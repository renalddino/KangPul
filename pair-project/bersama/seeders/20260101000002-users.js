'use strict';
const bcrypt = require('bcryptjs');

module.exports = {
  async up(queryInterface, Sequelize) {
    const now = new Date();
    const hash = bcrypt.hashSync('password123', 10);
    await queryInterface.bulkInsert('Users', [
      { username: 'pak_seller', email: 'seller@mail.com', password: hash, role: 'seller', createdAt: now, updatedAt: now },
      { username: 'bu_buyer', email: 'buyer@mail.com', password: hash, role: 'buyer', createdAt: now, updatedAt: now }
    ]);
    // ambil id yang baru dibuat, lalu buat profil (relasi 1-1)
    const users = await queryInterface.sequelize.query(
      `SELECT id, email FROM "Users" WHERE email IN ('seller@mail.com','buyer@mail.com')`,
      { type: Sequelize.QueryTypes.SELECT }
    );
    const idOf = (email) => users.find((u) => u.email === email).id;
    await queryInterface.bulkInsert('UserProfiles', [
      { UserId: idOf('seller@mail.com'), phoneNumber: '081234567890', address: 'Jl. Merdeka No. 1, Jakarta', createdAt: now, updatedAt: now },
      { UserId: idOf('buyer@mail.com'), phoneNumber: '081298765432', address: 'Jl. Sudirman No. 10, Jakarta', createdAt: now, updatedAt: now }
    ]);
  },
  async down(queryInterface) {
    await queryInterface.bulkDelete('UserProfiles', null, {});
    await queryInterface.bulkDelete('Users', { email: ['seller@mail.com', 'buyer@mail.com'] }, {});
  }
};
