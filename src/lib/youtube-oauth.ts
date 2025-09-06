import { google } from 'googleapis';
import { YoutubeTokenService } from '../api/youtube/youtube-token.service';

const youtubeTokenService = new YoutubeTokenService();

export const getOAuth2Client = async () => {
  const tokens = await youtubeTokenService.getYoutubeTokens();
  if (tokens.length === 0) {
    throw new Error('No YouTube tokens found. Please authenticate with YouTube first.');
  }
  const token = tokens[0];

  const oauth2Client = new google.auth.OAuth2(
    process.env.GOOGLE_CLIENT_ID,
    process.env.GOOGLE_CLIENT_SECRET,
    process.env.GOOGLE_REDIRECT_URI
  );

  oauth2Client.setCredentials({
    access_token: token.accessToken,
    refresh_token: token.refreshToken,
  });

  oauth2Client.on('tokens', async (newTokens) => {
    console.log('tokens refreshed');
    const updatedToken = {
      accessToken: newTokens.access_token!,
      refreshToken: newTokens.refresh_token || token.refreshToken,
      expiresIn: newTokens.expiry_date ? Math.floor((newTokens.expiry_date - new Date().getTime()) / 1000) : token.expiresIn,
    };
    await youtubeTokenService.updateYoutubeToken(token.id, updatedToken);
  });

  return oauth2Client;
};
