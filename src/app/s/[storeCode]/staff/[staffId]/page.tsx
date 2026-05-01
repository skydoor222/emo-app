'use client'

import { useState } from 'react'
import { useRouter, useParams } from 'next/navigation'
import { MOCK_STAFF, MOCK_STORE, TIP_AMOUNTS, TIP_MESSAGES } from '@/lib/mock-data'
import { StaffAvatar } from '@/components/emo/StaffAvatar'
import { formatJPY } from '@/lib/utils'

export default function StaffTipPage() {
  const params = useParams()
  const router = useRouter()
  const [selectedAmount, setSelectedAmount] = useState<number | null>(null)
  const [customAmount, setCustomAmount] = useState('')
  const [selectedMessage, setSelectedMessage] = useState('')
  const [customMessage, setCustomMessage] = useState('')

  const staffId = params.staffId as string
  const storeCode = params.storeCode as string
  const staff = MOCK_STAFF.find((s) => s.id === staffId) ?? MOCK_STAFF[0]
  const store = MOCK_STORE

  const finalAmount = selectedAmount ?? (customAmount ? parseInt(customAmount) : null)
  const finalMessage = customMessage || selectedMessage

  function handlePay() {
    if (!finalAmount || finalAmount < 100) return
    const query = new URLSearchParams({
      staffId,
      amount: String(finalAmount),
      message: finalMessage,
    })
    router.push(`/s/${storeCode}/staff/${staffId}/pay?${query}`)
  }

  return (
    <main className="min-h-screen bg-[#1a2744] flex flex-col">
      {/* Back */}
      <button
        onClick={() => router.back()}
        className="text-white/60 text-sm px-6 pt-6 self-start hover:text-white transition-colors"
      >
        ← 戻る
      </button>

      {/* Staff info */}
      <div className="flex flex-col items-center pt-4 pb-6 px-6">
        <StaffAvatar nickname={staff.nickname} photoUrl={staff.photo_url} size="lg" />
        <h2 className="text-white text-2xl font-bold mt-3">{staff.nickname}</h2>
        {staff.bio && <p className="text-white/60 text-sm mt-1">{staff.bio}</p>}
        <p className="text-[#f5c842] text-sm mt-2">{store.name}</p>
      </div>

      {/* Amount selection */}
      <div className="flex-1 bg-white rounded-t-3xl px-6 pt-6 pb-8">
        <h3 className="text-[#1a2744] font-bold text-lg mb-4">金額を選ぶ</h3>
        <div className="grid grid-cols-2 gap-3 mb-4">
          {TIP_AMOUNTS.map((amount) => (
            <button
              key={amount}
              onClick={() => {
                setSelectedAmount(amount)
                setCustomAmount('')
              }}
              className={`py-4 rounded-2xl font-bold text-xl border-2 transition-all ${
                selectedAmount === amount
                  ? 'bg-gradient-to-r from-[#d4a017] to-[#f5c842] border-transparent text-[#1a2744] shadow-lg scale-105'
                  : 'border-[#e8e0d0] text-[#1a2744] hover:border-[#d4a017]'
              }`}
            >
              {formatJPY(amount)}
            </button>
          ))}
        </div>

        {/* Custom amount */}
        <div className="mb-6">
          <input
            type="number"
            placeholder="金額を入力（例：1500）"
            value={customAmount}
            onChange={(e) => {
              setCustomAmount(e.target.value)
              setSelectedAmount(null)
            }}
            className="w-full border-2 border-[#e8e0d0] rounded-2xl px-4 py-3 text-[#1a2744] focus:border-[#d4a017] outline-none text-lg"
          />
        </div>

        {/* Message presets */}
        <h3 className="text-[#1a2744] font-bold text-lg mb-3">メッセージ（任意）</h3>
        <div className="flex flex-wrap gap-2 mb-3">
          {TIP_MESSAGES.map((msg) => (
            <button
              key={msg}
              onClick={() => {
                setSelectedMessage(msg)
                setCustomMessage('')
              }}
              className={`px-4 py-2 rounded-full text-sm border-2 transition-all ${
                selectedMessage === msg && !customMessage
                  ? 'bg-[#1a2744] border-[#1a2744] text-white'
                  : 'border-[#e8e0d0] text-[#1a2744] hover:border-[#1a2744]'
              }`}
            >
              {msg}
            </button>
          ))}
        </div>

        {/* Custom message */}
        <textarea
          placeholder="メッセージを書く…"
          value={customMessage}
          onChange={(e) => {
            setCustomMessage(e.target.value)
            setSelectedMessage('')
          }}
          rows={2}
          className="w-full border-2 border-[#e8e0d0] rounded-2xl px-4 py-3 text-[#1a2744] focus:border-[#d4a017] outline-none resize-none mb-6"
        />

        {/* Pay button */}
        <button
          onClick={handlePay}
          disabled={!finalAmount || finalAmount < 100}
          className="w-full bg-gradient-to-r from-[#d4a017] to-[#f5c842] text-[#1a2744] font-bold py-5 rounded-2xl text-xl shadow-lg disabled:opacity-40 disabled:cursor-not-allowed hover:opacity-90 transition-opacity"
        >
          {finalAmount ? `${formatJPY(finalAmount)} を贈る` : '金額を選ぶ'}
        </button>
      </div>
    </main>
  )
}
