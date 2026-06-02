import { motion } from 'framer-motion'
import { useAppContext } from '../../App'
import AdminNav from '../../components/AdminNav'

export default function AdminAppointments() {
  const { appointments } = useAppContext()

  const sortedAppointments = [...appointments].sort((a, b) => `${b.date}${b.time}`.localeCompare(`${a.date}${a.time}`))

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="min-h-screen pb-24">
      <div className="px-4 py-6">
        <h1 className="font-bebas text-4xl mb-6">TODOS AGENDAMENTOS</h1>

        <div className="space-y-3">
          {sortedAppointments.length === 0 ? (
            <div className="bg-card border border-border/50 rounded-2xl p-6 text-center text-gray-400">
              Nenhum agendamento ainda
            </div>
          ) : (
            sortedAppointments.map((appointment) => (
              <div key={appointment.id} className="bg-card border border-border/50 rounded-2xl p-5">
                <div className="flex justify-between items-start">
                  <div>
                    <div className="font-bold">{appointment.client_name}</div>
                    <div className="text-gray-400 text-sm">{appointment.service_name}</div>
                    <div className="text-sm mt-1">{new Date(appointment.date).toLocaleDateString('pt-BR')} às {appointment.time}</div>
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
              </div>
            ))
          )}
        </div>
      </div>
      <AdminNav />
    </motion.div>
  )
}
