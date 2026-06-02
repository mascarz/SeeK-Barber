import { useState } from 'react'
import { motion } from 'framer-motion'
import { useAppContext, Coupon } from '../../App'
import AdminNav from '../../components/AdminNav'
import { Plus, Edit, Trash2, ToggleLeft, ToggleRight, Percent, DollarSign } from 'lucide-react'

export default function AdminCoupons() {
  const { coupons, dispatch } = useAppContext()
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [editingCoupon, setEditingCoupon] = useState<Coupon | null>(null)
  const [form, setForm] = useState<{
    name: string
    code: string
    discount_type: 'percentage' | 'fixed'
    discount_value: string
    valid_from: string
    valid_until: string
    max_uses: string
    used_count: number
    active: boolean
  }>({
    name: '',
    code: '',
    discount_type: 'percentage',
    discount_value: '',
    valid_from: new Date().toISOString().split('T')[0],
    valid_until: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
    max_uses: '100',
    used_count: 0,
    active: true
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const couponData: Coupon = {
      id: editingCoupon ? editingCoupon.id : Date.now().toString(),
      name: form.name,
      code: form.code.toUpperCase(),
      discount_type: form.discount_type,
      discount_value: parseFloat(form.discount_value),
      valid_from: form.valid_from,
      valid_until: form.valid_until,
      max_uses: parseInt(form.max_uses),
      used_count: editingCoupon ? editingCoupon.used_count : 0,
      active: form.active
    }
    if (editingCoupon) {
      dispatch({ type: 'UPDATE_COUPON', payload: couponData })
    } else {
      dispatch({ type: 'ADD_COUPON', payload: couponData })
    }
    setIsModalOpen(false)
    setEditingCoupon(null)
    setForm({
      name: '',
      code: '',
      discount_type: 'percentage',
      discount_value: '',
      valid_from: new Date().toISOString().split('T')[0],
      valid_until: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
      max_uses: '100',
      used_count: 0,
      active: true
    })
  }

  const handleEdit = (coupon: Coupon) => {
    setEditingCoupon(coupon)
    setForm({
      ...coupon,
      discount_value: coupon.discount_value.toString(),
      max_uses: coupon.max_uses.toString()
    })
    setIsModalOpen(true)
  }

  const handleDelete = (id: string) => {
    if (confirm('Tem certeza que deseja excluir este cupom?')) {
      dispatch({ type: 'DELETE_COUPON', payload: id })
    }
  }

  const toggleActive = (coupon: Coupon) => {
    dispatch({ type: 'UPDATE_COUPON', payload: { ...coupon, active: !coupon.active } })
  }

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="min-h-screen bg-[#0A0A0A] text-white pb-24">
      <div className="px-4 py-6">
        <div className="flex justify-between items-center mb-6">
          <h1 className="font-bebas text-4xl">CUPONS</h1>
          <button onClick={() => setIsModalOpen(true)} className="bg-[#FF6B00] text-[#0A0A0A] p-3 rounded-xl">
            <Plus size={24} />
          </button>
        </div>

        <div className="space-y-3">
          {coupons.map((coupon) => (
            <div key={coupon.id} className="bg-[#111111] border border-[#262626] rounded-2xl p-5">
              <div className="flex justify-between items-start">
                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <div className="font-bold">{coupon.name}</div>
                    {!coupon.active && <span className="text-xs bg-gray-600/30 text-gray-400 px-2 py-0.5 rounded-full">Inativo</span>}
                  </div>
                  <div className="text-[#FF6B00] font-bold text-xl mt-1">
                    {coupon.discount_type === 'percentage' ? (
                      <span className="flex items-center gap-1"><Percent size={20} /> {coupon.discount_value}%</span>
                    ) : (
                      <span className="flex items-center gap-1"><DollarSign size={20} /> R${coupon.discount_value}</span>
                    )}
                  </div>
                  <div className="text-gray-400 text-sm mt-1">Código: {coupon.code}</div>
                  <div className="flex items-center gap-4 mt-2 text-sm text-gray-400">
                    <span>Uso: {coupon.used_count}/{coupon.max_uses}</span>
                    <span>Validade: {new Date(coupon.valid_from).toLocaleDateString('pt-BR')} até {new Date(coupon.valid_until).toLocaleDateString('pt-BR')}</span>
                  </div>
                </div>
                <div className="flex gap-2">
                  <button onClick={() => toggleActive(coupon)} className="p-2 text-gray-400 hover:text-[#FF6B00]">
                    {coupon.active ? <ToggleRight size={20} /> : <ToggleLeft size={20} />}
                  </button>
                  <button onClick={() => handleEdit(coupon)} className="p-2 text-gray-400 hover:text-[#FF6B00]">
                    <Edit size={20} />
                  </button>
                  <button onClick={() => handleDelete(coupon.id)} className="p-2 text-gray-400 hover:text-red-500">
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
          <div className="bg-[#111111] w-full rounded-t-3xl p-6 max-h-[80vh] overflow-y-auto">
            <div className="flex justify-between items-center mb-6">
              <h2 className="font-bebas text-3xl">{editingCoupon ? 'EDITAR' : 'NOVO'} CUPOM</h2>
              <button onClick={() => { setIsModalOpen(false); setEditingCoupon(null) }} className="text-gray-400 text-2xl">✕</button>
            </div>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm text-gray-400 mb-2">Nome do Cupom</label>
                <input required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="w-full bg-[#0A0A0A] border border-[#262626] rounded-xl px-4 py-3" placeholder="Ex: Desconto de Inauguração" />
              </div>
              <div>
                <label className="block text-sm text-gray-400 mb-2">Código</label>
                <input required value={form.code} onChange={(e) => setForm({ ...form, code: e.target.value })} className="w-full bg-[#0A0A0A] border border-[#262626] rounded-xl px-4 py-3" placeholder="Ex: INAUGURACAO10" />
              </div>
              <div>
                <label className="block text-sm text-gray-400 mb-2">Tipo de Desconto</label>
                <div className="grid grid-cols-2 gap-4">
                  <button type="button" onClick={() => setForm({ ...form, discount_type: 'percentage' })} className={`py-3 rounded-xl border ${form.discount_type === 'percentage' ? 'bg-[#FF6B00] text-[#0A0A0A] border-[#FF6B00]' : 'bg-[#0A0A0A] text-gray-400 border-[#262626]'}`}>
                    <span className="flex items-center justify-center gap-2"><Percent size={18} /> Percentual</span>
                  </button>
                  <button type="button" onClick={() => setForm({ ...form, discount_type: 'fixed' })} className={`py-3 rounded-xl border ${form.discount_type === 'fixed' ? 'bg-[#FF6B00] text-[#0A0A0A] border-[#FF6B00]' : 'bg-[#0A0A0A] text-gray-400 border-[#262626]'}`}>
                    <span className="flex items-center justify-center gap-2"><DollarSign size={18} /> Valor Fixo</span>
                  </button>
                </div>
              </div>
              <div>
                <label className="block text-sm text-gray-400 mb-2">Valor do Desconto</label>
                <input required type="number" step={form.discount_type === 'percentage' ? '1' : '0.01'} value={form.discount_value} onChange={(e) => setForm({ ...form, discount_value: e.target.value })} className="w-full bg-[#0A0A0A] border border-[#262626] rounded-xl px-4 py-3" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm text-gray-400 mb-2">Válido de</label>
                  <input required type="date" value={form.valid_from} onChange={(e) => setForm({ ...form, valid_from: e.target.value })} className="w-full bg-[#0A0A0A] border border-[#262626] rounded-xl px-4 py-3" />
                </div>
                <div>
                  <label className="block text-sm text-gray-400 mb-2">Válido até</label>
                  <input required type="date" value={form.valid_until} onChange={(e) => setForm({ ...form, valid_until: e.target.value })} className="w-full bg-[#0A0A0A] border border-[#262626] rounded-xl px-4 py-3" />
                </div>
              </div>
              <div>
                <label className="block text-sm text-gray-400 mb-2">Máximo de Usos</label>
                <input required type="number" min="1" value={form.max_uses} onChange={(e) => setForm({ ...form, max_uses: e.target.value })} className="w-full bg-[#0A0A0A] border border-[#262626] rounded-xl px-4 py-3" />
              </div>
              <div className="flex items-center justify-between">
                <label className="text-gray-400">Ativo</label>
                <button type="button" onClick={() => setForm({ ...form, active: !form.active })} className={`w-12 h-6 rounded-full transition-all ${form.active ? 'bg-[#FF6B00]' : 'bg-gray-600'}`}>
                  <div className={`w-5 h-5 bg-white rounded-full transition-all ${form.active ? 'ml-6' : 'ml-1'}`} />
                </button>
              </div>
              <button type="submit" className="w-full bg-[#FF6B00] text-[#0A0A0A] font-bold py-4 rounded-xl mt-4">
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