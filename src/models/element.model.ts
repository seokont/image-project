import { DataTypes, Model, Sequelize } from "sequelize";

import {
  ElementAttributes,
  ElementCreationAttributes,
} from "@/interfaces/element.interface";

const ElementModel = (sequelize: Sequelize) => {
  class Element
    extends Model<ElementAttributes, ElementCreationAttributes>
    implements ElementAttributes
  {
    public id!: string;
    public type!: string;
    public x!: number;
    public y!: number;
    public width!: number;
    public height!: number;
    public opacity!: number;
    public scale!: number;
    public props!: string;
    public meta?: string;
    public userId!: string;
    public readonly createdAt!: Date;
    public readonly updatedAt!: Date;

    // Ассоциации можно добавить здесь
    // public static associate(models: any): void {
    //   User.hasMany(models.Post, { foreignKey: 'userId' });
    // }
  }

  Element.init(
    {
      id: {
        type: DataTypes.CHAR(36),
        primaryKey: true,
        allowNull: false,
      },
      type: {
        type: DataTypes.STRING(300),
        allowNull: false,
        validate: {
          notEmpty: {
            msg: "Type is required",
          },
          len: {
            args: [2, 300],
            msg: "Type must be between 2 and 300 characters",
          },
        },
      },
      userId: {
        type: DataTypes.CHAR(36),
        allowNull: true,
      },
      x: {
        type: DataTypes.INTEGER,
        allowNull: true,
      },
      y: {
        type: DataTypes.INTEGER,
        allowNull: true,
      },
      width: {
        type: DataTypes.INTEGER,
        allowNull: true,
      },
      height: {
        type: DataTypes.INTEGER,
        allowNull: true,
      },
      opacity: {
        type: DataTypes.INTEGER,
        allowNull: true,
      },
      scale: {
        type: DataTypes.INTEGER,
        allowNull: true,
      },

      props: {
        type: DataTypes.JSON,
        allowNull: true,
        validate: {
          notEmpty: {
            msg: "Props is required",
          },
        },
      },
      meta: {
        type: DataTypes.JSON,
        allowNull: true,
      },
    },

    {
      sequelize,
      modelName: "Element",
      tableName: "elements",
      underscored: true,
      timestamps: true,
      createdAt: "created_at",
      updatedAt: "updated_at",
    }
  );

  return Element;
};

export default ElementModel;
