import { Prisma } from "@prisma/client";
import { FastifyReply, FastifyRequest } from "fastify";
import { sendResponse } from "../../common/helpers/response";
import { loginBodySchema, registerBodySchema } from "./auth.schema";
import { authService } from "./auth.service";

export const authController = {
  async register(request: FastifyRequest, reply: FastifyReply) {
    const payload = registerBodySchema.parse(request.body);
    try {
      const user = await authService.register(payload);
      return sendResponse(reply, 201, "User registered successfully", user);
    } catch (error) {
      if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === "P2002") {
        return sendResponse(reply, 409, "Email already exists", null);
      }
      throw error;
    }
  },

  async login(request: FastifyRequest, reply: FastifyReply) {
    const payload = loginBodySchema.parse(request.body);
    const result = await authService.login(request.server, payload);
    if (!result) {
      return sendResponse(reply, 401, "Invalid credentials", null);
    }

    return sendResponse(reply, 200, "Login successful", result);
  }
};
