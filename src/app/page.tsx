import Link from 'next/link'

export default function Home() {
  return (
    <main style={{ minHeight: '100svh', background: '#FAFAF8', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '0 24px' }}>
      <div style={{ textAlign: 'center', width: '100%', maxWidth: 320 }}>

        {/* Logo */}
        <div style={{ width: 72, height: 72, borderRadius: 22, background: '#1C1814', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 20px' }}>
          <span style={{ fontFamily: 'var(--font-dm-serif), serif', fontSize: 28, color: '#FAFAF8', letterSpacing: '-1px', fontStyle: 'italic' }}>
            emo
          </span>
        </div>

        <h1 style={{ fontFamily: 'var(--font-dm-serif), serif', fontSize: 32, color: '#1C1814', lineHeight: 1.2, marginBottom: 8 }}>
          感情が、通貨になる。
        </h1>
        <p style={{ fontSize: 13, color: '#7A6F66', lineHeight: 1.7, marginBottom: 40, fontFamily: 'var(--font-noto)' }}>
          リアル店舗の接客者に感謝を届ける<br />チップ決済サービス
        </p>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          <Link href="/s/emo-shibuya" style={{
            display: 'block', padding: '16px',
            background: '#1C1814', color: '#FAFAF8',
            borderRadius: 14, fontSize: 15, fontWeight: 600,
            textAlign: 'center', textDecoration: 'none',
            fontFamily: 'var(--font-noto)',
          }}>
            お客様用デモ（QRの先）
          </Link>
          <Link href="/dashboard" style={{
            display: 'block', padding: '16px',
            background: '#FFFFFF', color: '#1C1814',
            border: '1.5px solid #E8E2DA',
            borderRadius: 14, fontSize: 15, fontWeight: 600,
            textAlign: 'center', textDecoration: 'none',
            fontFamily: 'var(--font-noto)',
          }}>
            スタッフダッシュボード
          </Link>
          <Link href="/admin" style={{
            display: 'block', padding: '16px',
            background: '#FFFFFF', color: '#1C1814',
            border: '1.5px solid #E8E2DA',
            borderRadius: 14, fontSize: 15, fontWeight: 600,
            textAlign: 'center', textDecoration: 'none',
            fontFamily: 'var(--font-noto)',
          }}>
            店舗管理者
          </Link>
          <Link href="/register" style={{
            display: 'block', padding: '12px',
            fontSize: 13, color: '#7A6F66',
            textAlign: 'center', textDecoration: 'none',
            fontFamily: 'var(--font-noto)',
          }}>
            スタッフ新規登録 →
          </Link>
        </div>
      </div>
    </main>
  )
}
