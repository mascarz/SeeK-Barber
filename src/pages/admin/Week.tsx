import { useState } from 'react'
import { motion } from 'framer-motion'
import { useAppContext, Appointment } from '../../App'
import AdminNav from '../../components/AdminNav'
import { ChevronLeft, ChevronRight, MessageCircle } from 'lucide-react'

export default function AdminWeek() {
  const { appointments } = useAppContext()
  const [selectedAppointment, setSelectedAppointment] = useState<Appointment | null>(null)
  const [currentMonday, setCurrentMonday] = useState<Date>(() => {
    const today = new Date()
    const day = today.getDay()
    const monday = new Date(today)
    monday.setDate(today.getDate() - (day === 0 ? 6 : day - 1))
    return monday
  })

  const getWeekDates = () => {
    const dates = []
    for (let i = 0; i < 7; i++) {
      const d = new Date(currentMonday)
      d.setDate(currentMonday.getDate() + i)
      dates.push(d)
    }
    return dates
  }
  const weekDates = getWeekDates()
  const weekDays = ['Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb', 'Dom']
  const hours = Array.from({ length: 12 }, (_, i) => i + 8)

  const navigateWeek = (direction: number) => {
    const newMonday = new Date(currentMonday)
    newMonday.setDate(currentMonday.getDate() + (direction * 7))
    setCurrentMonday(newMonday)
  }

  const getAppointmentAt = (date: Date, hour: number) => {
    const dateStr = date.toISOString().split('T')[0]
    return appointments.find(a => a.date === dateStr && parseInt(a.time.split(':')[0]) === hour)
  }

  const getWhatsAppLink = (apt: Appointment) => {
    const message = encodeURIComponent(`Olá ${apt.client_name}! 🟠✂️\nLembrete do seu agendamento: ${new Date(apt.date).toLocaleDateString('pt-BR')} às ${apt.time} para ${apt.service_name} com ${apt.barber_name}.`)
    return `https://wa.me/55${apt.client_phone}?text=${message}`
  }

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="min-h-screen pb-24">
      <div className="px-4 py-6 overflow-x-auto">
        <div className="flex items-center justify-between mb-6">
          <button onClick={() => navigateWeek(-1)} className="p-2 rounded-xl bg-card border border-border/50">
            <ChevronLeft size={24} />
          </button>
          <h1 className="font-bebas text-3xl text-center">
            {currentMonday.toLocaleDateString('pt-BR', { month: 'long', year: 'numeric' })}
          </h1>
          <button onClick={() => navigateWeek(1)} className="p-2 rounded-xl bg-card border border-border/50">
            <ChevronRight size={24} />
          </button>
        </div>

        <div className="min-w-[600px]">
          <div className="grid grid-cols-8 gap-2 mb-2">
            <div className="text-gray-400 text-center py-2"></div>
            {weekDates.map((date, i) => (
              <div key={i} className={`text-center p-2 rounded-xl ${date.toDateString() === new Date().toDateString() ? 'bg-primary text-background' : ''}`}>
                <div className="text-xs">{weekDays[i]}</div>
                <div className="font-bold">{date.getDate()}</div>
              </div>
            ))}
          </div>

          {hours.map((hour) => (
            <div key={hour} className="grid grid-cols-8 gap-2 mb-2">
              <div className="text-gray-400 text-sm py-2">{hour}:00</div>
              {weekDates.map((date, i) => {
                const apt = getAppointmentAt(date, hour)
                return (
                  <div key={i} className="h-10">
                    {apt && (
                      <button onClick={() => setSelectedAppointment(apt)} className={`w-full h-full rounded-lg text-xs font-medium p-1 truncate ${
                        apt.status === 'pending' ? 'bg-warning/30 text-warning border border-warning/50' :
                        apt.status === 'confirmed' ? 'bg-success/30 text-success border border-success/50' :
                        apt.status === 'completed' ? 'bg-gray-600/30 text-gray-400 border border-gray-600/50' :
                        'bg-destructive/30 text-destructive border border-destructive/50'
                      }`}>
                        {apt.client_name.split(' ')[0]}
                      </button>
                    )}
                  </div>
                )
              })}
            </div>
          ))}
        </div>

        {selectedAppointment && (
          <div className="mt-6 bg-card border border-border/50 rounded-2xl p-5">
            <div className="flex justify-between items-start">
              <div>
                <h3 className="font-bold text-xl mb-2">{selectedAppointment.client_name}</h3>
                <p className="text-gray-400 text-sm">{selectedAppointment.client_phone}</p>
              </div>
              <a href={getWhatsAppLink(selectedAppointment)} target="_blank" rel="noopener noreferrer" className="p-2 bg-success/20 text-success rounded-xl">
                <MessageCircle size={20} />
              </a>
            </div>

            <div className="mt-4 space-y-2">
              <div className="flex items-center gap-2 text-gray-300">
                <span className="text-gray-500">Data:</span>
                <span>{new Date(selectedAppointment.date).toLocaleDateString('pt-BR', { weekday: 'long', day: 'numeric', month: 'long' })}</span>
              </div>
              <div className="flex items-center gap-2 text-gray-300">
                <span className="text-gray-500">Hora:</span>
                <span>{selectedAppointment.time}</span>
              </div>
              <div className="flex items-center gap-2 text-gray-300">
                <span className="text-gray-500">Serviço:</span>
                <span>{selectedAppointment.service_name}</span>
              </div>
              <div className="flex items-center gap-2 text-gray-300">
                <span className="text-gray-500">Barbeiro:</span>
                <span>{selectedAppointment.barber_name}</span>
              </div>
            </div>

            <div className="mt-4 flex items-center justify-between">
              <div className="text-primary font-bold text-xl">R${selectedAppointment.price}</div>
              <div className={`text-xs px-3 py-1 rounded-full ${
                selectedAppointment.status === 'pending' ? 'bg-warning/20 text-warning' :
                selectedAppointment.status === 'confirmed' ? 'bg-success/20 text-success' :
                selectedAppointment.status === 'completed' ? 'bg-gray-600/20 text-gray-400' :
                'bg-destructive/20 text-destructive'
              }`}>
                {selectedAppointment.status === 'pending' ? 'Pendente' :
                 selectedAppointment.status === 'confirmed' ? 'Confirmado' :
                 selectedAppointment.status === 'completed' ? 'Concluído' : 'Cancelado'}
              </div>
            </div>

            {selectedAppointment.notes && (
              <div className="mt-4 p-3 bg-background rounded-xl">
                <p className="text-gray-400 text-sm italic">"{selectedAppointment.notes}"</p>
              </div>
            )}

            <button onClick={() => setSelectedAppointment(null)} className="mt-4 text-gray-400 text-sm">Fechar</button>
          </div>
        )}
      </div>
      <AdminNav />
    </motion.div>
  )
}
