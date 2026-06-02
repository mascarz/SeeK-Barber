import { motion } from 'framer-motion'
import { useAppContext } from '../../App'
import AdminNav from '../../components/AdminNav'
import { Star } from 'lucide-react'

export default function AdminReviews() {
  const { reviews, barbers } = useAppContext()

  // Calculate average rating
  const averageRating = reviews.length > 0 
    ? (reviews.reduce((sum, review) => sum + review.rating, 0) / reviews.length).toFixed(1)
    : '0.0'

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="min-h-screen bg-[#0A0A0A] text-white pb-24">
      <div className="px-4 py-6">
        <h1 className="font-bebas text-4xl mb-6">Avaliações</h1>

        {/* Stats Card */}
        <div className="bg-[#111111] border border-[#262626] rounded-2xl p-6 mb-8">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-sm text-gray-400 mb-1">Média Geral</div>
              <div className="flex items-center gap-2">
                <div className="text-4xl font-bold text-[#FF6B00]">{averageRating}</div>
                <div className="flex gap-1">
                  {[1,2,3,4,5].map((star) => (
                    <Star
                      key={star}
                      size={24}
                      fill={star <= parseFloat(averageRating) ? '#FF6B00' : 'none'}
                      color={star <= parseFloat(averageRating) ? '#FF6B00' : '#262626'}
                    />
                  ))}
                </div>
              </div>
            </div>
            <div className="text-right">
              <div className="text-sm text-gray-400 mb-1">Total</div>
              <div className="text-3xl font-bold">{reviews.length}</div>
            </div>
          </div>
        </div>

        {/* Reviews List */}
        <div className="space-y-4">
          {reviews.length === 0 ? (
            <div className="bg-[#111111] border border-[#262626] rounded-2xl p-8 text-center text-gray-400">
              Nenhuma avaliação recebida ainda
            </div>
          ) : (
            reviews.map((review) => {
              const barber = barbers.find(b => b.id === review.barber_id)
              return (
                <div key={review.id} className="bg-[#111111] border border-[#262626] rounded-2xl p-5">
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <div className="font-bold">{review.client_name}</div>
                      {barber && <div className="text-sm text-gray-400">com {barber.name}</div>}
                    </div>
                    <div className="text-sm text-gray-500">
                      {new Date(review.created_at).toLocaleDateString('pt-BR')}
                    </div>
                  </div>
                  <div className="flex gap-1 mb-3">
                    {[1,2,3,4,5].map((star) => (
                      <Star
                        key={star}
                        size={18}
                        fill={star <= review.rating ? '#FF6B00' : 'none'}
                        color={star <= review.rating ? '#FF6B00' : '#262626'}
                      />
                    ))}
                  </div>
                  {review.comment && (
                    <div className="text-gray-300">{review.comment}</div>
                  )}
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
