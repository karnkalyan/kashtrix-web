import { NextResponse } from "next/server";
import { z } from "zod";
import {
  ADMIN_SESSION_COOKIE,
  changeAdminPassword,
  createSessionToken,
  getCurrentAdminSession,
} from "@/lib/adminAuth";

const changePasswordSchema = z
  .object({
    currentPassword: z.string().min(1, "Current password is required."),
    newPassword: z
      .string()
      .min(8, "New password must be at least 8 characters long.")
      .regex(/[A-Z]/, "New password must include at least one uppercase letter.")
      .regex(/[a-z]/, "New password must include at least one lowercase letter.")
      .regex(/[0-9]/, "New password must include at least one number."),
    confirmPassword: z.string().min(1, "Please confirm your new password."),
  })
  .refine((data) => data.newPassword === data.confirmPassword, {
    message: "New password and confirm password do not match.",
    path: ["confirmPassword"],
  });

export async function POST(req: Request) {
  try {
    const admin = await getCurrentAdminSession();
    if (!admin) {
      return NextResponse.json(
        { error: "Unauthorized. Please sign in to the Admin Portal first." },
        { status: 401 }
      );
    }

    const body = await req.json();
    const parsed = changePasswordSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || "Invalid password input." },
        { status: 400 }
      );
    }

    const result = await changeAdminPassword(
      admin.email,
      parsed.data.currentPassword,
      parsed.data.newPassword
    );

    if (!result.ok) {
      return NextResponse.json(
        { error: result.error || "Failed to update password." },
        { status: 400 }
      );
    }

    // Issue a fresh session cookie after password rotation
    const freshToken = createSessionToken(admin.email, admin.role);
    const response = NextResponse.json({
      success: true,
      message: "Admin password updated successfully.",
      passwordUpdatedAt: result.passwordUpdatedAt,
      storageMode: result.storageMode,
    });

    response.cookies.set(ADMIN_SESSION_COOKIE, freshToken, {
      httpOnly: true,
      sameSite: "lax",
      secure: process.env.NODE_ENV === "production",
      path: "/",
      maxAge: 60 * 60 * 24 * 7,
    });

    return response;
  } catch (error) {
    console.error("Change password error:", error);
    return NextResponse.json(
      { error: "An unexpected error occurred while changing the password." },
      { status: 500 }
    );
  }
}
