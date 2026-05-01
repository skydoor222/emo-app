'use client'

import { useRouter, useParams, useSearchParams } from 'next/navigation'
import { Suspense, useState } from 'react'
import { MOCK_STAFF, MOCK_STORE } from '@/lib/mock-data'
import { StaffAvatar } from '@/components/emo/StaffAvatar'
import { formatJPY } from '@/lib/utils'

function PayContent() {
  const params = useParams()
  const searchParams = useSearchParams()
  const router = useRouter()
  const [processing, setProcessing] = useState(false)

  const storeCode = params.storeCode as string
  const staffId = params.staffId as string
  const amount = Number(searchParams.get('amount') ?? 0)
  const message = searchParams.get('message') ?? ''

  const staff = MOCK_STAFF.find((s) => s.id === staffId) ?? MOCK_STAFF[0]
  const store = MOCK_STORE

  function handlePay() {
    setProcessing(true)
    // MVP: モック決済 — 1.5秒後に完了画面へ
    setTimeout(() => {
      router.push(`/s/${storeCode}/done?nickname=${encodeURIComponent(staff.nickname)}&amount=${amount}`)
    }, 1500)
  }

  return (
    <main className="min-h-screen bg-[#1a2744] flex flex-col">
      <button
        onClick={() => router.back()}
        className="text-white/60 text-sm px-6 pt-6 self-start hover:text-white transition-colors"
      >
        ← 戻る
      </button>

      <div className="flex flex-col items-center pt-6 pb-8 px-6">
        <StaffAvatar nickname={staff.nickname} photoUrl={staff.photo_url} size="md" />
        <h2 className="text-white text-xl font-bold mt-3">{staff.nickname} さんへ</h2>
        <p className="text-[#f5c842]/70 text-sm">{store.name}</p>
      </div>

      <div className="flex-1 bg-white rounded-t-3xl px-6 pt-6 pb-10">
        {/* Tip summary */}
        <div className="bg-[#1a2744]/5 rounded-2xl p-5 mb-6">
          <div className="flex justify-between items-center mb-3">
            <span className="text-[#1a2744]/60 text-sm">チップ金額</span>
            <span className="text-[#1a2744] font-bold text-2xl">{formatJPY(amount)}</span>
          </div>
          {message && (
            <div className="border-t border-[#1a2744]/10 pt-3">
              <span className="text-[#1a2744]/60 text-sm block mb-1">メッセージ</span>
              <span className="text-[#1a2744] text-sm">「{message}」</span>
            </div>
          )}
        </div>

        {/* Payment methods - MVP mock */}
        <h3 className="text-[#1a2744] font-bold text-lg mb-3">お支払い方法</h3>
        <div className="space-y-3 mb-6">
          <div className="border-2 border-[#d4a017] rounded-2xl p-4 flex items-center gap-3 bg-[#d4a017]/5">
            <div className="w-8 h-5 bg-gradient-to-r from-blue-600 to-blue-400 rounded-sm" />
            <span className="text-[#1a2744] font-medium">クレジットカード</span>
            <span className="ml-auto text-[#d4a017] text-xs font-bold">選択中</span>
          </div>
          <div className="border-2 border-[#e8e0d0] rounded-2xl p-4 flex items-center gap-3 opacity-50">
            <div className="w-8 h-5 bg-black rounded-sm flex items-center justify-center">
              <span className="text-white text-[8px] font-bold">Pay</span>
            </div>
            <span className="text-[#1a2744] font-medium">Apple Pay</span>
            <span className="ml-auto text-[#1a2744]/40 text-xs">準備中</span>
          </div>
        </div>

        {/* Card input placeholder */}
        <div className="bg-[#1a2744]/5 rounded-2xl p-4 mb-6 space-y-3">
          <div className="bg-white border-2 border-[#e8e0d0] rounded-xl px-4 py-3 text-[#1a2744]/40 text-sm">
            カード番号
          </div>
          <div className="flex gap-3">
            <div className="flex-1 bg-white border-2 border-[#e8e0d0] rounded-xl px-4 py-3 text-[#1a2744]/40 text-sm">
              有効期限
            </div>
            <div className="flex-1 bg-white border-2 border-[#e8e0d0] rounded-xl px-4 py-3 text-[#1a2744]/40 text-sm">
              CVC
            </div>
          </div>
          <p className="text-[#1a2744]/40 text-xs text-center">
            ※ MVPデモのため実際の決済は発生しません
          </p>
        </div>

        <button
          onClick={handlePay}
          disabled={processing}
          className="w-full bg-gradient-to-r from-[#d4a017] to-[#f5c842] text-[#1a2744] font-bold py-5 rounded-2xl text-xl shadow-lg disabled:opacity-60 hover:opacity-90 transition-all"
        >
          {processing ? '処理中…' : `${formatJPY(amount)} を送る`}
        </button>

        <p className="text-center text-[#1a2744]/40 text-xs mt-4">
          🔒 銀行レベルの暗号化で保護されています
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
