
import { Request, Response } from 'express';
import { getUploadUrl } from '../../lib/s3';
import { PrismaClient } from '@prisma/client';
import { MediaType, MediaProvider } from '@prisma/client';

const prisma = new PrismaClient();

export const uploadFile = async (req: Request, res: Response) => {
  try {
    if (!req.file) {
      return res.status(400).json({ message: 'File is required' });
    }

    const { signedUrl, key } = await getUploadUrl(req.file.mimetype);

    const media = await prisma.rawShortArticleMedia.create({
      data: {
        title: req.file.originalname,
        url: key,
        type: req.file.mimetype.startsWith('image') ? MediaType.IMAGE : MediaType.VIDEO,
        provider: MediaProvider.S3,
        format: req.file.mimetype,
      },
    });

    res.status(201).json({ signedUrl, media });
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
};

export const getAllMedia = async (req: Request, res: Response) => {
  try {
    const { type } = req.query;
    const where: any = {};

    if (type) {
      where.type = type as MediaType;
    }

    const media = await prisma.rawShortArticleMedia.findMany({ where });
    res.status(200).json(media);
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
};

export const getMediaById = async (req: Request, res: Response) => {
  try {
    const media = await prisma.rawShortArticleMedia.findUnique({ where: { id: req.params.id } });
    if (media) {
      res.status(200).json(media);
    } else {
      res.status(404).json({ message: 'Media not found' });
    }
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
};

export const deleteMedia = async (req: Request, res: Response) => {
  try {
    await prisma.rawShortArticleMedia.delete({ where: { id: req.params.id } });
    res.status(204).send();
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
};
