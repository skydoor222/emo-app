import type { Store, Staff, Tip } from './types'

export const MOCK_STORE: Store = {
  id: 'store-001',
  name: 'Bar EMO 渋谷店',
  store_code: 'emo-shibuya',
  logo_url: null,
  created_at: '2024-01-01T00:00:00Z',
}

export const MOCK_STAFF: Staff[] = [
  {
    id: 'staff-001',
    store_id: 'store-001',
    nickname: 'たかし',
    photo_url: null,
    bio: '笑顔でお迎えします！',
    email: 'takashi@example.com',
    created_at: '2024-01-01T00:00:00Z',
  },
  {
    id: 'staff-002',
    store_id: 'store-001',
    nickname: 'えみ',
    photo_url: null,
    bio: 'カクテルが得意です✨',
    email: 'emi@example.com',
    created_at: '2024-01-01T00:00:00Z',
  },
  {
    id: 'staff-003',
    store_id: 'store-001',
    nickname: 'けんじ',
    photo_url: null,
    bio: 'いつもありがとうございます！',
    email: 'kenji@example.com',
    created_at: '2024-01-01T00:00:00Z',
  },
  {
    id: 'staff-004',
    store_id: 'store-001',
    nickname: 'さくら',
    photo_url: null,
    bio: 'お気軽にお声がけください🌸',
    email: 'sakura@example.com',
    created_at: '2024-01-01T00:00:00Z',
  },
]

export const MOCK_TIPS: Tip[] = [
  {
    id: 'tip-001',
    staff_id: 'staff-001',
    store_id: 'store-001',
    amount: 1000,
    message: 'また来ます！',
    status: 'completed',
    created_at: '2024-05-01T20:00:00Z',
  },
  {
    id: 'tip-002',
    staff_id: 'staff-001',
    store_id: 'store-001',
    amount: 500,
    message: 'ありがとう！',
    status: 'completed',
    created_at: '2024-05-02T21:00:00Z',
  },
  {
    id: 'tip-003',
    staff_id: 'staff-001',
    store_id: 'store-001',
    amount: 2000,
    message: '最高でした！',
    status: 'completed',
    created_at: '2024-05-03T22:00:00Z',
  },
]

export const TIP_AMOUNTS = [500, 1000, 2000, 3000]

export const TIP_MESSAGES = [
  'ありがとう！',
  'また来ます！',
  '最高でした！',
  'いつもお世話になっています',
]
