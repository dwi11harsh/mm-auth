"use server";

import { PrismaClient } from "@prisma/client";
import { z } from "zod";

const prisma = new PrismaClient();

const blockUserSchema = z.object({
  userId: z.number(),
  block: z.boolean(),
});

const BlockUserAction = async (userId: number, block: boolean) => {
  try {
    blockUserSchema.parse({ userId, block });

    const updatedUser = await prisma.users.update({
      where: { id: userId },
      data: { is_blocked: block },
    });

    return {
      status: 200,
      data: updatedUser,
    };
  } catch (error) {
    console.error("Error blocking/unblocking user:", error);
    return {
      status: 500,
      message: "Internal Server Error",
    };
  }
};

export default BlockUserAction;
