import { motion } from 'framer-motion'
import { useAppContext } from '../../App'
import AdminNav from '../../components/AdminNav'
import { DollarSign, Calendar, Clock, Users } from 'lucide-react'
import {
  LineChart, Line, BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer
} from 'recharts'

export default function AdminDashboard() {
  const { appointments, services, clients } = useAppContext()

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

  // Prepare chart data
  const getDailyRevenue = () => {
    const days = Array.from({ length: 7 }, (_, i) => {
      const date = new Date()
      date.setDate(date.getDate() - i)
      date.setHours(0, 0, 0, 0)
      return date
    }).reverse()

    return days.map(day => {
      const dayStr = day.toISOString().split('T')[0]
      const dayAppointments = appointments.filter(a =>
        a.date === dayStr && a.status === 'completed'
      )
      const revenue = dayAppointments.reduce((sum, a) => sum + a.price, 0)
      return {
        name: day.toLocaleDateString('pt-BR', { weekday: 'short' }),
        valor: revenue
      }
    })
  }

  const getServiceData = () => {
    return services.map(service => {
      const count = appointments.filter(a => a.service_id === service.id).length
      return { name: service.name, value: count }
    }).filter(item => item.value > 0)
  }

  const COLORS = ['#FF6B00', '#FF8C00', '#FFAA00', '#FFCC00', '#FFEE00']

  const getAppointmentsByStatus = () => {
    const statuses = ['pending', 'confirmed', 'completed', 'cancelled']
    const statusNames = {
      pending: 'Pendente',
      confirmed: 'Confirmado',
      completed: 'Concluído',
      cancelled: 'Cancelado'
    }
    return statuses.map(status => ({
      name: statusNames[status as keyof typeof statusNames],
      value: appointments.filter(a => a.status === status).length
    })).filter(item => item.value > 0)
  }

  const stats = [
    {
      label: 'Hoje',
      value: todayAppointments.length,
      icon: Calendar,
      color: 'text-primary',
      bg: 'bg-primary/10'
    },
    {
      label: 'Mês',
      value: `R$ ${monthRevenue.toFixed(2)}`,
      icon: DollarSign,
      color: 'text-green-500',
      bg: 'bg-green-500/10'
    },
    {
      label: 'Pendentes',
      value: pendingCount,
      icon: Clock,
      color: 'text-yellow-500',
      bg: 'bg-yellow-500/10'
    },
    {
      label: 'Clientes',
      value: clients.length,
      icon: Users,
      color: 'text-primary',
      bg: 'bg-primary/10'
    }
  ]

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="min-h-screen bg-background text-white pb-24">
      <div className="px-4 py-6">
        <h1 className="font-display text-4xl mb-8">PAINEL</h1>

        <div className="grid grid-cols-2 gap-4 mb-8">
          {stats.map((stat, index) => {
            const Icon = stat.icon
            return (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="glass p-6 rounded-3xl border border-border-secondary shadow-card hover:shadow-card-hover transition-all"
              >
                <div className="flex items-center gap-3 mb-3">
                  <div className={`w-12 h-12 ${stat.bg} rounded-2xl flex items-center justify-center`}>
                    <Icon className={stat.color} size={24} />
                  </div>
                </div>
                <div className="text-3xl font-bold mb-1">{stat.value}</div>
                <div className="text-muted-foreground text-sm">{stat.label}</div>
              </motion.div>
            )
          })}
        </div>

        {/* Daily Revenue Chart */}
        <div className="glass p-7 rounded-3xl mb-8 border border-border-secondary shadow-card">
          <h2 className="text-xl font-bold mb-6">Faturamento Semanal</h2>
          <ResponsiveContainer width="100%" height={250}>
            <LineChart data={getDailyRevenue()}>
              <defs>
                <linearGradient id="colorValor" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#FF6B00" stopOpacity={0.2} />
                  <stop offset="100%" stopColor="#FF6B00" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#262626" vertical={false} />
              <XAxis dataKey="name" stroke="#9CA3AF" tickLine={false} axisLine={false} />
              <YAxis stroke="#9CA3AF" tickFormatter={(value) => `R$${value}`} tickLine={false} axisLine={false} />
              <Tooltip
                    contentStyle={{
                      backgroundColor: '#121212',
                      borderColor: '#262626',
                      borderRadius: '12px',
                      boxShadow: '0 4px 30px rgba(0,0,0,0.5)'
                    }}
                    itemStyle={{ color: '#FF6B00' }}
                    formatter={(value) => [`R$${Number(value).toFixed(2)}`, 'Faturamento']}
                  />
              <Line
                type="monotone"
                dataKey="valor"
                stroke="#FF6B00"
                strokeWidth={3}
                fill="url(#colorValor)"
                dot={{ r: 4, fill: '#FF6B00' }}
                activeDot={{ r: 6 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Services and Status Charts */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          {/* Services Chart */}
          <div className="glass p-7 rounded-3xl border border-border-secondary shadow-card">
            <h2 className="text-xl font-bold mb-6">Serviços Mais Agendados</h2>
            <ResponsiveContainer width="100%" height={250}>
              <PieChart>
                <Pie
                  data={getServiceData()}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  outerRadius={80}
                  dataKey="value"
                  label={({ name, percent }) => `${name} ${(percent ? percent * 100 : 0).toFixed(0)}%`}
                >
                  {getServiceData().map((_, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#121212',
                    borderColor: '#262626',
                    borderRadius: '12px',
                    boxShadow: '0 4px 30px rgba(0,0,0,0.5)'
                  }}
                />
                <Legend iconType="circle" wrapperStyle={{ color: '#9CA3AF', fontSize: '12px' }} />
              </PieChart>
            </ResponsiveContainer>
          </div>

          {/* Status Chart */}
          <div className="glass p-7 rounded-3xl border border-border-secondary shadow-card">
            <h2 className="text-xl font-bold mb-6">Status dos Agendamentos</h2>
            <ResponsiveContainer width="100%" height={250}>
              <BarChart data={getAppointmentsByStatus()}>
                <CartesianGrid strokeDasharray="3 3" stroke="#262626" vertical={false} />
                <XAxis dataKey="name" stroke="#9CA3AF" tickLine={false} axisLine={false} />
                <YAxis stroke="#9CA3AF" tickLine={false} axisLine={false} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#121212',
                    borderColor: '#262626',
                    borderRadius: '12px',
                    boxShadow: '0 4px 30px rgba(0,0,0,0.5)'
                  }}
                />
                <Bar dataKey="value" fill="url(#colorBar)" radius={[8, 8, 0, 0]} />
                <defs>
                  <linearGradient id="colorBar" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#FF6B00" />
                    <stop offset="100%" stopColor="#FFAA00" />
                  </linearGradient>
                </defs>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {tomorrowAppointments.length > 0 && (
          <div className="mb-8">
            <h2 className="text-xl font-bold mb-4">Lembretes para Amanhã</h2>
            <div className="space-y-4">
              {tomorrowAppointments.map((apt) => (
                <div key={apt.id} className="glass p-6 rounded-3xl border border-border-secondary hover:shadow-card-hover transition-all">
                  <div className="flex justify-between items-center">
                    <div>
                      <div className="font-bold text-lg">{apt.client_name}</div>
                      <div className="text-muted-foreground text-sm">{apt.time} - {apt.service_name}</div>
                    </div>
                    <a
                      href={getReminderLink(apt)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-premium bg-gradient-primary text-background px-5 py-2.5 rounded-2xl text-sm font-bold shadow-card hover:shadow-glow transition-all"
                    >
                      Enviar Lembrete
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        <h2 className="text-xl font-bold mb-4">Agendamentos de Hoje</h2>
        <div className="space-y-4">
          {todayAppointments.length === 0 ? (
            <div className="glass p-8 rounded-3xl border border-border-secondary text-center text-muted-foreground">
              Nenhum agendamento hoje
            </div>
          ) : (
            todayAppointments.map((appointment) => (
              <div
                key={appointment.id}
                className="glass p-6 rounded-3xl border border-border-secondary hover:shadow-card-hover transition-all"
              >
                <div className="flex justify-between items-start">
                  <div>
                    <div className="font-bold text-lg">{appointment.client_name}</div>
                    <div className="text-muted-foreground text-sm">{appointment.service_name} - {appointment.barber_name}</div>
                  </div>
                  <div className="text-right">
                    <div className="font-bold text-lg">{appointment.time}</div>
                    <div className={`text-xs px-3 py-1.5 rounded-full inline-block mt-2 ${
                      appointment.status === 'pending' ? 'bg-yellow-500/20 text-yellow-500' :
                      appointment.status === 'confirmed' ? 'bg-green-500/20 text-green-500' :
                      appointment.status === 'completed' ? 'bg-gray-600/20 text-gray-400' :
                      'bg-red-500/20 text-red-500'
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
