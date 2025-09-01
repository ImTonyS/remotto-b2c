import { createClient } from "@supabase/supabase-js";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export const auth = {
  signInWithMagicLink: async (email) => {
    const { data, error } = await supabase.auth.signInWithOtp({
      email,
      options: {
        emailRedirectTo: process.env.NEXT_PUBLIC_REDIRECT_URL || `${window.location.origin}/auth/callback`,
      },
    });

    return { data, error };
  },

  signInWithGoogle: async () => {
    const { data, error } = await supabase.auth.signInWithOAuth({
      provider: "google",
      options: {
        redirectTo: process.env.NEXT_PUBLIC_REDIRECT_URL || `${window.location.origin}/auth/callback`,
      },
    });

    return { data, error };
  },

  getSession: async () => {
    const {
      data: { session },
    } = await supabase.auth.getSession();
    return session;
  },

  getUser: async () => {
    const {
      data: { user },
    } = await supabase.auth.getUser();
    return user;
  },

  signOut: async () => {
    const { error } = await supabase.auth.signOut();
    if (error) throw error;
  },

  onAuthStateChange: (callback) => {
    supabase.auth.onAuthStateChange(callback);
  },
};

export const db = {
  from: (table) => supabase.from(table),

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
