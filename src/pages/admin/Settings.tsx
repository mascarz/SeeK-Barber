import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { useAppContext } from '../../App'
import AdminNav from '../../components/AdminNav'

export default function AdminSettings() {
  const { settings, dispatch } = useAppContext()
  const [form, setForm] = useState(settings)
  const [saved, setSaved] = useState(false)

  useEffect(() => {
    setForm(settings)
  }, [settings])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    dispatch({ type: 'SET_SETTINGS', payload: form })
    setSaved(true)
    setTimeout(() => setSaved(false), 2000)
  }

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="min-h-screen pb-24">
      <div className="px-4 py-6">
        <h1 className="font-bebas text-4xl mb-6">CONFIGURAÇÕES</h1>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm text-gray-400 mb-2">Nome da Barbearia</label>
            <input value={form.shop_name} onChange={(e) => setForm({ ...form, shop_name: e.target.value })} className="w-full bg-card border border-border/50 rounded-xl px-4 py-3" />
          </div>
          <div>
            <label className="block text-sm text-gray-400 mb-2">Endereço</label>
            <input value={form.address} onChange={(e) => setForm({ ...form, address: e.target.value })} className="w-full bg-card border border-border/50 rounded-xl px-4 py-3" />
          </div>
          <div>
            <label className="block text-sm text-gray-400 mb-2">Telefone</label>
            <input value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} className="w-full bg-card border border-border/50 rounded-xl px-4 py-3" />
          </div>
          <div>
            <label className="block text-sm text-gray-400 mb-2">Instagram</label>
            <input value={form.instagram} onChange={(e) => setForm({ ...form, instagram: e.target.value })} className="w-full bg-card border border-border/50 rounded-xl px-4 py-3" placeholder="@seuinstagram" />
          </div>
          <div>
            <label className="block text-sm text-gray-400 mb-2">Sobre</label>
            <textarea value={form.about} onChange={(e) => setForm({ ...form, about: e.target.value })} className="w-full bg-card border border-border/50 rounded-xl px-4 py-3" rows={4} />
          </div>
          <button type="submit" className="w-full bg-primary text-background font-bold py-4 rounded-xl mt-4">
            {saved ? 'Salvo!' : 'Salvar Alterações'}
          </button>
        </form>
      </div>
      <AdminNav />
    </motion.div>
  )
}
