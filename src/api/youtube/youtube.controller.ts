
import { Request, Response } from 'express';
import * as youtubeService from './youtube.service';

export const getChannelInfo = async (req: Request, res: Response) => {
  try {
    const { channelId } = req.params;
    const channelInfo = await youtubeService.getChannelInfo(channelId);
    res.status(200).json(channelInfo);
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
};

export const getPlaylists = async (req: Request, res: Response) => {
  try {
    const { channelId } = req.params;
    const playlists = await youtubeService.getPlaylists(channelId);
    res.status(200).json(playlists);
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
};

export const getPlaylistVideos = async (req: Request, res: Response) => {
  try {
    const { playlistId } = req.params;
    const playlistVideos = await youtubeService.getPlaylistVideos(playlistId);
    res.status(200).json(playlistVideos);
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
};

export const uploadVideo = async (req: Request, res: Response) => {
  try {
    if (!req.file) {
      return res.status(400).json({ message: 'Video file is required' });
    }

    const { channelId, title, description, privacyStatus } = req.body;
    const videoFile = req.file;

    const result = await youtubeService.uploadVideo(
      channelId,
      videoFile,
      title,
      description,
      privacyStatus
    );

    res.status(200).json(result);
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
};
