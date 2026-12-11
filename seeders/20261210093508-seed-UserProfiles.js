'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up (queryInterface, Sequelize) {

    let data = require("../data/userprofiles.json")

    data.forEach(el => {
      delete el.id
      el.createdAt = new Date()
      el.updatedAt = new Date()
    })
    await queryInterface.bulkInsert("UserProfiles", data)

  },

  async down (queryInterface, Sequelize) {

    await queryInterface.bulkDelete("UserProfiles", null, {})
  }
};
