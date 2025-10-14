import { createClient } from "@supabase/supabase-js";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

// Only create client if environment variables are available
export const supabase =
  supabaseUrl && supabaseAnonKey
    ? createClient(supabaseUrl, supabaseAnonKey)
    : null;

export const auth = {
  signInWithMagicLink: async (email) => {
    if (!supabase) {
      throw new Error(
        "Supabase client not initialized. Please check your environment variables."
      );
    }

    const redirectUrl =
      process.env.NEXT_PUBLIC_REDIRECT_URL ||
      (typeof window !== "undefined"
        ? `${window.location.origin}/auth/callback`
        : "");

    const { data, error } = await supabase.auth.signInWithOtp({
      email,
      options: {
        emailRedirectTo: redirectUrl,
      },
    });

    return { data, error };
  },

  signInWithGoogle: async () => {
    if (!supabase) {
      throw new Error(
        "Supabase client not initialized. Please check your environment variables."
      );
    }

    const redirectUrl =
      process.env.NEXT_PUBLIC_REDIRECT_URL ||
      (typeof window !== "undefined"
        ? `${window.location.origin}/auth/callback`
        : "");

    const { data, error } = await supabase.auth.signInWithOAuth({
      provider: "google",
      options: {
        redirectTo: redirectUrl,
      },
    });

    return { data, error };
  },

  getSession: async () => {
    if (!supabase) {
      throw new Error(
        "Supabase client not initialized. Please check your environment variables."
      );
    }
    const {
      data: { session },
    } = await supabase.auth.getSession();
    return session;
  },

  getUser: async () => {
    if (!supabase) {
      throw new Error(
        "Supabase client not initialized. Please check your environment variables."
      );
    }
    const {
      data: { user },
    } = await supabase.auth.getUser();
    return user;
  },

  signOut: async () => {
    if (!supabase) {
      throw new Error(
        "Supabase client not initialized. Please check your environment variables."
      );
    }
    const { error } = await supabase.auth.signOut();
    if (error) throw error;
  },

  onAuthStateChange: (callback) => {
    if (!supabase) {
      throw new Error(
        "Supabase client not initialized. Please check your environment variables."
      );
    }
    supabase.auth.onAuthStateChange(callback);
  },
};

export const db = {
  from: (table) => {
    if (!supabase) {
      throw new Error(
        "Supabase client not initialized. Please check your environment variables."
      );
    }
    return supabase.from(table);
  },

  upsertProfile: async (user, profileData) => {
    const { data, error } = await supabase.from("profiles").upsert({
      id: user.id,
      ...profileData,
      updated_at: new Date().toISOString(),
    });
    return { data, error };
  },

  // Obtener perfil de usuario
  getUserProfile: async (userId) => {
    const { data, error } = await supabase
      .from("profiles")
      .select("*")
      .eq("id", userId)
      .single();
    return { data, error };
  },

  // CVs subidos
  getUserResumes: async (userId) => {
    const { data, error } = await supabase
      .from("resumes")
      .select("*")
      .eq("user_id", userId)
      .order("created_at", { ascending: false });
    return { data, error };
  },

  // Guardar CV
  saveResume: async (userId, resumeData) => {
    const { data, error } = await supabase.from("resumes").insert({
      user_id: userId,
      ...resumeData,
    });
    return { data, error };
  },
};

// Funciones para Storage
export const storage = {
  uploadCV: async (file, userId) => {
    const fileName = `${userId}/${Date.now()}_${file.name}`;
    const { data, error } = await supabase.storage
      .from("cvs")
      .upload(fileName, file);
    return { data, error };
  },

  getCV: async (filePath) => {
    const { data } = supabase.storage.from("cvs").getPublicUrl(filePath);
    return data.publicUrl;
  },

  deleteCV: async (filePath) => {
    const { data, error } = await supabase.storage
      .from("cvs")
      .remove([filePath]);
    return { data, error };
  },
};
