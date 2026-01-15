import { Request, Response, NextFunction } from "express";
import userService from "../services/user.service";
import {
  IUserCreate,
  IUserUpdate,
  IUserFilter,
  IUserResponse,
} from "../types/user.types";
import logger from "../utils/logger.util";

export class UserController {
  /**
   * Create a new user
   */
  async createUser(
    req: Request,
    res: Response,
    next: NextFunction
  ): Promise<void> {
    try {
      const userData: IUserCreate = req.body;

      const user = await userService.create(userData);

      const response: IUserResponse = {
        success: true,
        message: "User created successfully",
        data: user,
      };

      res.status(201).json(response);
    } catch (error: any) {
      logger.error("Create user error:", error);
      next(error);
    }
  }

  /**
   * Get all users with pagination
   */
  async getUsers(
    req: Request,
    res: Response,
    next: NextFunction
  ): Promise<void> {
    try {
      const page = parseInt(req.query.page as string) || 1;
      const limit = parseInt(req.query.limit as string) || 10;
      const filter: IUserFilter = {
        email: req.query.email as string,
        firstName: req.query.firstName as string,
        lastName: req.query.lastName as string,
        isActive:
          req.query.isActive === "true"
            ? true
            : req.query.isActive === "false"
              ? false
              : undefined,
        age:
          req.query.ageMin || req.query.ageMax
            ? {
                min: req.query.ageMin
                  ? parseInt(req.query.ageMin as string)
                  : undefined,
                max: req.query.ageMax
                  ? parseInt(req.query.ageMax as string)
                  : undefined,
              }
            : undefined,
      };

      const { users, total, pages } = await userService.findAll(
        filter,
        page,
        limit
      );

      const response: IUserResponse = {
        success: true,
        message: "Users retrieved successfully",
        data: users,
        count: total,
      };

      res.status(200).json({
        ...response,
        pagination: {
          page,
          limit,
          total,
          pages,
        },
      });
    } catch (error: any) {
      logger.error("Get users error:", error);
      next(error);
    }
  }

  /**
   * Get user by ID
   */
  async getUserById(
    req: Request,
    res: Response,
    next: NextFunction
  ): Promise<void> {
    try {
      const id = parseInt(req.params.id);

      if (isNaN(id)) {
        res.status(400).json({
          success: false,
          message: "Invalid user ID",
        });
        return;
      }

      const user = await userService.findById(id);

      if (!user) {
        res.status(404).json({
          success: false,
          message: `User with ID ${id} not found`,
        });
        return;
      }

      const response: IUserResponse = {
        success: true,
        message: "User retrieved successfully",
        data: user,
      };

      res.status(200).json(response);
    } catch (error: any) {
      logger.error("Get user by ID error:", error);
      next(error);
    }
  }

  /**
   * Update user
   */
  async updateUser(
    req: Request,
    res: Response,
    next: NextFunction
  ): Promise<void> {
    try {
      const id = parseInt(req.params.id);

      if (isNaN(id)) {
        res.status(400).json({
          success: false,
          message: "Invalid user ID",
        });
        return;
      }

      const userData: IUserUpdate = req.body;

      const user = await userService.update(id, userData);

      if (!user) {
        res.status(404).json({
          success: false,
          message: `User with ID ${id} not found`,
        });
        return;
      }

      const response: IUserResponse = {
        success: true,
        message: "User updated successfully",
        data: user,
      };

      res.status(200).json(response);
    } catch (error: any) {
      logger.error("Update user error:", error);
      next(error);
    }
  }

  /**
   * Delete user
   */
  async deleteUser(
    req: Request,
    res: Response,
    next: NextFunction
  ): Promise<void> {
    try {
      const id = parseInt(req.params.id);

      if (isNaN(id)) {
        res.status(400).json({
          success: false,
          message: "Invalid user ID",
        });
        return;
      }

      const deleted = await userService.delete(id);

      if (!deleted) {
        res.status(404).json({
          success: false,
          message: `User with ID ${id} not found`,
        });
        return;
      }

      const response: IUserResponse = {
        success: true,
        message: "User deleted successfully",
      };

      res.status(200).json(response);
    } catch (error: any) {
      logger.error("Delete user error:", error);
      next(error);
    }
  }

  /**
   * Toggle user active status
   */
  async toggleUserActive(
    req: Request,
    res: Response,
    next: NextFunction
  ): Promise<void> {
    try {
      const id = parseInt(req.params.id);

      if (isNaN(id)) {
        res.status(400).json({
          success: false,
          message: "Invalid user ID",
        });
        return;
      }

      const user = await userService.toggleActive(id);

      if (!user) {
        res.status(404).json({
          success: false,
          message: `User with ID ${id} not found`,
        });
        return;
      }

      const response: IUserResponse = {
        success: true,
        message: `User ${user.isActive ? "activated" : "deactivated"} successfully`,
        data: user,
      };

      res.status(200).json(response);
    } catch (error: any) {
      logger.error("Toggle user active error:", error);
      next(error);
    }
  }

  /**
   * Get user statistics
   */
  async getUserStats(
    _req: Request,
    res: Response,
    next: NextFunction
  ): Promise<void> {
    try {
      const stats = await userService.getStatistics();

      const response: IUserResponse = {
        success: true,
        message: "User statistics retrieved successfully",
        data: stats as any,
      };

      res.status(200).json(response);
    } catch (error: any) {
      logger.error("Get user stats error:", error);
      next(error);
    }
  }
}

export default new UserController();
