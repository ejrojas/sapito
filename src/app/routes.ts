import { FastifyInstance } from "fastify";
import { sendResponse } from "../common/helpers/response";
import { authRoutes } from "../resources/auth/auth.routes";
import { usersRoutes } from "../resources/users/users.routes";

export const registerRoutes = async (app: FastifyInstance) => {
  app.get(
    "/health",
    {
      schema: {
        tags: ["Health"]
      }
    },
    async (_request, reply) => sendResponse(reply, 200, "API is healthy", { uptime: process.uptime() })
  );

  await app.register(async (v1) => {
    await v1.register(authRoutes, { prefix: "/auth" });
    await v1.register(usersRoutes, { prefix: "/users" });
  }, { prefix: "/api/v1" });
};
