import { NextRequest, NextResponse } from "next/server";
import { markPaid, getStoredSession } from "@/lib/store";
import Stripe from "stripe";

/**
 * POST /api/webhook
 * Stripe webhook handler for checkout.session.completed.
 */
export async function POST(req: NextRequest) {
  const body = await req.text();
  const sig = req.headers.get("stripe-signature");

  if (!sig || !process.env.STRIPE_WEBHOOK_SECRET) {
    return NextResponse.json({ error: "Missing signature" }, { status: 400 });
  }

  let event: Stripe.Event;
  try {
    const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
      apiVersion: "2026-01-28.clover",
    });
    event = stripe.webhooks.constructEvent(
      body,
      sig,
      process.env.STRIPE_WEBHOOK_SECRET
    );
  } catch (err) {
    console.error("Webhook signature verification failed:", err);
    return NextResponse.json({ error: "Invalid signature" }, { status: 400 });
  }

  if (event.type === "checkout.session.completed") {
    const session = event.data.object as Stripe.Checkout.Session;
    const moltformSessionId = session.metadata?.moltform_session_id;

    if (moltformSessionId) {
      markPaid(moltformSessionId);

      // TODO: Send confirmation email via Resend
      const stored = getStoredSession(moltformSessionId);
      if (stored?.email) {
        console.log(`Payment confirmed for ${stored.email} (session: ${moltformSessionId})`);
        // Future: sendConfirmationEmail(stored.email, moltformSessionId)
      }
    }
  }

  return NextResponse.json({ received: true });
}
