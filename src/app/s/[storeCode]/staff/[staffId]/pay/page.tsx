'use client'

import { useParams, useSearchParams } from 'next/navigation'
import { Suspense, useState } from 'react'
import Link from 'next/link'
import { MOCK_STAFF, MOCK_STORE, STAFF_VISUAL } from '@/lib/mock-data'
import { StaffAvatar } from '@/components/emo/StaffAvatar'

function PayContent() {
  const params = useParams()
  const searchParams = useSearchParams()
  const [loading, setLoading] = useState(false)
  const [errorMessage, setErrorMessage] = useState<string | null>(null)

  const storeCode = params.storeCode as string
  const staffId = params.staffId as string
  const amount = Number(searchParams.get('amount') ?? 0)
  const message = searchParams.get('message') ?? ''

  const staff = MOCK_STAFF.find((s) => s.id === staffId) ?? MOCK_STAFF[0]
  const store = MOCK_STORE
  const visual = STAFF_VISUAL[staff.id] ?? { emoji: undefined, color: '#E8C4A0' }

  async function handlePay() {
    setLoading(true)
    setErrorMessage(null)
    try {
      const res = await fetch('/api/stripe/checkout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ staffId, storeCode, amount, message }),
      })
      const data = await res.json()
      if (!res.ok || !data.url) {
        throw new Error(data.error ?? '決済セッションの作成に失敗しました')
      }
      window.location.href = data.url
    } catch (err) {
      setErrorMessage(err instanceof Error ? err.message : '決済セッションの作成に失敗しました')
      setLoading(false)
    }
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
          <StaffAvatar nickname={staff.nickname} photoUrl={staff.photo_url} emoji={visual.emoji} color={visual.color} size={44} />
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

        {errorMessage && (
          <div style={{
            padding: '12px 16px', background: '#FDECEC', border: '1px solid #F3C6C6',
            borderRadius: 12, color: '#B3261E', fontSize: 13, lineHeight: 1.6,
          }}>
            {errorMessage}
          </div>
        )}

        <button
          onClick={handlePay}
          disabled={loading}
          style={{
            padding: '16px',
            background: '#1C1814',
            color: '#FFFFFF',
            border: 'none',
            borderRadius: 14,
            cursor: loading ? 'default' : 'pointer',
            fontSize: 16, fontWeight: 700,
            fontFamily: 'var(--font-noto)',
            opacity: loading ? 0.6 : 1,
          }}
        >
          {loading ? '処理中...' : 'カード情報を入力してお支払い'}
        </button>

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
