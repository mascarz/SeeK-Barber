import { motion } from 'framer-motion'
import { useAppContext } from '../../App'
import AdminNav from '../../components/AdminNav'
import { DollarSign, Calendar, Clock, Users } from 'lucide-react'

export default function AdminDashboard() {
  const { appointments, barbers, services } = useAppContext()
  
  const today = new Date().toISOString().split('T')[0]
  const tomorrow = new Date()
  tomorrow.setDate(tomorrow.getDate() + 1)
  const tomorrowStr = tomorrow.toISOString().split('T')[0]
  
  const todayAppointments = appointments.filter(a => a.date === today)
  const tomorrowAppointments = appointments.filter(a => a.date === tomorrowStr && a.status !== 'cancelled')
  
  const thisMonth = new Date().getMonth()
  const thisYear = new Date().getFullYear()
  const monthAppointments = appointments.filter(a => {
    const d = new Date(a.date)
    return d.getMonth() === thisMonth && d.getFullYear() === thisYear
  })
  const monthRevenue = monthAppointments.filter(a => a.status === 'completed').reduce((sum, a) => sum + a.price, 0)
  const pendingCount = appointments.filter(a => a.status === 'pending').length

  const getReminderLink = (apt: any) => {
    const message = encodeURIComponent(`Olá ${apt.client_name}! 🟠✂️\nLembrete do seu agendamento para amanhã (${new Date(apt.date).toLocaleDateString('pt-BR')}) às ${apt.time} para ${apt.service_name} com ${apt.barber_name}.\nTe esperamos! 😊`)
    return `https://wa.me/55${apt.client_phone}?text=${message}`
  }

  // Calcula faturamento por barbeiro
  const revenueByBarber = barbers.map(barber => {
    const barberAppointments = monthAppointments.filter(a => a.barber_id === barber.id && a.status === 'completed')
    const total = barberAppointments.reduce((sum, a) => sum + a.price, 0)
    return { barber, total, count: barberAppointments.length }
  })

  // Calcula faturamento por serviço
  const revenueByService = services.map(service => {
    const serviceAppointments = monthAppointments.filter(a => a.service_id === service.id && a.status === 'completed')
    const total = serviceAppointments.reduce((sum, a) => sum + a.price, 0)
    return { service, total, count: serviceAppointments.length }
  })

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="min-h-screen pb-24">
      <div className="px-4 py-6">
        <h1 className="font-bebas text-4xl mb-6">PAINEL</h1>
        
        <div className="grid grid-cols-2 gap-4 mb-8">
          <div className="bg-card border border-border/50 rounded-2xl p-5">
            <div className="flex items-center gap-3 mb-2">
              <Calendar className="text-primary" size={24} />
            </div>
            <div className="text-3xl font-bold">{todayAppointments.length}</div>
            <div className="text-gray-400 text-sm">Hoje</div>
          </div>
          <div className="bg-card border border-border/50 rounded-2xl p-5">
            <div className="flex items-center gap-3 mb-2">
              <DollarSign className="text-success" size={24} />
            </div>
            <div className="text-3xl font-bold">R$ {monthRevenue.toFixed(2)}</div>
            <div className="text-gray-400 text-sm">Mês</div>
          </div>
          <div className="bg-card border border-border/50 rounded-2xl p-5">
            <div className="flex items-center gap-3 mb-2">
              <Clock className="text-warning" size={24} />
            </div>
            <div className="text-3xl font-bold">{pendingCount}</div>
            <div className="text-gray-400 text-sm">Pendentes</div>
          </div>
          <div className="bg-card border border-border/50 rounded-2xl p-5">
            <div className="flex items-center gap-3 mb-2">
              <Users className="text-primary" size={24} />
            </div>
            <div className="text-3xl font-bold">{monthAppointments.length}</div>
            <div className="text-gray-400 text-sm">Total Mês</div>
          </div>
        </div>

        {tomorrowAppointments.length > 0 && (
          <div className="mb-8">
            <h2 className="text-xl font-bold mb-4">Lembretes para Amanhã</h2>
            <div className="space-y-3">
              {tomorrowAppointments.map((apt) => (
                <div key={apt.id} className="bg-card border border-border/50 rounded-2xl p-5">
                  <div className="flex justify-between items-center">
                    <div>
                      <div className="font-bold">{apt.client_name}</div>
                      <div className="text-gray-400 text-sm">{apt.time} - {apt.service_name}</div>
                    </div>
                    <a href={getReminderLink(apt)} target="_blank" rel="noopener noreferrer" className="bg-success text-white px-4 py-2 rounded-xl text-sm font-bold">
                      Enviar Lembrete
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        <div className="mb-8">
          <h2 className="text-xl font-bold mb-4">Faturamento por Barbeiro</h2>
          <div className="space-y-3">
            {revenueByBarber.map((item) => (
              <div key={item.barber.id} className="bg-card border border-border/50 rounded-2xl p-5">
                <div className="flex justify-between items-center">
                  <div className="flex items-center gap-3">
                    <img src={item.barber.photo_url} alt={item.barber.name} className="w-12 h-12 rounded-full object-cover" />
                    <div>
                      <div className="font-bold">{item.barber.name}</div>
                      <div className="text-gray-400 text-sm">{item.count} atendimentos</div>
                    </div>
                  </div>
                  <div className="text-success font-bold text-lg">R${item.total.toFixed(2)}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="mb-8">
          <h2 className="text-xl font-bold mb-4">Faturamento por Serviço</h2>
          <div className="space-y-3">
            {revenueByService.filter(item => item.count > 0).map((item) => (
              <div key={item.service.id} className="bg-card border border-border/50 rounded-2xl p-5">
                <div className="flex justify-between items-center">
                  <div>
                    <div className="font-bold">{item.service.name}</div>
                    <div className="text-gray-400 text-sm">{item.count} vezes</div>
                  </div>
                  <div className="text-primary font-bold text-lg">R${item.total.toFixed(2)}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <h2 className="text-xl font-bold mb-4">Agendamentos de Hoje</h2>
        <div className="space-y-3">
          {todayAppointments.length === 0 ? (
            <div className="bg-card border border-border/50 rounded-2xl p-6 text-center text-gray-400">
              Nenhum agendamento hoje
            </div>
          ) : (
            todayAppointments.map((appointment) => (
              <div key={appointment.id} className="bg-card border border-border/50 rounded-2xl p-5">
                <div className="flex justify-between items-start">
                  <div>
                    <div className="font-bold">{appointment.client_name}</div>
                    <div className="text-gray-400 text-sm">{appointment.service_name} - {appointment.barber_name}</div>
                  </div>
                  <div className="text-right">
                    <div className="font-bold">{appointment.time}</div>
                    <div className={`text-xs px-2 py-1 rounded-full inline-block mt-1 ${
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
