import { Op, WhereOptions } from "sequelize";
import { Element } from "../models";
import { v4 as uuidv4 } from "uuid";

import logger from "../utils/logger.util";

import {
  IElement,
  IElementCreate,
  IElementFilter,
  IElementUpdate,
} from "../types/element.types";

export class ElementService {
  /**
   * Create a new element
   */
  async create(elementData: IElementCreate): Promise<IElement> {
    try {
      const element = await Element.create({
        id: uuidv4(),
        type: elementData.type,
        x: elementData.x,
        y: elementData.y,
        width: elementData.width,
        height: elementData.height,
        opacity: elementData.opacity,
        scale: elementData.scale,
        props: elementData.props,
        meta: elementData.meta,
        userId: elementData.userId,
      });

      return element.toJSON() as unknown as IElement;
    } catch (error) {
      logger.error("Error creating element:", error);
      throw error;
    }
  }

  /**
   * Get all elements with pagination and filtering
   */
  async findAll(
    filter: IElementFilter = {},
    page: number = 1,
    limit: number = 10
  ): Promise<{ elements: IElement[]; total: number; pages: number }> {
    try {
      const where: WhereOptions = {};

      if (filter.type) {
        where.type = { [Op.like]: `%${filter.type}%` };
      }

      const offset = (page - 1) * limit;

      const { rows: elements, count: total } = await Element.findAndCountAll({
        where,
        limit,
        offset,
        order: [["created_at", "DESC"]],
      });

      const pages = Math.ceil(total / limit);

      return {
        elements: elements.map(
          (element) => element.toJSON() as unknown as IElement
        ),
        total,
        pages,
      };
    } catch (error) {
      logger.error("Error finding elements:", error);
      throw error;
    }
  }

  /**
   * Get element by ID
   */
  async findById(id: string): Promise<IElement | null> {
    try {
      const element = await Element.findByPk(id);
      return element ? (element.toJSON() as unknown as IElement) : null;
    } catch (error) {
      logger.error(`Error finding element with id ${id}:`, error);
      throw error;
    }
  }

  /**
   * Update element by ID
   */
  async update(
    id: string,
    elementData: IElementUpdate
  ): Promise<IElement | null> {
    try {
      const element = await Element.findByPk(id);

      if (!element) {
        return null;
      }

      await element.update(elementData);
      return element.toJSON() as unknown as IElement;
    } catch (error) {
      logger.error(`Error updating element with id ${id}:`, error);
      throw error;
    }
  }

  /**
   * Delete element by ID
   */
  async delete(id: string): Promise<boolean> {
    try {
      const element = await Element.findByPk(id);

      if (!element) {
        return false;
      }

      await element.destroy();
      return true;
    } catch (error) {
      logger.error(`Error deleting element with id ${id}:`, error);
      throw error;
    }
  }
}

export default new ElementService();
