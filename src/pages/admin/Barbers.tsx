import { useState } from 'react'
import { motion } from 'framer-motion'
import { useAppContext, Barber } from '../../App'
import AdminNav from '../../components/AdminNav'
import { Plus, Edit, Trash2, ToggleLeft, ToggleRight } from 'lucide-react'

export default function AdminBarbers() {
  const { barbers, dispatch } = useAppContext()
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [editingBarber, setEditingBarber] = useState<Barber | null>(null)
  const [form, setForm] = useState({ 
    name: '', 
    photo_url: '', 
    specialty: '', 
    phone: '', 
    active: true, 
    working_days: [1, 2, 3, 4, 5], 
    start_hour: '08:00', 
    end_hour: '19:00',
    schedule: {
      dom: { enabled: false },
      seg: { enabled: true },
      ter: { enabled: true },
      qua: { enabled: true },
      qui: { enabled: true },
      sex: { enabled: true },
      sab: { enabled: false }
    }
  })

  const weekDays = [
    { value: 0, label: 'Dom' },
    { value: 1, label: 'Seg' },
    { value: 2, label: 'Ter' },
    { value: 3, label: 'Qua' },
    { value: 4, label: 'Qui' },
    { value: 5, label: 'Sex' },
    { value: 6, label: 'Sáb' }
  ]

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const barberData: Barber = {
      id: editingBarber ? editingBarber.id : Date.now().toString(),
      ...form
    }
    if (editingBarber) {
      dispatch({ type: 'UPDATE_BARBER', payload: barberData })
    } else {
      dispatch({ type: 'ADD_BARBER', payload: barberData })
    }
    setIsModalOpen(false)
    setEditingBarber(null)
    setForm({ 
      name: '', 
      photo_url: '', 
      specialty: '', 
      phone: '', 
      active: true, 
      working_days: [1, 2, 3, 4, 5], 
      start_hour: '08:00', 
      end_hour: '19:00',
      schedule: {
        dom: { enabled: false },
        seg: { enabled: true },
        ter: { enabled: true },
        qua: { enabled: true },
        qui: { enabled: true },
        sex: { enabled: true },
        sab: { enabled: false }
      }
    })
  }

  const handleEdit = (barber: Barber) => {
    setEditingBarber(barber)
    setForm({ ...barber, schedule: barber.schedule || {
      dom: { enabled: false },
      seg: { enabled: true },
      ter: { enabled: true },
      qua: { enabled: true },
      qui: { enabled: true },
      sex: { enabled: true },
      sab: { enabled: false }
    }})
    setIsModalOpen(true)
  }

  const handleDelete = (id: string) => {
    if (confirm('Tem certeza que deseja excluir este barbeiro?')) {
      dispatch({ type: 'DELETE_BARBER', payload: id })
    }
  }

  const toggleActive = (barber: Barber) => {
    dispatch({ type: 'UPDATE_BARBER', payload: { ...barber, active: !barber.active } })
  }

  const toggleDay = (day: number) => {
    setForm(prev => ({
      ...prev,
      working_days: prev.working_days.includes(day) 
        ? prev.working_days.filter(d => d !== day) 
        : [...prev.working_days, day].sort()
    }))
  }

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="min-h-screen pb-24">
      <div className="px-4 py-6">
        <div className="flex justify-between items-center mb-6">
          <h1 className="font-bebas text-4xl">BARBEIROS</h1>
          <button onClick={() => setIsModalOpen(true)} className="bg-primary text-background p-3 rounded-xl">
            <Plus size={24} />
          </button>
        </div>

        <div className="space-y-3">
          {barbers.map((barber) => (
            <div key={barber.id} className="bg-card border border-border/50 rounded-2xl p-5">
              <div className="flex gap-4">
                <img src={barber.photo_url} alt={barber.name} className="w-16 h-16 rounded-full object-cover" />
                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <div className="font-bold">{barber.name}</div>
                    {!barber.active && <span className="text-xs bg-gray-600/30 text-gray-400 px-2 py-0.5 rounded-full">Inativo</span>}
                  </div>
                  <div className="text-gray-400 text-sm">{barber.specialty}</div>
                  <div className="text-sm text-gray-400 mt-1">{barber.phone}</div>
                </div>
                <div className="flex gap-2">
                  <button onClick={() => toggleActive(barber)} className="p-2 text-gray-400 hover:text-primary">
                    {barber.active ? <ToggleRight size={20} /> : <ToggleLeft size={20} />}
                  </button>
                  <button onClick={() => handleEdit(barber)} className="p-2 text-gray-400 hover:text-primary">
                    <Edit size={20} />
                  </button>
                  <button onClick={() => handleDelete(barber.id)} className="p-2 text-gray-400 hover:text-destructive">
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
              <h2 className="font-bebas text-3xl">{editingBarber ? 'EDITAR' : 'NOVO'} BARBEIRO</h2>
              <button onClick={() => { setIsModalOpen(false); setEditingBarber(null) }} className="text-gray-400">✕</button>
            </div>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm text-gray-400 mb-2">Nome</label>
                <input required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="w-full bg-background border border-border/50 rounded-xl px-4 py-3" />
              </div>
              <div>
                <label className="block text-sm text-gray-400 mb-2">URL da Foto</label>
                <input value={form.photo_url} onChange={(e) => setForm({ ...form, photo_url: e.target.value })} className="w-full bg-background border border-border/50 rounded-xl px-4 py-3" placeholder="https://..." />
              </div>
              <div>
                <label className="block text-sm text-gray-400 mb-2">Especialidade</label>
                <input value={form.specialty} onChange={(e) => setForm({ ...form, specialty: e.target.value })} className="w-full bg-background border border-border/50 rounded-xl px-4 py-3" />
              </div>
              <div>
                <label className="block text-sm text-gray-400 mb-2">Telefone</label>
                <input value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} className="w-full bg-background border border-border/50 rounded-xl px-4 py-3" />
              </div>
              <div>
                <label className="block text-sm text-gray-400 mb-2">Dias de Trabalho</label>
                <div className="flex flex-wrap gap-2">
                  {weekDays.map((day) => (
                    <button key={day.value} type="button" onClick={() => toggleDay(day.value)} className={`px-4 py-2 rounded-xl transition-all ${form.working_days.includes(day.value) ? 'bg-primary text-background' : 'bg-background border border-border/50'}`}>
                      {day.label}
                    </button>
                  ))}
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm text-gray-400 mb-2">Início</label>
                  <input type="time" value={form.start_hour} onChange={(e) => setForm({ ...form, start_hour: e.target.value })} className="w-full bg-background border border-border/50 rounded-xl px-4 py-3" />
                </div>
                <div>
                  <label className="block text-sm text-gray-400 mb-2">Fim</label>
                  <input type="time" value={form.end_hour} onChange={(e) => setForm({ ...form, end_hour: e.target.value })} className="w-full bg-background border border-border/50 rounded-xl px-4 py-3" />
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
