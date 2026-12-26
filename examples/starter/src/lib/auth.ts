import { SignJWT, jwtVerify } from "jose";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";

const key = () => new TextEncoder().encode(process.env.SESSION_SECRET!);

export async function createSession(adminId: string) {
  const token = await new SignJWT({ adminId })
    .setProtectedHeader({ alg: "HS256" })
    .setExpirationTime("7d")
    .sign(key());

  (await cookies()).set("session", token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
  });
}

export async function requireAdmin() {
  const token = (await cookies()).get("session")?.value ?? "";
  const session = await jwtVerify(token, key()).catch(() => null);

  if (!session) redirect("/login");
}
