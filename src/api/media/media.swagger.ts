export const mediaSwagger = {
  paths: {
    "/api/media/image": {
      post: {
        tags: ["Media"],
        summary: "Upload an image and get a signed URL",
        security: [{ bearerAuth: [] }],
        requestBody: {
          required: true,
          content: {
            "multipart/form-data": {
              schema: {
                type: "object",
                properties: {
                  file: {
                    type: "string",
                    format: "binary",
                  },
                },
              },
            },
          },
        },
        responses: {
          "201": {
            description: "Image uploaded successfully",
            content: {
              "application/json": {
                schema: {
                  $ref: "#/components/schemas/MediaUploadResponse",
                },
              },
            },
          },
        },
      },
    },
    "/api/media/video": {
      post: {
        tags: ["Media"],
        summary: "Upload a video and get a signed URL",
        security: [{ bearerAuth: [] }],
        requestBody: {
          required: true,
          content: {
            "multipart/form-data": {
              schema: {
                type: "object",
                properties: {
                  file: {
                    type: "string",
                    format: "binary",
                  },
                },
              },
            },
          },
        },
        responses: {
          "201": {
            description: "Video uploaded successfully",
            content: {
              "application/json": {
                schema: {
                  $ref: "#/components/schemas/MediaUploadResponse",
                },
              },
            },
          },
        },
      },
    },
    "/api/media": {
      get: {
        tags: ["Media"],
        summary: "Get all media",
        security: [{ bearerAuth: [] }],
        responses: {
          "200": {
            description: "A list of media items",
            content: {
              "application/json": {
                schema: {
                  type: "array",
                  items: {
                    $ref: "#/components/schemas/Media",
                  },
                },
              },
            },
          },
        },
      },
    },
    "/api/media/{id}": {
      get: {
        tags: ["Media"],
        summary: "Get a media item by ID",
        security: [{ bearerAuth: [] }],
        parameters: [
          {
            name: "id",
            in: "path",
            required: true,
            schema: {
              type: "string",
            },
          },
        ],
        responses: {
          "200": {
            description: "The media item",
            content: {
              "application/json": {
                schema: {
                  $ref: "#/components/schemas/Media",
                },
              },
            },
          },
          "404": {
            description: "Media not found",
          },
        },
      },
      delete: {
        tags: ["Media"],
        summary: "Delete a media item",
        security: [{ bearerAuth: [] }],
        parameters: [
          {
            name: "id",
            in: "path",
            required: true,
            schema: {
              type: "string",
            },
          },
        ],
        responses: {
          "204": {
            description: "Media deleted successfully",
          },
          "404": {
            description: "Media not found",
          },
        },
      },
    },
  },
  components: {
    schemas: {
      Media: {
        type: "object",
        properties: {
          id: { type: "string" },
          title: { type: "string" },
          url: { type: "string" },
          type: { type: "string" },
          provider: { type: "string" },
          createdAt: { type: "string", format: "date-time" },
          updatedAt: { type: "string", format: "date-time" },
        },
      },
      MediaUploadResponse: {
        type: "object",
        properties: {
          signedUrl: {
            type: "string",
            description: "The signed URL to upload the file to.",
          },
          media: {
            $ref: "#/components/schemas/Media",
          },
        },
      },
    },
  },
};
