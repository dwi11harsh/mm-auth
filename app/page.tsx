"use client";
import { useState } from "react";
import { loginSchema } from "@/zod/login-schema";
import LoginAction from "@/actions/login-action";
import { redirect } from "next/navigation";

const HomePage = () => {
  const [clientID, setClientID] = useState<string>("");
  const [password, setPassword] = useState<string>("");
  const [errors, setErrors] = useState<{
    email?: string;
    password?: string;
    errorMessage?: number;
  }>({});

  const handleLoginFormSubmit = async (event: React.FormEvent) => {
    event.preventDefault();

    const formData = {
      email: clientID,
      password: password,
    };

    const result = loginSchema.safeParse(formData);
    if (!result.success) {
      const fieldErrors = result.error.flatten().fieldErrors;
      setErrors({
        email: fieldErrors.email ? fieldErrors.email[0] : undefined,
        password: fieldErrors.password ? fieldErrors.password[0] : undefined,
      });
    } else {
      console.log("Form data is valid:", formData);

      try {
        console.log("before response");
        const response = await LoginAction(clientID, password);
        console.log("response: ", response);
        if (response.status === 200) {
          window.location.reload();
        } else {
          window.location.reload();
          setErrors({ errorMessage: response.status });
        }
      } catch (error) {
        window.location.reload();
        console.error("Login failed:", error);
      }
    }
  };

  return (
    <main className="flex h-full flex-col items-center justify-center">
      <div className="flex h-screen w-full items-center justify-center">
        <div className="w-1/3 p-8 space-y-4 rounded-lg bg-sky-900 shadow-lg dark:bg-sky-900">
          <div className="text-center">
            <h1 className="text-3xl font-bold text-gray-50">Admin Dashboard</h1>
            <p className="text-gray-400 dark:text-gray-400">
              Sign in to your account
            </p>
          </div>
          <form className="space-y-4" onSubmit={handleLoginFormSubmit}>
            <div>
              <label className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 text-gray-50">
                Email
              </label>
              <input
                className="flex h-10 w-full rounded-md border border-input px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 bg-sky-950 text-gray-50 placeholder:text-gray-400 focus:ring-gray-500 focus:border-gray-500"
                id="email"
                placeholder="example@email.com"
                required
                value={clientID}
                onChange={(e) => setClientID(e.target.value)}
              />
              {errors.email && (
                <p className="text-red-500 text-xs">{errors.email}</p>
              )}
            </div>
            <div className="">
              <label className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 text-gray-50">
                Password
              </label>
              <input
                className="flex h-10 w-full rounded-md border border-input px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 bg-sky-950 text-gray-50 placeholder:text-gray-400 focus:ring-gray-500 focus:border-gray-500"
                id="password"
                required
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
              {errors.password && (
                <p className="text-red-500 text-xs p-2">{errors.password}</p>
              )}
            </div>
            <button
              className="inline-flex items-center justify-center whitespace-nowrap rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 h-10 px-4 py-2 w-full bg-gray-500 hover:bg-gray-600 text-gray-50"
              type="submit"
            >
              Sign in
            </button>
          </form>
        </div>
      </div>
    </main>
  );
};

export default HomePage;
