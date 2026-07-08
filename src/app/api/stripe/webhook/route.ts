import { NextRequest, NextResponse } from 'next/server'
import type Stripe from 'stripe'
import { getStripe } from '@/lib/stripe'
import { getSupabaseServerClient } from '@/lib/supabase-server'

// Stripe webhooks must read the raw request body to verify the signature.
export async function POST(req: NextRequest) {
  const signature = req.headers.get('stripe-signature')
  const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET

  if (!signature || !webhookSecret) {
    return NextResponse.json({ error: 'Missing webhook signature or secret' }, { status: 400 })
  }

  const stripe = getStripe()
  const rawBody = await req.text()

  let event: Stripe.Event
  try {
    event = stripe.webhooks.constructEvent(rawBody, signature, webhookSecret)
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Unknown error'
    return NextResponse.json({ error: `Webhook signature verification failed: ${message}` }, { status: 400 })
  }

  const supabase = getSupabaseServerClient()

  switch (event.type) {
    case 'checkout.session.completed': {
      const session = event.data.object as Stripe.Checkout.Session
      const tipId = session.metadata?.tip_id
      if (tipId) {
        await supabase
          .from('tips')
          .update({
            status: 'completed',
            stripe_payment_intent_id: typeof session.payment_intent === 'string' ? session.payment_intent : null,
          })
          .eq('id', tipId)
      }
      break
    }
    case 'checkout.session.expired': {
      const session = event.data.object as Stripe.Checkout.Session
      const tipId = session.metadata?.tip_id
      if (tipId) {
        await supabase.from('tips').update({ status: 'failed' }).eq('id', tipId)
      }
      break
    }
    case 'account.updated': {
      const account = event.data.object as Stripe.Account
      const onboardingComplete = Boolean(account.details_submitted && account.charges_enabled)
      await supabase
        .from('staff')
        .update({ stripe_onboarding_complete: onboardingComplete })
        .eq('stripe_account_id', account.id)
      break
    }
    default:
      break
  }

  return NextResponse.json({ received: true })
}
