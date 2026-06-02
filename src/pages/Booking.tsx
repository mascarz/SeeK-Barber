import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { useAppContext, Service, Barber } from '../App'
import { ChevronLeft, Calendar, Clock, User, ArrowRight, CheckCircle } from 'lucide-react'

export default function Booking() {
  const navigate = useNavigate()
  const { services, barbers, appointments, dispatch } = useAppContext()
  const [step, setStep] = useState(1)
  const [selectedService, setSelectedService] = useState<Service | null>(null)
  const [selectedBarber, setSelectedBarber] = useState<Barber | null>(null)
  const [selectedDate, setSelectedDate] = useState<string>(new Date().toISOString().split('T')[0])
  const [selectedTime, setSelectedTime] = useState<string>('')
  const [clientName, setClientName] = useState('')
  const [clientPhone, setClientPhone] = useState('')
  const [notes, setNotes] = useState('')
  const [success, setSuccess] = useState(false)

  const weekDays = ['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb']
  const timeSlots = []
  for (let h = 8; h <= 19; h++) {
    timeSlots.push(`${h.toString().padStart(2, '0')}:00`)
    timeSlots.push(`${h.toString().padStart(2, '0')}:30`)
  }

  const getWeekDates = () => {
    const dates = []
    const today = new Date()
    for (let i = 0; i < 7; i++) {
      const date = new Date(today)
      date.setDate(today.getDate() + i)
      dates.push(date)
    }
    return dates
  }
  const weekDates = getWeekDates()

  const isTimeSlotAvailable = (time: string) => {
    if (!selectedBarber) return false
    return !appointments.some(a => a.barber_id === selectedBarber.id && a.date === selectedDate && a.time === time && a.status !== 'cancelled')
  }

  const isBarberWorking = (date: Date) => {
    if (!selectedBarber) return false
    return selectedBarber.working_days.includes(date.getDay())
  }

  const handleConfirm = () => {
    if (!selectedService || !selectedBarber || !selectedTime) return
    const newAppointment = {
      id: Date.now().toString(),
      client_name: clientName,
      client_phone: clientPhone,
      service_id: selectedService.id,
      service_name: selectedService.name,
      barber_id: selectedBarber.id,
      barber_name: selectedBarber.name,
      date: selectedDate,
      time: selectedTime,
      price: selectedService.price,
      duration_minutes: selectedService.duration_minutes,
      status: 'pending' as const,
      notes: notes
    }
    dispatch({ type: 'ADD_APPOINTMENT', payload: newAppointment })
    setSuccess(true)
  }

  const clientHistory = appointments.filter(
    a => (a.client_phone === clientPhone || a.client_name.toLowerCase() === clientName.toLowerCase()) && a.status === 'completed'
  )

  if (success) {
    return (
      <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="min-h-screen pb-24">
        <div className="px-4 py-10 text-center">
          <CheckCircle className="text-primary mx-auto" size={80} />
          <h1 className="font-bebas text-4xl mt-6">AGENDAMENTO REALIZADO!</h1>
          <p className="text-gray-400 mt-4 max-w-sm mx-auto">Aguardando confirmação da barbearia. Entraremos em contato em breve!</p>
          <button onClick={() => navigate('/')} className="mt-10 bg-primary text-background font-bold px-8 py-4 rounded-xl">
            Voltar para Home
          </button>
        </div>

        {clientHistory.length > 0 && (
          <div className="px-4 mt-8">
            <h2 className="font-bebas text-3xl mb-4">SEU HISTÓRICO</h2>
            <div className="space-y-3">
              {clientHistory.map(appointment => (
                <div key={appointment.id} className="bg-card border border-border/50 rounded-2xl p-5">
                  <div className="flex justify-between items-start">
                    <div>
                      <div className="font-bold">{appointment.service_name}</div>
                      <div className="text-gray-400 text-sm">
                        {new Date(appointment.date).toLocaleDateString('pt-BR')} às {appointment.time}
                      </div>
                      <div className="text-gray-500 text-sm mt-1">
                        Com {appointment.barber_name}
                      </div>
                    </div>
                    <div className="text-primary font-bold">R${appointment.price}</div>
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
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="min-h-screen pb-24">
      <div className="sticky top-0 z-40 bg-background/80 backdrop-blur-md border-b border-border/50">
        <div className="px-4 py-4 flex items-center gap-4">
          {step > 1 && <button onClick={() => setStep(step - 1)}><ChevronLeft size={24} /></button>}
          <h1 className="font-bebas text-3xl">AGENDAMENTO</h1>
        </div>
        <div className="flex justify-center gap-2 py-3">
          {[1, 2, 3, 4].map(s => (
            <div key={s} className={`h-2 w-12 rounded-full transition-all ${s < step ? 'bg-primary' : s === step ? 'bg-primary' : 'bg-border'}`} />
          ))}
        </div>
      </div>

      <div className="px-4 py-6">
        {step === 1 && (
          <motion.div initial={{ x: 20, opacity: 0 }} animate={{ x: 0, opacity: 1 }}>
            <h2 className="text-xl font-bold mb-6">Escolha o Serviço</h2>
            <div className="space-y-4">
              {services.filter(s => s.active).map((service) => (
              <div key={service.id} onClick={() => { setSelectedService(service); setStep(2) }} className={`bg-card border border-border/50 rounded-2xl p-6 cursor-pointer transition-all ${selectedService?.id === service.id ? 'border-primary bg-primary/10' : ''}`}>
                <div className="flex justify-between items-center">
                  <div>
                    <h3 className="text-lg font-bold">{service.name}</h3>
                    <p className="text-gray-400 text-sm mt-1">{service.duration_minutes} minutos</p>
                  </div>
                  <div className="text-primary font-bold text-xl">R${service.price}</div>
                </div>
              </div>
            ))}
            </div>
          </motion.div>
        )}

        {step === 2 && (
          <motion.div initial={{ x: 20, opacity: 0 }} animate={{ x: 0, opacity: 1 }}>
            <h2 className="text-xl font-bold mb-6">Escolha o Barbeiro</h2>
            <div className="grid grid-cols-2 gap-4">
              {barbers.filter(b => b.active).map((barber) => (
                <div key={barber.id} onClick={() => { setSelectedBarber(barber); setStep(3) }} className={`bg-card border border-border/50 rounded-2xl p-6 text-center cursor-pointer transition-all ${selectedBarber?.id === barber.id ? 'border-primary bg-primary/10' : ''}`}>
                  <img src={barber.photo_url} alt={barber.name} className="w-24 h-24 rounded-full mx-auto mb-4 object-cover" />
                  <h3 className="font-bold">{barber.name}</h3>
                  <p className="text-gray-400 text-sm mt-1">{barber.specialty}</p>
                </div>
              ))}
            </div>
          </motion.div>
        )}

        {step === 3 && (
          <motion.div initial={{ x: 20, opacity: 0 }} animate={{ x: 0, opacity: 1 }}>
            <h2 className="text-xl font-bold mb-6">Escolha Data e Hora</h2>
            <div className="flex gap-2 overflow-x-auto pb-4 mb-6">
              {weekDates.map((date) => (
                <button key={date.toISOString().split('T')[0]} onClick={() => setSelectedDate(date.toISOString().split('T')[0])} disabled={!isBarberWorking(date)} className={`flex flex-col items-center px-4 py-3 rounded-xl min-w-[70px] transition-all ${selectedDate === date.toISOString().split('T')[0] ? 'bg-primary text-background' : !isBarberWorking(date) ? 'bg-card/30 text-gray-600 cursor-not-allowed' : 'bg-card border border-border/50'}`}>
                  <span className="text-sm">{weekDays[date.getDay()]}</span>
                  <span className="text-2xl font-bold">{date.getDate()}</span>
                </button>
              ))}
            </div>
            <div className="grid grid-cols-4 gap-2">
              {timeSlots.map((time) => (
                <button key={time} onClick={() => setSelectedTime(time)} disabled={!isTimeSlotAvailable(time)} className={`py-3 rounded-xl font-medium transition-all ${selectedTime === time ? 'bg-primary text-background' : !isTimeSlotAvailable(time) ? 'bg-card/30 text-gray-600 line-through cursor-not-allowed' : 'bg-card border border-border/50'}`}>
                  {time}
                </button>
              ))}
            </div>
            {selectedTime && (
              <button onClick={() => setStep(4)} className="w-full mt-8 bg-primary text-background font-bold py-4 rounded-xl flex items-center justify-center gap-2">
                Continuar <ArrowRight size={20} />
              </button>
            )}
          </motion.div>
        )}

        {step === 4 && (
          <motion.div initial={{ x: 20, opacity: 0 }} animate={{ x: 0, opacity: 1 }}>
            <h2 className="text-xl font-bold mb-6">Confirme seu Agendamento</h2>
            <div className="bg-card border border-border/50 rounded-2xl p-6 mb-6">
              <div className="flex items-center gap-3 mb-4">
                <Calendar className="text-primary" size={20} />
                <span>{new Date(selectedDate!).toLocaleDateString('pt-BR', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</span>
              </div>
              <div className="flex items-center gap-3 mb-4">
                <Clock className="text-primary" size={20} />
                <span>{selectedTime}</span>
              </div>
              <div className="flex items-center gap-3 mb-4">
                <User className="text-primary" size={20} />
                <span>{selectedBarber?.name}</span>
              </div>
              <div className="border-t border-border/50 pt-4">
                <div className="flex justify-between">
                  <span>{selectedService?.name}</span>
                  <span className="font-bold text-primary">R${selectedService?.price}</span>
                </div>
              </div>
            </div>
            <div className="space-y-4">
              <div>
                <label className="block text-sm text-gray-400 mb-2">Nome *</label>
                <input type="text" value={clientName} onChange={(e) => setClientName(e.target.value)} className="w-full bg-card border border-border/50 rounded-xl px-4 py-3 text-white" placeholder="Seu nome completo" />
              </div>
              <div>
                <label className="block text-sm text-gray-400 mb-2">WhatsApp *</label>
                <input type="tel" value={clientPhone} onChange={(e) => setClientPhone(e.target.value)} className="w-full bg-card border border-border/50 rounded-xl px-4 py-3 text-white" placeholder="(11) 99999-9999" />
              </div>
              <div>
                <label className="block text-sm text-gray-400 mb-2">Observações</label>
                <textarea value={notes} onChange={(e) => setNotes(e.target.value)} className="w-full bg-card border border-border/50 rounded-xl px-4 py-3 text-white" placeholder="Alguma observação?" rows={3} />
              </div>
            </div>
            <button onClick={handleConfirm} disabled={!clientName || !clientPhone} className="w-full mt-8 bg-primary text-background font-bold py-4 rounded-xl disabled:opacity-50">
              Confirmar Agendamento
            </button>
          </motion.div>
        )}
      </div>
    </motion.div>
  )
}
