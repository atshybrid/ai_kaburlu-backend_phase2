
import { Router } from "express";
import {
  createArticle,
  getArticles,
  getArticleById,
  updateArticle,
  deleteArticle,
} from "./raw-short-articles.controller";

const router = Router();

/**
 * @openapi
 * /raw-short-articles:
 *   post:
 *     summary: Create a new RawShortArticle
 *     tags: [RawShortArticle]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [rawNewsBlock, location, status]
 *             properties:
 *               categoryIds:
 *                 type: array
 *                 items:
 *                   type: string
 *               templateId:
 *                 type: string
 *                 description: "ID of the news template to be used."
 *               rawNewsBlock:
 *                 type: object
 *                 properties:
 *                   h1:
 *                     type: object
 *                     properties:
 *                       text: { type: "string" }
 *                       show: { type: "boolean" }
 *                       style:
 *                         type: object
 *                         properties:
 *                           font: { type: "string" }
 *                           fontSize: { type: "string" }
 *                           color: { type: "string" }
 *                           backgroundColor: { type: "string" }
 *                   h2:
 *                     type: object
 *                     properties:
 *                       text: { type: "string" }
 *                       show: { type: "boolean" }
 *                       style:
 *                         type: object
 *                         properties:
 *                           font: { type: "string" }
 *                           fontSize: { type: "string" }
 *                           color: { type: "string" }
 *                           backgroundColor: { type: "string" }
 *                   headlinePoints:
 *                     type: object
 *                     properties:
 *                       show: { type: "boolean" }
 *                       style:
 *                         type: object
 *                         properties:
 *                           font: { type: "string" }
 *                           fontSize: { type: "string" }
 *                           color: { type: "string" }
 *                           backgroundColor: { type: "string" }
 *                           listStyle: { type: "string", enum: [bullet, numbered] }
 *                           bulletSymbol: { type: "string" }
 *                       items:
 *                         type: array
 *                         items:
 *                           type: object
 *                           properties:
 *                             text: { type: "string" }
 *                   paragraph:
 *                     type: object
 *                     properties:
 *                       show: { type: "boolean" }
 *                       style:
 *                         type: object
 *                         properties:
 *                           font: { type: "string" }
 *                           fontSize: { type: "string" }
 *                           color: { type: "string" }
 *                           backgroundColor: { type: "string" }
 *                       text:
 *                         type: string
 *               location:
 *                 type: object
 *                 example:
 *                   country: "India"
 *                   state: "Telangana"
 *                   district: "Hyderabad"
 *               latitude:
 *                 type: number
 *                 example: 17.385
 *               longitude:
 *                 type: number
 *                 example: 78.486
 *               status:
 *                 type: string
 *                 enum: [DRAFT, SUBMITTED]
 *     responses:
 *       201:
 *         description: Article created successfully
 */
router.post("/", createArticle);

/**
 * @openapi
 * /raw-short-articles:
 *   get:
 *     summary: Get all RawShortArticles
 *     tags: [RawShortArticle]
 *     responses:
 *       200:
 *         description: A list of articles
 */
router.get("/", getArticles);

/**
 * @openapi
 * /raw-short-articles/{id}:
 *   get:
 *     summary: Get a RawShortArticle by ID
 *     tags: [RawShortArticle]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: An article object
 */
router.get("/:id", getArticleById);

/**
 * @openapi
 * /raw-short-articles/{id}:
 *   put:
 *     summary: Update a RawShortArticle
 *     tags: [RawShortArticle]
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
 *     responses:
 *       200:
 *         description: Article updated successfully
 */
router.put("/:id", updateArticle);

/**
 * @openapi
 * /raw-short-articles/{id}:
 *   delete:
 *     summary: Delete a RawShortArticle
 *     tags: [RawShortArticle]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Article deleted successfully
 */
router.delete("/:id", deleteArticle);

export default router;
