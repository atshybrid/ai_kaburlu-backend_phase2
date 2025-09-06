import { Request, Response } from 'express';
import { PrismaClient } from '@prisma/client';
import { success, error } from '../../utils/responses';

const prisma = new PrismaClient();

export const createNewsTemplate = async (req: Request, res: Response) => {
  try {
    const { name, slug, description, template, createdBy, isDefault } = req.body;
    const newTemplate = await prisma.newsTemplate.create({
      data: {
        name,
        slug,
        description,
        template,
        createdBy,
        isDefault,
      },
    });
    success(res, newTemplate, 201);
  } catch (e) {
    error(res, e);
  }
};

export const getAllNewsTemplates = async (req: Request, res: Response) => {
  try {
    const templates = await prisma.newsTemplate.findMany();
    success(res, templates);
  } catch (e) {
    error(res, e);
  }
};

export const getNewsTemplateById = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const template = await prisma.newsTemplate.findUnique({ where: { id } });
    if (template) {
      success(res, template);
    } else {
      error(res, { message: 'Template not found' }, 404);
    }
  } catch (e) {
    error(res, e);
  }
};

export const updateNewsTemplate = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const { name, slug, description, template, isDefault } = req.body;
    const updatedTemplate = await prisma.newsTemplate.update({
      where: { id },
      data: { name, slug, description, template, isDefault },
    });
    success(res, updatedTemplate);
  } catch (e) {
    error(res, e);
  }
};

export const deleteNewsTemplate = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    await prisma.newsTemplate.delete({ where: { id } });
    success(res, { message: 'Template deleted successfully' });
  } catch (e) {
    error(res, e);
  }
};

export const setDefaultTemplate = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    await prisma.$transaction(async (tx) => {
      await tx.newsTemplate.updateMany({
        where: { isDefault: true },
        data: { isDefault: false },
      });
      const newDefault = await tx.newsTemplate.update({
        where: { id },
        data: { isDefault: true },
      });
      return newDefault;
    });
    success(res, { message: `Template ${id} set as default` });
  } catch (e) {
    error(res, e);
  }
};
