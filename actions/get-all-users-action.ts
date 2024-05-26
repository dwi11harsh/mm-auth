"use server";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

const getAllUsersAction = async () => {
  try {
    const users = await prisma.users.findMany();
    return { status: 200, data: users };
  } catch (error) {
    console.error("Error fetching users:", error);
    return { status: 500, data: [] };
  }
};

export default getAllUsersAction;
