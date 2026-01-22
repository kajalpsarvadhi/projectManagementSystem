'use strict';

const bcrypt = require('bcrypt');

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up (queryInterface, Sequelize) {
    const admin_password = await bcrypt.hash('admin123', 10);
    const manager_password = await bcrypt.hash('admin123', 10);
    const employee_password = await bcrypt.hash('admin123', 10);

    await queryInterface.bulkInsert('tbl_users', [
      {
        name: 'Admin User',
        email: 'admin@pms.com',
        password:admin_password,
        role: 'ADMIN',
        hourly_rate: null,
        is_active: true,
        created_at: new Date(),
        updated_at: new Date(),
      },
      {
        name: 'Manager User',
        email: 'manager@pms.com',
        password:manager_password,
        role: 'MANAGER',
        hourly_rate: null,
        is_active: true,
        created_at: new Date(),
        updated_at: new Date(),
      },
      {
        name: 'Employee User',
        email: 'employee@pms.com',
        password:employee_password,
        role: 'EMPLOYEE',
        hourly_rate: 50,
        is_active: true,
        created_at: new Date(),
        updated_at: new Date(),
      },
    ]);
    /**
     * Add seed commands here.
     *
     * Example:
     * await queryInterface.bulkInsert('People', [{
     *   name: 'John Doe',
     *   isBetaMember: false
     * }], {});
    */
  },

  async down (queryInterface, Sequelize) {
    /**
     * Add commands to revert seed here.
     *
     * Example:
     * await queryInterface.bulkDelete('People', null, {});
     */
  }
};
