import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { useAppContext } from '../App'
import { Lock, ChevronLeft } from 'lucide-react'

export default function Login() {
  const navigate = useNavigate()
  const { dispatch } = useAppContext()
  const [password, setPassword] = useState('')
  const [error, setError] = useState(false)

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault()
    if (password === 'admin123') {
      dispatch({ type: 'SET_ADMIN', payload: true })
      navigate('/admin')
    } else {
      setError(true)
    }
  }

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="min-h-screen flex flex-col px-4">
      <div className="pt-6">
        <button onClick={() => navigate('/')} className="flex items-center gap-2 text-gray-400">
          <ChevronLeft size={24} />
          Voltar
        </button>
      </div>
      <div className="flex-1 flex flex-col justify-center items-center">
        <div className="w-full max-w-sm">
          <div className="text-center mb-10">
            <h1 className="font-bebas text-5xl text-primary">SEEK BARBER</h1>
            <p className="text-gray-400 mt-2">Área Administrativa</p>
          </div>
          <form onSubmit={handleLogin} className="space-y-6">
            <div>
              <label className="block text-sm text-gray-400 mb-2">Senha</label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" size={20} />
                <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} className="w-full bg-card border border-border/50 rounded-xl pl-10 pr-4 py-4 text-white" placeholder="Digite sua senha" />
              </div>
              {error && <p className="text-red-500 text-sm mt-2">Senha incorreta</p>}
            </div>
            <button type="submit" className="w-full bg-primary text-background font-bold py-4 rounded-xl">
              Entrar
            </button>
          </form>
        </div>
      </div>
    </motion.div>
  )
}
