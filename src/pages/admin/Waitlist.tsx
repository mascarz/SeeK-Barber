import { motion } from 'framer-motion'
import { useAppContext } from '../../App'
import AdminNav from '../../components/AdminNav'
import { Phone, Clock, Calendar, MessageCircle } from 'lucide-react'

export default function AdminWaitlist() {
  const { waitlist, appointments, dispatch } = useAppContext()

  const notifyClient = (entry: any) => {
    // Create WhatsApp message
    const message = `Olá ${entry.client_name}! Temos uma vaga disponível! Data: ${new Date(entry.date).toLocaleDateString('pt-BR')} às ${entry.time}. Deseja confirmar?`
    const whatsappUrl = `https://wa.me/55${entry.client_phone}?text=${encodeURIComponent(message)}`
    window.open(whatsappUrl, '_blank')

    // Mark as notified
    dispatch({ type: 'UPDATE_WAITLIST_ENTRY', payload: { ...entry, notified: true } })
  }

  const deleteEntry = (id: string) => {
    if (confirm('Deseja remover este cliente da lista de espera?')) {
      dispatch({ type: 'DELETE_WAITLIST_ENTRY', payload: id })
    }
  }

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="min-h-screen bg-[#0A0A0A] text-white pb-24">
      <div className="px-4 py-6">
        <h1 className="font-bebas text-4xl mb-6">Lista de Espera</h1>

        <div className="space-y-4">
          {waitlist.length === 0 ? (
            <div className="bg-[#111111] border border-[#262626] rounded-2xl p-8 text-center text-gray-400">
              Nenhum cliente na lista de espera
            </div>
          ) : (
            waitlist.map((entry) => {
              const isSlotAvailable = !appointments.some(a => 
                a.date === entry.date && 
                a.time === entry.time && 
                a.status !== 'cancelled' &&
                (entry.barber_id ? a.barber_id === entry.barber_id : true)
              )

              return (
                <div
                  key={entry.id}
                  className={`bg-[#111111] border border-[#262626] rounded-2xl p-5 ${isSlotAvailable ? 'ring-2 ring-green-500' : ''}`}
                >
                  <div className="flex justify-between items-start mb-3">
                    <div>
                      <div className="font-bold">{entry.client_name}</div>
                      <div className="flex items-center gap-2 text-gray-400 text-sm mt-1">
                        <Phone size={14} />
                        {entry.client_phone}
                      </div>
                    </div>
                    {entry.notified && (
                      <div className="text-xs bg-yellow-500/20 text-yellow-400 px-2 py-1 rounded-full">
                        Notificado
                      </div>
                    )}
                  </div>

                  <div className="flex items-center gap-4 text-sm mb-3">
                    <div className="flex items-center gap-1">
                      <Calendar size={16} className="text-[#FF6B00]" />
                      {new Date(entry.date).toLocaleDateString('pt-BR')}
                    </div>
                    <div className="flex items-center gap-1">
                      <Clock size={16} className="text-[#FF6B00]" />
                      {entry.time}
                    </div>
                  </div>

                  <div className="flex gap-2">
                    {isSlotAvailable && !entry.notified && (
                      <button
                        onClick={() => notifyClient(entry)}
                        className="flex-1 bg-green-500 text-white font-bold py-2 rounded-xl flex items-center justify-center gap-2"
                      >
                        <MessageCircle size={18} />
                        Notificar Cliente
                      </button>
                    )}
                    <button
                      onClick={() => deleteEntry(entry.id)}
                      className="px-4 bg-red-500/20 text-red-400 font-bold py-2 rounded-xl"
                    >
                      Remover
                    </button>
                  </div>
                </div>
              )
            })
          )}
        </div>
      </div>
      <AdminNav />
    </motion.div>
  )
}
