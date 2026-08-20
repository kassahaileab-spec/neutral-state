import { NextResponse } from "next/server";
import { z } from "zod";
import { getStripe } from "@/lib/stripe";
import { createClient } from "@/lib/supabase/server";
import { hasSupabase } from "@/lib/env";

const orderItemSchema = z.object({
  productId: z.string(),
  slug: z.string(),
  name: z.string(),
  image: z.string().optional(),
  price: z.number().positive(),
  size: z.string(),
  color: z.string(),
  quantity: z.number().int().positive(),
});

const orderSchema = z.object({
  items: z.array(orderItemSchema).min(1),
  values: z.object({
    email: z.string().email(),
    firstName: z.string(),
    lastName: z.string(),
    address1: z.string(),
    address2: z.string().optional(),
    city: z.string(),
    postcode: z.string(),
    country: z.string(),
    phone: z.string().optional(),
  }),
  shipping: z.string(),
  discount: z.number().min(0),
  total: z.number().positive(),
  demo: z.boolean().optional(),
});

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const parsed = orderSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message ?? "Invalid order" },
        { status: 400 }
      );
    }

    const orderId = `NS-${Math.floor(10000 + Math.random() * 89999)}`;
    const { items, values, shipping, discount, total, demo } = parsed.data;

    // Persist order when Supabase is configured.
    if (hasSupabase) {
      const supabase = await createClient();
      if (supabase) {
        const { error } = await supabase.from("orders").insert({
          id: orderId,
          customer_email: values.email,
          shipping_name: `${values.firstName} ${values.lastName}`,
          shipping_address: `${values.address1} ${values.address2 ?? ""}`.trim(),
          shipping_city: values.city,
          shipping_postcode: values.postcode,
          shipping_country: values.country,
          items: items as never,
          shipping_method: shipping,
          discount,
          total,
          status: demo ? "paid" : "pending",
          payment_method: "stripe",
        });
        if (error) console.error("[orders] insert failed", error);
      }
    }

    // Create a Stripe PaymentIntent for the real checkout flow.
    if (!demo) {
      const stripe = getStripe();
      if (stripe) {
        const paymentIntent = await stripe.paymentIntents.create({
          amount: Math.round(total * 100),
          currency: "chf",
          automatic_payment_methods: {
            enabled: true,
            allow_redirects: "always",
          },
          receipt_email: values.email,
          metadata: { orderId, customerEmail: values.email },
        });
        return NextResponse.json({ id: orderId, clientSecret: paymentIntent.client_secret });
      }
    }

    return NextResponse.json({ id: orderId });
  } catch (error) {
    console.error("[orders] error", error);
    return NextResponse.json({ error: "Failed to create order" }, { status: 500 });
  }
}