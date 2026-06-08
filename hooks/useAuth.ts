"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";
import type { User } from "@supabase/supabase-js";

export type UserProfile = {
  user: User;
  nombre: string;
  rol: "vendedor" | "gerente";
  iniciales: string;
};

function buildProfile(user: User): UserProfile {
  const meta = user.user_metadata ?? {};
  const nombre = meta.nombre ?? user.email?.split("@")[0] ?? "Usuario";
  const rol: "vendedor" | "gerente" = meta.rol ?? "vendedor";
  const palabras = nombre.trim().split(" ");
  const iniciales = palabras.length >= 2
    ? palabras[0][0] + palabras[1][0]
    : palabras[0].slice(0, 2);
  return { user, nombre, rol, iniciales: iniciales.toUpperCase() };
}

export function useAuth() {
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Sesión actual
    supabase.auth.getSession().then(({ data: { session } }) => {
      setProfile(session?.user ? buildProfile(session.user) : null);
      setLoading(false);
    });

    // Escuchar cambios
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setProfile(session?.user ? buildProfile(session.user) : null);
    });

    return () => subscription.unsubscribe();
  }, []);

  async function signIn(email: string, password: string) {
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    return error;
  }

  async function signOut() {
    await supabase.auth.signOut();
  }

  return { profile, loading, signIn, signOut };
}
