import { z } from "zod";

const paginationQuerySchema = z.object({
  page: z.coerce.number().int().positive().default(1),
  limit: z.coerce.number().int().positive().max(100).default(10)
});

export type PaginationQuery = z.infer<typeof paginationQuerySchema>;

export const parsePagination = (query: unknown) => {
  const { page, limit } = paginationQuerySchema.parse(query ?? {});
  const skip = (page - 1) * limit;

  return {
    page,
    limit,
    skip
  };
};

export const buildPaginationMeta = (page: number, limit: number, total: number) => ({
  page,
  limit,
  total,
  totalPages: Math.ceil(total / limit)
});
