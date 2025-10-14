import { createServerClient } from "@supabase/ssr";
import { NextResponse } from "next/server";
import { cookies } from "next/headers";

export async function GET(request) {
  const requestUrl = new URL(request.url);
  const code = requestUrl.searchParams.get("code");
  const next = requestUrl.searchParams.get("next") ?? "/dashboard";
  const error = requestUrl.searchParams.get("error");
  const errorDescription = requestUrl.searchParams.get("error_description");

  // Log para debugging
  console.log("Auth callback received:", { code, error, errorDescription });

  if (error) {
    console.error("OAuth error:", error, errorDescription);
    return NextResponse.redirect(
      new URL(`/?error=${error}&error_description=${errorDescription}`, request.url)
    );
  }

  if (code) {
    const cookieStore = await cookies();
    const supabase = createServerClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL,
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY,
      {
        cookies: {
          getAll() {
            return cookieStore.getAll();
          },
          setAll(cookiesToSet) {
            try {
              cookiesToSet.forEach(({ name, value, options }) =>
                cookieStore.set(name, value, options)
              );
            } catch (error) {
              console.error("Cookie setting error:", error);
              // The `setAll` method was called from a Server Component.
              // This can be ignored if you have middleware refreshing
              // user sessions.
            }
          },
        },
      }
    );

    try {
      const { data, error: sessionError } = await supabase.auth.exchangeCodeForSession(code);
      
      if (sessionError) {
        console.error("Session exchange error:", sessionError);
        return NextResponse.redirect(
          new URL(`/?error=session_error&message=${sessionError.message}`, request.url)
        );
      }

      if (data?.session) {
        console.log("Session created successfully");
        return NextResponse.redirect(new URL(next, request.url));
      }
    } catch (err) {
      console.error("Unexpected error during auth:", err);
      return NextResponse.redirect(
        new URL(`/?error=unexpected_error&message=${err.message}`, request.url)
      );
    }
  }

  // Return the user to an error page with error details
  return NextResponse.redirect(
    new URL("/?error=auth_callback_error&message=No code provided", request.url)
  );
}
