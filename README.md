This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.

## Payments (Stripe Connect)

Tips are paid out to staff via **Stripe Connect (Express accounts, destination charges)**. EMO
never holds customer funds — Stripe routes each payment straight to the staff member's
connected account, minus a 10% platform fee (see `PLATFORM_FEE_PERCENT` in `src/lib/stripe.ts`).

### One-time setup

1. Create a Stripe account at https://dashboard.stripe.com/register and enable **Connect**
   (Dashboard → Connect → Get started, choose "Platform or marketplace").
2. Copy `.env.example` to `.env.local` and fill in:
   - `STRIPE_SECRET_KEY` / `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY` — from Dashboard → Developers → API keys (use the **test mode** keys first).
   - `STRIPE_WEBHOOK_SECRET` — from `stripe listen --forward-to localhost:3000/api/stripe/webhook` (Stripe CLI) during local dev, or from Dashboard → Developers → Webhooks once deployed.
   - `NEXT_PUBLIC_SUPABASE_URL` / `NEXT_PUBLIC_SUPABASE_ANON_KEY` / `SUPABASE_SERVICE_ROLE_KEY` — from your Supabase project settings.
3. Run `supabase/schema.sql` against your Supabase project (SQL editor) to create the
   `stores`, `staff`, and `tips` tables.
4. Add the same env vars to the Vercel project (Project → Settings → Environment Variables)
   and redeploy.

### How a payment flows

1. Staff connects their payout account once from **Dashboard → Profile → Stripeで受け取り設定をする**
   (`POST /api/stripe/connect`) — this creates a Stripe Express account and redirects them
   through Stripe's hosted onboarding (identity + bank account).
2. A customer picks an amount on `/s/[storeCode]/staff/[staffId]/pay` and taps pay, which calls
   `POST /api/stripe/checkout` to create a Checkout Session with `transfer_data.destination`
   set to the staff member's connected account and `application_fee_amount` set to the 10%
   platform fee.
3. `POST /api/stripe/webhook` listens for `checkout.session.completed` (marks the tip as paid),
   `checkout.session.expired` (marks it failed), and `account.updated` (keeps onboarding status
   in sync).

Staff cannot receive tips until onboarding is complete (`stripe_onboarding_complete = true`);
the checkout API rejects the request otherwise.
