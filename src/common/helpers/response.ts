import { FastifyReply } from "fastify";
import { ApiMeta, ApiResponse } from "../types/api-response";

export const sendResponse = <T>(
  reply: FastifyReply,
  statusCode: number,
  message: string,
  data: T,
  meta?: ApiMeta
) => {
  const payload: ApiResponse<T> = {
    success: statusCode < 400,
    message,
    data,
    ...(meta ? { meta } : {})
  };

  return reply.status(statusCode).send(payload);
};
