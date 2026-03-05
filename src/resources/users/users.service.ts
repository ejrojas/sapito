import { prisma } from "../../common/prisma";
import { hashPassword } from "../../common/helpers/hash";
import { CreateUserBody, UpdateUserBody } from "./users.schema";

const userSelect = {
  id: true,
  name: true,
  email: true,
  createdAt: true,
  updatedAt: true
};

export const usersService = {
  async create(payload: CreateUserBody) {
    const password = await hashPassword(payload.password);
    return prisma.user.create({
      data: {
        name: payload.name,
        email: payload.email,
        password
      },
      select: userSelect
    });
  },

  async findMany(skip: number, take: number) {
    const [items, total] = await Promise.all([
      prisma.user.findMany({
        skip,
        take,
        orderBy: {
          createdAt: "desc"
        },
        select: userSelect
      }),
      prisma.user.count()
    ]);

    return { items, total };
  },

  async findById(id: string) {
    return prisma.user.findUnique({
      where: { id },
      select: userSelect
    });
  },

  async update(id: string, payload: UpdateUserBody) {
    const data: { name?: string; email?: string; password?: string } = {};

    if (payload.name) data.name = payload.name;
    if (payload.email) data.email = payload.email;
    if (payload.password) data.password = await hashPassword(payload.password);

    return prisma.user.update({
      where: { id },
      data,
      select: userSelect
    });
  },

  async remove(id: string) {
    return prisma.user.delete({
      where: { id },
      select: userSelect
    });
  }
};
