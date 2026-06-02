import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { useAppContext } from '../App'
import { Calendar, Instagram, MapPin, Phone, Star, ChevronRight, X, Scissors, Zap, Clock, Sparkles } from 'lucide-react'
import { useState } from 'react'

export default function Landing() {
  const navigate = useNavigate()
  const { services, gallery, settings } = useAppContext()
  const [selectedPhoto, setSelectedPhoto] = useState<string | null>(null)

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="min-h-screen relative">
      {/* Animated background radial gradient */}
      <div className="fixed inset-0 pointer-events-none bg-gradient-radial opacity-50" />

      {/* Hero Section - Premium Design */}
      <section className="relative min-h-screen flex flex-col justify-center items-center text-center px-4 py-20 overflow-hidden">
        <div className="absolute inset-0" style={{
          background: 'linear-gradient(180deg, rgba(5,5,5,0.85) 0%, rgba(5,5,5,0.98) 100%), url(https://images.unsplash.com/photo-1503951914875-452162b0f3f1?w=1920&h=1080&fit=crop)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }} />

        {/* Premium floating elements for depth */}
        <motion.div animate={{ y: [0, -15, 0] }} transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }} className="absolute top-20 left-10 opacity-20">
          <Scissors size={80} className="text-primary" />
        </motion.div>
        <motion.div animate={{ y: [0, 15, 0] }} transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut', delay: 1 }} className="absolute bottom-32 right-10 opacity-20">
          <Sparkles size={60} className="text-primary" />
        </motion.div>

        <div className="relative z-10">
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.7, ease: 'easeOut' }}
            className="mb-6"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-primary/30 bg-primary/10 text-primary text-sm font-medium mb-8">
              <Star fill="#f97316" size={14} />
              <span>Estilo Premium & Atendimento Exclusivo</span>
            </div>
          </motion.div>

          <motion.h1
            initial={{ y: -30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.3, duration: 0.8, ease: 'easeOut' }}
            className="font-display text-6xl md:text-8xl lg:text-9xl tracking-tighter mb-4"
          >
            <span className="text-white">SEEK</span> <span className="text-gradient">BARBER</span>
          </motion.h1>
          
          <motion.p
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.5, duration: 0.6 }}
            className="text-xl md:text-2xl text-muted-foreground max-w-2xl mx-auto leading-relaxed"
          >
            Onde a arte do barbear se encontra com a excelência do atendimento premium
          </motion.p>

          <motion.div
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.7, duration: 0.6 }}
            className="flex flex-col sm:flex-row gap-4 mt-12 justify-center"
          >
            <button
              onClick={() => navigate('/booking')}
              className="btn-premium bg-gradient-primary text-background font-bold px-10 py-5 rounded-2xl hover:shadow-glow transition-all flex items-center justify-center gap-3 text-lg shadow-card"
            >
              <Calendar size={22} />
              Agendar Agora
            </button>
            <button
              onClick={() => navigate('/login')}
              className="glass text-white font-bold px-10 py-5 rounded-2xl hover:bg-white/10 transition-all flex items-center justify-center gap-3 text-lg"
            >
              Área do Dono
            </button>
          </motion.div>
        </div>
      </section>

      {/* Features Section - Premium Cards */}
      <section className="px-4 py-20 relative">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="font-display text-5xl md:text-6xl mb-4">Por que nos escolher?</h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">Experiência de barbearia elevada ao mais alto nível</p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-6">
            {[
              { icon: Zap, title: 'Atendimento Rápido', desc: 'Pontualidade garantida em todos os agendamentos' },
              { icon: Star, title: 'Profissionais Experientes', desc: 'Barbeiros certificados com anos de experiência' },
              { icon: Clock, title: 'Horários Flexíveis', desc: 'Agende quando quiser, de manhã à noite' }
            ].map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -8, transition: { duration: 0.3 } }}
                className="glass p-8 rounded-3xl hover:shadow-card-hover transition-all duration-300"
              >
                <div className="w-16 h-16 bg-gradient-primary rounded-2xl flex items-center justify-center mb-6">
                  <feature.icon size={32} className="text-background" />
                </div>
                <h3 className="text-2xl font-bold mb-3">{feature.title}</h3>
                <p className="text-muted-foreground">{feature.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Section - Premium Grid */}
      <section className="px-4 py-20 bg-gradient-to-b from-background to-background-secondary">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="font-display text-5xl md:text-6xl mb-4">Nossos Serviços</h2>
            <p className="text-muted-foreground text-lg">Qualidade premium em cada detalhe</p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-6">
            {services.filter(s => s.active).map((service, index) => (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ scale: 1.02, transition: { duration: 0.3 } }}
                className="glass p-8 rounded-3xl hover:shadow-card-hover transition-all duration-300 group cursor-pointer"
                onClick={() => { navigate('/booking'); }}
              >
                <div className="flex justify-between items-start">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-3">
                      <div className="w-10 h-10 bg-primary/20 rounded-xl flex items-center justify-center">
                        <Scissors size={20} className="text-primary" />
                      </div>
                      <h3 className="text-2xl font-bold group-hover:text-gradient transition-all">{service.name}</h3>
                    </div>
                    <p className="text-muted-foreground mb-3">{service.description}</p>
                    <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-accent text-sm text-muted-foreground">
                      <Clock size={14} />
                      {service.duration_minutes} minutos
                    </span>
                  </div>
                  <div className="text-3xl font-bold text-gradient">
                    R$ {service.price.toFixed(2)}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery Section - Modern Masonry */}
      <section className="px-4 py-20">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="font-display text-5xl md:text-6xl mb-4">Nossa Galeria</h2>
            <p className="text-muted-foreground text-lg">Arte em cada corte</p>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {gallery.filter(p => p.active).map((photo, index) => (
              <motion.div
                key={photo.id}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
                whileHover={{ scale: 1.05, zIndex: 10 }}
                className={`relative aspect-square rounded-2xl overflow-hidden cursor-pointer group ${photo.featured ? 'md:col-span-2 md:row-span-2' : ''}`}
                onClick={() => setSelectedPhoto(photo.image_url)}
              >
                <img
                  src={photo.image_url}
                  alt={photo.caption}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                {photo.featured && (
                  <div className="absolute top-4 right-4">
                    <div className="flex items-center gap-2 px-3 py-1.5 bg-black/50 backdrop-blur-sm rounded-full text-sm">
                      <Star fill="#f97316" size={14} className="text-primary" />
                      <span>Destacado</span>
                    </div>
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section - Premium */}
      <section className="px-4 py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-primary opacity-10" />
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="font-display text-5xl md:text-7xl mb-6">
              Pronto para transformar seu visual?
            </h2>
            <p className="text-xl text-muted-foreground mb-10 max-w-xl mx-auto">
              Agende seu horário e experimente o melhor atendimento de barbearia
            </p>
            <button
              onClick={() => navigate('/booking')}
              className="btn-premium bg-gradient-primary text-background font-bold px-12 py-6 rounded-3xl text-xl flex items-center gap-3 mx-auto hover:shadow-glow transition-all shadow-card"
            >
              Agendar Agora
              <ChevronRight size={28} />
            </button>
          </motion.div>
        </div>
      </section>

      {/* Footer - Premium */}
      <footer className="px-4 py-16 border-t border-border-secondary">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 mb-12">
            <div>
              <h3 className="font-display text-4xl mb-4">{settings.shop_name}</h3>
              <p className="text-muted-foreground text-lg leading-relaxed">
                A excelência em barbearia com atendimento personalizado e ambiente exclusivo.
              </p>
            </div>
            <div className="space-y-4">
              <div className="flex items-center gap-3 text-muted-foreground">
                <div className="w-10 h-10 bg-accent rounded-xl flex items-center justify-center">
                  <MapPin size={20} className="text-primary" />
                </div>
                <span>{settings.address}</span>
              </div>
              <div className="flex items-center gap-3 text-muted-foreground">
                <div className="w-10 h-10 bg-accent rounded-xl flex items-center justify-center">
                  <Phone size={20} className="text-primary" />
                </div>
                <span>({settings.phone.slice(0, 2)}) {settings.phone.slice(2)}</span>
              </div>
              <div className="flex items-center gap-3 text-muted-foreground">
                <div className="w-10 h-10 bg-accent rounded-xl flex items-center justify-center">
                  <Instagram size={20} className="text-primary" />
                </div>
                <span>{settings.instagram}</span>
              </div>
            </div>
          </div>
          <div className="pt-8 border-t border-border-secondary text-center text-muted-foreground">
            <p>&copy; {new Date().getFullYear()} {settings.shop_name}. Todos os direitos reservados.</p>
          </div>
        </div>
      </footer>

      {/* Photo Modal - Premium */}
      {selectedPhoto && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-black/95 flex items-center justify-center z-50 p-4 backdrop-blur-sm"
          onClick={() => setSelectedPhoto(null)}
        >
          <button
            onClick={() => setSelectedPhoto(null)}
            className="absolute top-6 right-6 text-white hover:text-primary transition-colors"
          >
            <X size={40} />
          </button>
          <motion.img
            initial={{ scale: 0.9 }}
            animate={{ scale: 1 }}
            src={selectedPhoto}
            alt="Full"
            className="max-w-full max-h-[85vh] rounded-3xl shadow-2xl"
          />
        </motion.div>
      )}
    </motion.div>
  )
}
