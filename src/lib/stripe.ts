import Stripe from "stripe";
import { env, hasStripe } from "@/lib/env";

export function getStripe(): Stripe | null {
  if (!hasStripe) return null;
  return new Stripe(env.stripeSecretKey!, {
    apiVersion: "2026-07-29.dahlia",
    typescript: true,
  });
}

export async function createCheckoutSession(params: {
  lineItems: Array<{ name: string; image?: string; price: number; quantity: number }>;
  successUrl: string;
  cancelUrl: string;
  customerEmail?: string;
  metadata?: Record<string, string>;
}) {
  const stripe = getStripe();
  if (!stripe) return null;

  return stripe.checkout.sessions.create({
    mode: "payment",
    customer_email: params.customerEmail,
    success_url: params.successUrl,
    cancel_url: params.cancelUrl,
    metadata: params.metadata,
    line_items: params.lineItems.map((item) => ({
      quantity: item.quantity,
      price_data: {
        currency: "chf",
        unit_amount: Math.round(item.price * 100),
        product_data: {
          name: item.name,
          images: item.image ? [item.image] : [],
        },
      },
    })),
    payment_method_types: ["card", "apple_pay", "google_pay"],
    automatic_tax: { enabled: false },
    billing_address_collection: "required",
    shipping_address_collection: { allowed_countries: ["CH", "AT", "BE", "FR", "DE", "IT", "LI", "LU", "NL", "ES", "SE", "DK", "US", "CA", "GB", "JP", "KR", "AU", "AE"] },
  });
}