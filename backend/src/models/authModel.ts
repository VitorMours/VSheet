import { Sequelize, DataTypes, Model } from "sequelize";

export interface AuthAttributes {
    id: string,
    hash: string,
    userId: string,
}


type AuthCreationAttributes = Omit<AuthAttributes, "id">;

export default class Auth extends Model implements AuthAttributes {

    public readonly id!: string;
    public hash!: string;
    public userId!: string;
    public readonly createdAt!: string;
    public readonly updatedAt!: string;

    static initialize(sequelize: Sequelize) {
        Auth.init(
            {
                id: {
                    type: DataTypes.INTEGER,
                    autoIncrement: true, 
                    primaryKey: true
                },
                hash: {
                    type: DataTypes.STRING, 
                    allowNull: false
                },
                userId: {
                    type: DataTypes.STRING, 
                    allowNull: false,
                    references: {
                        model: "users",
                        key:"id"
                    }
                },
            }, 
            {
                sequelize, 
                tableName:"credentials",
                modelName:"Auth"
            }
        );

    }
    
    static associate(models: any) {
        Auth.belongsTo(models.User, {
            foreignKey: "userId",
            as: "user"
        });
    }
}