'use client'

import { useRouter, useParams, useSearchParams } from 'next/navigation'
import { Suspense, useState } from 'react'
import Link from 'next/link'
import { MOCK_STAFF, MOCK_STORE, STAFF_VISUAL } from '@/lib/mock-data'
import { StaffAvatar } from '@/components/emo/StaffAvatar'

const METHODS = [
  { id: 'apple', label: 'Apple Pay', icon: '🍎', bg: '#000', color: '#FFF' },
  { id: 'google', label: 'Google Pay', icon: 'G', bg: '#FFF', color: '#1C1814' },
  { id: 'card', label: 'クレジットカード', icon: '▤', bg: '#F5F0EB', color: '#1C1814' },
]

function PayContent() {
  const params = useParams()
  const searchParams = useSearchParams()
  const router = useRouter()
  const [payMethod, setPayMethod] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)

  const storeCode = params.storeCode as string
  const staffId = params.staffId as string
  const amount = Number(searchParams.get('amount') ?? 0)
  const message = searchParams.get('message') ?? ''

  const staff = MOCK_STAFF.find((s) => s.id === staffId) ?? MOCK_STAFF[0]
  const store = MOCK_STORE
  const visual = STAFF_VISUAL[staff.id] ?? { emoji: undefined, color: '#E8C4A0' }

  function handlePay(method: string) {
    setPayMethod(method)
    setLoading(true)
    setTimeout(() => {
      router.push(`/s/${storeCode}/done?nickname=${encodeURIComponent(staff.nickname)}&amount=${amount}&message=${encodeURIComponent(message)}`)
    }, 1800)
  }

  return (
    <main style={{ minHeight: '100svh', background: '#FAFAF8', display: 'flex', flexDirection: 'column' }}>
      {/* Header */}
      <div style={{ padding: '16px 20px 12px', display: 'flex', alignItems: 'center', gap: 12, borderBottom: '1px solid #E8E2DA' }}>
        <Link href={`/s/${storeCode}/staff/${staffId}`} style={{
          background: '#F5F0EB', width: 36, height: 36, borderRadius: '50%',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontSize: 18, color: '#1C1814', textDecoration: 'none', flexShrink: 0,
        }}>←</Link>
        <h2 style={{ fontSize: 17, fontWeight: 700, color: '#1C1814', fontFamily: 'var(--font-noto)' }}>
          お支払い方法
        </h2>
      </div>

      <div style={{ flex: 1, padding: '24px 20px', display: 'flex', flexDirection: 'column', gap: 20 }}>
        {/* Summary card */}
        <div style={{ padding: '16px', background: '#F5F0EB', borderRadius: 14, display: 'flex', alignItems: 'center', gap: 14 }}>
          <StaffAvatar nickname={staff.nickname} emoji={visual.emoji} color={visual.color} size={44} />
          <div style={{ flex: 1 }}>
            <p style={{ fontSize: 13, color: '#7A6F66' }}>送り先</p>
            <p style={{ fontSize: 16, fontWeight: 700, color: '#1C1814' }}>{staff.nickname}</p>
            {message && (
              <p style={{ fontSize: 12, color: '#7A6F66', marginTop: 2, fontStyle: 'italic' }}>「{message}」</p>
            )}
          </div>
          <span style={{ fontSize: 22, fontWeight: 800, color: '#1C1814', fontFamily: 'var(--font-dm-sans)' }}>
            ¥{amount.toLocaleString()}
          </span>
        </div>

        {/* Payment methods */}
        <div>
          <p style={{ fontSize: 12, color: '#7A6F66', marginBottom: 10, letterSpacing: '0.08em', fontFamily: 'var(--font-dm-sans)' }}>
            支払い方法を選ぶ
          </p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            {METHODS.map((m) => (
              <button key={m.id} onClick={() => handlePay(m.id)} disabled={loading} style={{
                padding: '16px',
                background: payMethod === m.id && loading ? '#F5F0EB' : '#FFFFFF',
                border: `1.5px solid ${payMethod === m.id ? 'oklch(62% 0.18 42)' : '#E8E2DA'}`,
                borderRadius: 14, cursor: 'pointer',
                display: 'flex', alignItems: 'center', gap: 14,
                transition: 'all 0.15s ease',
              }}>
                <div style={{
                  width: 38, height: 38, borderRadius: 10,
                  background: m.bg, border: '1px solid #E8E2DA',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: m.id === 'apple' ? 18 : 16,
                  color: m.color, fontWeight: 700,
                }}>
                  {m.icon}
                </div>
                <span style={{ fontSize: 15, fontWeight: 500, color: '#1C1814', fontFamily: 'var(--font-noto)' }}>
                  {m.label}
                </span>
                {payMethod === m.id && loading && (
                  <span style={{ marginLeft: 'auto', fontSize: 13, color: '#7A6F66' }}>処理中...</span>
                )}
              </button>
            ))}
          </div>
        </div>

        <p style={{ fontSize: 11, color: '#7A6F66', textAlign: 'center', lineHeight: 1.6 }}>
          決済はStripeにより保護されています。<br />
          チップは手数料を除いてスタッフに全額届きます。
        </p>
      </div>
    </main>
  )
}

export default function PayPage() {
  return (
    <Suspense>
      <PayContent />
    </Suspense>
  )
}
