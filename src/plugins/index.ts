import fastifyJwt from "@fastify/jwt";
import rateLimit from "@fastify/rate-limit";
import sensible from "@fastify/sensible";
import swagger from "@fastify/swagger";
import swaggerUI from "@fastify/swagger-ui";
import { FastifyInstance } from "fastify";
import { jsonSchemaTransform, serializerCompiler, validatorCompiler } from "fastify-type-provider-zod";
import { env } from "../config/env";

export const registerPlugins = async (app: FastifyInstance) => {
  app.setValidatorCompiler(validatorCompiler);
  app.setSerializerCompiler(serializerCompiler);

  await app.register(sensible);

  await app.register(fastifyJwt, {
    secret: env.JWT_SECRET,
    sign: {
      expiresIn: env.JWT_EXPIRES_IN
    }
  });

  await app.register(rateLimit, {
    max: env.RATE_LIMIT_MAX,
    timeWindow: env.RATE_LIMIT_TIME_WINDOW
  });

  await app.register(swagger, {
    openapi: {
      info: {
        title: "SAPITO API",
        description: "Simple API Toolkit Orchestrator - reusable Fastify + Prisma REST API starter",
        version: "1.0.0"
      },
      tags: [
        { name: "Health", description: "Health check endpoints" },
        { name: "Auth", description: "Authentication endpoints" },
        { name: "Users", description: "Users CRUD endpoints" }
      ]
    },
    transform: jsonSchemaTransform
  });

  await app.register(swaggerUI, {
    routePrefix: "/docs"
  });
};
