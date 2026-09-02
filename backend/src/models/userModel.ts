import { Sequelize, DataTypes, Model } from "sequelize";

export interface UserAttributes {
    id: string,
    firstName: string,
    lastName: string,
    email: string,
    password: string
}

type UserCreationAttributes = Omit<UserAttributes, 'id'>;

export default class User extends Model<UserAttributes, UserCreationAttributes> implements UserAttributes {

    public id!: string;
    public firstName!: string;
    public lastName!: string;
    public email!: string;
    public password!: string;
    public readonly createdAt!: string;
    public readonly updatedAt!: string;

    static initialize(sequelize: Sequelize) {
        User.init(
            {
                id: {
                    type: DataTypes.INTEGER,
                    autoIncrement: true,
                    primaryKey: true,
                },
                firstName: {
                    type: DataTypes.STRING,
                    allowNull: false,
                },
                lastName: {
                    type: DataTypes.STRING,
                    allowNull: false,
                },
                email: {
                    type: DataTypes.STRING,
                    allowNull: false,
                    unique: true,
                },
                password: {
                    type: DataTypes.STRING,
                    allowNull: false,
                },
            },
            {
                sequelize,
                tableName: "users",
                modelName: "User",
            }
        );
    }
    
    static associate(models: any) {
        // ex: User.hasMany(models.Post, { foreignKey: 'userId' });
    }
}