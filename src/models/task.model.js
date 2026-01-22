module.exports = (sequelize, DataTypes) => {
  const Task = sequelize.define(
    'Task',
    {
      id: {
        type: DataTypes.BIGINT,
        primaryKey: true,
        autoIncrement: true,
      },
      projectId: {
        type: DataTypes.BIGINT,
        field: 'project_id',
      },
      assignedTo: {
        type: DataTypes.BIGINT,
        field: 'assigned_to',
      },
      estimatedHours: {
        type: DataTypes.DECIMAL(6, 2),
        field: 'estimated_hours',
      },
      status: {
        type: DataTypes.ENUM('TODO', 'IN_PROGRESS', 'DONE'),
      },
      isActive: {
        type: DataTypes.BOOLEAN,
        field: 'is_active',
      },
    },
    {
      tableName: 'tbl_tasks',
      underscored: true,
      timestamps: true,
    }
  );

  Task.associate = (models) => {
    Task.belongsTo(models.Project, {
      foreignKey: 'project_id',
      as: 'project',
    });

    Task.belongsTo(models.User, {
      foreignKey: 'assigned_to',
      as: 'assignee',
    });

    Task.hasMany(models.Timesheet, {
      foreignKey: 'task_id',
      as: 'timesheets',
    });
  };




  return Task;
};
