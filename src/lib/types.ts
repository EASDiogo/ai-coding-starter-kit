export type UserRole = "admin" | "accountant" | "client";

export interface Profile {
  id: string;
  full_name: string;
  role: UserRole;
  is_active: boolean;
  created_at: string;
}

export interface UserWithEmail extends Profile {
  email: string;
}
