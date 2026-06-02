import { useNavigate, useLocation } from 'react-router-dom'
import { Home, Calendar, CalendarRange, Scissors, User, Image, Settings, LogOut, Tag, QrCode, Star, Clock } from 'lucide-react'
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
    { path: '/admin/coupons', label: 'Cupons', icon: Tag },
    { path: '/admin/qrcode', label: 'QR Code', icon: QrCode },
    { path: '/admin/waitlist', label: 'Espera', icon: Clock },
    { path: '/admin/reviews', label: 'Avaliações', icon: Star },
    { path: '/admin/settings', label: 'Config', icon: Settings },
  ]

  const handleLogout = () => {
    dispatch({ type: 'SET_ADMIN', payload: false })
    navigate('/')
  }

  return (
    <div className="fixed bottom-0 left-0 right-0 glass backdrop-blur-xl border-t border-border-secondary z-50">
      <div className="flex items-center justify-around py-4">
        {navItems.slice(0, 5).map((item) => {
          const Icon = item.icon
          const isActive = location.pathname === item.path
          return (
            <button
              key={item.path}
              onClick={() => navigate(item.path)}
              className={`flex flex-col items-center gap-2 px-3 py-2 rounded-2xl transition-all ${
                isActive ? 'text-primary bg-primary/10' : 'text-muted-foreground hover:text-white hover:bg-accent'
              }`}
            >
              <Icon size={24} />
              <span className="text-xs font-medium">{item.label}</span>
            </button>
          )
        })}
        <button
          onClick={handleLogout}
          className="flex flex-col items-center gap-2 px-3 py-2 rounded-2xl text-muted-foreground hover:text-red-400 hover:bg-accent transition-all"
        >
          <LogOut size={24} />
          <span className="text-xs font-medium">Sair</span>
        </button>
      </div>
    </div>
  )
}
