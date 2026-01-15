import { Router } from "express";
import elementController from "../controllers/element.controller";

const router = Router();

/**
 * @swagger
 * tags:
 *   name: Elements
 *   description: Element management
 */

/**
 * @swagger
 * /api/v1/elements:
 *   post:
 *     summary: Create a new element
 *     tags: [Elements]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - type
 *               - x
 *               - y
 *               - width
 *               - height
 *               - opacity
 *             properties:
 *               type:
 *                 type: string
 *               x:
 *                 type: number
 *               y:
 *                 type: number
 *               width:
 *                 type: number
 *               height:
 *                 type: number
 *               opacity:
 *                 type: number
 *
 *     responses:
 *       201:
 *         description: User created successfully
 */
router.post("/", elementController.createElement);

/**
 * @swagger
 * /api/v1/elements:
 *   get:
 *     summary: Get all elements with pagination
 *     tags: [Elements]
 *     parameters:
 *       - in: query
 *         name: page
 *         schema:
 *           type: integer
 *         description: Page number
 *       - in: query
 *         name: limit
 *         schema:
 *           type: integer
 *         description: Items per page
 *       - in: query
 *         name: type *
 *         schema:
 *           type: string
 *         description: Filter by type *
 *     responses:
 *       200:
 *         description: Users retrieved successfully
 */
router.get("/", elementController.getElements);

/**
 * @swagger
 * /api/v1/elements/{id}:
 *   get:
 *     summary: Get element by ID
 *     tags: [Elements]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Element retrieved successfully
 *       404:
 *         description: Element not found
 */
router.get("/:id", elementController.getElementById);

/**
 * @swagger
 * /api/v1/elements/{id}:
 *   put:
 *     summary: Update element
 *     tags: [Elements]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               type:
 *                 type: string
 *               x:
 *                 type: number
 *               y:
 *                 type: number *
 *     responses:
 *       200:
 *         description: Element updated successfully
 *       404:
 *         description: Element not found
 */
router.put("/:id", elementController.updateElement);

/**


/**
 * @swagger
 * /api/v1/elements/{id}:
 *   delete:
 *     summary: Delete element
 *     tags: [Elements]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Element deleted successfully
 *       404:
 *         description: Element not found
 */
router.delete("/:id", elementController.deleteElement);

export default router;
