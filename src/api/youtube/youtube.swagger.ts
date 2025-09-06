
/**
 * @swagger
 * tags:
 *   name: YouTube
 *   description: API for accessing YouTube data
 */

/**
 * @swagger
 * /api/youtube/channel/{channelId}:
 *   get:
 *     summary: Get information about a YouTube channel
 *     tags: [YouTube]
 *     parameters:
 *       - in: path
 *         name: channelId
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: The channel information
 *       500:
 *         description: Server error
 */

/**
 * @swagger
 * /api/youtube/channel/{channelId}/playlists:
 *   get:
 *     summary: Get playlists for a YouTube channel
 *     tags: [YouTube]
 *     parameters:
 *       - in: path
 *         name: channelId
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: A list of playlists
 *       500:
 *         description: Server error
 */

/**
 * @swagger
 * /api/youtube/playlist/{playlistId}/videos:
 *   get:
 *     summary: Get videos for a YouTube playlist
 *     tags: [YouTube]
 *     parameters:
 *       - in: path
 *         name: playlistId
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: A list of videos
 *       500:
 *         description: Server error
 */

/**
 * @swagger
 * /api/youtube/upload:
 *   post:
 *     summary: Upload a video to YouTube
 *     tags: [YouTube]
 *     requestBody:
 *       required: true
 *       content:
 *         multipart/form-data:
 *           schema:
 *             type: object
 *             properties:
 *               videoFile:
 *                 type: string
 *                 format: binary
 *               channelId:
 *                 type: string
 *               title:
 *                 type: string
 *               description:
 *                 type: string
 *               privacyStatus:
 *                 type: string
 *                 enum: [public, private, unlisted]
 *     responses:
 *       200:
 *         description: The video was uploaded successfully
 *       500:
 *         description: Server error
 */
