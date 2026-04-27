import { NextResponse } from "next/server";
import { createServerClient } from "@supabase/ssr";

export async function updateSession(request) {
  let supabaseResponse = NextResponse.next({
    request,
  });

  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY,
    {
      cookies: {
        getAll() {
          return request.cookies.getAll();
        },

        setAll(cookiesToSet) {
          cookiesToSet.forEach(({ name, value }) => {
            request.cookies.set(name, value);
          });

          supabaseResponse = NextResponse.next({
            request,
          });

          cookiesToSet.forEach(({ name, value, options }) => {
            supabaseResponse.cookies.set(name, value, options);
          });
        },
      },
    }
  );

  let user = null;

  try {
    const userResult = await supabase.auth.getUser();
    user = userResult.data.user;

    if (userResult.error) {
      console.error("Proxy getUser failed:", userResult.error.message);
    }
  } catch (error) {
    console.error("Proxy getUser threw:", error.message);
  }

  if (!user) {
    try {
      const sessionResult = await supabase.auth.getSession();
      user = sessionResult.data.session?.user || null;

      if (sessionResult.error) {
        console.error("Proxy getSession failed:", sessionResult.error.message);
      }
    } catch (error) {
      console.error("Proxy getSession threw:", error.message);
    }
  }

  return {
    supabaseResponse,
    user,
  };
}
