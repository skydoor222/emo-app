'use client'

import { useSearchParams } from 'next/navigation'
import { Suspense, useState, useEffect } from 'react'
import Link from 'next/link'

function DoneContent() {
  const searchParams = useSearchParams()
  const nickname = searchParams.get('nickname') ?? 'スタッフ'
  const amount = Number(searchParams.get('amount') ?? 0)
  const message = searchParams.get('message') ?? ''

  const [visible, setVisible] = useState(false)
  const [heartScale, setHeartScale] = useState(0.5)

  useEffect(() => {
    setTimeout(() => setVisible(true), 100)
    setTimeout(() => setHeartScale(1.15), 200)
    setTimeout(() => setHeartScale(1), 400)
  }, [])

  return (
    <main style={{
      minHeight: '100svh', background: '#FAFAF8',
      display: 'flex', flexDirection: 'column',
      alignItems: 'center', justifyContent: 'center',
      padding: '32px 28px', textAlign: 'center', gap: 0,
    }}>
      {/* Heart animation */}
      <div style={{
        transform: `scale(${heartScale})`,
        transition: 'transform 0.3s cubic-bezier(0.34,1.56,0.64,1)',
        marginBottom: 28,
      }}>
        <div style={{
          width: 100, height: 100, borderRadius: '50%',
          background: '#F5F0EB',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontSize: 48, border: '2px solid #E8E2DA',
        }}>
          🤍
        </div>
      </div>

      {/* Main text */}
      <div style={{
        opacity: visible ? 1 : 0,
        transform: visible ? 'translateY(0)' : 'translateY(16px)',
        transition: 'all 0.5s ease 0.2s',
        display: 'flex', flexDirection: 'column', gap: 10, marginBottom: 28,
      }}>
        <h1 style={{
          fontFamily: 'var(--font-dm-serif), serif',
          fontSize: 30, color: '#1C1814', lineHeight: 1.2,
        }}>
          ありがとうが<br />届きました
        </h1>
        <p style={{ fontSize: 14, color: '#7A6F66', lineHeight: 1.7, fontFamily: 'var(--font-noto)' }}>
          <strong style={{ color: '#1C1814' }}>{nickname}</strong> さんに<br />
          <strong style={{ fontFamily: 'var(--font-dm-sans)', fontSize: 18, color: '#1C1814' }}>
            ¥{amount.toLocaleString()}
          </strong> のチップを送りました
        </p>
        {message && (
          <div style={{
            padding: '12px 16px',
            background: '#F5F0EB',
            borderRadius: 12,
            borderLeft: '3px solid oklch(62% 0.18 42)',
            textAlign: 'left',
          }}>
            <p style={{ fontSize: 13, color: '#1C1814', fontStyle: 'italic', lineHeight: 1.6, fontFamily: 'var(--font-noto)' }}>
              「{message}」
            </p>
          </div>
        )}
      </div>

      {/* Return button */}
      <div style={{
        opacity: visible ? 1 : 0,
        transition: 'opacity 0.5s ease 0.6s',
      }}>
        <Link href="/" style={{
          display: 'inline-block',
          padding: '14px 32px',
          background: 'transparent',
          border: '1.5px solid #E8E2DA',
          borderRadius: 50, cursor: 'pointer',
          fontSize: 13, color: '#7A6F66',
          fontFamily: 'var(--font-noto)',
          textDecoration: 'none',
        }}>
          トップに戻る
        </Link>
      </div>
    </main>
  )
}

export default function DonePage() {
  return (
    <Suspense>
      <DoneContent />
    </Suspense>
  )
}
