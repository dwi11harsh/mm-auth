"use server";

import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { cookies } from "next/headers";
import { NextResponse } from "next/server";

const prisma = new PrismaClient();

const JWT_SECRET = process.env.JWT_SECRET || "your_jwt_secret";

const LoginAction = async (client_id: string, password: string) => {
  // Find the user by its client_id
  const user = await prisma.users.findFirst({
    where: { client_id: client_id },
  });

  // If user does not exist, return a 404
  if (!user) {
    return { error: "User not found", status: 404 };
  }

  // If user exists, check if the password is correct
  const isPasswordValid = await bcrypt.compare(password, user.hashed_password);

  // If the password is incorrect, handle the error appropriately
  if (!isPasswordValid) {
    return { error: "Invalid credentials", status: 401 };
  }

  // If the password is correct, set the cookie and create it using jwt
  const token = jwt.sign(
    { client_id: user.client_id, is_admin: user.is_admin },
    JWT_SECRET,
    {
      expiresIn: "24h",
    }
  );

  cookies().set("__session_token", token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    maxAge: 60 * 60 * 24,
  });

  return NextResponse.redirect(new URL("/dashboard"));
};

export default LoginAction;
