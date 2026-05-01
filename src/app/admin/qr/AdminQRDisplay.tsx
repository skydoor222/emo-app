'use client'

import QRCode from 'react-qr-code'

export default function AdminQRDisplay({ storeUrl }: { storeUrl: string }) {
  const fullUrl = `${typeof window !== 'undefined' ? window.location.origin : 'http://localhost:3000'}${storeUrl}`
  return (
    <QRCode
      value={fullUrl}
      size={180}
      bgColor="#ffffff"
      fgColor="#1a2744"
    />
  )
}
