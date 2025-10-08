// lib/stripe.ts
import { loadStripe } from "@stripe/stripe-js";

// ✅ Stripe client promise — initialized once
let stripePromise: Promise<any>;

export const getStripe = () => {
  if (!stripePromise) {
    const publishableKey = process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY!;
    if (!publishableKey) {
      console.error("❌ Missing Stripe publishable key in .env");
    }
    stripePromise = loadStripe(publishableKey);
  }
  return stripePromise;
};

// ✅ Redirect user to Stripe Checkout
export async function redirectToCheckout(sessionId: string) {
  const stripe = await getStripe();
  const { error } = await stripe!.redirectToCheckout({ sessionId });
  if (error) {
    console.error("Stripe redirect error:", error.message);
  }
}

// ✅ Create Stripe checkout session via backend
export async function createCheckoutSession(plan: string, email: string) {
  try {
    const response = await fetch(`${process.env.NEXT_PUBLIC_API_BASE}/stripe/create-session`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ plan, email }),
    });

    if (!response.ok) throw new Error("Failed to create Stripe session");
    const data = await response.json();
    await redirectToCheckout(data.sessionId);
  } catch (err: any) {
    console.error("Checkout session failed:", err.message);
    alert("Payment initialization failed. Please try again.");
  }
}
