import Link from 'next/link'
import { MOCK_STAFF, MOCK_STORE, MOCK_TIPS } from '@/lib/mock-data'
import { StaffAvatar } from '@/components/emo/StaffAvatar'
import { formatJPY } from '@/lib/utils'

export default function AdminPage() {
  const store = MOCK_STORE
  const staff = MOCK_STAFF
  const tips = MOCK_TIPS

  const totalAmount = tips.reduce((sum, t) => sum + t.amount, 0)

  const staffWithTotals = staff.map((s) => {
    const staffTips = tips.filter((t) => t.staff_id === s.id)
    return {
      ...s,
      tipCount: staffTips.length,
      tipTotal: staffTips.reduce((sum, t) => sum + t.amount, 0),
    }
  })

  return (
    <main className="min-h-screen bg-[#1a2744]">
      {/* Header */}
      <div className="px-6 pt-10 pb-6">
        <div className="flex items-center justify-between mb-4">
          <Link href="/" className="text-white/50 text-sm hover:text-white/80 transition-colors">
            ← ホーム
          </Link>
          <Link href="/admin/qr" className="text-[#f5c842] text-sm hover:underline">
            店舗QR
          </Link>
        </div>
        <h1 className="text-white text-2xl font-bold">{store.name}</h1>
        <p className="text-white/50 text-sm">店舗管理ダッシュボード</p>

        {/* Store total */}
        <div className="bg-gradient-to-r from-[#d4a017] to-[#f5c842] rounded-3xl p-6 mt-6">
          <p className="text-[#1a2744]/60 text-sm font-medium">店舗合計チップ</p>
          <p className="text-[#1a2744] text-4xl font-bold mt-1">{formatJPY(totalAmount)}</p>
          <p className="text-[#1a2744]/60 text-sm mt-1">{tips.length}件 / {staff.length}名のスタッフ</p>
        </div>
      </div>

      {/* Staff list */}
      <div className="bg-white rounded-t-3xl px-6 pt-6 pb-12">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-[#1a2744] font-bold text-lg">スタッフ一覧</h2>
          <Link
            href="/admin/staff"
            className="text-[#d4a017] text-sm font-medium hover:underline"
          >
            管理 →
          </Link>
        </div>

        <div className="space-y-3">
          {staffWithTotals
            .sort((a, b) => b.tipTotal - a.tipTotal)
            .map((s) => (
              <div key={s.id} className="flex items-center gap-4 bg-[#1a2744]/5 rounded-2xl px-4 py-4">
                <StaffAvatar nickname={s.nickname} photoUrl={s.photo_url} size={44} />
                <div className="flex-1">
                  <p className="text-[#1a2744] font-bold">{s.nickname}</p>
                  <p className="text-[#1a2744]/50 text-xs">{s.tipCount}件のチップ</p>
                </div>
                <div className="text-right">
                  <p className="text-[#1a2744] font-bold">{formatJPY(s.tipTotal)}</p>
                </div>
              </div>
            ))}
        </div>

        {/* Add staff */}
        <Link
          href="/admin/staff"
          className="mt-4 w-full border-2 border-dashed border-[#d4a017]/40 rounded-2xl py-4 flex items-center justify-center gap-2 text-[#d4a017] font-medium hover:border-[#d4a017] hover:bg-[#d4a017]/5 transition-colors block text-center"
        >
          + スタッフを追加
        </Link>
      </div>
    </main>
  )
}
