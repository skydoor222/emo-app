import Stripe from 'stripe'

export const PLATFORM_FEE_PERCENT = 10

export function getStripe() {
  const secretKey = process.env.STRIPE_SECRET_KEY
  if (!secretKey) {
    throw new Error('STRIPE_SECRET_KEY is not set')
  }
  return new Stripe(secretKey)
}

export function calculatePlatformFee(amount: number) {
  return Math.round(amount * (PLATFORM_FEE_PERCENT / 100))
}
