import Link from 'next/link'
import { MOCK_STAFF, MOCK_STORE, STAFF_VISUAL } from '@/lib/mock-data'
import { StaffAvatar } from '@/components/emo/StaffAvatar'

export default function StaffSelectPage() {
  const store = MOCK_STORE
  const staff = MOCK_STAFF

  return (
    <main style={{ minHeight: '100svh', background: '#FAFAF8', display: 'flex', flexDirection: 'column' }}>
      {/* Header */}
      <div style={{ padding: '16px 20px 12px', display: 'flex', alignItems: 'center', gap: 12, borderBottom: '1px solid #E8E2DA' }}>
        <Link href={`/s/${store.store_code}`} style={{
          background: '#F5F0EB', border: 'none', cursor: 'pointer',
          width: 36, height: 36, borderRadius: '50%',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontSize: 18, color: '#1C1814', textDecoration: 'none',
          flexShrink: 0,
        }}>←</Link>
        <div>
          <p style={{ fontSize: 12, color: '#7A6F66', fontFamily: 'var(--font-dm-sans)' }}>{store.name}</p>
          <h2 style={{ fontSize: 17, fontWeight: 700, color: '#1C1814', fontFamily: 'var(--font-noto)' }}>
            スタッフを選択
          </h2>
        </div>
      </div>

      {/* Staff list */}
      <div style={{ flex: 1, overflowY: 'auto', padding: '16px 20px', display: 'flex', flexDirection: 'column', gap: 10 }}>
        {staff.map((s) => {
          const visual = STAFF_VISUAL[s.id] ?? { emoji: undefined, color: '#E8C4A0' }
          return (
            <Link
              key={s.id}
              href={`/s/${store.store_code}/staff/${s.id}`}
              style={{
                width: '100%', padding: '14px 16px',
                background: '#FFFFFF',
                border: '1.5px solid #E8E2DA',
                borderRadius: 14, cursor: 'pointer',
                display: 'flex', alignItems: 'center', gap: 14,
                textDecoration: 'none',
              }}
            >
              <StaffAvatar nickname={s.nickname} photoUrl={s.photo_url} emoji={visual.emoji} color={visual.color} size={48} />
              <div style={{ flex: 1 }}>
                <p style={{ fontSize: 16, fontWeight: 600, color: '#1C1814', fontFamily: 'var(--font-noto)' }}>{s.nickname}</p>
                <p style={{ fontSize: 12, color: '#7A6F66', marginTop: 2 }}>{s.bio}</p>
              </div>
              <span style={{ fontSize: 20, color: '#7A6F66', opacity: 0.5 }}>›</span>
            </Link>
          )
        })}
      </div>

      <p style={{ textAlign: 'center', fontSize: 11, color: '#7A6F66', padding: '12px 0 24px' }}>
        Powered by <span style={{ fontFamily: 'var(--font-dm-serif)', fontStyle: 'italic' }}>emo</span>
      </p>
    </main>
  )
}
