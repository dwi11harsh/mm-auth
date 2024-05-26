"use server";
import { NewUserFormInput } from "@/types/new-user-form-input-types";
import { createNewUserSchema } from "@/zod/create-new-user-schema";
import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

// Initialize Prisma client
const prisma = new PrismaClient();
const saltRounds = 10;

const CreateNewUserAction = async (formData: NewUserFormInput) => {
  console.log("formdata: ", formData);
  try {
    createNewUserSchema.parse(formData);

    const salt = await bcrypt.genSalt(saltRounds);

    const hashed_password = await bcrypt.hash(formData.password, salt);

    // Create the new user in the database
    const newUser = await prisma.users.create({
      data: {
        name: formData.name,
        client_id: formData.client_id,
        hashed_password: hashed_password,
        salt: salt,
        is_admin: formData.is_admin,
        is_blocked: false,
      },
    });

    console.log("new user created successfully", {
      newUser,
    });

    return newUser;
  } catch (error) {
    throw error;
  }
};

export default CreateNewUserAction;
