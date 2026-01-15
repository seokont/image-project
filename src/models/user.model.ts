import { DataTypes, Model, Sequelize } from "sequelize";
import {
  UserAttributes,
  UserCreationAttributes,
} from "../interfaces/user.interface";

const UserModel = (sequelize: Sequelize) => {
  class User
    extends Model<UserAttributes, UserCreationAttributes>
    implements UserAttributes
  {
    public id!: string;
    public firstName!: string;
    public lastName!: string;
    public email!: string;
    public age?: number;
    public isActive!: boolean;
    public readonly createdAt!: Date;
    public readonly updatedAt!: Date;

    // Ассоциации можно добавить здесь
    // public static associate(models: any): void {
    //   User.hasMany(models.Post, { foreignKey: 'userId' });
    // }
  }

  User.init(
    {
      id: {
        type: DataTypes.CHAR(36),
        primaryKey: true,
        allowNull: false,
      },
      firstName: {
        type: DataTypes.STRING(100),
        allowNull: false,
        validate: {
          notEmpty: {
            msg: "First name is required",
          },
          len: {
            args: [2, 100],
            msg: "First name must be between 2 and 100 characters",
          },
        },
      },
      lastName: {
        type: DataTypes.STRING(100),
        allowNull: false,
        validate: {
          notEmpty: {
            msg: "Last name is required",
          },
          len: {
            args: [2, 100],
            msg: "Last name must be between 2 and 100 characters",
          },
        },
      },
      email: {
        type: DataTypes.STRING(100),
        allowNull: false,
        unique: {
          name: "users_email_unique",
          msg: "Email already exists",
        },
        validate: {
          isEmail: {
            msg: "Please provide a valid email address",
          },
          notEmpty: {
            msg: "Email is required",
          },
        },
      },
      age: {
        type: DataTypes.INTEGER,
        allowNull: true,
        validate: {
          isInt: {
            msg: "Age must be an integer",
          },
          min: {
            args: [0],
            msg: "Age must be positive",
          },
          max: {
            args: [150],
            msg: "Age must be reasonable",
          },
        },
      },
      isActive: {
        type: DataTypes.BOOLEAN,
        defaultValue: true,
        allowNull: false,
      },
    },
    {
      sequelize,
      modelName: "User",
      tableName: "users",
      underscored: true,
      timestamps: true,
      createdAt: "created_at",
      updatedAt: "updated_at",
      indexes: [
        {
          unique: true,
          fields: ["email"],
        },
        {
          fields: ["first_name"],
        },
        {
          fields: ["last_name"],
        },
        {
          fields: ["is_active"],
        },
      ],
    }
  );

  return User;
};

export default UserModel;
