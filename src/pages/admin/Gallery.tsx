import { useState } from 'react'
import { motion } from 'framer-motion'
import { useAppContext, GalleryPhoto } from '../../App'
import AdminNav from '../../components/AdminNav'
import { Plus, Trash2, Star } from 'lucide-react'

export default function AdminGallery() {
  const { gallery, dispatch } = useAppContext()
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [form, setForm] = useState({ image_url: '', caption: '', category: 'corte' as const, featured: false, active: true })

  const categories = ['corte', 'barba', 'degradê', 'pigmentação', 'outro'] as const

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const photo: GalleryPhoto = {
      id: Date.now().toString(),
      ...form
    }
    dispatch({ type: 'ADD_GALLERY_PHOTO', payload: photo })
    setIsModalOpen(false)
    setForm({ image_url: '', caption: '', category: 'corte', featured: false, active: true })
  }

  const handleDelete = (id: string) => {
    if (confirm('Tem certeza que deseja excluir esta foto?')) {
      dispatch({ type: 'DELETE_GALLERY_PHOTO', payload: id })
    }
  }

  const toggleFeatured = (photo: GalleryPhoto) => {
    dispatch({ type: 'UPDATE_GALLERY_PHOTO', payload: { ...photo, featured: !photo.featured } })
  }

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="min-h-screen pb-24">
      <div className="px-4 py-6">
        <div className="flex justify-between items-center mb-6">
          <h1 className="font-bebas text-4xl">GALERIA</h1>
          <button onClick={() => setIsModalOpen(true)} className="bg-primary text-background p-3 rounded-xl">
            <Plus size={24} />
          </button>
        </div>

        <div className="grid grid-cols-3 gap-3">
          {gallery.map((photo) => (
            <div key={photo.id} className="relative aspect-square rounded-xl overflow-hidden">
              <img src={photo.image_url} alt={photo.caption} className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-black/50 flex flex-col justify-end p-2 opacity-0 hover:opacity-100 transition-opacity">
                <div className="flex gap-1">
                  <button onClick={() => toggleFeatured(photo)} className={`p-1.5 rounded-full ${photo.featured ? 'bg-primary text-background' : 'bg-white/20 text-white'}`}>
                    <Star size={16} fill={photo.featured ? 'currentColor' : 'none'} />
                  </button>
                  <button onClick={() => handleDelete(photo.id)} className="p-1.5 rounded-full bg-red-500/80 text-white">
                    <Trash2 size={16} />
                  </button>
                </div>
              </div>
              {photo.featured && (
                <div className="absolute top-2 right-2">
                  <Star className="text-primary fill-primary" size={16} />
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {isModalOpen && (
        <div className="fixed inset-0 bg-black/80 flex items-end z-50">
          <div className="bg-card w-full rounded-t-3xl p-6 max-h-[80vh] overflow-y-auto">
            <div className="flex justify-between items-center mb-6">
              <h2 className="font-bebas text-3xl">NOVA FOTO</h2>
              <button onClick={() => setIsModalOpen(false)} className="text-gray-400">✕</button>
            </div>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm text-gray-400 mb-2">URL da Imagem</label>
                <input required value={form.image_url} onChange={(e) => setForm({ ...form, image_url: e.target.value })} className="w-full bg-background border border-border/50 rounded-xl px-4 py-3" placeholder="https://..." />
              </div>
              <div>
                <label className="block text-sm text-gray-400 mb-2">Legenda</label>
                <input value={form.caption} onChange={(e) => setForm({ ...form, caption: e.target.value })} className="w-full bg-background border border-border/50 rounded-xl px-4 py-3" />
              </div>
              <div>
                <label className="block text-sm text-gray-400 mb-2">Categoria</label>
                <select value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value as any })} className="w-full bg-background border border-border/50 rounded-xl px-4 py-3">
                  {categories.map(cat => <option key={cat} value={cat}>{cat}</option>)}
                </select>
              </div>
              <div className="flex items-center justify-between">
                <label className="text-gray-400">Destaque</label>
                <button type="button" onClick={() => setForm({ ...form, featured: !form.featured })} className={`w-12 h-6 rounded-full transition-all ${form.featured ? 'bg-primary' : 'bg-gray-600'}`}>
                  <div className={`w-5 h-5 bg-white rounded-full transition-all ${form.featured ? 'ml-6' : 'ml-1'}`} />
                </button>
              </div>
              <button type="submit" className="w-full bg-primary text-background font-bold py-4 rounded-xl mt-4">
                Adicionar
              </button>
            </form>
          </div>
        </div>
      )}

      <AdminNav />
    </motion.div>
  )
}
