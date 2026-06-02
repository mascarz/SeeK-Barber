import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowLeft, Calendar, Scissors, Star } from 'lucide-react'
import { useAppContext } from '../../App'

export default function ClientHistory() {
  const { appointments, currentClientId, barbers, reviews, dispatch } = useAppContext()
  const [selectedAppointment, setSelectedAppointment] = useState<string | null>(null)
  const [rating, setRating] = useState(0)
  const [comment, setComment] = useState('')

  const clientAppointments = appointments
    .filter(a => a.client_id === currentClientId && a.status === 'completed')
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())

  const formatDate = (dateStr: string) => {
    const date = new Date(dateStr)
    return date.toLocaleDateString('pt-BR', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })
  }

  const handleSubmitReview = (appointmentId: string) => {
    if (!currentClientId || rating === 0) return
    const appointment = appointments.find(a => a.id === appointmentId)
    if (!appointment) return

    dispatch({
      type: 'ADD_REVIEW',
      payload: {
        id: Date.now().toString(),
        appointment_id: appointmentId,
        client_id: currentClientId,
        client_name: appointment.client_name,
        barber_id: appointment.barber_id,
        rating,
        comment,
        created_at: new Date().toISOString()
      }
    })
    setRating(0)
    setComment('')
    setSelectedAppointment(null)
  }

  const getReview = (appointmentId: string) => reviews.find(r => r.appointment_id === appointmentId)

  return (
    <div className="min-h-screen bg-[#0A0A0A] text-white pb-24">
      <div className="sticky top-0 z-50 backdrop-blur-md bg-[#0A0A0A]/90 border-b border-[#262626] px-4 py-4">
        <div className="flex items-center gap-4">
          <Link to="/client/profile" className="p-2 -ml-2 hover:bg-[#111111] rounded-full">
            <ArrowLeft size={24} />
          </Link>
          <h1 className="text-xl font-semibold">Histórico</h1>
        </div>
      </div>

      <div className="px-4 py-6 space-y-4">
        {clientAppointments.length === 0 ? (
          <div className="text-center py-12 text-gray-400">
            <Calendar size={64} className="mx-auto mb-4 opacity-50" />
            <p>Nenhum atendimento registrado</p>
            <Link to="/booking" className="inline-block mt-4 text-[#FF6B00] font-medium">
              Agendar agora →
            </Link>
          </div>
        ) : (
          clientAppointments.map((appointment) => {
            const review = getReview(appointment.id)
            const barber = barbers.find(b => b.id === appointment.barber_id)

            return (
              <div
                key={appointment.id}
                className="bg-[#111111] border border-[#262626] rounded-2xl p-5 space-y-4"
              >
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="font-semibold text-lg">{appointment.service_name}</h3>
                    <p className="text-gray-400 flex items-center gap-2 mt-1">
                      <Calendar size={16} />
                      {formatDate(appointment.date)} às {appointment.time}
                    </p>
                    <p className="text-gray-400 flex items-center gap-2 mt-1">
                      <Scissors size={16} />
                      com {appointment.barber_name}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-xl font-bold text-[#FF6B00]">R$ {appointment.price.toFixed(2)}</p>
                    <p className="text-sm text-gray-500">{appointment.duration_minutes} min</p>
                  </div>
                </div>

                {appointment.reference_photo && (
                  <div className="rounded-xl overflow-hidden border border-[#262626]">
                    <img
                      src={appointment.reference_photo}
                      alt="Referência"
                      className="w-full h-48 object-cover"
                    />
                  </div>
                )}

                {appointment.notes && (
                  <div className="bg-[#0A0A0A] rounded-xl p-4">
                    <p className="text-sm text-gray-300">{appointment.notes}</p>
                  </div>
                )}

                {appointment.barber_notes && (
                  <div className="bg-[#FF6B00]/10 rounded-xl p-4 border border-[#FF6B00]/30">
                    <p className="text-xs text-[#FF6B00] font-semibold mb-1">Observações do Barbeiro</p>
                    <p className="text-sm text-gray-200">{appointment.barber_notes}</p>
                  </div>
                )}

                {review ? (
                  <div className="bg-[#0A0A0A] rounded-xl p-4">
                    <div className="flex items-center gap-2 mb-2">
                      {[1,2,3,4,5].map((star) => (
                        <Star
                          key={star}
                          size={18}
                          fill={star <= review.rating ? '#FF6B00' : 'none'}
                          color={star <= review.rating ? '#FF6B00' : '#404040'}
                        />
                      ))}
                    </div>
                    {review.comment && <p className="text-sm text-gray-300">{review.comment}</p>}
                  </div>
                ) : (
                  <div>
                    {selectedAppointment === appointment.id ? (
                      <div className="bg-[#0A0A0A] rounded-xl p-4 space-y-4">
                        <div className="flex gap-2">
                          {[1,2,3,4,5].map((star) => (
                            <button
                              key={star}
                              onClick={() => setRating(star)}
                              className="p-1"
                            >
                              <Star
                                size={28}
                                fill={star <= rating ? '#FF6B00' : 'none'}
                                color={star <= rating ? '#FF6B00' : '#404040'}
                              />
                            </button>
                          ))}
                        </div>
                        <textarea
                          placeholder="Comente sobre seu atendimento (opcional)"
                          value={comment}
                          onChange={(e) => setComment(e.target.value)}
                          className="w-full bg-[#111111] border border-[#262626] rounded-lg px-3 py-2 min-h-[80px] focus:outline-none focus:border-[#FF6B00]"
                        />
                        <div className="flex gap-3">
                          <button
                            onClick={() => setSelectedAppointment(null)}
                            className="flex-1 py-2 border border-[#262626] rounded-lg text-gray-300"
                          >
                            Cancelar
                          </button>
                          <button
                            onClick={() => handleSubmitReview(appointment.id)}
                            className="flex-1 py-2 bg-[#FF6B00] text-white font-semibold rounded-lg"
                          >
                            Enviar
                          </button>
                        </div>
                      </div>
                    ) : (
                      <button
                        onClick={() => setSelectedAppointment(appointment.id)}
                        className="w-full py-3 bg-[#111111] border border-[#262626] text-[#FF6B00] font-semibold rounded-xl hover:border-[#FF6B00] transition-colors"
                      >
                        Avaliar Atendimento
                      </button>
                    )}
                  </div>
                )}
              </div>
            )
          })
        )}
      </div>
    </div>
  )
}
