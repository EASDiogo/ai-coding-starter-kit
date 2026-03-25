import { NextResponse } from "next/server";
import { z } from "zod";
import { createClient, createAdminClient } from "@/lib/supabase-server";

const PatchUserSchema = z.object({
  is_active: z.boolean(),
});

const UserActionSchema = z.object({
  action: z.enum(["reset-password"]),
});

export async function PATCH(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id: targetUserId } = await params;
    const supabase = await createClient();

    // Verify the requester is an admin
    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { data: requesterProfile } = await supabase
      .from("profiles")
      .select("role")
      .eq("id", user.id)
      .single();

    if (!requesterProfile || requesterProfile.role !== "admin") {
      return NextResponse.json({ error: "Forbidden" }, { status: 403 });
    }

    // Admin cannot deactivate themselves
    if (targetUserId === user.id) {
      return NextResponse.json(
        { error: "You cannot deactivate your own account" },
        { status: 400 }
      );
    }

    const body = await request.json();
    const parsed = PatchUserSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message ?? "Invalid input" },
        { status: 400 }
      );
    }

    const { is_active } = parsed.data;

    // Use admin client for cross-user profile writes (bypasses RLS)
    const adminClient = await createAdminClient();
    const { error: updateError } = await adminClient
      .from("profiles")
      .update({ is_active })
      .eq("id", targetUserId);

    if (updateError) {
      return NextResponse.json(
        { error: "Failed to update user status" },
        { status: 500 }
      );
    }

    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}

export async function POST(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id: targetUserId } = await params;
    const supabase = await createClient();

    // Verify the requester is an admin
    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { data: requesterProfile } = await supabase
      .from("profiles")
      .select("role")
      .eq("id", user.id)
      .single();

    if (!requesterProfile || requesterProfile.role !== "admin") {
      return NextResponse.json({ error: "Forbidden" }, { status: 403 });
    }

    const body = await request.json();
    const parsed = UserActionSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message ?? "Invalid action" },
        { status: 400 }
      );
    }

    const { action } = parsed.data;

    if (action === "reset-password") {
      // Get the target user's email
      const adminClient = await createAdminClient();
      const { data: targetUser, error: getUserError } =
        await adminClient.auth.admin.getUserById(targetUserId);

      if (getUserError || !targetUser?.user?.email) {
        return NextResponse.json(
          { error: "User not found" },
          { status: 404 }
        );
      }

      const { error: resetError } =
        await adminClient.auth.admin.generateLink({
          type: "recovery",
          email: targetUser.user.email,
        });

      if (resetError) {
        return NextResponse.json(
          { error: "Failed to send password reset email" },
          { status: 500 }
        );
      }

      return NextResponse.json({ success: true });
    }

    return NextResponse.json({ error: "Invalid action" }, { status: 400 });
  } catch {
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
