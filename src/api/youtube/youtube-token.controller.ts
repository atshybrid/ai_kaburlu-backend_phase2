
import { Request, Response } from 'express';
import * as youtubeTokenService from './youtube-token.service';

export const createYoutubeToken = async (req: Request, res: Response) => {
  try {
    const token = await youtubeTokenService.createYoutubeToken(req.body);
    res.status(201).json(token);
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
};

export const getYoutubeTokens = async (req: Request, res: Response) => {
  try {
    const tokens = await youtubeTokenService.getYoutubeTokens();
    res.status(200).json(tokens);
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
};

export const getYoutubeTokenById = async (req: Request, res: Response) => {
  try {
    const token = await youtubeTokenService.getYoutubeTokenById(req.params.id);
    if (token) {
      res.status(200).json(token);
    } else {
      res.status(404).json({ message: 'Token not found' });
    }
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
};

export const updateYoutubeToken = async (req: Request, res: Response) => {
  try {
    const token = await youtubeTokenService.updateYoutubeToken(req.params.id, req.body);
    res.status(200).json(token);
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
};

export const deleteYoutubeToken = async (req: Request, res: Response) => {
  try {
    await youtubeTokenService.deleteYoutubeToken(req.params.id);
    res.status(204).send();
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
};
