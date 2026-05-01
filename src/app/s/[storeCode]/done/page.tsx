'use client'

import { useSearchParams } from 'next/navigation'
import { Suspense } from 'react'
import Link from 'next/link'
import { formatJPY } from '@/lib/utils'

function DoneContent() {
  const searchParams = useSearchParams()
  const nickname = searchParams.get('nickname') ?? 'スタッフ'
  const amount = Number(searchParams.get('amount') ?? 0)

  return (
    <main className="min-h-screen bg-[#1a2744] flex flex-col items-center justify-center px-6 text-center">
      {/* Confetti animation placeholder */}
      <div className="text-8xl mb-6 animate-bounce">🎉</div>

      <div className="mb-2">
        <span className="text-6xl">✓</span>
      </div>

      <div className="w-20 h-1 bg-gradient-to-r from-[#d4a017] to-[#f5c842] mx-auto my-6 rounded-full" />

      <h1 className="text-white text-3xl font-bold mb-2">感謝が届きました！</h1>
      <p className="text-[#f5c842] text-xl font-bold mb-1">{nickname} さんへ</p>
      <p className="text-white/80 text-2xl font-bold mb-6">{formatJPY(amount)}</p>

      <p className="text-white/60 text-sm leading-relaxed max-w-xs mb-12">
        あなたの「ありがとう」が、<br />
        {nickname} さんの力になります。
      </p>

      {/* Share / return */}
      <div className="flex flex-col gap-3 w-full max-w-xs">
        <Link
          href="/"
          className="border border-white/30 text-white font-bold py-4 px-8 rounded-2xl text-center hover:bg-white/10 transition-colors"
        >
          トップに戻る
        </Link>
      </div>

      <p className="text-white/20 text-xs mt-12">Powered by EMO</p>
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
