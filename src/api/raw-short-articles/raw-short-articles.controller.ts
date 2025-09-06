
import { Request, Response } from "express";
import {
  createRawShortArticle,
  getRawShortArticles,
  getRawShortArticleById,
  updateRawShortArticle,
  deleteRawShortArticle
} from "./raw-short-articles.service";

// Create Article
export const createArticle = async (req: Request, res: Response) => {
  try {
    // @ts-ignore
    const reporterId = req.user.id;
    const dto = req.body;
    const article = await createRawShortArticle(dto, reporterId);
    res.status(201).json(article);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
};

// Get All Articles
export const getArticles = async (req: Request, res: Response) => {
  try {
    const page = Number(req.query.page) || 1;
    const limit = Number(req.query.limit) || 10;
    const articles = await getRawShortArticles(page, limit);
    res.json(articles);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
};

// Get Article by ID
export const getArticleById = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const article = await getRawShortArticleById(id);
    if (!article) return res.status(404).json({ error: "Article not found" });
    res.json(article);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
};

// Update Article
export const updateArticle = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const dto = req.body;
    const article = await updateRawShortArticle(id, dto);
    res.json(article);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
};

// Delete Article
export const deleteArticle = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    await deleteRawShortArticle(id);
    res.status(204).send();
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
};
