import { useState } from 'react'
import { motion } from 'framer-motion'
import { useAppContext, Service } from '../../App'
import AdminNav from '../../components/AdminNav'
import { Plus, Edit, Trash2, ToggleLeft, ToggleRight } from 'lucide-react'

export default function AdminServices() {
  const { services, dispatch } = useAppContext()
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [editingService, setEditingService] = useState<Service | null>(null)
  const [form, setForm] = useState({ name: '', description: '', price: '', duration_minutes: '', active: true })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const serviceData: Service = {
      id: editingService ? editingService.id : Date.now().toString(),
      name: form.name,
      description: form.description,
      price: parseFloat(form.price),
      duration_minutes: parseInt(form.duration_minutes),
      active: form.active
    }
    if (editingService) {
      dispatch({ type: 'UPDATE_SERVICE', payload: serviceData })
    } else {
      dispatch({ type: 'ADD_SERVICE', payload: serviceData })
    }
    setIsModalOpen(false)
    setEditingService(null)
    setForm({ name: '', description: '', price: '', duration_minutes: '', active: true })
  }

  const handleEdit = (service: Service) => {
    setEditingService(service)
    setForm({ ...service, price: service.price.toString(), duration_minutes: service.duration_minutes.toString() })
    setIsModalOpen(true)
  }

  const handleDelete = (id: string) => {
    if (confirm('Tem certeza que deseja excluir este serviço?')) {
      dispatch({ type: 'DELETE_SERVICE', payload: id })
    }
  }

  const toggleActive = (service: Service) => {
    dispatch({ type: 'UPDATE_SERVICE', payload: { ...service, active: !service.active } })
  }

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="min-h-screen pb-24">
      <div className="px-4 py-6">
        <div className="flex justify-between items-center mb-6">
          <h1 className="font-bebas text-4xl">SERVIÇOS</h1>
          <button onClick={() => setIsModalOpen(true)} className="bg-primary text-background p-3 rounded-xl">
            <Plus size={24} />
          </button>
        </div>

        <div className="space-y-3">
          {services.map((service) => (
            <div key={service.id} className="bg-card border border-border/50 rounded-2xl p-5">
              <div className="flex justify-between items-start">
                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <div className="font-bold">{service.name}</div>
                    {!service.active && <span className="text-xs bg-gray-600/30 text-gray-400 px-2 py-0.5 rounded-full">Inativo</span>}
                  </div>
                  <div className="text-gray-400 text-sm mt-1">{service.description}</div>
                  <div className="flex items-center gap-4 mt-2 text-sm text-gray-400">
                    <span className="text-primary font-bold">R${service.price}</span>
                    <span>{service.duration_minutes} min</span>
                  </div>
                </div>
                <div className="flex gap-2">
                  <button onClick={() => toggleActive(service)} className="p-2 text-gray-400 hover:text-primary">
                    {service.active ? <ToggleRight size={20} /> : <ToggleLeft size={20} />}
                  </button>
                  <button onClick={() => handleEdit(service)} className="p-2 text-gray-400 hover:text-primary">
                    <Edit size={20} />
                  </button>
                  <button onClick={() => handleDelete(service.id)} className="p-2 text-gray-400 hover:text-destructive">
                    <Trash2 size={20} />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {isModalOpen && (
        <div className="fixed inset-0 bg-black/80 flex items-end z-50">
          <div className="bg-card w-full rounded-t-3xl p-6 max-h-[80vh] overflow-y-auto">
            <div className="flex justify-between items-center mb-6">
              <h2 className="font-bebas text-3xl">{editingService ? 'EDITAR' : 'NOVO'} SERVIÇO</h2>
              <button onClick={() => { setIsModalOpen(false); setEditingService(null) }} className="text-gray-400">✕</button>
            </div>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm text-gray-400 mb-2">Nome</label>
                <input required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="w-full bg-background border border-border/50 rounded-xl px-4 py-3" />
              </div>
              <div>
                <label className="block text-sm text-gray-400 mb-2">Descrição</label>
                <textarea value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} className="w-full bg-background border border-border/50 rounded-xl px-4 py-3" rows={3} />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm text-gray-400 mb-2">Preço (R$)</label>
                  <input required type="number" step="0.01" value={form.price} onChange={(e) => setForm({ ...form, price: e.target.value })} className="w-full bg-background border border-border/50 rounded-xl px-4 py-3" />
                </div>
                <div>
                  <label className="block text-sm text-gray-400 mb-2">Duração (min)</label>
                  <input required type="number" value={form.duration_minutes} onChange={(e) => setForm({ ...form, duration_minutes: e.target.value })} className="w-full bg-background border border-border/50 rounded-xl px-4 py-3" />
                </div>
              </div>
              <div className="flex items-center justify-between">
                <label className="text-gray-400">Ativo</label>
                <button type="button" onClick={() => setForm({ ...form, active: !form.active })} className={`w-12 h-6 rounded-full transition-all ${form.active ? 'bg-primary' : 'bg-gray-600'}`}>
                  <div className={`w-5 h-5 bg-white rounded-full transition-all ${form.active ? 'ml-6' : 'ml-1'}`} />
                </button>
              </div>
              <button type="submit" className="w-full bg-primary text-background font-bold py-4 rounded-xl mt-4">
                Salvar
              </button>
            </form>
          </div>
        </div>
      )}

      <AdminNav />
    </motion.div>
  )
}
