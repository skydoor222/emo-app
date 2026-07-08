import Link from 'next/link'
import { MOCK_STAFF, MOCK_STORE, STAFF_VISUAL } from '@/lib/mock-data'
import { StaffAvatar } from '@/components/emo/StaffAvatar'

export default function StorePage() {
  const store = MOCK_STORE
  const staff = MOCK_STAFF

  return (
    <main style={{ minHeight: '100svh', background: '#FAFAF8', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'space-between', padding: '0 24px 40px' }}>

      {/* Top area */}
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', paddingTop: 60, gap: 16 }}>
        {/* Logo */}
        <div style={{ width: 64, height: 64, borderRadius: 20, background: '#1C1814', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <span style={{ fontFamily: 'var(--font-dm-serif), serif', fontSize: 24, color: '#FAFAF8', letterSpacing: '-1px', fontStyle: 'italic' }}>
            emo
          </span>
        </div>
        <div style={{ textAlign: 'center', display: 'flex', flexDirection: 'column', gap: 6 }}>
          <p style={{ fontSize: 12, color: '#7A6F66', letterSpacing: '0.1em', fontFamily: 'var(--font-dm-sans)' }}>
            CRAFT COCKTAIL BAR
          </p>
          <h1 style={{ fontFamily: 'var(--font-dm-serif), serif', fontSize: 28, color: '#1C1814', lineHeight: 1.2 }}>
            {store.name}
          </h1>
          <p style={{ fontSize: 13, color: '#7A6F66', lineHeight: 1.6, fontFamily: 'var(--font-noto)' }}>
            担当スタッフに感謝を届けましょう
          </p>
        </div>
      </div>

      {/* Staff avatars preview */}
      <div style={{ display: 'flex', gap: 14, flexWrap: 'wrap', justifyContent: 'center' }}>
        {staff.map((s) => {
          const visual = STAFF_VISUAL[s.id] ?? { emoji: undefined, color: '#E8C4A0' }
          return (
            <div key={s.id} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6 }}>
              <StaffAvatar nickname={s.nickname} photoUrl={s.photo_url} emoji={visual.emoji} color={visual.color} size={52} />
              <span style={{ fontSize: 11, color: '#7A6F66', fontWeight: 500 }}>{s.nickname}</span>
            </div>
          )
        })}
      </div>

      {/* CTA */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 10, width: '100%', maxWidth: 342 }}>
        <Link
          href={`/s/${store.store_code}/staff`}
          style={{
            display: 'block', width: '100%', padding: '16px',
            background: '#1C1814', color: '#FAFAF8',
            border: 'none', borderRadius: 14,
            fontSize: 16, fontWeight: 600, textAlign: 'center',
            fontFamily: 'var(--font-noto)', letterSpacing: '0.02em',
            textDecoration: 'none',
          }}
        >
          スタッフを選ぶ
        </Link>
        <p style={{ textAlign: 'center', fontSize: 11, color: '#7A6F66' }}>
          アプリ不要 · 3タップで完了
        </p>
      </div>
    </main>
  )
}
