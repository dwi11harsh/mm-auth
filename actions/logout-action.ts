"use server";
import { cookies } from "next/headers";

const LogoutAction = async () => {
  console.log("logout acion envoked");
  cookies().delete("__session_token");
  return { status: 200, message: "Logged out successfully" };
};

export default LogoutAction;
