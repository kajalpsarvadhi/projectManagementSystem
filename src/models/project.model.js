module.exports = (sequelize, DataTypes) => {
    const Project = sequelize.define(
        'Project',
        {
            id: {
                type: DataTypes.BIGINT,
                primaryKey: true,
                autoIncrement: true,
            },
            name: {
                type: DataTypes.STRING(150),
                allowNull: false,
            },
            budget: {
                type: DataTypes.DECIMAL(12, 2),
                allowNull: false,
            },
            status: {
                type: DataTypes.ENUM('ONGOING', 'COMPLETED'),
            },
            startDate: {
                type: DataTypes.DATEONLY,
                field: 'start_date',
            },
            endDate: {
                type: DataTypes.DATEONLY,
                field: 'end_date',
            },
            managerId: {
                type: DataTypes.BIGINT,
                field: 'manager_id',
            },
        },
        {
            tableName: 'tbl_projects',
            underscored: true,
            timestamps: true,
        }
    );

    Project.associate = (models) => {
        Project.belongsTo(models.User, {
            foreignKey: 'manager_id',
            as: 'manager',
        });

        Project.hasMany(models.Task, {
            foreignKey: 'project_id',
            as: 'tasks',
        });

        Project.hasMany(models.Timesheet, {
            foreignKey: 'project_id',
            as: 'timesheets',
        });
    };





    return Project;
};
