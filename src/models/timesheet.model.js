module.exports = (sequelize, DataTypes) => {
  const Timesheet = sequelize.define(
    'Timesheet',
    {
      id: {
        type: DataTypes.BIGINT,
        primaryKey: true,
        autoIncrement: true,
      },
      userId: {
        type: DataTypes.BIGINT,
        field: 'user_id',
      },
      taskId: {
        type: DataTypes.BIGINT,
        field: 'task_id',
      },
      projectId: {
        type: DataTypes.BIGINT,
        field: 'project_id',
      },
      workDate: {
        type: DataTypes.DATEONLY,
        field: 'work_date',
      },
      hours: {
        type: DataTypes.DECIMAL(5, 2),
      },
      description: {
        type: DataTypes.TEXT,
      },
    },
    {
      tableName: 'tbl_timesheets',
      underscored: true,
      timestamps: true,
    }
  );

  Timesheet.associate = (models) => {
    Timesheet.belongsTo(models.User, {
      foreignKey: 'user_id',
      as: 'user',
    });

    Timesheet.belongsTo(models.Task, {
      foreignKey: 'task_id',
      as: 'task',
    });

    Timesheet.belongsTo(models.Project, {
      foreignKey: 'project_id',
      as: 'project',
    });
  };

  return Timesheet;
};
