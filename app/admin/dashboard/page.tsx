import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { createHash, timingSafeEqual } from "crypto";
import { DashboardClient } from "@/components/admin/DashboardClient";

export const dynamic = "force-dynamic";

export default function AdminDashboardPage() {
  const token = cookies().get("admin_session")?.value;
  const password = process.env.ADMIN_PASSWORD;
  const expected = password ? createHash("sha256").update(password).digest() : null;

  if (!token || !expected) {
    redirect("/admin");
  }

  const tokenBuffer = Buffer.from(token, "hex");

  if (tokenBuffer.length !== expected.length || !timingSafeEqual(tokenBuffer, expected)) {
    redirect("/admin");
  }

  return <DashboardClient />;
}
