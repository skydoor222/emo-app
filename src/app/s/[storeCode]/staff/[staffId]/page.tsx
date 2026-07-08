'use client'

import { useState } from 'react'
import { useRouter, useParams } from 'next/navigation'
import Link from 'next/link'
import { MOCK_STAFF, MOCK_STORE, STAFF_VISUAL, TIP_AMOUNTS } from '@/lib/mock-data'
import { StaffAvatar } from '@/components/emo/StaffAvatar'

const PRESET_MESSAGES = ['とても楽しい時間でした！', 'また来ます！', 'いつもありがとう', '最高でした！']

export default function StaffTipPage() {
  const params = useParams()
  const router = useRouter()
  const [selected, setSelected] = useState(1000)
  const [isCustom, setIsCustom] = useState(false)
  const [custom, setCustom] = useState('')
  const [message, setMessage] = useState('')
  const [customMsg, setCustomMsg] = useState(false)

  const staffId = params.staffId as string
  const storeCode = params.storeCode as string
  const staff = MOCK_STAFF.find((s) => s.id === staffId) ?? MOCK_STAFF[0]
  const store = MOCK_STORE
  const visual = STAFF_VISUAL[staff.id] ?? { emoji: undefined, color: '#E8C4A0' }

  const finalAmount = isCustom ? (parseInt(custom) || 0) : selected

  function handleNext() {
    if (finalAmount < 100) return
    const q = new URLSearchParams({ amount: String(finalAmount), message })
    router.push(`/s/${storeCode}/staff/${staffId}/pay?${q}`)
  }

  return (
    <main style={{ minHeight: '100svh', background: '#FAFAF8', display: 'flex', flexDirection: 'column' }}>
      {/* Header */}
      <div style={{ padding: '16px 20px 12px', display: 'flex', alignItems: 'center', gap: 12, borderBottom: '1px solid #E8E2DA' }}>
        <Link href={`/s/${storeCode}/staff`} style={{
          background: '#F5F0EB', border: 'none', cursor: 'pointer',
          width: 36, height: 36, borderRadius: '50%',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontSize: 18, color: '#1C1814', textDecoration: 'none', flexShrink: 0,
        }}>←</Link>
        <div style={{ flex: 1 }}>
          <p style={{ fontSize: 12, color: '#7A6F66' }}>チップを送る</p>
          <h2 style={{ fontSize: 17, fontWeight: 700, color: '#1C1814', fontFamily: 'var(--font-noto)' }}>
            {staff.nickname} さんへ
          </h2>
        </div>
        <StaffAvatar nickname={staff.nickname} photoUrl={staff.photo_url} emoji={visual.emoji} color={visual.color} size={38} />
      </div>

      {/* Scrollable body */}
      <div style={{ flex: 1, overflowY: 'auto', padding: '20px' }}>
        {/* Amount label */}
        <p style={{ fontSize: 12, color: '#7A6F66', fontWeight: 500, marginBottom: 10, letterSpacing: '0.08em', fontFamily: 'var(--font-dm-sans)' }}>
          金額を選ぶ
        </p>

        {/* Amount grid */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8, marginBottom: 8 }}>
          {TIP_AMOUNTS.map((amt) => (
            <button key={amt} onClick={() => { setSelected(amt); setIsCustom(false) }} style={{
              padding: '14px 8px',
              background: (!isCustom && selected === amt) ? '#1C1814' : '#FFFFFF',
              color: (!isCustom && selected === amt) ? '#FAFAF8' : '#1C1814',
              border: `1.5px solid ${(!isCustom && selected === amt) ? '#1C1814' : '#E8E2DA'}`,
              borderRadius: 12, cursor: 'pointer',
              fontSize: 18, fontWeight: 700,
              fontFamily: 'var(--font-dm-sans)',
              transition: 'all 0.15s ease',
            }}>
              ¥{amt.toLocaleString()}
            </button>
          ))}
        </div>

        {/* Custom amount */}
        <button onClick={() => setIsCustom(true)} style={{
          width: '100%', padding: '12px',
          background: isCustom ? '#F5F0EB' : 'transparent',
          border: `1.5px solid ${isCustom ? 'oklch(62% 0.18 42)' : '#E8E2DA'}`,
          borderRadius: 12, cursor: 'pointer',
          fontSize: 14, color: '#7A6F66',
          fontFamily: 'var(--font-noto)',
          marginBottom: 20,
        }}>
          {isCustom ? (
            <input
              autoFocus
              value={custom}
              onChange={(e) => setCustom(e.target.value.replace(/\D/g, ''))}
              placeholder="金額を入力..."
              style={{
                background: 'none', border: 'none', outline: 'none',
                fontSize: 18, fontWeight: 700, color: '#1C1814',
                width: '100%', textAlign: 'center',
                fontFamily: 'var(--font-dm-sans)',
              }}
            />
          ) : '金額を自分で入力する'}
        </button>

        {/* Message label */}
        <p style={{ fontSize: 12, color: '#7A6F66', fontWeight: 500, marginBottom: 10, letterSpacing: '0.08em', fontFamily: 'var(--font-dm-sans)' }}>
          メッセージ（任意）
        </p>

        {/* Message presets */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 10 }}>
          {PRESET_MESSAGES.map((msg) => (
            <button key={msg} onClick={() => { setMessage(msg); setCustomMsg(false) }} style={{
              padding: '8px 12px',
              background: message === msg && !customMsg ? '#1C1814' : '#FFFFFF',
              color: message === msg && !customMsg ? '#FAFAF8' : '#1C1814',
              border: `1px solid ${message === msg && !customMsg ? '#1C1814' : '#E8E2DA'}`,
              borderRadius: 20, cursor: 'pointer',
              fontSize: 12, fontFamily: 'var(--font-noto)',
              transition: 'all 0.15s ease', whiteSpace: 'nowrap',
            }}>
              {msg}
            </button>
          ))}
        </div>

        {/* Custom message */}
        <textarea
          value={customMsg ? message : ''}
          onFocus={() => setCustomMsg(true)}
          onChange={(e) => { setMessage(e.target.value); setCustomMsg(true) }}
          placeholder="自由に書く..."
          style={{
            width: '100%', padding: '12px',
            background: '#FFFFFF',
            border: `1.5px solid ${customMsg && message ? 'oklch(62% 0.18 42)' : '#E8E2DA'}`,
            borderRadius: 12, resize: 'none', height: 72,
            fontSize: 13, color: '#1C1814',
            fontFamily: 'var(--font-noto)',
            outline: 'none',
          }}
        />
      </div>

      {/* CTA bar */}
      <div style={{ padding: '12px 20px 28px', borderTop: '1px solid #E8E2DA' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 10 }}>
          <span style={{ fontSize: 13, color: '#7A6F66' }}>合計</span>
          <span style={{ fontSize: 20, fontWeight: 700, color: '#1C1814', fontFamily: 'var(--font-dm-sans)' }}>
            ¥{finalAmount.toLocaleString()}
          </span>
        </div>
        <button
          onClick={handleNext}
          disabled={finalAmount < 100}
          style={{
            width: '100%', padding: '16px',
            background: finalAmount >= 100 ? '#1C1814' : '#E8E2DA',
            color: finalAmount >= 100 ? '#FAFAF8' : '#7A6F66',
            border: 'none', borderRadius: 14,
            fontSize: 16, fontWeight: 600,
            fontFamily: 'var(--font-noto)',
            cursor: finalAmount >= 100 ? 'pointer' : 'default',
            transition: 'all 0.2s ease',
          }}
        >
          お支払いへ進む
        </button>
      </div>
    </main>
  )
}
