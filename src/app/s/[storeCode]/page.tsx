import Link from 'next/link'
import { MOCK_STAFF, MOCK_STORE } from '@/lib/mock-data'
import { StaffAvatar } from '@/components/emo/StaffAvatar'

export default function StorePage() {
  const store = MOCK_STORE
  const staff = MOCK_STAFF

  return (
    <main className="min-h-screen bg-[#1a2744]">
      {/* Header */}
      <div className="px-6 pt-10 pb-6 text-center">
        <div className="w-16 h-16 bg-gradient-to-br from-[#d4a017] to-[#f5c842] rounded-2xl flex items-center justify-center mx-auto mb-3">
          <span className="text-[#1a2744] font-bold text-xl">EMO</span>
        </div>
        <h1 className="text-white text-2xl font-bold">{store.name}</h1>
        <p className="text-[#f5c842]/80 text-sm mt-1">スタッフを選んでチップを贈ろう</p>
      </div>

      {/* Staff grid */}
      <div className="px-6 pb-12">
        <div className="grid grid-cols-2 gap-4">
          {staff.map((s) => (
            <Link
              key={s.id}
              href={`/s/${store.store_code}/staff/${s.id}`}
              className="bg-white/10 backdrop-blur-sm rounded-2xl p-5 flex flex-col items-center gap-3 hover:bg-white/20 transition-colors active:scale-95"
            >
              <StaffAvatar nickname={s.nickname} photoUrl={s.photo_url} size="md" />
              <div className="text-center">
                <p className="text-white font-bold text-lg">{s.nickname}</p>
                {s.bio && (
                  <p className="text-white/60 text-xs mt-1 leading-relaxed line-clamp-2">
                    {s.bio}
                  </p>
                )}
              </div>
            </Link>
          ))}
        </div>
      </div>

      {/* Footer */}
      <div className="text-center pb-8">
        <p className="text-white/30 text-xs">Powered by EMO</p>
      </div>
    </main>
  )
}
