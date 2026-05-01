'use client'

import Link from 'next/link'
import { MOCK_STAFF, MOCK_STORE } from '@/lib/mock-data'
import QRCodeDisplay from './QRCodeDisplay'

export default function QRPage() {
  const staff = MOCK_STAFF[0]
  const store = MOCK_STORE
  const tipUrl = `${typeof window !== 'undefined' ? window.location.origin : 'http://localhost:3000'}/s/${store.store_code}/staff/${staff.id}`

  return (
    <main className="min-h-screen bg-[#1a2744] flex flex-col">
      <div className="px-6 pt-10 pb-6">
        <Link href="/dashboard" className="text-white/60 text-sm hover:text-white transition-colors">
          ← ダッシュボード
        </Link>
        <h1 className="text-white text-2xl font-bold mt-4">あなたのQRコード</h1>
        <p className="text-white/60 text-sm mt-1">レジ横やテーブルに設置してください</p>
      </div>

      <div className="flex-1 bg-white rounded-t-3xl px-6 pt-8 pb-12 flex flex-col items-center">
        {/* QR card (print-ready) */}
        <div className="bg-[#1a2744] rounded-3xl p-6 w-full max-w-xs text-center mb-6 shadow-xl">
          <p className="text-[#f5c842] text-xs font-medium mb-1">EMO</p>
          <p className="text-white font-bold text-xl mb-4">{staff.nickname}</p>
          <div className="bg-white rounded-2xl p-4 inline-block">
            <QRCodeDisplay url={tipUrl} />
          </div>
          <p className="text-white/60 text-xs mt-4">スキャンしてチップを贈る</p>
          <p className="text-white/40 text-xs mt-1">{store.name}</p>
        </div>

        {/* URL preview */}
        <div className="w-full max-w-xs mb-6">
          <p className="text-[#1a2744]/50 text-xs mb-1 text-center">チップURLリンク</p>
          <div className="bg-[#1a2744]/5 rounded-2xl px-4 py-3 text-[#1a2744] text-xs break-all text-center">
            /s/{store.store_code}/staff/{staff.id}
          </div>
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

        <p className="text-[#1a2744]/30 text-xs mt-6 text-center">
          POPにプリントしてレジ横に設置するだけで<br />準備完了です
        </p>
      </div>
    </main>
  )
}
