import { FastifyInstance } from "fastify";
import { ZodTypeProvider } from "fastify-type-provider-zod";
import { authenticate } from "../../middleware/auth";
import { usersController } from "./users.controller";
import {
  createUserBodySchema,
  updateUserBodySchema,
  userIdParamsSchema,
  usersListQuerySchema
} from "./users.schema";

export const usersRoutes = async (app: FastifyInstance) => {
  const router = app.withTypeProvider<ZodTypeProvider>();

  router.post(
    "/",
    {
      preHandler: [authenticate],
      schema: {
        tags: ["Users"],
        body: createUserBodySchema
      }
    },
    usersController.create
  );

  router.get(
    "/",
    {
      preHandler: [authenticate],
      schema: {
        tags: ["Users"],
        querystring: usersListQuerySchema
      }
    },
    usersController.findMany
  );

  router.get(
    "/:id",
    {
      preHandler: [authenticate],
      schema: {
        tags: ["Users"],
        params: userIdParamsSchema
      }
    },
    usersController.findById
  );

  router.patch(
    "/:id",
    {
      preHandler: [authenticate],
      schema: {
        tags: ["Users"],
        params: userIdParamsSchema,
        body: updateUserBodySchema
      }
    },
    usersController.update
  );

  router.delete(
    "/:id",
    {
      preHandler: [authenticate],
      schema: {
        tags: ["Users"],
        params: userIdParamsSchema
      }
    },
    usersController.remove
  );
};
