import { NextRequest, NextResponse } from "next/server";
import { createCheckoutSession } from "@/lib/stripe";
import { storeSession } from "@/lib/store";

/**
 * POST /api/checkout
 * Creates a Stripe Checkout session.
 * Stores generated files server-side before redirecting to Stripe.
 */
export async function POST(req: NextRequest) {
  try {
    const { sessionId, email, files, coherence } = await req.json();

    if (!sessionId || !email || !files) {
      return NextResponse.json(
        { error: "Missing required fields" },
        { status: 400 }
      );
    }

    // Validate email format
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json(
        { error: "Invalid email format" },
        { status: 400 }
      );
    }

    // Store files server-side (24h TTL)
    storeSession(sessionId, { email, files, coherence });

    // Create Stripe checkout
    if (!process.env.STRIPE_SECRET_KEY) {
      // Dev mode — skip Stripe, simulate payment
      return NextResponse.json({
        url: `/download?session_id=${sessionId}&dev=true`,
      });
    }

    const origin = req.nextUrl.origin;
    const url = await createCheckoutSession(
      sessionId,
      email,
      `${origin}/download?session_id=${sessionId}`,
      `${origin}/preview`
    );

    return NextResponse.json({ url });
  } catch (error) {
    console.error("Checkout error:", error);
    return NextResponse.json(
      { error: "Failed to create checkout session" },
      { status: 500 }
    );
  }
}
