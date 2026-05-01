'use client'

import { getInitials } from '@/lib/utils'

type Props = {
  nickname: string
  photoUrl?: string | null
  size?: 'sm' | 'md' | 'lg'
}

const sizes = {
  sm: 'w-12 h-12 text-lg',
  md: 'w-20 h-20 text-2xl',
  lg: 'w-28 h-28 text-4xl',
}

export function StaffAvatar({ nickname, photoUrl, size = 'md' }: Props) {
  if (photoUrl) {
    return (
      <img
        src={photoUrl}
        alt={nickname}
        className={`${sizes[size]} rounded-full object-cover`}
      />
    )
  }

  return (
    <div
      className={`${sizes[size]} rounded-full bg-gradient-to-br from-[#d4a017] to-[#f5c842] flex items-center justify-center font-bold text-[#1a2744]`}
    >
      {getInitials(nickname)}
    </div>
  )
}
