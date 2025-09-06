
/**
 * @swagger
 * tags:
 *   name: YouTube Tokens
 *   description: API for managing YouTube tokens
 */

/**
 * @swagger
 * /api/youtube-token:
 *   post:
 *     summary: Create a new YouTube token
 *     tags: [YouTube Tokens]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               channelId:
 *                 type: string
 *               userId:
 *                 type: string
 *               accessToken:
 *                 type: string
 *               refreshToken:
 *                 type: string
 *     responses:
 *       201:
 *         description: The created YouTube token
 *       500:
 *         description: Server error
 */

/**
 * @swagger
 * /api/youtube-token:
 *   get:
 *     summary: Get all YouTube tokens
 *     tags: [YouTube Tokens]
 *     responses:
 *       200:
 *         description: A list of YouTube tokens
 *       500:
 *         description: Server error
 */

/**
 * @swagger
 * /api/youtube-token/{id}:
 *   get:
 *     summary: Get a YouTube token by ID
 *     tags: [YouTube Tokens]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: The YouTube token
 *       404:
 *         description: Token not found
 *       500:
 *         description: Server error
 */

/**
 * @swagger
 * /api/youtube-token/{id}:
 *   put:
 *     summary: Update a YouTube token
 *     tags: [YouTube Tokens]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               channelId:
 *                 type: string
 *               userId:
 *                 type: string
 *               accessToken:
 *                 type: string
 *               refreshToken:
 *                 type: string
 *     responses:
 *       200:
 *         description: The updated YouTube token
 *       500:
 *         description: Server error
 */

/**
 * @swagger
 * /api/youtube-token/{id}:
 *   delete:
 *     summary: Delete a YouTube token
 *     tags: [YouTube Tokens]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       204:
 *         description: No content
 *       500:
 *         description: Server error
 */
