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
}

export type Tip = {
  id: string
  staff_id: string
  store_id: string
  amount: number
  message: string | null
  status: 'pending' | 'completed'
  created_at: string
}

export type TipWithStaff = Tip & {
  staff: Pick<Staff, 'nickname' | 'photo_url'>
}
