import { Model, Optional } from "sequelize";

export interface ElementAttributes {
  id: string;
  type: string;
  x: number;
  y: number;
  width: number;
  height: number;
  opacity: number;
  scale: number;
  props: string;
  meta?: string;
  userId: string;
  createdAt?: Date;
  updatedAt?: Date;
}

export interface ElementCreationAttributes extends Optional<
  ElementAttributes,
  "id" | "type" | "opacity" | "createdAt" | "updatedAt"
> {}

export interface ElementInstance
  extends
    Model<ElementAttributes, ElementCreationAttributes>,
    ElementAttributes {}
