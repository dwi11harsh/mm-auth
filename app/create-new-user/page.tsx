"use client";
import { useState } from "react";
import { z } from "zod";
import { createNewUserSchema as userSchema } from "@/zod/create-new-user-schema";
import CreateNewUserAction from "@/actions/create-new-user-action";
import { NewUserFormInput } from "@/types/new-user-form-input-types";

const CreateNewUserPage = () => {
  const [formData, setFormData] = useState<NewUserFormInput>({
    name: "",
    client_id: "",
    password: "",
    is_admin: false,
  });

  const [errors, setErrors] = useState<{ [key: string]: string }>({});

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value, type, checked } = e.target;
    setFormData({
      ...formData,
      [name]: type === "checkbox" ? checked : value,
    });
  };

  const nextStep = async () => {
    try {
      userSchema.parse(formData);
      console.log("Form data is valid", formData);
      const response = await CreateNewUserAction(formData);
      console.log("response from server: ", response);
    } catch (error) {
      if (error instanceof z.ZodError) {
        const formattedErrors: { [key: string]: string } = {};
        error.errors.forEach((err) => {
          if (err.path.length > 0) {
            formattedErrors[err.path[0] as string] = err.message;
          }
        });
        setErrors(formattedErrors);
      }
    }
  };
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    nextStep();
  };

  return (
    <main className="flex h-full flex-col items-center justify-center p-24 bg-gray-950 px-4 dark:bg-gray-950">
      <div className="flex h-screen w-full items-center justify-center">
        <div className="w-full max-w-md space-y-4 rounded-lg bg-gray-900 p-6 shadow-lg dark:bg-gray-800">
          <div className="text-center">
            <h1 className="text-3xl font-bold text-gray-50">Create New User</h1>
          </div>
          <form className="space-y-4" onSubmit={handleSubmit}>
            <div>
              <label className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 text-gray-50">
                Name
              </label>
              <input
                className="flex h-10 w-full rounded-md border border-input px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 bg-gray-800 text-gray-50 placeholder:text-gray-400 focus:ring-gray-500 focus:border-gray-500"
                id="name"
                name="name"
                value={formData.name || ""}
                onChange={handleChange}
                placeholder="Name"
              />
              {errors.name && <p className="text-red-500">{errors.name}</p>}
            </div>
            <div>
              <label className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 text-gray-50">
                Client ID
              </label>
              <input
                className="flex h-10 w-full rounded-md border border-input px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 bg-gray-800 text-gray-50 placeholder:text-gray-400 focus:ring-gray-500 focus:border-gray-500"
                id="client_id"
                name="client_id"
                value={formData.client_id}
                onChange={handleChange}
                placeholder="name@company.com"
                required
                type="email"
              />
              {errors.client_id && (
                <p className="text-red-500">{errors.client_id}</p>
              )}
            </div>
            <div>
              <label className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 text-gray-50">
                Password
              </label>
              <input
                className="flex h-10 w-full rounded-md border border-input px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 bg-gray-800 text-gray-50 placeholder:text-gray-400 focus:ring-gray-500 focus:border-gray-500"
                id="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                placeholder="Password"
                required
                type="password"
              />
              {errors.hashed_password && (
                <p className="text-red-500">{errors.hashed_password}</p>
              )}
            </div>

            <div className="flex items-center">
              <input
                type="checkbox"
                id="is_admin"
                name="is_admin"
                checked={formData.is_admin}
                onChange={handleChange}
                className="h-4 w-4 text-blue-600 bg-gray-800 border-gray-300 rounded focus:ring-blue-500 focus:border-blue-500"
              />
              <label
                htmlFor="is_admin"
                className="ml-2 block text-sm font-medium text-gray-50"
              >
                Is Admin
              </label>
            </div>

            <button
              type="submit"
              className="inline-flex items-center justify-center whitespace-nowrap rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 h-10 px-4 py-2 w-full bg-gray-500 hover:bg-gray-600 text-gray-50"
            >
              Create User
            </button>
          </form>
        </div>
      </div>
    </main>
  );
};
export default CreateNewUserPage;
