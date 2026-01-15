import { Op, WhereOptions } from "sequelize";
import { User } from "../models";
import {
  IUser,
  IUserCreate,
  IUserUpdate,
  IUserFilter,
} from "../types/user.types";
import logger from "../utils/logger.util";
import { sequelize } from "../models";

export class UserService {
  /**
   * Create a new user
   */
  async create(userData: IUserCreate): Promise<IUser> {
    try {
      const existingUser = await User.findOne({
        where: { email: userData.email },
      });

      if (existingUser) {
        throw new Error("User with this email already exists");
      }

      const user = await User.create({
        firstName: userData.firstName,
        lastName: userData.lastName,
        email: userData.email,
        age: userData.age || null,
        isActive: userData.isActive !== undefined ? userData.isActive : true,
      });

      return user.toJSON() as unknown as IUser;
    } catch (error) {
      logger.error("Error creating user:", error);
      throw error;
    }
  }

  /**
   * Get all users with pagination and filtering
   */
  async findAll(
    filter: IUserFilter = {},
    page: number = 1,
    limit: number = 10
  ): Promise<{ users: IUser[]; total: number; pages: number }> {
    try {
      const where: WhereOptions = {};

      if (filter.email) {
        where.email = { [Op.like]: `%${filter.email}%` };
      }

      if (filter.firstName) {
        where.firstName = { [Op.like]: `%${filter.firstName}%` };
      }

      if (filter.lastName) {
        where.lastName = { [Op.like]: `%${filter.lastName}%` };
      }

      if (filter.isActive !== undefined) {
        where.isActive = filter.isActive;
      }

      if (filter.age) {
        const ageConditions: any = {};
        if (filter.age.min !== undefined)
          ageConditions[Op.gte] = filter.age.min;
        if (filter.age.max !== undefined)
          ageConditions[Op.lte] = filter.age.max;
        where.age = ageConditions;
      }

      const offset = (page - 1) * limit;

      const { rows: users, count: total } = await User.findAndCountAll({
        where,
        limit,
        offset,
        order: [["created_at", "DESC"]],
      });

      const pages = Math.ceil(total / limit);

      return {
        users: users.map((user) => user.toJSON() as unknown as IUser),
        total,
        pages,
      };
    } catch (error) {
      logger.error("Error finding users:", error);
      throw error;
    }
  }

  /**
   * Get user by ID
   */
  async findById(id: number): Promise<IUser | null> {
    try {
      const user = await User.findByPk(id);
      return user ? (user.toJSON() as unknown as IUser) : null;
    } catch (error) {
      logger.error(`Error finding user with id ${id}:`, error);
      throw error;
    }
  }

  /**
   * Get user by email
   */
  async findByEmail(email: string): Promise<IUser | null> {
    try {
      const user = await User.findOne({ where: { email } });
      return user ? (user.toJSON() as unknown as IUser) : null;
    } catch (error) {
      logger.error(`Error finding user with email ${email}:`, error);
      throw error;
    }
  }

  /**
   * Update user by ID
   */
  async update(id: number, userData: IUserUpdate): Promise<IUser | null> {
    try {
      const user = await User.findByPk(id);

      if (!user) {
        return null;
      }

      // Check if email is being changed and if it's already taken
      if (userData.email && userData.email !== user.email) {
        const existingUser = await this.findByEmail(userData.email);
        if (existingUser) {
          throw new Error("Email is already taken");
        }
      }

      await user.update(userData);
      return user.toJSON() as unknown as IUser;
    } catch (error) {
      logger.error(`Error updating user with id ${id}:`, error);
      throw error;
    }
  }

  /**
   * Delete user by ID
   */
  async delete(id: number): Promise<boolean> {
    try {
      const user = await User.findByPk(id);

      if (!user) {
        return false;
      }

      await user.destroy();
      return true;
    } catch (error) {
      logger.error(`Error deleting user with id ${id}:`, error);
      throw error;
    }
  }

  /**
   * Toggle user active status
   */
  async toggleActive(id: number): Promise<IUser | null> {
    try {
      const user = await User.findByPk(id);

      if (!user) {
        return null;
      }

      await user.update({ isActive: !user.isActive });
      return user.toJSON() as unknown as IUser;
    } catch (error) {
      logger.error(`Error toggling active status for user ${id}:`, error);
      throw error;
    }
  }

  /**
   * Get user statistics
   */
  async getStatistics(): Promise<{
    total: number;
    active: number;
    inactive: number;
    averageAge: number | null;
  }> {
    try {
      const total = await User.count();
      const active = await User.count({ where: { isActive: true } });
      const inactive = await User.count({ where: { isActive: false } });

      const ageResult = await User.findOne({
        attributes: [[sequelize.fn("AVG", sequelize.col("age")), "averageAge"]],
      });

      const averageAge = ageResult?.get("averageAge") as number | null;

      return {
        total,
        active,
        inactive,
        averageAge: averageAge ? Math.round(averageAge) : null,
      };
    } catch (error) {
      logger.error("Error getting user statistics:", error);
      throw error;
    }
  }
}

export default new UserService();
