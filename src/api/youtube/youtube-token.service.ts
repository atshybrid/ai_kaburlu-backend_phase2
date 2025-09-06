
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export const createYoutubeToken = async (data: any) => {
  return await prisma.youtubeToken.create({
    data,
  });
};

export const getYoutubeTokens = async () => {
  return await prisma.youtubeToken.findMany();
};

export const getYoutubeTokenById = async (id: string) => {
  return await prisma.youtubeToken.findUnique({
    where: { id },
  });
};

export const updateYoutubeToken = async (id: string, data: any) => {
  return await prisma.youtubeToken.update({
    where: { id },
    data,
  });
};

export const deleteYoutubeToken = async (id: string) => {
  return await prisma.youtubeToken.delete({
    where: { id },
  });
};
