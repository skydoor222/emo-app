'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { MOCK_STAFF } from '@/lib/mock-data'
import { StaffAvatar } from '@/components/emo/StaffAvatar'

export default function ProfilePage() {
  const router = useRouter()
  const staff = MOCK_STAFF[0]
  const [nickname, setNickname] = useState(staff.nickname)
  const [bio, setBio] = useState(staff.bio ?? '')
  const [saving, setSaving] = useState(false)

  function handleSave(e: React.FormEvent) {
    e.preventDefault()
    setSaving(true)
    // MVP: モック保存
    setTimeout(() => {
      setSaving(false)
      router.push('/dashboard')
    }, 800)
  }

  return (
    <main className="min-h-screen bg-[#1a2744]">
      <div className="px-6 pt-10 pb-6">
        <Link href="/dashboard" className="text-white/60 text-sm hover:text-white transition-colors">
          ← ダッシュボード
        </Link>
        <h1 className="text-white text-2xl font-bold mt-4">プロフィール設定</h1>
      </div>

      <div className="flex-1 bg-white rounded-t-3xl px-6 pt-8 pb-12">
        {/* Avatar section */}
        <div className="flex flex-col items-center mb-8">
          <StaffAvatar nickname={nickname || 'E'} photoUrl={null} size={112} />
          <button className="text-[#d4a017] text-sm mt-3 font-medium hover:underline">
            写真をアップロード
          </button>
        </div>

        <form onSubmit={handleSave} className="space-y-5">
          <div>
            <label className="text-[#1a2744] font-medium text-sm block mb-1">
              ニックネーム <span className="text-red-400">*</span>
            </label>
            <input
              type="text"
              value={nickname}
              onChange={(e) => setNickname(e.target.value)}
              placeholder="たかし"
              className="w-full border-2 border-[#e8e0d0] rounded-2xl px-4 py-4 text-[#1a2744] focus:border-[#d4a017] outline-none"
              required
            />
            <p className="text-[#1a2744]/40 text-xs mt-1">お客様に表示される名前です</p>
          </div>

          <div>
            <label className="text-[#1a2744] font-medium text-sm block mb-1">
              一言コメント
            </label>
            <textarea
              value={bio}
              onChange={(e) => setBio(e.target.value)}
              placeholder="笑顔でお迎えします！"
              rows={3}
              className="w-full border-2 border-[#e8e0d0] rounded-2xl px-4 py-3 text-[#1a2744] focus:border-[#d4a017] outline-none resize-none"
            />
          </div>

          <div>
            <label className="text-[#1a2744] font-medium text-sm block mb-1">
              メールアドレス
            </label>
            <input
              type="email"
              value={staff.email}
              disabled
              className="w-full border-2 border-[#e8e0d0] rounded-2xl px-4 py-4 text-[#1a2744]/40 bg-[#1a2744]/5 outline-none"
            />
          </div>

          <button
            type="submit"
            disabled={saving}
            className="w-full bg-gradient-to-r from-[#d4a017] to-[#f5c842] text-[#1a2744] font-bold py-4 rounded-2xl text-lg shadow-lg disabled:opacity-60 hover:opacity-90 transition-opacity"
          >
            {saving ? '保存中…' : '保存する'}
          </button>
        </form>
      </div>
    </main>
  )
}
