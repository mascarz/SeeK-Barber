import { useState } from 'react'
import { motion } from 'framer-motion'
import { Download, Share2 } from 'lucide-react'
import AdminNav from '../../components/AdminNav'

export default function AdminQrcode() {
  const [customUrl, setCustomUrl] = useState(window.location.origin + '/booking')

  const downloadQRCode = () => {
    const svg = document.getElementById('qr-code-svg') as unknown as SVGSVGElement
    if (!svg) return

    const svgData = new XMLSerializer().serializeToString(svg)
    const blob = new Blob([svgData], { type: 'image/svg+xml;charset=utf-8' })
    const url = URL.createObjectURL(blob)

    const link = document.createElement('a')
    link.href = url
    link.download = 'seek-barber-qrcode.svg'
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
    URL.revokeObjectURL(url)
  }

  const shareQRCode = () => {
    const text = `Agende seu horário na SeeK Barber! ${customUrl}`
    const whatsappUrl = `https://wa.me/?text=${encodeURIComponent(text)}`
    window.open(whatsappUrl, '_blank')
  }

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="min-h-screen bg-[#0A0A0A] text-white pb-24">
      <div className="px-4 py-6">
        <h1 className="font-bebas text-4xl mb-6">QR Code de Agendamento</h1>

        <div className="bg-[#111111] border border-[#262626] rounded-2xl p-6 space-y-6">
          <div className="flex flex-col items-center">
            <div className="bg-white p-4 rounded-xl mb-4">
              {/* We'll use a simple QR code SVG for now or qrcode.react */}
              {(() => {
                try {
                  const QRCodeSVG = require('qrcode.react').QRCodeSVG
                  return <QRCodeSVG id="qr-code-svg" value={customUrl} size={256} level="H" />
                } catch (e) {
                  return (
                    <div className="w-64 h-64 flex items-center justify-center bg-gray-100 text-gray-400">
                      Instale qrcode.react para ver o QR Code
                    </div>
                  )
                }
              })()}
            </div>
            <p className="text-sm text-gray-400 text-center">Escaneie para agendar</p>
          </div>

          <div className="space-y-3">
            <label className="block text-sm text-gray-400">URL do Agendamento</label>
            <input
              type="text"
              value={customUrl}
              onChange={(e) => setCustomUrl(e.target.value)}
              className="w-full bg-[#0A0A0A] border border-[#262626] rounded-xl px-4 py-3"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <button
              onClick={downloadQRCode}
              className="flex items-center justify-center gap-2 bg-[#FF6B00] text-[#0A0A0A] font-bold py-4 rounded-xl"
            >
              <Download size={20} />
              Baixar SVG
            </button>
            <button
              onClick={shareQRCode}
              className="flex items-center justify-center gap-2 bg-[#111111] border border-[#262626] text-white font-bold py-4 rounded-xl hover:border-[#FF6B00]"
            >
              <Share2 size={20} />
              Compartilhar
            </button>
          </div>
        </div>
      </div>

      <AdminNav />
    </motion.div>
  )
}
