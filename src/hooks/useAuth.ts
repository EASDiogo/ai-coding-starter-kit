"use client";

import { useEffect, useState } from "react";
import { createClient } from "@/lib/supabase";
import type { Profile, UserRole } from "@/lib/types";
import type { User } from "@supabase/supabase-js";

interface AuthState {
  user: User | null;
  profile: Profile | null;
  role: UserRole | null;
  loading: boolean;
}

export function useAuth(): AuthState {
  const [state, setState] = useState<AuthState>({
    user: null,
    profile: null,
    role: null,
    loading: true,
  });

  useEffect(() => {
    const supabase = createClient();

    async function getUser() {
      try {
        const {
          data: { user },
        } = await supabase.auth.getUser();

        if (!user) {
          setState({ user: null, profile: null, role: null, loading: false });
          return;
        }

        const { data: profile } = await supabase
          .from("profiles")
          .select("*")
          .eq("id", user.id)
          .single();

        setState({
          user,
          profile: profile as Profile | null,
          role: (profile?.role as UserRole) ?? null,
          loading: false,
        });
      } catch {
        setState({ user: null, profile: null, role: null, loading: false });
      }
    }

    getUser();

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      if (!session?.user) {
        setState({ user: null, profile: null, role: null, loading: false });
      } else {
        // Re-fetch profile on auth change
        getUser();
      }
    });

    return () => subscription.unsubscribe();
  }, []);

  return state;
}
