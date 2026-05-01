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
    nickname: 'Yuki',
    photo_url: null,
    bio: 'バーテンダー',
    email: 'yuki@example.com',
    created_at: '2024-01-01T00:00:00Z',
  },
  {
    id: 'staff-002',
    store_id: 'store-001',
    nickname: 'Hana',
    photo_url: null,
    bio: 'スタイリスト',
    email: 'hana@example.com',
    created_at: '2024-01-01T00:00:00Z',
  },
  {
    id: 'staff-003',
    store_id: 'store-001',
    nickname: 'Ren',
    photo_url: null,
    bio: 'エステ',
    email: 'ren@example.com',
    created_at: '2024-01-01T00:00:00Z',
  },
  {
    id: 'staff-004',
    store_id: 'store-001',
    nickname: 'Kai',
    photo_url: null,
    bio: 'ホテルスタッフ',
    email: 'kai@example.com',
    created_at: '2024-01-01T00:00:00Z',
  },
]

export const STAFF_VISUAL: Record<string, { emoji: string; color: string }> = {
  'staff-001': { emoji: '🍸', color: '#E8C4A0' },
  'staff-002': { emoji: '✂️', color: '#C4D4E8' },
  'staff-003': { emoji: '🌿', color: '#C4E8D4' },
  'staff-004': { emoji: '🏨', color: '#E8D4C4' },
}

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
