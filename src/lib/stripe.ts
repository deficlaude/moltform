import Stripe from "stripe";

let stripeClient: Stripe | null = null;

export function getStripe(): Stripe {
  if (!stripeClient) {
    const key = process.env.STRIPE_SECRET_KEY;
    if (!key) throw new Error("STRIPE_SECRET_KEY not set");
    stripeClient = new Stripe(key, { apiVersion: "2026-01-28.clover" });
  }
  return stripeClient;
}

export async function createCheckoutSession(
  sessionId: string,
  email: string,
  successUrl: string,
  cancelUrl: string
): Promise<string> {
  const stripe = getStripe();

  const session = await stripe.checkout.sessions.create({
    mode: "payment",
    customer_email: email,
    line_items: [
      {
        price_data: {
          currency: "usd",
          product_data: {
            name: "Moltform — Agent Config Files",
            description:
              "Personalized SOUL.md, USER.md, and MEMORY.md for OpenClaw. Includes 1 free regeneration within 30 days.",
          },
          unit_amount: 900, // $9.00
        },
        quantity: 1,
      },
    ],
    metadata: { moltform_session_id: sessionId },
    success_url: successUrl,
    cancel_url: cancelUrl,
  });

  if (!session.url) throw new Error("Stripe didn't return a checkout URL");
  return session.url;
}
