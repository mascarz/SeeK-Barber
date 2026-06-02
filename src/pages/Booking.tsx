import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { useAppContext, Service, Barber, Client, Coupon } from '../App'
import {
  ChevronLeft, Calendar, Clock, User, ArrowRight, CheckCircle,
  UserPlus, Tag, X, Star
} from 'lucide-react'

export default function Booking() {
  const navigate = useNavigate()
  const { services, barbers, appointments, dispatch, clients, currentClientId, coupons } = useAppContext()
  const [step, setStep] = useState(1)
  const [selectedService, setSelectedService] = useState<Service | null>(null)
  const [selectedBarber, setSelectedBarber] = useState<Barber | null>(null)
  const [selectedDate, setSelectedDate] = useState<string>(new Date().toISOString().split('T')[0])
  const [selectedTime, setSelectedTime] = useState<string>('')
  const [clientName, setClientName] = useState('')
  const [clientPhone, setClientPhone] = useState('')
  const [notes, setNotes] = useState('')
  const [success, setSuccess] = useState(false)
  const [couponCode, setCouponCode] = useState('')
  const [appliedCoupon, setAppliedCoupon] = useState<Coupon | null>(null)
  const [referralCode, setReferralCode] = useState('')
  const [showWaitlistModal, setShowWaitlistModal] = useState(false)
  const [waitlistTime, setWaitlistTime] = useState('')

  // Pre-fill data if current client exists
  useEffect(() => {
    if (currentClientId) {
      const client = clients.find(c => c.id === currentClientId)
      if (client) {
        setClientName(client.name)
        setClientPhone(client.phone)
      }
    }
  }, [currentClientId, clients])

  const timeSlots = ['09:00', '09:30', '10:00', '10:30', '11:00', '11:30', '14:00', '14:30', '15:00', '15:30', '16:00', '16:30', '17:00', '17:30', '18:00']

  const weekDates = Array.from({ length: 7 }, (_, i) => {
    const date = new Date()
    date.setDate(date.getDate() + i)
    return date
  })

  const weekDays = ['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb']

  const isBarberWorking = (date: Date) => {
    if (!selectedBarber) return false
    const dayName = weekDays[date.getDay()]
    let scheduleKey: string
    if (dayName === 'Dom') {
      scheduleKey = 'dom'
    } else if (dayName === 'Seg') {
      scheduleKey = 'seg'
    } else if (dayName === 'Ter') {
      scheduleKey = 'ter'
    } else if (dayName === 'Qua') {
      scheduleKey = 'qua'
    } else if (dayName === 'Qui') {
      scheduleKey = 'qui'
    } else if (dayName === 'Sex') {
      scheduleKey = 'sex'
    } else {
      scheduleKey = 'sab'
    }
    
    // Garante que o schedule existe e tem estrutura correta
    if (!selectedBarber.schedule) {
      return selectedBarber.working_days?.includes(date.getDay()) ?? true
    }
    
    const scheduleDay = selectedBarber.schedule[scheduleKey as keyof typeof selectedBarber.schedule]
    if (scheduleDay && typeof scheduleDay.enabled === 'boolean') {
      return scheduleDay.enabled
    }
    
    // Fallback para working_days se o schedule não existir
    return selectedBarber.working_days?.includes(date.getDay()) ?? true
  }

  const isTimeSlotAvailable = (time: string) => {
    if (!selectedBarber || !selectedDate) return false
    return !appointments.some(a =>
      a.barber_id === selectedBarber.id &&
      a.date === selectedDate &&
      a.time === time &&
      a.status !== 'cancelled'
    )
  }

  const handleTimeSelect = (time: string) => {
    if (isTimeSlotAvailable(time)) {
      setSelectedTime(time)
    } else {
      setWaitlistTime(time)
      setShowWaitlistModal(true)
    }
  }

  const applyCoupon = () => {
    const coupon = coupons.find(c => 
      c.code.toUpperCase() === couponCode.toUpperCase() && 
      c.active && 
      new Date(c.valid_until) > new Date() && 
      c.used_count < c.max_uses
    )
    if (!coupon) {
      alert('Cupom inválido ou expirado')
      return
    }
    if (coupon.used_count >= coupon.max_uses) {
      alert('Cupom já atingiu o número máximo de usos')
      return
    }
    setAppliedCoupon(coupon)
    setCouponCode('')
  }

  const calculateFinalPrice = () => {
    if (!selectedService) return 0
    let price = selectedService.price
    if (appliedCoupon) {
      if (appliedCoupon.discount_type === 'percentage') {
        price -= (price * appliedCoupon.discount_value) / 100
      } else {
        price -= appliedCoupon.discount_value
      }
    }
    return Math.max(0, price)
  }

  const clientHistory = appointments.filter(
    a => (a.client_phone === clientPhone || a.client_name.toLowerCase() === clientName.toLowerCase()) && a.status === 'completed'
  )

  const addToWaitlist = () => {
    if (!clientName || !clientPhone) {
      alert('Por favor, preencha seu nome e WhatsApp')
      return
    }

    const newEntry = {
      id: Date.now().toString(),
      date: selectedDate,
      time: waitlistTime,
      client_name: clientName,
      client_phone: clientPhone,
      barber_id: selectedBarber?.id,
      created_at: new Date().toISOString(),
      notified: false
    }

    dispatch({ type: 'ADD_WAITLIST_ENTRY', payload: newEntry })
    setShowWaitlistModal(false)
    alert('Você foi adicionado à lista de espera! Entraremos em contato assim que houver uma vaga!')
  }

  const handleConfirm = () => {
    const client = currentClientId ? clients.find(c => c.id === currentClientId) : null
    let finalClient = client
    if (!finalClient) {
      const newClient: Client = {
        id: Date.now().toString(),
        name: clientName,
        phone: clientPhone,
        email: '',
        birthdate: '',
        profile_photo: '',
        registered_at: new Date().toISOString(),
        referral_code: Math.random().toString(36).substring(2, 8).toUpperCase(),
        total_spent: 0,
        total_appointments: 0,
        referrals_made: 0,
        points: 0,
        preferences: ''
      }
      dispatch({ type: 'ADD_CLIENT', payload: newClient })
      finalClient = newClient
    }

    let discountAmount = 0
    if (appliedCoupon) {
      if (appliedCoupon.discount_type === 'percentage') {
        discountAmount = (selectedService!.price * appliedCoupon.discount_value) / 100
      } else {
        discountAmount = appliedCoupon.discount_value
      }
      dispatch({ type: 'UPDATE_COUPON', payload: { ...appliedCoupon, used_count: appliedCoupon.used_count + 1 } })
    }

    let referralId: string | undefined = undefined
    if (referralCode) {
      const referrer = clients.find(c => c.referral_code === referralCode)
      if (referrer) {
        referralId = referrer.id
      }
    }

    const finalPrice = Math.max(0, selectedService!.price - discountAmount)

    dispatch({ type: 'ADD_APPOINTMENT', payload: {
      id: Date.now().toString(),
      client_id: finalClient.id,
      client_name: clientName,
      client_phone: clientPhone,
      barber_id: selectedBarber!.id,
      barber_name: selectedBarber!.name,
      service_id: selectedService!.id,
      service_name: selectedService!.name,
      date: selectedDate,
      time: selectedTime,
      price: finalPrice,
      original_price: selectedService!.price,
      discount: discountAmount,
      duration_minutes: selectedService!.duration_minutes,
      coupon_id: appliedCoupon?.id,
      referral_id: referralId,
      notes,
      status: 'pending',
      created_at: new Date().toISOString()
    } })

    if (finalClient) {
      dispatch({ type: 'UPDATE_CLIENT', payload: {
        ...finalClient,
        total_spent: finalClient.total_spent + finalPrice,
        total_appointments: finalClient.total_appointments + 1
      } })
      dispatch({ type: 'SET_CURRENT_CLIENT', payload: finalClient.id })
    }

    setSuccess(true)
  }

  if (success) {
    return (
      <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="min-h-screen pb-24">
        <div className="px-4 py-16 text-center max-w-2xl mx-auto">
          <div className="w-32 h-32 bg-gradient-primary rounded-full flex items-center justify-center mx-auto mb-8 shadow-glow">
            <CheckCircle className="text-background" size={64} />
          </div>
          <h1 className="font-display text-4xl md:text-5xl mb-4">Agendamento Realizado!</h1>
          <p className="text-muted-foreground text-lg mb-10">
            Aguardando confirmação da barbearia. Entraremos em contato em breve!
          </p>
          <div className="flex flex-col gap-4">
            <button
              onClick={() => navigate('/client/profile')}
              className="btn-premium bg-gradient-primary text-background font-bold px-8 py-5 rounded-2xl flex items-center justify-center gap-3 text-lg shadow-card hover:shadow-glow transition-all"
            >
              <UserPlus size={22} />
              Acessar Meu Perfil
            </button>
            <button
              onClick={() => navigate('/')}
              className="glass text-white font-bold px-8 py-5 rounded-2xl text-lg transition-all hover:bg-white/10"
            >
              Voltar para Home
            </button>
          </div>
        </div>

        {clientHistory.length > 0 && (
          <div className="px-4 mt-12">
            <h2 className="font-display text-3xl mb-6">Seu Histórico</h2>
            <div className="space-y-4">
              {clientHistory.map(appointment => (
                <div key={appointment.id} className="glass p-6 rounded-3xl border border-border-secondary">
                  <div className="flex justify-between items-start">
                    <div>
                      <div className="font-bold text-xl">{appointment.service_name}</div>
                      <div className="text-muted-foreground mt-1">
                        {new Date(appointment.date).toLocaleDateString('pt-BR')} às {appointment.time}
                      </div>
                      <div className="text-muted text-sm mt-1">
                        Com {appointment.barber_name}
                      </div>
                    </div>
                    <div className="text-gradient text-xl font-bold">R$ {appointment.price.toFixed(2)}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </motion.div>
    )
  }

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="min-h-screen pb-24 relative">
      {/* Premium header */}
      <div className="sticky top-0 z-40 glass backdrop-blur-xl border-b border-border-secondary">
        <div className="px-4 py-5 flex items-center gap-4 max-w-4xl mx-auto">
          {step > 1 && <button onClick={() => setStep(step - 1)} className="text-white hover:text-primary transition-colors"><ChevronLeft size={28} /></button>}
          <h1 className="font-display text-3xl flex-1">Agendamento</h1>
        </div>
        <div className="flex justify-center gap-3 pb-5">
          {[1, 2, 3, 4].map(s => (
            <div
              key={s}
              className={`h-2 rounded-full transition-all duration-300 ${
                s < step ? 'bg-gradient-primary w-12' : s === step ? 'bg-gradient-primary w-20' : 'bg-accent w-12'
              }`}
            />
          ))}
        </div>
      </div>

      <div className="px-4 py-8 max-w-4xl mx-auto">
        {step === 1 && (
          <motion.div initial={{ x: 30, opacity: 0 }} animate={{ x: 0, opacity: 1 }} exit={{ x: -30, opacity: 0 }}>
            <h2 className="text-2xl font-bold mb-8">Escolha o Serviço</h2>
            <div className="space-y-4">
              {services.filter(s => s.active).map((service) => (
                <motion.div
                  key={service.id}
                  whileHover={{ scale: 1.01 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => { setSelectedService(service); setStep(2) }}
                  className={`glass p-6 rounded-3xl cursor-pointer transition-all border-2 ${
                    selectedService?.id === service.id ? 'border-primary shadow-glow' : 'border-transparent hover:border-border-secondary'
                  }`}
                >
                  <div className="flex justify-between items-center">
                    <div className="flex-1">
                      <h3 className="text-xl font-bold mb-2">{service.name}</h3>
                      <p className="text-muted-foreground mb-2">{service.description}</p>
                      <div className="flex items-center gap-2">
                        <div className="flex items-center gap-1.5 px-3 py-1.5 bg-accent rounded-full text-sm text-muted-foreground">
                          <Clock size={14} />
                          {service.duration_minutes} minutos
                        </div>
                      </div>
                    </div>
                    <div className="text-3xl font-bold text-gradient ml-4">
                      R$ {service.price.toFixed(2)}
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}

        {step === 2 && (
          <motion.div initial={{ x: 30, opacity: 0 }} animate={{ x: 0, opacity: 1 }} exit={{ x: -30, opacity: 0 }}>
            <h2 className="text-2xl font-bold mb-8">Escolha o Barbeiro</h2>
            <div className="grid sm:grid-cols-2 gap-4">
              {barbers.filter(b => b.active).map((barber) => (
                <motion.div
                  key={barber.id}
                  whileHover={{ y: -4 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => { setSelectedBarber(barber); setStep(3) }}
                  className={`glass p-6 rounded-3xl text-center cursor-pointer transition-all border-2 ${
                    selectedBarber?.id === barber.id ? 'border-primary shadow-glow' : 'border-transparent hover:border-border-secondary'
                  }`}
                >
                  <img
                    src={barber.photo_url || 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop'}
                    alt={barber.name}
                    className="w-28 h-28 rounded-3xl mx-auto mb-5 object-cover shadow-card"
                    onError={(e) => {
                      (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop'
                    }}
                  />
                  <h3 className="text-xl font-bold mb-2">{barber.name}</h3>
                  <p className="text-muted-foreground">{barber.specialty}</p>
                  <div className="flex items-center justify-center gap-1 mt-3">
                    {[1, 2, 3, 4, 5].map(star => (
                      <Star key={star} size={16} fill="#f97316" className="text-primary" />
                    ))}
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}

        {step === 3 && (
          <motion.div initial={{ x: 30, opacity: 0 }} animate={{ x: 0, opacity: 1 }} exit={{ x: -30, opacity: 0 }}>
            <h2 className="text-2xl font-bold mb-8">Escolha Data e Hora</h2>
            <div className="flex gap-3 overflow-x-auto pb-5 mb-8 no-scrollbar">
              {weekDates.map((date) => (
                <button
                  key={date.toISOString().split('T')[0]}
                  onClick={() => setSelectedDate(date.toISOString().split('T')[0])}
                  disabled={!isBarberWorking(date)}
                  className={`flex flex-col items-center px-6 py-4 rounded-2xl min-w-[100px] transition-all ${
                    selectedDate === date.toISOString().split('T')[0]
                      ? 'bg-gradient-primary text-background shadow-card'
                      : !isBarberWorking(date)
                      ? 'bg-accent/30 text-muted opacity-50 cursor-not-allowed'
                      : 'glass hover:bg-white/5'
                  }`}
                >
                  <span className="text-sm font-medium">{weekDays[date.getDay()]}</span>
                  <span className="text-3xl font-bold mt-1">{date.getDate()}</span>
                </button>
              ))}
            </div>
            <div className="grid grid-cols-3 sm:grid-cols-4 gap-3">
              {timeSlots.map((time) => (
                <div key={time} className="relative">
                  <button
                    onClick={() => handleTimeSelect(time)}
                    disabled={!isTimeSlotAvailable(time)}
                    className={`w-full py-4 rounded-2xl font-bold transition-all ${
                      selectedTime === time
                        ? 'bg-gradient-primary text-background shadow-card'
                        : !isTimeSlotAvailable(time)
                        ? 'bg-accent/30 text-muted line-through'
                        : 'glass hover:bg-white/5'
                    }`}
                  >
                    {time}
                  </button>
                  {!isTimeSlotAvailable(time) && (
                    <div
                      className="absolute inset-0 cursor-pointer"
                      onClick={() => { setWaitlistTime(time); setShowWaitlistModal(true) }}
                    />
                  )}
                </div>
              ))}
            </div>
            {selectedTime && (
              <button
                onClick={() => setStep(4)}
                className="btn-premium w-full mt-10 bg-gradient-primary text-background font-bold py-5 rounded-2xl flex items-center justify-center gap-3 text-lg shadow-card hover:shadow-glow transition-all"
              >
                Continuar
                <ArrowRight size={22} />
              </button>
            )}
          </motion.div>
        )}

        {step === 4 && (
          <motion.div initial={{ x: 30, opacity: 0 }} animate={{ x: 0, opacity: 1 }} exit={{ x: -30, opacity: 0 }}>
            <h2 className="text-2xl font-bold mb-8">Confirme seu Agendamento</h2>
            
            {/* Summary Card */}
            <div className="glass p-7 rounded-3xl mb-6 border border-border-secondary">
              <div className="space-y-5 mb-6">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-primary/20 rounded-2xl flex items-center justify-center">
                    <Calendar className="text-primary" size={22} />
                  </div>
                  <div>
                    <div className="text-muted-foreground text-sm">Data</div>
                    <div className="font-bold text-lg">
                      {new Date(selectedDate!).toLocaleDateString('pt-BR', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-primary/20 rounded-2xl flex items-center justify-center">
                    <Clock className="text-primary" size={22} />
                  </div>
                  <div>
                    <div className="text-muted-foreground text-sm">Horário</div>
                    <div className="font-bold text-lg">{selectedTime}</div>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-primary/20 rounded-2xl flex items-center justify-center">
                    <User className="text-primary" size={22} />
                  </div>
                  <div>
                    <div className="text-muted-foreground text-sm">Barbeiro</div>
                    <div className="font-bold text-lg">{selectedBarber?.name}</div>
                  </div>
                </div>
              </div>
              
              <div className="border-t border-border-secondary pt-6 space-y-3">
                <div className="flex justify-between items-center">
                  <span>{selectedService?.name}</span>
                  <span className={`text-xl font-bold ${appliedCoupon ? 'text-muted line-through' : 'text-gradient'}`}>
                    R$ {selectedService?.price.toFixed(2)}
                  </span>
                </div>
                {appliedCoupon && (
                  <div className="flex justify-between items-center text-primary">
                    <div className="flex items-center gap-2">
                      <Tag size={18} />
                      <span className="font-medium">{appliedCoupon.name}</span>
                    </div>
                    <span className="font-bold">-R$ {(selectedService!.price - calculateFinalPrice()).toFixed(2)}</span>
                  </div>
                )}
                {appliedCoupon && (
                  <div className="flex justify-between items-center pt-3 border-t border-border-secondary">
                    <span className="font-bold text-xl">Total</span>
                    <span className="font-bold text-2xl text-gradient">R$ {calculateFinalPrice().toFixed(2)}</span>
                  </div>
                )}
              </div>
            </div>

            {/* Coupon & Client Info */}
            <div className="glass p-6 rounded-3xl mb-6 border border-border-secondary space-y-6">
              {!appliedCoupon ? (
                <div className="flex gap-3">
                  <input
                    type="text"
                    value={couponCode}
                    onChange={(e) => setCouponCode(e.target.value)}
                    placeholder="Digite o código do cupom"
                    className="flex-1 bg-background border border-border-secondary rounded-2xl px-5 py-4 text-white placeholder:text-muted-foreground focus:outline-none focus:border-primary transition-all"
                  />
                  <button
                    onClick={applyCoupon}
                    className="glass px-6 py-4 rounded-2xl font-bold hover:bg-white/10 transition-all"
                  >
                    Aplicar
                  </button>
                </div>
              ) : (
                <div className="flex items-center justify-between bg-primary/10 border border-primary/30 rounded-2xl p-4">
                  <div className="flex items-center gap-3">
                    <Tag size={20} className="text-primary" />
                    <span className="font-bold">{appliedCoupon.name} aplicado!</span>
                  </div>
                  <button
                    onClick={() => setAppliedCoupon(null)}
                    className="text-muted hover:text-white transition-colors"
                  >
                    <X size={20} />
                  </button>
                </div>
              )}

              <div className="space-y-4">
                <div>
                  <label className="block text-muted-foreground text-sm mb-2">Nome completo *</label>
                  <input
                    type="text"
                    value={clientName}
                    onChange={(e) => setClientName(e.target.value)}
                    className="w-full bg-background border border-border-secondary rounded-2xl px-5 py-4 text-white focus:outline-none focus:border-primary transition-all"
                    placeholder="Seu nome completo"
                  />
                </div>
                <div>
                  <label className="block text-muted-foreground text-sm mb-2">WhatsApp *</label>
                  <input
                    type="tel"
                    value={clientPhone}
                    onChange={(e) => setClientPhone(e.target.value)}
                    className="w-full bg-background border border-border-secondary rounded-2xl px-5 py-4 text-white focus:outline-none focus:border-primary transition-all"
                    placeholder="(11) 99999-9999"
                  />
                </div>
                {!currentClientId && (
                  <div>
                    <label className="block text-muted-foreground text-sm mb-2">Código de indicação (opcional)</label>
                    <input
                      type="text"
                      value={referralCode}
                      onChange={(e) => setReferralCode(e.target.value)}
                      className="w-full bg-background border border-border-secondary rounded-2xl px-5 py-4 text-white focus:outline-none focus:border-primary transition-all"
                      placeholder="Digite o código de indicação"
                    />
                  </div>
                )}
                <div>
                  <label className="block text-muted-foreground text-sm mb-2">Observações</label>
                  <textarea
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    className="w-full bg-background border border-border-secondary rounded-2xl px-5 py-4 text-white focus:outline-none focus:border-primary transition-all"
                    placeholder="Alguma observação?"
                    rows={3}
                  />
                </div>
              </div>
            </div>

            <button
              onClick={handleConfirm}
              disabled={!clientName || !clientPhone}
              className="btn-premium w-full bg-gradient-primary text-background font-bold py-6 rounded-2xl disabled:opacity-50 text-lg shadow-card hover:shadow-glow transition-all"
            >
              Confirmar Agendamento
            </button>
          </motion.div>
        )}
      </div>

      {/* Waitlist Modal */}
      {showWaitlistModal && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="fixed inset-0 bg-black/70 z-50 flex items-end"
        >
          <motion.div
            initial={{ y: '100%' }}
            animate={{ y: 0 }}
            className="bg-card w-full rounded-t-3xl p-8 max-w-lg mx-auto shadow-2xl"
          >
            <div className="flex justify-between items-center mb-7">
              <h3 className="font-display text-2xl">Lista de Espera</h3>
              <button onClick={() => setShowWaitlistModal(false)} className="text-muted-foreground hover:text-white">
                <X size={28} />
              </button>
            </div>
            <div className="mb-7 text-center">
              <p className="text-lg mb-2">Horário {waitlistTime} está ocupado!</p>
              <p className="text-muted-foreground">Deixe seu contato para ser notificado</p>
            </div>
            <div className="space-y-4 mb-8">
              <div>
                <label className="block text-sm text-muted-foreground mb-2">Nome *</label>
                <input
                  type="text"
                  value={clientName}
                  onChange={(e) => setClientName(e.target.value)}
                  className="w-full bg-background border border-border-secondary rounded-2xl px-5 py-4 text-white focus:outline-none focus:border-primary transition-all"
                  placeholder="Seu nome completo"
                />
              </div>
              <div>
                <label className="block text-sm text-muted-foreground mb-2">WhatsApp *</label>
                <input
                  type="tel"
                  value={clientPhone}
                  onChange={(e) => setClientPhone(e.target.value)}
                  className="w-full bg-background border border-border-secondary rounded-2xl px-5 py-4 text-white focus:outline-none focus:border-primary transition-all"
                  placeholder="(11) 99999-9999"
                />
              </div>
            </div>
            <button
              onClick={addToWaitlist}
              className="btn-premium w-full bg-gradient-primary text-background font-bold py-5 rounded-2xl hover:shadow-glow transition-all"
            >
              Entrar na Lista de Espera
            </button>
          </motion.div>
        </motion.div>
      )}
    </motion.div>
  )
}
