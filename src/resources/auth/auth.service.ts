import { FastifyInstance } from "fastify";
import { comparePassword, hashPassword } from "../../common/helpers/hash";
import { prisma } from "../../common/prisma";
import { LoginBody, RegisterBody } from "./auth.schema";

export const authService = {
  async register(payload: RegisterBody) {
    const password = await hashPassword(payload.password);
    return prisma.user.create({
      data: {
        name: payload.name,
        email: payload.email,
        password
      },
      select: {
        id: true,
        name: true,
        email: true,
        createdAt: true,
        updatedAt: true
      }
    });
  },

  async login(app: FastifyInstance, payload: LoginBody) {
    const user = await prisma.user.findUnique({
      where: { email: payload.email }
    });

    if (!user) {
      return null;
    }

    const validPassword = await comparePassword(payload.password, user.password);
    if (!validPassword) {
      return null;
    }

    const token = await app.jwt.sign({
      sub: user.id,
      email: user.email
    });

    return {
      token,
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        createdAt: user.createdAt,
        updatedAt: user.updatedAt
      }
    };
  }
};
