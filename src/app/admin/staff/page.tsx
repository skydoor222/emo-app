'use client'

import { useState } from 'react'
import Link from 'next/link'
import { MOCK_STAFF } from '@/lib/mock-data'
import { StaffAvatar } from '@/components/emo/StaffAvatar'
import type { Staff } from '@/lib/types'

export default function AdminStaffPage() {
  const [staffList, setStaffList] = useState<Staff[]>(MOCK_STAFF)
  const [addingNew, setAddingNew] = useState(false)
  const [newNickname, setNewNickname] = useState('')

  function handleAdd(e: React.FormEvent) {
    e.preventDefault()
    if (!newNickname.trim()) return
    const newStaff: Staff = {
      id: `staff-${Date.now()}`,
      store_id: 'store-001',
      nickname: newNickname.trim(),
      photo_url: null,
      bio: null,
      email: '',
      created_at: new Date().toISOString(),
      stripe_account_id: null,
      stripe_onboarding_complete: false,
    }
    setStaffList((prev) => [...prev, newStaff])
    setNewNickname('')
    setAddingNew(false)
  }

  function handleRemove(id: string) {
    setStaffList((prev) => prev.filter((s) => s.id !== id))
  }

  return (
    <main className="min-h-screen bg-[#1a2744]">
      <div className="px-6 pt-10 pb-6">
        <Link href="/admin" className="text-white/60 text-sm hover:text-white transition-colors">
          ← 管理ダッシュボード
        </Link>
        <h1 className="text-white text-2xl font-bold mt-4">スタッフ管理</h1>
        <p className="text-white/50 text-sm mt-1">ニックネームのみで登録できます</p>
      </div>

      <div className="bg-white rounded-t-3xl px-6 pt-6 pb-12">
        {/* Staff list */}
        <div className="space-y-3 mb-4">
          {staffList.map((s) => (
            <div key={s.id} className="flex items-center gap-3 bg-[#1a2744]/5 rounded-2xl px-4 py-3">
              <StaffAvatar nickname={s.nickname} photoUrl={s.photo_url} size={44} />
              <div className="flex-1">
                <p className="text-[#1a2744] font-bold">{s.nickname}</p>
                {s.email && <p className="text-[#1a2744]/40 text-xs">{s.email}</p>}
              </div>
              <button
                onClick={() => handleRemove(s.id)}
                className="text-red-400 text-sm hover:text-red-600 transition-colors"
              >
                削除
              </button>
            </div>
          ))}
        </div>

        {/* Add new */}
        {addingNew ? (
          <form onSubmit={handleAdd} className="bg-[#1a2744]/5 rounded-2xl px-4 py-4">
            <p className="text-[#1a2744] font-medium mb-3">スタッフを追加</p>
            <input
              type="text"
              value={newNickname}
              onChange={(e) => setNewNickname(e.target.value)}
              placeholder="ニックネーム（例：たかし）"
              autoFocus
              className="w-full border-2 border-[#e8e0d0] rounded-2xl px-4 py-3 text-[#1a2744] focus:border-[#d4a017] outline-none mb-3"
              required
            />
            <div className="flex gap-3">
              <button
                type="submit"
                className="flex-1 bg-gradient-to-r from-[#d4a017] to-[#f5c842] text-[#1a2744] font-bold py-3 rounded-2xl"
              >
                追加
              </button>
              <button
                type="button"
                onClick={() => setAddingNew(false)}
                className="flex-1 border-2 border-[#e8e0d0] text-[#1a2744] font-bold py-3 rounded-2xl"
              >
                キャンセル
              </button>
            </div>
          </form>
        ) : (
          <button
            onClick={() => setAddingNew(true)}
            className="w-full border-2 border-dashed border-[#d4a017]/40 rounded-2xl py-4 text-[#d4a017] font-medium hover:border-[#d4a017] hover:bg-[#d4a017]/5 transition-colors"
          >
            + スタッフを追加
          </button>
        )}
      </div>
    </main>
  )
}
