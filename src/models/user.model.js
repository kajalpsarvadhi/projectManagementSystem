module.exports = (sequelize, DataTypes) => {
    const User = sequelize.define(
        'User',
        {
            id: {
                type: DataTypes.BIGINT,
                primaryKey: true,
                autoIncrement: true,
            },
            name: {
                type: DataTypes.STRING(100),
                allowNull: false,
            },
            email: {
                type: DataTypes.STRING(150),
                allowNull: false,
            },
            password: {
                type: DataTypes.TEXT,
                allowNull: false,
            },
            role: {
                type: DataTypes.ENUM('ADMIN', 'MANAGER', 'EMPLOYEE'),
                allowNull: false,
            },
            hourlyRate: {
                type: DataTypes.DECIMAL(10, 2),
                field: 'hourly_rate',
            },
            isActive: {
                type: DataTypes.BOOLEAN,
                field: 'is_active',
            },
        },
        {
            tableName: 'tbl_users',
            underscored: true,
            timestamps: true,
        }
    );

    User.associate = (models) => {
        User.hasMany(models.Project, {
            foreignKey: 'manager_id',
            as: 'managedProjects',
        });

        User.hasMany(models.Task, {
            foreignKey: 'assigned_to',
            as: 'tasks',
        });

        User.hasMany(models.Timesheet, {
            foreignKey: 'user_id',
            as: 'timesheets',
        });
    };




    return User;
};
