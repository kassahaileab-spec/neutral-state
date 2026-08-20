import { NextResponse } from "next/server";
import { z } from "zod";
import { createClient } from "@/lib/supabase/server";
import { hasSupabase } from "@/lib/env";

const newsletterSchema = z.object({
  email: z.string().email("Please enter a valid email address"),
});

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const parsed = newsletterSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message ?? "Invalid email" },
        { status: 400 }
      );
    }

    const email = parsed.data.email.toLowerCase();

    if (hasSupabase) {
      const supabase = await createClient();
      if (supabase) {
        const { error } = await supabase
          .from("newsletter_subscribers")
          .upsert({ email }, { onConflict: "email" });
        if (error && error.code !== "23505") {
          console.error("[newsletter] insert failed", error);
        }
      }
    }

    return NextResponse.json({ ok: true, message: "Subscribed. Welcome to the neutral state." });
  } catch {
    return NextResponse.json({ error: "Something went wrong" }, { status: 500 });
  }
}