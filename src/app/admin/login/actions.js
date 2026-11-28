"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { getAuthSecret, hashPassword, signJWT } from "@/lib/auth.js";
import { clearAdminSessionCookie, setAdminSessionCookie } from "@/lib/adminSession.js";

export async function login(formData) {
  const username = formData.get("email")?.toString().trim();
  const password = formData.get("password")?.toString();

  if (!username || !password) {
    return { error: "Username and password are required." };
  }

  const secret = getAuthSecret();
  const correctUsername = process.env.ADMIN_USERNAME;
  const correctHash = process.env.ADMIN_PASSWORD_HASH;

  if (!secret || !correctUsername || !correctHash) {
    return { error: "Admin authentication is not configured." };
  }

  const inputHash = await hashPassword(password, secret);

  if (username !== correctUsername || inputHash !== correctHash) {
    return { error: "Invalid username or password." };
  }

  const token = await signJWT({ role: "admin" }, secret);
  await setAdminSessionCookie(token);

  revalidatePath("/admin", "layout");
  redirect("/admin");
}

export async function logout() {
  await clearAdminSessionCookie();
  revalidatePath("/admin", "layout");
  redirect("/admin/login");
}
