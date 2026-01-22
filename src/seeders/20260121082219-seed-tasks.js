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

    const [employees] = await queryInterface.sequelize.query(
      `SELECT id FROM tbl_users 
       WHERE role = 'EMPLOYEE' AND is_active = true 
       LIMIT 1;`
    );

    if (!employees.length) {
      throw new Error('No active employee found. Seed users first.');
    }

    const employeeId = employees[0].id;

    // 2️⃣ Fetch an ongoing project
    const [projects] = await queryInterface.sequelize.query(
      `SELECT id FROM tbl_projects 
       WHERE status = 'ONGOING' 
       LIMIT 1;`
    );

    if (!projects.length) {
      throw new Error('No ongoing project found. Seed projects first.');
    }

    const projectId = projects[0].id;

    // 3️⃣ Insert tasks
    await queryInterface.bulkInsert('tbl_tasks', [
      {
        project_id: projectId,
        assigned_to: employeeId,
        estimated_hours: 40,
        status: 'TODO',
        is_active: true,
        created_at: new Date(),
        updated_at: new Date(),
      },
      {
        project_id: projectId,
        assigned_to: employeeId,
        estimated_hours: 25,
        status: 'IN_PROGRESS',
        is_active: true,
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
    await queryInterface.bulkDelete('tbl_tasks',null,{})
  }
};
