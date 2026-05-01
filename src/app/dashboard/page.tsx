'use client'

import Link from 'next/link'
import { MOCK_STAFF, MOCK_TIPS } from '@/lib/mock-data'
import { StaffAvatar } from '@/components/emo/StaffAvatar'
import { formatJPY } from '@/lib/utils'

export default function DashboardPage() {
  // MVP: モックデータ — staff-001固定
  const staff = MOCK_STAFF[0]
  const tips = MOCK_TIPS.filter((t) => t.staff_id === staff.id)
  const totalAmount = tips.reduce((sum, t) => sum + t.amount, 0)

  function formatDate(isoString: string) {
    const d = new Date(isoString)
    return `${d.getMonth() + 1}/${d.getDate()} ${d.getHours()}:${String(d.getMinutes()).padStart(2, '0')}`
  }

  return (
    <main className="min-h-screen bg-[#1a2744]">
      {/* Header */}
      <div className="px-6 pt-10 pb-6">
        <div className="flex items-center justify-between mb-6">
          <Link href="/" className="text-white/50 text-sm hover:text-white/80 transition-colors">
            ← ホーム
          </Link>
          <Link href="/dashboard/profile" className="text-[#f5c842] text-sm hover:underline">
            プロフィール編集
          </Link>
        </div>

        <div className="flex items-center gap-4 mb-6">
          <StaffAvatar nickname={staff.nickname} photoUrl={staff.photo_url} size="sm" />
          <div>
            <p className="text-white font-bold text-xl">{staff.nickname}</p>
            <p className="text-white/50 text-sm">スタッフダッシュボード</p>
          </div>
        </div>

        {/* Total */}
        <div className="bg-gradient-to-r from-[#d4a017] to-[#f5c842] rounded-3xl p-6 mb-4">
          <p className="text-[#1a2744]/60 text-sm font-medium">累計受取チップ</p>
          <p className="text-[#1a2744] text-4xl font-bold mt-1">{formatJPY(totalAmount)}</p>
          <p className="text-[#1a2744]/60 text-sm mt-2">{tips.length}件のチップ</p>
        </div>
      </div>

      {/* Action buttons */}
      <div className="px-6 pb-4 grid grid-cols-2 gap-3">
        <Link
          href="/dashboard/qr"
          className="bg-white/10 rounded-2xl p-4 flex flex-col items-center gap-2 hover:bg-white/20 transition-colors"
        >
          <span className="text-3xl">⬛</span>
          <span className="text-white text-sm font-medium">QRコードを見る</span>
        </Link>
        <button className="bg-white/10 rounded-2xl p-4 flex flex-col items-center gap-2 hover:bg-white/20 transition-colors">
          <span className="text-3xl">📋</span>
          <span className="text-white text-sm font-medium">CSV出力</span>
        </button>
      </div>

      {/* Recent tips */}
      <div className="px-6 pt-4 pb-12">
        <h3 className="text-white/70 text-sm font-medium mb-3">最近のチップ</h3>
        {tips.length === 0 ? (
          <div className="text-center py-12 text-white/40">
            <p className="text-4xl mb-3">💛</p>
            <p className="text-sm">まだチップを受け取っていません</p>
            <p className="text-xs mt-1">QRコードを設置してみましょう！</p>
          </div>
        ) : (
          <div className="space-y-3">
            {[...tips].reverse().map((tip) => (
              <div
                key={tip.id}
                className="bg-white/10 rounded-2xl px-5 py-4 flex items-center justify-between"
              >
                <div>
                  <p className="text-white font-bold">{formatJPY(tip.amount)}</p>
                  {tip.message && (
                    <p className="text-white/60 text-sm mt-0.5">「{tip.message}」</p>
                  )}
                  <p className="text-white/30 text-xs mt-1">{formatDate(tip.created_at)}</p>
                </div>
                <span className="text-[#f5c842] text-2xl">💛</span>
              </div>
            ))}
          </div>
        )}
      </div>
    </main>
  )
}
