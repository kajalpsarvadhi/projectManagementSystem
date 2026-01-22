'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up (queryInterface, Sequelize) {
    /**
     * Add seed commands here.
     *
     * Example:
     * await queryInterface.bulkInsert('People', [{
     *   name: 'John Doe',
     *   isBetaMember: false
     * }], {});
    */

    const [managers] = await queryInterface.sequelize.query(
      `SELECT id FROM tbl_users WHERE role = 'MANAGER' AND is_active = true LIMIT 1;`
    );

    if (!managers.length) {
      throw new Error('No active manager found. Seed users first.');
    }

    const managerId = managers[0].id;

    // 2️⃣ Insert projects
    await queryInterface.bulkInsert('tbl_projects', [
      {
        name: 'Smart PMS Backend',
        budget: 50000,
        status: 'ONGOING',
        start_date: new Date('2026-02-01'),
        end_date: null,
        manager_id: managerId,
        created_at: new Date(),
        updated_at: new Date(),
      },
      {
        name: 'Internal HR Tool',
        budget: 30000,
        status: 'ONGOING',
        start_date: new Date('2026-02-05'),
        end_date: null,
        manager_id: managerId,
        created_at: new Date(),
        updated_at: new Date(),
      },
    ]);
  },

  async down (queryInterface, Sequelize) {
    /**
     * Add commands to revert seed here.
     *
     * Example:
     * await queryInterface.bulkDelete('People', null, {});
     */
    await queryInterface.bulkDelete('tbl_projects', null, {});
  }
};
