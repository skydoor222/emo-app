import Link from 'next/link'
import { MOCK_STORE } from '@/lib/mock-data'
import AdminQRDisplay from './AdminQRDisplay'

export default function AdminQRPage() {
  const store = MOCK_STORE
  const storeUrl = `/s/${store.store_code}`

  return (
    <main className="min-h-screen bg-[#1a2744] flex flex-col">
      <div className="px-6 pt-10 pb-6">
        <Link href="/admin" className="text-white/60 text-sm hover:text-white transition-colors">
          ← 管理ダッシュボード
        </Link>
        <h1 className="text-white text-2xl font-bold mt-4">店舗用QRコード</h1>
        <p className="text-white/60 text-sm mt-1">レジ横のPOPに使用してください</p>
      </div>

      <div className="flex-1 bg-white rounded-t-3xl px-6 pt-8 pb-12 flex flex-col items-center">
        {/* Store QR card */}
        <div className="bg-[#1a2744] rounded-3xl p-6 w-full max-w-xs text-center mb-6 shadow-xl">
          <p className="text-[#f5c842] text-xs font-medium mb-1">EMO</p>
          <p className="text-white font-bold text-xl mb-1">{store.name}</p>
          <p className="text-white/60 text-sm mb-4">スタッフを選んでチップを贈ろう</p>
          <div className="bg-white rounded-2xl p-4 inline-block">
            <AdminQRDisplay storeUrl={storeUrl} />
          </div>
          <p className="text-white/60 text-xs mt-4">スキャンして担当スタッフを選ぶ</p>
        </div>

        {/* Info */}
        <div className="w-full max-w-xs bg-[#1a2744]/5 rounded-2xl px-4 py-3 mb-6 text-center">
          <p className="text-[#1a2744]/50 text-xs">
            このQRを読み込むとスタッフ一覧ページが開きます。<br />
            お客様はそこから担当者を選んでチップを贈れます。
          </p>
        </div>

        {/* Actions */}
        <div className="flex flex-col gap-3 w-full max-w-xs">
          <button className="bg-gradient-to-r from-[#d4a017] to-[#f5c842] text-[#1a2744] font-bold py-4 rounded-2xl shadow-lg hover:opacity-90 transition-opacity">
            PNG でダウンロード
          </button>
          <button className="border-2 border-[#1a2744]/20 text-[#1a2744] font-bold py-4 rounded-2xl hover:border-[#1a2744]/40 transition-colors">
            PDF でダウンロード（POP用）
          </button>
        </div>
      </div>
    </main>
  )
}
