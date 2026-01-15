import { Model, Optional } from "sequelize";

export interface UserAttributes {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  age?: number | null;
  isActive: boolean;
  createdAt?: Date;
  updatedAt?: Date;
}

export interface UserCreationAttributes extends Optional<
  UserAttributes,
  "id" | "age" | "isActive" | "createdAt" | "updatedAt"
> {}

export interface UserInstance
  extends Model<UserAttributes, UserCreationAttributes>, UserAttributes {}
