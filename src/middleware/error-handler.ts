import { Prisma } from "@prisma/client";
import { FastifyError, FastifyInstance, FastifyReply, FastifyRequest } from "fastify";
import { ZodError } from "zod";
import { sendResponse } from "../common/helpers/response";

type ErrorWithStatusCode = FastifyError & { statusCode?: number };

export const registerGlobalErrorHandler = (app: FastifyInstance) => {
  app.setErrorHandler((error: ErrorWithStatusCode, _request: FastifyRequest, reply: FastifyReply) => {
    app.log.error(error);

    if (error instanceof ZodError) {
      return sendResponse(
        reply,
        400,
        "Validation error",
        {
          issues: error.issues.map((issue) => ({
            path: issue.path.join("."),
            message: issue.message
          }))
        }
      );
    }

    if (error instanceof Prisma.PrismaClientKnownRequestError) {
      if (error.code === "P2002") {
        return sendResponse(reply, 409, "Duplicate value violates unique constraint", null);
      }
    }

    const statusCode = error.statusCode && error.statusCode >= 400 ? error.statusCode : 500;
    const message = statusCode >= 500 ? "Internal server error" : error.message;
    return sendResponse(reply, statusCode, message, null);
  });
};
