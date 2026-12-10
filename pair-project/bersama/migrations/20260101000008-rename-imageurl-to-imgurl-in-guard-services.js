'use strict';
/** RENAME COLUMN: imageUrl -> imgUrl (mengikuti nama field di requirement tema) */
module.exports = {
  async up(queryInterface) {
    await queryInterface.renameColumn('GuardServices', 'imageUrl', 'imgUrl');
  },
  async down(queryInterface) {
    await queryInterface.renameColumn('GuardServices', 'imgUrl', 'imageUrl');
  }
};
