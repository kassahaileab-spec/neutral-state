import { NextResponse } from "next/server";
import { headers } from "next/headers";
import Stripe from "stripe";
import { getStripe } from "@/lib/stripe";
import { env } from "@/lib/env";
import { createClient } from "@/lib/supabase/server";
import { hasSupabase } from "@/lib/env";

export async function POST(request: Request) {
  const stripe = getStripe();
  if (!stripe) {
    return NextResponse.json({ received: true });
  }

  const body = await request.text();
  const signature = (await headers()).get("stripe-signature");

  if (!signature || !env.stripeWebhookSecret) {
    return NextResponse.json({ error: "Missing signature" }, { status: 400 });
  }

  let event: Stripe.Event;
  try {
    event = stripe.webhooks.constructEvent(body, signature, env.stripeWebhookSecret);
  } catch (err) {
    console.error("[stripe/webhook] signature verification failed", err);
    return NextResponse.json({ error: "Invalid signature" }, { status: 400 });
  }

  if (event.type === "checkout.session.completed") {
    const session = event.data.object as Stripe.Checkout.Session;
    console.log("[stripe] checkout completed", session.id, session.metadata);

    if (hasSupabase) {
      const supabase = await createClient();
      if (supabase) {
        const { error } = await supabase
          .from("orders")
          .update({
            status: "paid",
            stripe_session_id: session.id,
            paid_at: new Date().toISOString(),
          })
          .eq("id", session.metadata?.orderId ?? "");
        if (error) console.error("[stripe/webhook] order update failed", error);
      }
    }
  }

  if (event.type === "payment_intent.succeeded") {
    console.log("[stripe] payment succeeded", event.data.object.id);
  }

  return NextResponse.json({ received: true });
}