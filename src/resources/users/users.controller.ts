import { FastifyReply, FastifyRequest } from "fastify";
import { buildPaginationMeta, parsePagination } from "../../common/helpers/pagination";
import { sendResponse } from "../../common/helpers/response";
import {
  createUserBodySchema,
  updateUserBodySchema,
  userIdParamsSchema,
  usersListQuerySchema
} from "./users.schema";
import { usersService } from "./users.service";

export const usersController = {
  async create(request: FastifyRequest, reply: FastifyReply) {
    const payload = createUserBodySchema.parse(request.body);
    const user = await usersService.create(payload);
    return sendResponse(reply, 201, "User created successfully", user);
  },

  async findMany(request: FastifyRequest, reply: FastifyReply) {
    const query = usersListQuerySchema.parse(request.query);
    const { page, limit, skip } = parsePagination(query);
    const { items, total } = await usersService.findMany(skip, limit);

    return sendResponse(reply, 200, "Users fetched successfully", items, buildPaginationMeta(page, limit, total));
  },

  async findById(request: FastifyRequest, reply: FastifyReply) {
    const { id } = userIdParamsSchema.parse(request.params);
    const user = await usersService.findById(id);

    if (!user) {
      return sendResponse(reply, 404, "User not found", null);
    }

    return sendResponse(reply, 200, "User fetched successfully", user);
  },

  async update(request: FastifyRequest, reply: FastifyReply) {
    const { id } = userIdParamsSchema.parse(request.params);
    const payload = updateUserBodySchema.parse(request.body);
    const existingUser = await usersService.findById(id);
    if (!existingUser) {
      return sendResponse(reply, 404, "User not found", null);
    }

    const user = await usersService.update(id, payload);
    return sendResponse(reply, 200, "User updated successfully", user);
  },

  async remove(request: FastifyRequest, reply: FastifyReply) {
    const { id } = userIdParamsSchema.parse(request.params);
    const existingUser = await usersService.findById(id);
    if (!existingUser) {
      return sendResponse(reply, 404, "User not found", null);
    }

    await usersService.remove(id);
    return sendResponse(reply, 200, "User deleted successfully", null);
  }
};
