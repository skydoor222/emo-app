'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'

export default function LoginPage() {
  const router = useRouter()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)

  function handleLogin(e: React.FormEvent) {
    e.preventDefault()
    setLoading(true)
    // MVP: モックログイン
    setTimeout(() => {
      router.push('/dashboard')
    }, 1000)
  }

  return (
    <main className="min-h-screen bg-[#1a2744] flex flex-col justify-center px-6">
      <div className="text-center mb-10">
        <h1 className="text-4xl font-bold text-white tracking-wider">EMO</h1>
        <div className="w-16 h-1 bg-gradient-to-r from-[#d4a017] to-[#f5c842] mx-auto mt-2 rounded-full" />
        <p className="text-white/60 text-sm mt-3">スタッフログイン</p>
      </div>

      <form onSubmit={handleLogin} className="space-y-4">
        <div>
          <label className="text-white/70 text-sm block mb-1">メールアドレス</label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="your@email.com"
            className="w-full bg-white/10 border border-white/20 rounded-2xl px-4 py-4 text-white placeholder-white/30 focus:border-[#d4a017] outline-none"
            required
          />
        </div>
        <div>
          <label className="text-white/70 text-sm block mb-1">パスワード</label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="••••••••"
            className="w-full bg-white/10 border border-white/20 rounded-2xl px-4 py-4 text-white placeholder-white/30 focus:border-[#d4a017] outline-none"
            required
          />
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-gradient-to-r from-[#d4a017] to-[#f5c842] text-[#1a2744] font-bold py-4 rounded-2xl text-lg shadow-lg disabled:opacity-60 hover:opacity-90 transition-opacity mt-2"
        >
          {loading ? 'ログイン中…' : 'ログイン'}
        </button>
      </form>

      <div className="text-center mt-8 space-y-3">
        <Link
          href="/register"
          className="text-[#f5c842] text-sm block hover:underline"
        >
          アカウントを作成する →
        </Link>
        <Link href="/" className="text-white/40 text-xs block hover:text-white/60">
          トップに戻る
        </Link>
      </div>
    </main>
  )
}
