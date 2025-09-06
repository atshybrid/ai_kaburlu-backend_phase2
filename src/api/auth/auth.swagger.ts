
export const authSwagger = {
  paths: {
    "/api/auth/login": {
      post: {
        tags: ["Auth"],
        summary: "Login with mobile number and password",
        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: {
                $ref: "#/components/schemas/LoginDto",
              },
            },
          },
        },
        responses: {
          "200": {
            description: "Successful login",
          },
          "401": {
            description: "Unauthorized",
          },
        },
      },
    },
    "/api/auth/login/mpin": {
      post: {
        tags: ["Auth"],
        summary: "Login with MPIN",
        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: {
                $ref: "#/components/schemas/MpinLoginDto",
              },
            },
          },
        },
        responses: {
          "200": {
            description: "Successful login",
          },
          "401": {
            description: "Unauthorized",
          },
        },
      },
    },
    "/api/auth/refresh": {
      post: {
        tags: ["Auth"],
        summary: "Refresh access token",
        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: {
                $ref: "#/components/schemas/RefreshDto",
              },
            },
          },
        },
        responses: {
          "200": {
            description: "Token refreshed successfully",
          },
          "401": {
            description: "Unauthorized",
          },
        },
      },
    },
  },
  components: {
    schemas: {
      LoginDto: {
        type: "object",
        properties: {
          mobileNumber: {
            type: "string",
            example: "1234567890",
          },
          password: {
            type: "string",
            example: "password123",
          },
        },
        required: ["mobileNumber", "password"],
      },
      MpinLoginDto: {
        type: "object",
        properties: {
          mobileNumber: {
            type: "string",
            example: "1234567890",
          },
          mpin: {
            type: "string",
            example: "1234",
          },
        },
        required: ["mobileNumber", "mpin"],
      },
      RefreshDto: {
        type: "object",
        properties: {
          refreshToken: {
            type: "string",
            example: "your-refresh-token",
          },
        },
        required: ["refreshToken"],
      },
    },
  },
};
