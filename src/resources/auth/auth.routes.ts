import { FastifyInstance } from "fastify";
import { ZodTypeProvider } from "fastify-type-provider-zod";
import { authController } from "./auth.controller";
import { loginBodySchema, registerBodySchema } from "./auth.schema";

export const authRoutes = async (app: FastifyInstance) => {
  const router = app.withTypeProvider<ZodTypeProvider>();

  router.post(
    "/register",
    {
      schema: {
        tags: ["Auth"],
        body: registerBodySchema
      }
    },
    authController.register
  );

  router.post(
    "/login",
    {
      schema: {
        tags: ["Auth"],
        body: loginBodySchema
      }
    },
    authController.login
  );
};
