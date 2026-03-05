import bcrypt from "bcrypt";

const SALT_ROUNDS = 10;

export const hashPassword = async (plainPassword: string) => bcrypt.hash(plainPassword, SALT_ROUNDS);

export const comparePassword = async (plainPassword: string, hash: string) =>
  bcrypt.compare(plainPassword, hash);
