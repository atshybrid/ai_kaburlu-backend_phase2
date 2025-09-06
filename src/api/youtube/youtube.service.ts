
import { google } from 'googleapis';
import { Readable } from 'stream';
import path from 'path';

// Use the Service Account for authentication
const KEYFILEPATH = path.join(__dirname, '../../config/youtube-service-account.json');

const auth = new google.auth.GoogleAuth({
  keyFile: KEYFILEPATH,
  scopes: [
    'https://www.googleapis.com/auth/youtube',
    'https://www.googleapis.com/auth/youtube.upload'
  ],
});

const youtube = google.youtube({
  version: 'v3',
  auth: auth,
});


export const getChannelInfo = async (channelId: string) => {
    const response = await youtube.channels.list({
      id: [channelId],
      part: ['snippet', 'statistics'],
    });
    return response.data;
  };
  
  export const getPlaylists = async (channelId: string) => {
    const response = await youtube.playlists.list({
      channelId: channelId,
      part: ['snippet', 'contentDetails'],
      maxResults: 50,
    });
    return response.data;
  };
  
  export const getPlaylistVideos = async (playlistId: string) => {
    const response = await youtube.playlistItems.list({
      playlistId: playlistId,
      part: ['snippet', 'contentDetails'],
      maxResults: 50,
    });
    return response.data;
  };

export const uploadVideo = async (
    channelId: string,
    videoFile: Express.Multer.File,
    title: string,
    description: string,
    privacyStatus: string
  ) => {

    const videoReadableStream = new Readable();
    videoReadableStream.push(videoFile.buffer);
    videoReadableStream.push(null);
  
    const response = await youtube.videos.insert({
      part: ['snippet', 'status'],
      requestBody: {
        snippet: {
          title,
          description,
          channelId: channelId, // Ensures upload to the correct channel authorized for the service account
        },
        status: {
          privacyStatus: privacyStatus as 'public' | 'private' | 'unlisted',
        },
      },
      media: {
        body: videoReadableStream,
      },
    });
  
    return response.data;
  };
