
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

// ----------------- RAW SHORT ARTICLE -----------------

// Create RawShortArticle
export const createRawShortArticle = async (dto: any, reporterId: string) => {
  const { categoryIds, rawNewsBlock, location, latitude, longitude, status, templateId } =
    dto;

  const { h1, h2, headlinePoints, paragraph } = rawNewsBlock || {};

  // Validate word count
  let wordCount = 0;
  if (h1 && h1.text) {
    wordCount += h1.text.trim().split(/\s+/).length;
  }
  if (h2 && h2.text) {
    wordCount += h2.text.trim().split(/\s+/).length;
  }
  if (paragraph && paragraph.text) {
    wordCount += paragraph.text.trim().split(/\s+/).length;
  }
  if (headlinePoints && headlinePoints.items) {
    wordCount += headlinePoints.items.reduce((acc: number, item: any) => {
      return acc + (item.text ? item.text.trim().split(/\s+/).length : 0);
    }, 0);
  }

  if (wordCount > 80) {
    throw new Error('Article content cannot exceed 80 words.');
  }

  return prisma.rawShortArticle.create({
    data: {
      reporterId,
      categoryIds,
      rawNewsBlock,
      location,
      latitude,
      longitude,
      status,
      templateId
    }
  });
};

// Get all RawShortArticles (with pagination)
export const getRawShortArticles = async (page = 1, limit = 10) => {
  const skip = (page - 1) * limit;
  return prisma.rawShortArticle.findMany({
    skip,
    take: limit,
    orderBy: { createdAt: 'desc' }
  });
};

// Get RawShortArticle by ID
export const getRawShortArticleById = async (id: string) => {
  return prisma.rawShortArticle.findUnique({
    where: { id }
  });
};

// Update RawShortArticle
export const updateRawShortArticle = async (id: string, dto: any) => {
  return prisma.rawShortArticle.update({
    where: { id },
    data: dto
  });
};

// Delete RawShortArticle
export const deleteRawShortArticle = async (id: string) => {
  return prisma.rawShortArticle.delete({
    where: { id }
  });
};
