import { NextRequest, NextResponse } from 'next/server'
import { calculatePlatformFee, getStripe } from '@/lib/stripe'
import { getSupabaseServerClient } from '@/lib/supabase-server'

const MIN_AMOUNT = 100
const MAX_AMOUNT = 100000

// Creates a Stripe Checkout Session that pays a tip directly into a staff
// member's connected account, minus the EMO platform fee.
export async function POST(req: NextRequest) {
  const { staffId, storeCode, amount, message } = await req.json()

  if (!staffId || !storeCode || !Number.isInteger(amount)) {
    return NextResponse.json({ error: 'Invalid request' }, { status: 400 })
  }

  if (amount < MIN_AMOUNT || amount > MAX_AMOUNT) {
    return NextResponse.json({ error: `Amount must be between ${MIN_AMOUNT} and ${MAX_AMOUNT}` }, { status: 400 })
  }

  const supabase = getSupabaseServerClient()
  const { data: staff, error: staffError } = await supabase
    .from('staff')
    .select('id, nickname, store_id, stripe_account_id, stripe_onboarding_complete')
    .eq('id', staffId)
    .single()

  if (staffError || !staff) {
    return NextResponse.json({ error: 'Staff not found' }, { status: 404 })
  }

  if (!staff.stripe_account_id || !staff.stripe_onboarding_complete) {
    return NextResponse.json({ error: 'このスタッフはまだ受け取り設定が完了していません' }, { status: 400 })
  }

  const platformFee = calculatePlatformFee(amount)
  const appUrl = process.env.NEXT_PUBLIC_APP_URL ?? 'http://localhost:3000'

  const { data: tip, error: tipError } = await supabase
    .from('tips')
    .insert({
      staff_id: staff.id,
      store_id: staff.store_id,
      amount,
      platform_fee: platformFee,
      message: message || null,
      status: 'pending',
    })
    .select('id')
    .single()

  if (tipError || !tip) {
    return NextResponse.json({ error: 'Failed to create tip record' }, { status: 500 })
  }

  const stripe = getStripe()
  const session = await stripe.checkout.sessions.create({
    mode: 'payment',
    payment_method_types: ['card'],
    line_items: [
      {
        price_data: {
          currency: 'jpy',
          unit_amount: amount,
          product_data: {
            name: `${staff.nickname} さんへのチップ`,
          },
        },
        quantity: 1,
      },
    ],
    payment_intent_data: {
      application_fee_amount: platformFee,
      transfer_data: {
        destination: staff.stripe_account_id,
      },
      metadata: { tip_id: tip.id },
    },
    metadata: { tip_id: tip.id },
    success_url: `${appUrl}/s/${storeCode}/done?nickname=${encodeURIComponent(staff.nickname)}&amount=${amount}&message=${encodeURIComponent(message ?? '')}`,
    cancel_url: `${appUrl}/s/${storeCode}/staff/${staffId}/pay?amount=${amount}&message=${encodeURIComponent(message ?? '')}`,
  })

  await supabase
    .from('tips')
    .update({ stripe_checkout_session_id: session.id })
    .eq('id', tip.id)

  return NextResponse.json({ url: session.url })
}
