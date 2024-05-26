"use server";

import { PrismaClient } from "@prisma/client";
import { z } from "zod";

const prisma = new PrismaClient();

const deleteUserSchema = z.object({
  userId: z.number(),
});

const DeleteUserAction = async (userId: number) => {
  try {
    deleteUserSchema.parse({ userId });

    await prisma.users.delete({
      where: { id: userId },
    });

    return {
      status: 200,
      message: "User deleted successfully",
    };
  } catch (error) {
    console.error("Error deleting user:", error);
    return {
      status: 500,
      message: "Internal Server Error",
    };
  }
};

export default DeleteUserAction;
