import { Request, Response, NextFunction } from "express";

import logger from "../utils/logger.util";
import {
  IElementCreate,
  IElementFilter,
  IElementResponse,
  IElementUpdate,
} from "@/types/element.types";
import elementService from "../services/element.service";

export class ElementController {
  /**
   * Create a new element
   */
  async createElement(
    req: Request,
    res: Response,
    next: NextFunction
  ): Promise<void> {
    try {
      const elementData: IElementCreate = req.body;

      const element = await elementService.create(elementData);

      const response: IElementResponse = {
        success: true,
        message: "Element created successfully",
        data: element,
      };

      res.status(201).json(response);
    } catch (error: any) {
      logger.error("Create user error:", error);
      next(error);
    }
  }

  /**
   * Get all elements with pagination
   */
  async getElements(
    req: Request,
    res: Response,
    next: NextFunction
  ): Promise<void> {
    try {
      const page = parseInt(req.query.page as string) || 1;
      const limit = parseInt(req.query.limit as string) || 10;
      const filter: IElementFilter = {
        type: req.query.type as string,
      };

      const { elements, total, pages } = await elementService.findAll(
        filter,
        page,
        limit
      );

      const response: IElementResponse = {
        success: true,
        message: "Elements retrieved successfully",
        data: elements,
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
   * Get element by ID
   */
  async getElementById(
    req: Request,
    res: Response,
    next: NextFunction
  ): Promise<void> {
    try {
      const id: string = req.params.id;

      if (!id) {
        res.status(400).json({
          success: false,
          message: "Invalid element ID",
        });
        return;
      }

      const element = await elementService.findById(id);

      if (!element) {
        res.status(404).json({
          success: false,
          message: `Element with ID ${id} not found`,
        });
        return;
      }

      const response: IElementResponse = {
        success: true,
        message: "Element retrieved successfully",
        data: element,
      };

      res.status(200).json(response);
    } catch (error: any) {
      logger.error("Get element by ID error:", error);
      next(error);
    }
  }

  /**
   * Update element
   */
  async updateElement(
    req: Request,
    res: Response,
    next: NextFunction
  ): Promise<void> {
    try {
      const id = req.params.id;

      if (!id) {
        res.status(400).json({
          success: false,
          message: "Invalid element ID",
        });
        return;
      }

      const elementData: IElementUpdate = req.body;

      const element = await elementService.update(id, elementData);

      if (!element) {
        res.status(404).json({
          success: false,
          message: `Element with ID ${id} not found`,
        });
        return;
      }

      const response: IElementResponse = {
        success: true,
        message: "Element updated successfully",
        data: element,
      };

      res.status(200).json(response);
    } catch (error: any) {
      logger.error("Update element error:", error);
      next(error);
    }
  }

  /**
   * Delete element
   */
  async deleteElement(
    req: Request,
    res: Response,
    next: NextFunction
  ): Promise<void> {
    try {
      const id = req.params.id;

      if (!id) {
        res.status(400).json({
          success: false,
          message: "Invalid element ID",
        });
        return;
      }

      const deleted = await elementService.delete(id);

      if (!deleted) {
        res.status(404).json({
          success: false,
          message: `Element with ID ${id} not found`,
        });
        return;
      }

      const response: IElementResponse = {
        success: true,
        message: "Element deleted successfully",
      };

      res.status(200).json(response);
    } catch (error: any) {
      logger.error("Delete element error:", error);
      next(error);
    }
  }
}

export default new ElementController();
