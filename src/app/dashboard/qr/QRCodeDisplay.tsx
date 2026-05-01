'use client'

import QRCode from 'react-qr-code'

export default function QRCodeDisplay({ url }: { url: string }) {
  return (
    <QRCode
      value={url}
      size={180}
      bgColor="#ffffff"
      fgColor="#1a2744"
    />
  )
}
