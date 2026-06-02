import { useState } from 'react'
import { Link } from 'react-router-dom'
import { User, Phone, Mail, Calendar, DollarSign, Star, Award, LogOut, Share2, Users, ChevronRight } from 'lucide-react'
import { useAppContext } from '../../App'

export default function ClientProfile() {
  const { clients, currentClientId, dispatch, referrals } = useAppContext()
  const [editing, setEditing] = useState(false)

  const currentClient = clients.find(c => c.id === currentClientId)
  const clientReferrals = referrals.filter(r => r.referrer_id === currentClientId)

  const [formData, setFormData] = useState({
    name: currentClient?.name || '',
    phone: currentClient?.phone || '',
    email: currentClient?.email || '',
    birthdate: currentClient?.birthdate || '',
    preferences: currentClient?.preferences || ''
  })

  const handleSave = () => {
    if (!currentClient) return
    dispatch({
      type: 'UPDATE_CLIENT',
      payload: { ...currentClient, ...formData }
    })
    setEditing(false)
  }

  const handleLogout = () => {
    dispatch({ type: 'SET_CURRENT_CLIENT', payload: undefined })
  }

  const shareReferral = () => {
    if (!currentClient) return
    const message = `Olá! Eu te convido para conhecer a SeeK Barber! Use o meu código de indicação ${currentClient.referral_code} para ganhar benefícios. Agende agora!`
    const whatsappUrl = `https://wa.me/?text=${encodeURIComponent(message)}`
    window.open(whatsappUrl, '_blank')
  }

  const formatDate = (dateStr: string) => new Date(dateStr).toLocaleDateString('pt-BR')

  const stats = [
    {
      icon: Calendar,
      label: 'Atendimentos',
      value: currentClient?.total_appointments || 0,
      color: 'text-primary',
      bg: 'bg-primary/10'
    },
    {
      icon: DollarSign,
      label: 'Total Gasto',
      value: `R${(currentClient?.total_spent || 0).toFixed(0)}`,
      color: 'text-green-500',
      bg: 'bg-green-500/10'
    },
    {
      icon: Award,
      label: 'Pontos',
      value: currentClient?.points || 0,
      color: 'text-yellow-500',
      bg: 'bg-yellow-500/10'
    },
    {
      icon: Users,
      label: 'Indicações',
      value: currentClient?.referrals_made || 0,
      color: 'text-primary',
      bg: 'bg-primary/10'
    }
  ]

  return (
    <div className="min-h-screen bg-background text-white pb-24">
      <div className="sticky top-0 z-50 glass backdrop-blur-xl border-b border-border-secondary px-4 py-4">
        <div className="flex items-center justify-between max-w-md mx-auto">
          <Link to="/" className="text-2xl font-bold text-gradient font-display">SeeK Barber</Link>
          <h1 className="text-xl font-semibold">Meu Perfil</h1>
          <button onClick={handleLogout} className="p-2 text-muted-foreground hover:text-white transition-colors">
            <LogOut size={24} />
          </button>
        </div>
      </div>

      <div className="px-4 py-6 max-w-md mx-auto space-y-6">
        {/* Header with photo and name */}
        <div className="glass border border-border-secondary rounded-3xl p-8 flex flex-col items-center shadow-card">
          <div className="w-28 h-28 rounded-full bg-gradient-to-br from-primary to-orange-500 flex items-center justify-center mb-5 shadow-glow">
            {currentClient?.profile_photo ? (
              <img src={currentClient.profile_photo} alt="Foto" className="w-full h-full rounded-full object-cover" />
            ) : (
              <User size={56} className="text-white" />
            )}
          </div>
          {editing ? (
            <input
              type="text"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              className="w-full bg-background border border-border-secondary rounded-2xl px-5 py-3 text-center text-xl font-semibold focus:outline-none focus:border-primary transition-all"
            />
          ) : (
            <h2 className="text-2xl font-bold">{currentClient?.name || 'Visitante'}</h2>
          )}
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-4 gap-3">
          {stats.map((stat, _index) => {
            const Icon = stat.icon
            return (
              <div key={stat.label} className="glass border border-border-secondary rounded-2xl p-3 text-center shadow-card hover:shadow-card-hover transition-all">
                <div className={`w-10 h-10 ${stat.bg} rounded-xl flex items-center justify-center mx-auto mb-2`}>
                  <Icon className={stat.color} size={20} />
                </div>
                <div className="text-lg font-bold">{stat.value}</div>
                <div className="text-xs text-muted-foreground">{stat.label}</div>
              </div>
            )
          })}
        </div>

        {/* Referral Section */}
        {currentClient && (
          <div className="glass border border-primary/30 rounded-3xl p-6 space-y-5 bg-gradient-to-br from-primary/10 to-orange-500/5 shadow-card">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-2xl bg-primary/20 flex items-center justify-center">
                <Share2 className="text-primary" size={24} />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-primary">Indique e Ganhe!</h3>
                <p className="text-sm text-muted-foreground">Convide amigos e ganhe pontos</p>
              </div>
            </div>
            <div className="glass border border-border-secondary rounded-2xl p-5 text-center">
              <div className="text-xs text-muted-foreground mb-2">Seu Código de Indicação</div>
              <div className="font-display text-4xl text-gradient tracking-wider">{currentClient.referral_code}</div>
            </div>
            <button
              onClick={shareReferral}
              className="btn-premium w-full bg-gradient-primary text-background font-bold py-4 rounded-2xl flex items-center justify-center gap-3 text-lg shadow-card hover:shadow-glow transition-all"
            >
              <Share2 size={20} />
              Compartilhar no WhatsApp
            </button>

            {/* Referral History */}
            {clientReferrals.length > 0 && (
              <div className="pt-5 border-t border-border-secondary">
                <h4 className="text-sm font-medium text-muted-foreground mb-4">Suas Indicações</h4>
                <div className="space-y-3">
                  {clientReferrals.map(referral => (
                    <div
                      key={referral.id}
                      className="flex items-center justify-between glass border border-border-secondary rounded-2xl px-4 py-3"
                    >
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-accent rounded-xl flex items-center justify-center">
                          <User size={18} className="text-muted-foreground" />
                        </div>
                        <div>
                          <div className="font-medium">{referral.referred_name}</div>
                          <div className="text-xs text-muted-foreground">{formatDate(referral.created_at)}</div>
                        </div>
                      </div>
                      <div className={`text-xs px-3 py-1.5 rounded-full font-medium ${referral.completed ? 'bg-green-500/20 text-green-400' : 'bg-yellow-500/20 text-yellow-400'}`}>
                        {referral.completed ? 'Concluído' : 'Pendente'}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        {/* Personal Info */}
        <div className="glass border border-border-secondary rounded-3xl p-6 space-y-5 shadow-card">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-semibold">Dados Pessoais</h3>
            <button onClick={() => editing ? handleSave() : setEditing(true)} className="text-primary font-medium">
              {editing ? 'Salvar' : 'Editar'}
            </button>
          </div>

          <div className="space-y-5">
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 bg-accent rounded-xl flex items-center justify-center">
                <Phone size={20} className="text-muted-foreground" />
              </div>
              {editing ? (
                <input
                  type="text"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  className="flex-1 bg-background border border-border-secondary rounded-xl px-4 py-3 focus:outline-none focus:border-primary transition-all"
                  placeholder="(11) 99999-9999"
                />
              ) : (
                <span className="text-gray-200 flex-1">{currentClient?.phone || 'Não informado'}</span>
              )}
            </div>

            <div className="flex items-center gap-4">
              <div className="w-10 h-10 bg-accent rounded-xl flex items-center justify-center">
                <Mail size={20} className="text-muted-foreground" />
              </div>
              {editing ? (
                <input
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="flex-1 bg-background border border-border-secondary rounded-xl px-4 py-3 focus:outline-none focus:border-primary transition-all"
                  placeholder="email@exemplo.com"
                />
              ) : (
                <span className="text-gray-200 flex-1">{currentClient?.email || 'Não informado'}</span>
              )}
            </div>

            <div className="flex items-center gap-4">
              <div className="w-10 h-10 bg-accent rounded-xl flex items-center justify-center">
                <Calendar size={20} className="text-muted-foreground" />
              </div>
              {editing ? (
                <input
                  type="date"
                  value={formData.birthdate}
                  onChange={(e) => setFormData({ ...formData, birthdate: e.target.value })}
                  className="flex-1 bg-background border border-border-secondary rounded-xl px-4 py-3 focus:outline-none focus:border-primary transition-all"
                />
              ) : (
                <span className="text-gray-200 flex-1">{currentClient?.birthdate ? formatDate(currentClient.birthdate) : 'Não informado'}</span>
              )}
            </div>
          </div>

          {currentClient?.registered_at && (
            <div className="pt-5 border-t border-border-secondary">
              <div className="text-sm text-muted-foreground">
                Cliente desde {formatDate(currentClient.registered_at)}
              </div>
            </div>
          )}
        </div>

        {/* Preferences */}
        <div className="glass border border-border-secondary rounded-3xl p-6 space-y-4 shadow-card">
          <h3 className="text-lg font-semibold">Preferências</h3>
          {editing ? (
            <textarea
              value={formData.preferences}
              onChange={(e) => setFormData({ ...formData, preferences: e.target.value })}
              placeholder="Ex: Gosto de fade médio e barba baixa"
              className="w-full bg-background border border-border-secondary rounded-xl px-4 py-3 min-h-[100px] focus:outline-none focus:border-primary transition-all"
            />
          ) : (
            <p className="text-gray-300">
              {currentClient?.preferences || 'Nenhuma preferência cadastrada'}
            </p>
          )}
        </div>

        {/* Navigation Buttons */}
        <div className="space-y-4">
          <Link
            to="/client/mylook"
            className="flex items-center justify-between glass border border-border-secondary rounded-2xl p-5 hover:border-primary hover:shadow-card-hover transition-all group"
          >
            <div className="flex items-center gap-4">
              <div className="w-11 h-11 rounded-xl bg-primary/20 flex items-center justify-center">
                <Star className="text-primary" size={22} />
              </div>
              <span className="font-medium text-lg">Meu Visual</span>
            </div>
            <ChevronRight className="text-muted-foreground group-hover:text-primary group-hover:translate-x-1 transition-all" size={24} />
          </Link>
          <Link
            to="/client/history"
            className="flex items-center justify-between glass border border-border-secondary rounded-2xl p-5 hover:border-primary hover:shadow-card-hover transition-all group"
          >
            <div className="flex items-center gap-4">
              <div className="w-11 h-11 rounded-xl bg-primary/20 flex items-center justify-center">
                <Calendar className="text-primary" size={22} />
              </div>
              <span className="font-medium text-lg">Histórico</span>
            </div>
            <ChevronRight className="text-muted-foreground group-hover:text-primary group-hover:translate-x-1 transition-all" size={24} />
          </Link>
        </div>
      </div>
    </div>
  )
}
