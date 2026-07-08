export type Store = {
  id: string
  name: string
  store_code: string
  logo_url: string | null
  created_at: string
}

export type Staff = {
  id: string
  store_id: string
  nickname: string
  photo_url: string | null
  bio: string | null
  email: string
  created_at: string
  stripe_account_id: string | null
  stripe_onboarding_complete: boolean
}

export type Tip = {
  id: string
  staff_id: string
  store_id: string
  amount: number
  platform_fee: number
  message: string | null
  status: 'pending' | 'completed'
  stripe_checkout_session_id: string | null
  stripe_payment_intent_id: string | null
  created_at: string
}

export type TipWithStaff = Tip & {
  staff: Pick<Staff, 'nickname' | 'photo_url'>
}
