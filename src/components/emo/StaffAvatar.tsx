'use client'

type Props = {
  nickname: string
  emoji?: string
  color?: string
  photoUrl?: string | null
  size?: number
}

export function StaffAvatar({ nickname, emoji, color = '#E8C4A0', photoUrl, size = 56 }: Props) {
  const style = {
    width: size,
    height: size,
    borderRadius: '50%',
    border: '2px solid #E8E2DA',
    flexShrink: 0,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: size * 0.4,
    backgroundColor: color,
    overflow: 'hidden' as const,
  }

  if (photoUrl) {
    return <img src={photoUrl} alt={nickname} style={{ ...style, objectFit: 'cover' }} />
  }

  if (emoji) {
    return <div style={style}>{emoji}</div>
  }

  return (
    <div style={{ ...style, backgroundColor: color, color: '#1C1814', fontWeight: 700, fontSize: size * 0.38 }}>
      {nickname.slice(0, 1)}
    </div>
  )
}
