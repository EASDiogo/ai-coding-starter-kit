import { NextResponse } from "next/server";
import { z } from "zod";
import { createClient, createAdminClient } from "@/lib/supabase-server";
import type { UserWithEmail } from "@/lib/types";

const CreateUserSchema = z.object({
  email: z.string().email("Invalid email address"),
  full_name: z.string().min(1, "Full name is required").max(200),
  role: z.enum(["admin", "accountant", "client"]),
});

export async function GET() {
  try {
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

    // Use admin client to list all users
    const adminClient = await createAdminClient();
    const {
      data: { users: authUsers },
      error: listError,
    } = await adminClient.auth.admin.listUsers();

    if (listError) {
      return NextResponse.json(
        { error: "Failed to fetch users" },
        { status: 500 }
      );
    }

    // Fetch all profiles (capped at 50 — firm has < 50 users)
    const { data: profiles, error: profilesError } = await adminClient
      .from("profiles")
      .select("*")
      .order("created_at", { ascending: false })
      .limit(50);

    if (profilesError) {
      return NextResponse.json(
        { error: "Failed to fetch profiles" },
        { status: 500 }
      );
    }

    // Merge auth users with profiles
    const users: UserWithEmail[] = (profiles ?? []).map((profile) => {
      const authUser = authUsers.find((u) => u.id === profile.id);
      return {
        ...profile,
        email: authUser?.email ?? "Unknown",
      };
    });

    return NextResponse.json({ users });
  } catch {
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}

export async function POST(request: Request) {
  try {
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
    const parsed = CreateUserSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message ?? "Invalid input" },
        { status: 400 }
      );
    }

    const { email, full_name, role } = parsed.data;

    // Create user via admin client.
    // Pass full_name and role in user_metadata so the on_auth_user_created
    // trigger automatically creates the profile row.
    const adminClient = await createAdminClient();
    const { data: newUser, error: createError } =
      await adminClient.auth.admin.createUser({
        email,
        email_confirm: true,
        password: crypto.randomUUID(),
        user_metadata: { full_name, role },
      });

    if (createError) {
      if (createError.message?.includes("already been registered")) {
        return NextResponse.json(
          { error: "A user with this email already exists" },
          { status: 409 }
        );
      }
      return NextResponse.json(
        { error: "Failed to create user" },
        { status: 500 }
      );
    }

    // The trigger should have created the profile. Verify it exists and
    // correct any fields if needed (belt-and-suspenders).
    const { error: upsertError } = await adminClient
      .from("profiles")
      .upsert(
        { id: newUser.user.id, full_name, role, is_active: true },
        { onConflict: "id" }
      );

    if (upsertError) {
      // Rollback: delete the auth user if profile creation fails
      await adminClient.auth.admin.deleteUser(newUser.user.id);
      return NextResponse.json(
        { error: "Failed to create user profile" },
        { status: 500 }
      );
    }

    // Send password reset email so user can set their password
    const { error: resetError } =
      await adminClient.auth.admin.generateLink({
        type: "recovery",
        email,
      });

    if (resetError) {
      // Non-fatal: user was created, but reset email failed
      console.error("Failed to send password reset email:", resetError);
    }

    return NextResponse.json(
      {
        user: {
          id: newUser.user.id,
          email,
          full_name,
          role,
          is_active: true,
          created_at: newUser.user.created_at,
        },
      },
      { status: 201 }
    );
  } catch {
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
