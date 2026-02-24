import swaggerUi from "swagger-ui-express";
import swaggerJsdoc from "swagger-jsdoc";
import { Express } from "express";

const options = {
    definition: {
        openapi: "3.1.0",
        info: {
            title: "To-Do API",
            version: "1.0.0",
            description:
                "REST API for a To-Do List application built with Express, PostgreSQL and Drizzle ORM and documented with Swagger",
        },
        components: {
            securitySchemes: {
                bearerAuth: {
                    type: "http",
                    scheme: "bearer",
                    bearerFormat: "JWT",
                },
            },
            schemas: {
                Register: {
                    type: "object",
                    required: ["email", "password"],
                    properties: {
                        email: {
                            type: "string",
                            example: "user@domain.com",
                        },

                        password: {
                            type: "string",
                            example: "12345abc",
                        },

                        login: {
                            type: "string",
                            example: "User",
                            description:
                                "Login (username) is optional. If not provided, the application will generate a default login: User_id",
                        },
                    },
                },

                Login: {
                    type: "object",
                    required: ["emailOrLogin", "password"],
                    properties: {
                        emailOrLogin: {
                            type: "string",
                            example: "user@domain.com",
                        },

                        password: {
                            type: "string",
                            example: "12345abc",
                        },
                    },
                },

                Token: {
                    type: "object",
                    properties: {
                        token: {
                            type: "string",
                        },
                    },
                },

                UpdateUserProfile: {
                    type: "object",
                    required: ["newLogin", "password"],
                    properties: {
                        newLogin: {
                            type: "string",
                            example: "Cool_User",
                        },

                        password: {
                            type: "string",
                            example: "12345abc",
                        },
                    },
                },

                DeleteUserAccount: {
                    type: "object",
                    required: ["password"],
                    properties: {
                        password: {
                            type: "string",
                            example: "12345abc",
                        },
                    },
                },

                DeleteUserResponse: {
                    type: "object",
                    properties: {
                        deletedUserId: {
                            type: "integer",
                            example: 1,
                        },
                    },
                },

                UserResponse: {
                    type: "object",
                    properties: {
                        id: {
                            type: "integer",
                            example: 1,
                        },

                        email: {
                            type: "string",
                            example: "user@domain.com",
                        },

                        login: {
                            type: "string",
                            example: "User",
                        },
                    },
                },

                CreateTask: {
                    type: "object",
                    required: ["text"],
                    properties: {
                        text: {
                            type: "string",
                            example: "Walk the dog",
                        },
                    },
                },

                UpdateTask: {
                    type: "object",
                    properties: {
                        text: {
                            type: "string",
                            example: "Clean the room",
                        },

                        isDone: {
                            type: "boolean",
                            example: true,
                        },
                    },
                },

                TaskResponse: {
                    type: "object",
                    properties: {
                        id: {
                            type: "integer",
                            example: 1,
                        },

                        text: {
                            type: "string",
                            example: "Walk the dog",
                        },

                        isDone: {
                            type: "boolean",
                            example: false,
                        },
                    },
                },
            },
            responses: {
                BadRequest: {
                    description: "Validation error",
                },
                Unauthorized: {
                    description: "Missing, invalid or expired token",
                },
                Forbidden: {
                    description: "Access denied",
                },
                NotFound: {
                    description: "Resource or entity not found",
                },
                Conflict: {
                    description:
                        "Conflict with the current state of the server",
                },
            },
        },
        security: [{ bearerAuth: [] }],
    },
    apis: ["./src/routers/**/*.ts"],
};

const specs = swaggerJsdoc(options);

export function setupSwagger(app: Express) {
    app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(specs));
}
