// This file contains the request to the api and zod form validation
import { z } from "zod";

const loginFormSchema = z.object({
  email: z
  .email()
  .trim()
  .min(1, "Email is required")
  .pipe(z.email("Invalid email address")),
  password: z
    .string()
    .min(8, "Password Too Short")
    // .max(30, "Password Too long")
    // .regex(/[a-z]/, "Password must include atleast one lowercase letter")
    // .regex(/[0-9]/, "Password must contain atleast a number")
    // .regex(/[A-Z]/, "Password must contain atleast a uppercase letter")
    // .regex(/[^A-Za-z0-9]/, "Password must contain atleast a special character"),
});

const registerFormSchema = z
  .object({
    name: z.string().trim().min(1, "Name is required"),
    email: z
      .string()
      .trim()
      .min(1, "Email is required")
      .pipe(z.email("Invalid email")),
    password: z
      .string()
      .min(8, "Password Too Short"),
      // .max(30, "Password Too long")
      // .regex(/[a-z]/, "Password must include atleast one lowercase letter")
      // .regex(/[0-9]/, "Password must contain atleast a number")
      // .regex(/[A-Z]/, "Password must contain atleast a uppercase letter")
      // .regex(/[^A-Za-z0-9]/,"Password must contain atleast a special character"),
    confirmPassword: z.string().min(1, "Please confirm your password"),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords didn't matched",
    path: ["confirmPassword"],
  });

export async function HandleLogin({
  email,
  password,
}: {
  email: FormDataEntryValue | null;
  password: FormDataEntryValue | null;
}) {
  const parsedData = loginFormSchema.safeParse({ email, password });

  if (!parsedData.success) {
    return {
      success: false,
      error: parsedData.error,
    };
  }

  const response = await fetch(`api/auth/login`, {
    method: "POST",
    headers: {
      "Content-type": "application/json",
    },
    body: JSON.stringify({
      email: email,
      password: password,
    }),
  });
  const data = await response.json();
  console.log("THE DATA FROM auth.ts is :", data);

  if (!response.ok) {
    console.log("Failed to login ...");
    return;
  }
  return data;
}

// Registration handling function sending request to the backend//
export async function HandleRegistration({
  name,
  email,
  password,
  confirmPassword,
}: {
  name: FormDataEntryValue | null;
  email: FormDataEntryValue | null;
  password: FormDataEntryValue | null;
  confirmPassword: FormDataEntryValue | null;
}) {
  const parsedData = registerFormSchema.safeParse({name, email, password, confirmPassword });
  if(!parsedData.success){
    return {
      success:false,
      error: parsedData.error
    }
  }

  const response = await fetch(`${process.env.API_URL}/auth/register`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      name: name,
      email: email,
      password: password,
      confirmPassword: confirmPassword
    }),
  });

  const data = await response.json();

  if (!response.ok) {
    console.log(data.message);
    return;
  }

  console.log("THE Data From server action auth.ts is :", data);
  return data;
}
