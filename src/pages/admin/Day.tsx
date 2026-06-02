import { useState } from 'react'
import { motion } from 'framer-motion'
import { useAppContext } from '../../App'
import AdminNav from '../../components/AdminNav'
import { ChevronLeft, ChevronRight, MessageCircle, Check, X, Clock } from 'lucide-react'

export default function AdminDay() {
  const { appointments, dispatch } = useAppContext()
  const [currentDate, setCurrentDate] = useState(new Date())
  const dateStr = currentDate.toISOString().split('T')[0]
  const dayAppointments = appointments.filter(a => a.date === dateStr).sort((a, b) => a.time.localeCompare(b.time))

  const changeDate = (days: number) => {
    const newDate = new Date(currentDate)
    newDate.setDate(currentDate.getDate() + days)
    setCurrentDate(newDate)
  }

  const getWhatsAppMessage = (appointment: any) => {
    const dateFormatted = new Date(appointment.date).toLocaleDateString('pt-BR')
    return encodeURIComponent(`Olá ${appointment.client_name}! 🟠✂️
Seu agendamento foi *CONFIRMADO*!
📅 *Data:* ${dateFormatted}
⏰ *Horário:* ${appointment.time}
💈 *Serviço:* ${appointment.service_name}
Te esperamos! Qualquer dúvida é só chamar. 😊`)
  }

  const updateStatus = (id: string, status: string) => {
    const appointment = appointments.find(a => a.id === id)
    if (appointment) {
      dispatch({ type: 'UPDATE_APPOINTMENT', payload: { ...appointment, status: status as any } })
    }
  }

  const totalRevenue = dayAppointments.filter(a => a.status === 'completed').reduce((sum, a) => sum + a.price, 0)

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="min-h-screen pb-24">
      <div className="px-4 py-6">
        <div className="flex items-center justify-between mb-6">
          <button onClick={() => changeDate(-1)}><ChevronLeft size={24} /></button>
          <h1 className="font-bebas text-3xl">
            {currentDate.toLocaleDateString('pt-BR', { weekday: 'long', day: 'numeric', month: 'long' })}
          </h1>
          <button onClick={() => changeDate(1)}><ChevronRight size={24} /></button>
        </div>

        <div className="grid grid-cols-3 gap-3 mb-6">
          <div className="bg-card border border-border/50 rounded-xl p-3 text-center">
            <div className="text-2xl font-bold">{dayAppointments.length}</div>
            <div className="text-gray-400 text-xs">Total</div>
          </div>
          <div className="bg-card border border-border/50 rounded-xl p-3 text-center">
            <div className="text-2xl font-bold">{dayAppointments.filter(a => a.status === 'confirmed').length}</div>
            <div className="text-gray-400 text-xs">Confirmados</div>
          </div>
          <div className="bg-card border border-border/50 rounded-xl p-3 text-center">
            <div className="text-2xl font-bold text-success">R${totalRevenue}</div>
            <div className="text-gray-400 text-xs">Receita</div>
          </div>
        </div>

        <div className="space-y-3">
          {dayAppointments.length === 0 ? (
            <div className="bg-card border border-border/50 rounded-2xl p-8 text-center text-gray-400">
              Nenhum agendamento para este dia
            </div>
          ) : (
            dayAppointments.map((appointment) => (
              <div key={appointment.id} className="bg-card border border-border/50 rounded-2xl p-5">
                <div className="flex justify-between items-start mb-4">
                  <div className="flex items-center gap-3">
                    <Clock className="text-primary" size={20} />
                    <div className="font-bold text-xl">{appointment.time}</div>
                  </div>
                  <div className={`text-xs px-2 py-1 rounded-full ${
                    appointment.status === 'pending' ? 'bg-warning/20 text-warning' :
                    appointment.status === 'confirmed' ? 'bg-success/20 text-success' :
                    appointment.status === 'completed' ? 'bg-gray-600/20 text-gray-400' :
                    'bg-destructive/20 text-destructive'
                  }`}>
                    {appointment.status === 'pending' ? 'Pendente' :
                     appointment.status === 'confirmed' ? 'Confirmado' :
                     appointment.status === 'completed' ? 'Concluído' : 'Cancelado'}
                  </div>
                </div>
                
                <div className="mb-4">
                  <div className="font-bold">{appointment.client_name}</div>
                  <div className="text-gray-400 text-sm">{appointment.client_phone}</div>
                  <div className="text-sm mt-1">{appointment.service_name} com {appointment.barber_name}</div>
                  <div className="text-primary font-bold mt-1">R${appointment.price}</div>
                  {appointment.notes && <div className="text-gray-400 text-sm mt-2 italic">"{appointment.notes}"</div>}
                </div>

                <div className="flex flex-wrap gap-2">
                  {appointment.status === 'pending' && (
                    <a href={`https://wa.me/55${appointment.client_phone}?text=${getWhatsAppMessage(appointment)}`} target="_blank" rel="noopener noreferrer" className="flex-1 flex items-center justify-center gap-2 bg-success text-white font-bold py-3 rounded-xl text-sm">
                      <MessageCircle size={18} /> Confirmar + WhatsApp
                    </a>
                  )}
                  {appointment.status === 'pending' && (
                    <button onClick={() => updateStatus(appointment.id, 'confirmed')} className="flex items-center justify-center gap-2 bg-success/20 text-success font-bold py-3 px-4 rounded-xl text-sm">
                      <Check size={18} />
                    </button>
                  )}
                  {appointment.status === 'confirmed' && (
                    <button onClick={() => updateStatus(appointment.id, 'completed')} className="flex-1 flex items-center justify-center gap-2 bg-success text-white font-bold py-3 rounded-xl text-sm">
                      <Check size={18} /> Concluir
                    </button>
                  )}
                  {(appointment.status === 'pending' || appointment.status === 'confirmed') && (
                    <a href={`https://wa.me/55${appointment.client_phone}`} target="_blank" rel="noopener noreferrer" className="flex items-center justify-center gap-2 bg-primary/20 text-primary font-bold py-3 px-4 rounded-xl text-sm">
                      <MessageCircle size={18} />
                    </a>
                  )}
                  {appointment.status !== 'completed' && appointment.status !== 'cancelled' && (
                    <button onClick={() => updateStatus(appointment.id, 'cancelled')} className="flex items-center justify-center gap-2 bg-destructive/20 text-destructive font-bold py-3 px-4 rounded-xl text-sm">
                      <X size={18} />
                    </button>
                  )}
                </div>
              </div>
            ))
          )}
        </div>
      </div>
      <AdminNav />
    </motion.div>
  )
}
