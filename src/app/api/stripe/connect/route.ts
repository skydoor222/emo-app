import { NextRequest, NextResponse } from 'next/server'
import { getStripe } from '@/lib/stripe'
import { getSupabaseServerClient } from '@/lib/supabase-server'

// Creates (or resumes) a Stripe Connect Express account for a staff member
// and returns an onboarding link the staff should be redirected to.
export async function POST(req: NextRequest) {
  const { staffId } = await req.json()

  if (!staffId) {
    return NextResponse.json({ error: 'staffId is required' }, { status: 400 })
  }

  const supabase = getSupabaseServerClient()
  const { data: staff, error: staffError } = await supabase
    .from('staff')
    .select('id, email, stripe_account_id')
    .eq('id', staffId)
    .single()

  if (staffError || !staff) {
    return NextResponse.json({ error: 'Staff not found' }, { status: 404 })
  }

  const stripe = getStripe()
  const appUrl = process.env.NEXT_PUBLIC_APP_URL ?? 'http://localhost:3000'

  let accountId = staff.stripe_account_id as string | null

  if (!accountId) {
    const account = await stripe.accounts.create({
      type: 'express',
      country: 'JP',
      email: staff.email || undefined,
      capabilities: {
        transfers: { requested: true },
        card_payments: { requested: true },
      },
      business_type: 'individual',
    })
    accountId = account.id

    const { error: updateError } = await supabase
      .from('staff')
      .update({ stripe_account_id: accountId })
      .eq('id', staffId)

    if (updateError) {
      return NextResponse.json({ error: 'Failed to save Stripe account' }, { status: 500 })
    }
  }

  const accountLink = await stripe.accountLinks.create({
    account: accountId,
    refresh_url: `${appUrl}/api/stripe/connect?staffId=${staffId}`,
    return_url: `${appUrl}/dashboard/profile?onboarding=complete`,
    type: 'account_onboarding',
  })

  return NextResponse.json({ url: accountLink.url })
}

// Reports whether a staff member's Connect account has finished onboarding.
export async function GET(req: NextRequest) {
  const staffId = req.nextUrl.searchParams.get('staffId')
  if (!staffId) {
    return NextResponse.json({ error: 'staffId is required' }, { status: 400 })
  }

  const supabase = getSupabaseServerClient()
  const { data: staff, error } = await supabase
    .from('staff')
    .select('stripe_account_id, stripe_onboarding_complete')
    .eq('id', staffId)
    .single()

  if (error || !staff) {
    return NextResponse.json({ error: 'Staff not found' }, { status: 404 })
  }

  if (!staff.stripe_account_id) {
    return NextResponse.json({ connected: false, onboardingComplete: false })
  }

  const stripe = getStripe()
  const account = await stripe.accounts.retrieve(staff.stripe_account_id)
  const onboardingComplete = Boolean(account.details_submitted && account.charges_enabled)

  if (onboardingComplete !== staff.stripe_onboarding_complete) {
    await supabase
      .from('staff')
      .update({ stripe_onboarding_complete: onboardingComplete })
      .eq('id', staffId)
  }

  return NextResponse.json({ connected: true, onboardingComplete })
}
