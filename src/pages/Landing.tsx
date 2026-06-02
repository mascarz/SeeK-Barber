import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { useAppContext } from '../App'
import { Calendar, Instagram, MapPin, Phone, Star, ChevronRight, X } from 'lucide-react'
import { useState } from 'react'

export default function Landing() {
  const navigate = useNavigate()
  const { services, gallery, settings } = useAppContext()
  const [selectedPhoto, setSelectedPhoto] = useState<string | null>(null)

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="min-h-screen">
      <section className="relative h-screen flex flex-col justify-center items-center text-center px-4 py-20" style={{ background: 'linear-gradient(to bottom, rgba(10,10,10,0.7), rgba(10,10,10,0.95)), url(https://images.unsplash.com/photo-1503951914875-452162b0f3f1?w=1200&h=800&fit=crop)', backgroundSize: 'cover', backgroundPosition: 'center' }}>
        <motion.div initial={{ y: -20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.2 }}>
          <h1 className="font-bebas text-6xl md:text-8xl text-primary tracking-wider">SEEK BARBER</h1>
          <p className="text-xl text-gray-300 mt-2">Estilo e tradição</p>
        </motion.div>
        <motion.div initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.4 }} className="flex flex-col sm:flex-row gap-4 mt-10">
          <button onClick={() => navigate('/booking')} className="bg-primary text-background font-bold px-8 py-4 rounded-xl hover:opacity-90 transition-all flex items-center justify-center gap-2">
            <Calendar size={20} />
            Agendar Agora
          </button>
          <button onClick={() => navigate('/login')} className="border-2 border-white/50 text-white font-bold px-8 py-4 rounded-xl hover:border-primary hover:text-primary transition-all">
            Área do Dono
          </button>
        </motion.div>
      </section>

      <section className="px-4 py-16">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-bebas text-5xl text-center mb-10">NOSSOS SERVIÇOS</h2>
          <div className="grid gap-4">
            {services.filter(s => s.active).map((service) => (
              <motion.div key={service.id} initial={{ x: -20, opacity: 0 }} whileInView={{ x: 0, opacity: 1 }} viewport={{ once: true }} className="bg-card border border-border/50 rounded-2xl p-6">
                <div className="flex justify-between items-center">
                  <div>
                    <h3 className="text-xl font-bold">{service.name}</h3>
                    <p className="text-gray-400 mt-1">{service.description}</p>
                    <p className="text-gray-500 text-sm mt-1">{service.duration_minutes} minutos</p>
                  </div>
                  <div className="text-primary text-2xl font-bold">R$ {service.price.toFixed(2)}</div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="px-4 py-16 bg-card/50">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-bebas text-5xl text-center mb-10">GALERIA</h2>
          <div className="grid grid-cols-3 gap-3">
            {gallery.filter(p => p.active).map((photo) => (
              <motion.div key={photo.id} initial={{ scale: 0.9, opacity: 0 }} whileInView={{ scale: 1, opacity: 1 }} viewport={{ once: true }} className="relative aspect-square rounded-xl overflow-hidden cursor-pointer" onClick={() => setSelectedPhoto(photo.image_url)}>
                <img src={photo.image_url} alt={photo.caption} className="w-full h-full object-cover" />
                {photo.featured && <div className="absolute top-2 right-2"><Star className="text-primary fill-primary" size={16} /></div>}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="px-4 py-20">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="font-bebas text-5xl mb-6">PRONTO PARA MUDAR DE VISUAL?</h2>
          <button onClick={() => navigate('/booking')} className="bg-primary text-background font-bold px-10 py-5 rounded-xl text-xl flex items-center gap-2 mx-auto">
            Agendar Agora
            <ChevronRight size={24} />
          </button>
        </div>
      </section>

      <footer className="px-4 py-10 border-t border-border/50">
        <div className="max-w-4xl mx-auto text-center text-gray-400">
          <h3 className="font-bebas text-3xl mb-4">{settings.shop_name}</h3>
          <div className="flex flex-col gap-2 mb-6">
            <div className="flex items-center justify-center gap-2"><MapPin size={18} /> {settings.address}</div>
            <div className="flex items-center justify-center gap-2"><Phone size={18} /> ({settings.phone.slice(0, 2)}) {settings.phone.slice(2)}</div>
            <div className="flex items-center justify-center gap-2"><Instagram size={18} /> {settings.instagram}</div>
          </div>
        </div>
      </footer>

      {selectedPhoto && (
        <div className="fixed inset-0 bg-black/95 flex items-center justify-center z-50 p-4" onClick={() => setSelectedPhoto(null)}>
          <button onClick={() => setSelectedPhoto(null)} className="absolute top-4 right-4 text-white"><X size={32} /></button>
          <img src={selectedPhoto} alt="Full" className="max-w-full max-h-[80vh] rounded-xl" />
        </div>
      )}
    </motion.div>
  )
}
