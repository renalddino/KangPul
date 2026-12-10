'use strict';

module.exports = {
  async up(queryInterface, Sequelize) {
    const now = new Date();
    const [seller] = await queryInterface.sequelize.query(
      `SELECT id FROM "Users" WHERE email = 'seller@mail.com'`, { type: Sequelize.QueryTypes.SELECT }
    );
    const categories = await queryInterface.sequelize.query(
      `SELECT id, name FROM "Categories"`, { type: Sequelize.QueryTypes.SELECT }
    );
    const cat = (name) => categories.find((c) => c.name === name).id;

    const data = [
      ['Bodyguard Pribadi Harian', 'Pengawal berpengalaman untuk menemani aktivitas harian Anda, dari rapat sampai makan malam.', 350000, 'Pengawalan Pribadi'],
      ['Pengawal VIP Perjalanan', 'Pengawalan selama perjalanan dinas dalam kota, termasuk survei rute sebelum berangkat.', 500000, 'Pengawalan Pribadi'],
      ['Security Konser dan Festival', 'Tim crowd control untuk acara musik dan festival dengan pengunjung ratusan orang.', 750000, 'Keamanan Acara'],
      ['Security Pernikahan', 'Petugas berseragam rapi untuk menjaga kelancaran resepsi dan area parkir tamu.', 400000, 'Keamanan Acara'],
      ['Penjaga Rumah Malam', 'Satpam jaga malam untuk rumah atau ruko saat Anda bepergian, patroli tiap jam.', 200000, 'Keamanan Properti'],
      ['Satpam Gudang dan Proyek', 'Penjagaan area proyek dan gudang selama jam kerja maupun lembur.', 275000, 'Keamanan Properti']
    ].map(([name, description, price, category], i) => ({
      name, description, price,
      imgUrl: `https://picsum.photos/seed/kangpukul${i + 1}/600/400`,
      location: ['Jakarta Selatan', 'Jakarta Pusat', 'Jakarta Barat', 'Tangerang', 'Bekasi', 'Depok'][i],
      UserId: seller.id,
      CategoryId: cat(category),
      createdAt: now, updatedAt: now
    }));

    await queryInterface.bulkInsert('GuardServices', data);
  },
  async down(queryInterface) {
    await queryInterface.bulkDelete('Bookings', null, {});
    await queryInterface.bulkDelete('GuardServices', null, {});
  }
};
