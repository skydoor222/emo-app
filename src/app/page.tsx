import Link from 'next/link'

export default function Home() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center bg-[#1a2744] px-6">
      <div className="text-center w-full max-w-xs">
        <h1 className="text-6xl font-bold text-white tracking-wider mb-2">EMO</h1>
        <div className="w-32 h-1 bg-gradient-to-r from-[#d4a017] to-[#f5c842] mx-auto mb-4 rounded-full" />
        <p className="text-[#f5c842] text-lg mb-12">感情が、通貨になる。</p>

        <div className="flex flex-col gap-4">
          <Link
            href="/s/emo-shibuya"
            className="bg-gradient-to-r from-[#d4a017] to-[#f5c842] text-[#1a2744] font-bold py-4 px-8 rounded-2xl text-center text-lg shadow-lg hover:opacity-90 transition-opacity"
          >
            お客様用デモ（QRの先）
          </Link>
          <Link
            href="/dashboard"
            className="border border-[#d4a017] text-[#f5c842] font-bold py-4 px-8 rounded-2xl text-center text-lg hover:bg-[#d4a017]/10 transition-colors"
          >
            スタッフダッシュボード
          </Link>
          <Link
            href="/admin"
            className="border border-white/30 text-white/70 font-bold py-4 px-8 rounded-2xl text-center text-lg hover:bg-white/10 transition-colors"
          >
            店舗管理者
          </Link>
          <Link
            href="/register"
            className="text-white/50 text-sm text-center mt-2 hover:text-white/80 transition-colors"
          >
            スタッフ新規登録 →
          </Link>
        </div>
      </div>
    </main>
  )
}
