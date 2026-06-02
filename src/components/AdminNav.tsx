import { useNavigate, useLocation } from 'react-router-dom'
import { Home, Calendar, CalendarRange, Scissors, User, Image, Settings, LogOut } from 'lucide-react'
import { useAppContext } from '../App'

export default function AdminNav() {
  const navigate = useNavigate()
  const location = useLocation()
  const { dispatch } = useAppContext()

  const navItems = [
    { path: '/admin', label: 'Painel', icon: Home },
    { path: '/admin/day', label: 'Hoje', icon: Calendar },
    { path: '/admin/week', label: 'Semana', icon: CalendarRange },
    { path: '/admin/services', label: 'Serviços', icon: Scissors },
    { path: '/admin/barbers', label: 'Barbeiros', icon: User },
    { path: '/admin/gallery', label: 'Galeria', icon: Image },
    { path: '/admin/settings', label: 'Config', icon: Settings },
  ]

  const handleLogout = () => {
    dispatch({ type: 'SET_ADMIN', payload: false })
    navigate('/')
  }

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-card border-t border-border/50 z-50">
      <div className="flex items-center justify-around py-3">
        {navItems.map((item) => {
          const Icon = item.icon
          const isActive = location.pathname === item.path
          return (
            <button key={item.path} onClick={() => navigate(item.path)} className={`flex flex-col items-center gap-1 px-2 py-1 ${isActive ? 'text-primary' : 'text-gray-400'}`}>
              <Icon size={20} />
              <span className="text-xs">{item.label}</span>
            </button>
          )
        })}
        <button onClick={handleLogout} className="flex flex-col items-center gap-1 px-2 py-1 text-red-500">
          <LogOut size={20} />
          <span className="text-xs">Sair</span>
        </button>
      </div>
    </div>
  )
}
