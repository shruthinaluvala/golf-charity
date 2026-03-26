import { NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";
// import Stripe from "stripe"; // Assuming user will install stripe and configure STRIPE_SECRET_KEY

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL || "",
  process.env.SUPABASE_SERVICE_ROLE_KEY || ""
);

// const stripe = new Stripe(process.env.STRIPE_SECRET_KEY || "", { apiVersion: "2023-10-16" });

export async function POST(req: Request) {
  try {
    const body = await req.text();
    const sig = req.headers.get("stripe-signature") as string;
    
    // In production, uncomment to verify stripe signature
    /*
    const event = stripe.webhooks.constructEvent(
      body,
      sig,
      process.env.STRIPE_WEBHOOK_SECRET || ""
    );
    */

    // Simulate event parsing for now
    const event = JSON.parse(body);

    if (event.type === "checkout.session.completed") {
      const session = event.data.object;
      
      // We stored the user_id in the client_reference_id during checkout creation
      const userId = session.client_reference_id;
      if (userId) {
        // Activate their subscription in Supabase
        await supabase
          .from("profiles")
          .update({
            subscription_status: "active",
            stripe_customer_id: session.customer,
            stripe_subscription_id: session.subscription,
            subscription_plan: session.mode === "payment" ? "lifetime" : "monthly"
          })
          .eq("id", userId);
      }
    }

    if (event.type === "customer.subscription.deleted") {
      const subscription = event.data.object;
      
      await supabase
        .from("profiles")
        .update({ subscription_status: "inactive" })
        .eq("stripe_subscription_id", subscription.id);
    }

    return NextResponse.json({ received: true });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 400 });
  }
}
