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
