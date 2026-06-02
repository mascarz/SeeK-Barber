import { BrowserRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom'
import { useEffect, createContext, useContext, useReducer } from 'react'
import Landing from './pages/Landing'
import Booking from './pages/Booking'
import Login from './pages/Login'
import AdminDashboard from './pages/admin/Dashboard'
import AdminDay from './pages/admin/Day'
import AdminWeek from './pages/admin/Week'
import AdminAppointments from './pages/admin/Appointments'
import AdminServices from './pages/admin/Services'
import AdminBarbers from './pages/admin/Barbers'
import AdminGallery from './pages/admin/Gallery'
import AdminSettings from './pages/admin/Settings'
import AdminCoupons from './pages/admin/Coupons'
import AdminQrcode from './pages/admin/Qrcode'
import AdminReviews from './pages/admin/Reviews'
import AdminWaitlist from './pages/admin/Waitlist'
import ClientProfile from './pages/client/Profile'
import ClientMyLook from './pages/client/MyLook'
import ClientHistory from './pages/client/History'

export interface Service {
  id: string
  name: string
  description: string
  price: number
  duration_minutes: number
  active: boolean
}

export interface Barber {
  id: string
  name: string
  photo_url: string
  specialty: string
  phone: string
  active: boolean
  working_days: number[]
  start_hour: string
  end_hour: string
  schedule: {
    dom: { enabled: boolean }
    seg: { enabled: boolean }
    ter: { enabled: boolean }
    qua: { enabled: boolean }
    qui: { enabled: boolean }
    sex: { enabled: boolean }
    sab: { enabled: boolean }
  }
}

export interface Client {
  id: string
  name: string
  phone: string
  email?: string
  birthdate?: string
  profile_photo?: string
  registered_at: string
  total_appointments: number
  total_spent: number
  last_appointment?: string
  preferences?: string
  referral_code: string
  referrals_made: number
  points: number
}

export interface ClientGalleryPhoto {
  id: string
  client_id: string
  image_url: string
  caption: string
  is_favorite: boolean
  uploaded_at: string
}

export interface Review {
  id: string
  appointment_id: string
  client_id: string
  client_name: string
  barber_id: string
  rating: number
  comment: string
  created_at: string
}

export interface Coupon {
  id: string
  name: string
  code: string
  discount_type: 'percentage' | 'fixed'
  discount_value: number
  valid_from: string
  valid_until: string
  max_uses: number
  used_count: number
  applicable_services?: string[]
  active: boolean
}

export interface Referral {
  id: string
  referrer_id: string
  referred_id: string
  referred_name: string
  completed: boolean
  created_at: string
}

export interface WaitlistEntry {
  id: string
  date: string
  time: string
  client_name: string
  client_phone: string
  barber_id?: string
  created_at: string
  notified: boolean
}

export interface Appointment {
  id: string
  client_id?: string
  client_name: string
  client_phone: string
  service_id: string
  service_name: string
  barber_id: string
  barber_name: string
  date: string
  time: string
  price: number
  original_price?: number
  discount?: number
  duration_minutes: number
  status: 'pending' | 'confirmed' | 'completed' | 'cancelled'
  notes: string
  coupon_id?: string
  referral_id?: string
  reference_photo?: string
  barber_notes?: string
  created_at: string
}

export interface ShopSettings {
  shop_name: string
  address: string
  phone: string
  instagram: string
  logo_url: string
  about: string
}

export interface GalleryPhoto {
  id: string
  image_url: string
  caption: string
  category: 'corte' | 'barba' | 'degradê' | 'pigmentação' | 'outro'
  featured: boolean
  active: boolean
}

interface AppState {
  services: Service[]
  barbers: Barber[]
  appointments: Appointment[]
  settings: ShopSettings
  gallery: GalleryPhoto[]
  clients: Client[]
  reviews: Review[]
  coupons: Coupon[]
  referrals: Referral[]
  waitlist: WaitlistEntry[]
  clientGallery: ClientGalleryPhoto[]
  isAdmin: boolean
  currentClientId?: string
}

const initialSettings: ShopSettings = {
  shop_name: 'SeeK Barber',
  address: 'Rua dos Barbeiros, 123 - São Paulo, SP',
  phone: '11999999999',
  instagram: '@seekbarber',
  logo_url: '',
  about: 'A melhor barbearia da cidade!'
}

const initialServices: Service[] = [
  { id: '1', name: 'Corte Classic', description: 'Corte tradicional', price: 50, duration_minutes: 30, active: true },
  { id: '2', name: 'Corte + Barba', description: 'Corte completo + barba', price: 90, duration_minutes: 60, active: true },
  { id: '3', name: 'Degradê Premium', description: 'Degradê perfeito', price: 70, duration_minutes: 45, active: true },
]

const initialBarbers: Barber[] = [
  { id: '1', name: 'João Silva', photo_url: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop', specialty: 'Cortes Modernos', phone: '11912345678', active: true, working_days: [1,2,3,4,5], start_hour: '08:00', end_hour: '19:00', schedule: { dom: { enabled: false }, seg: { enabled: true }, ter: { enabled: true }, qua: { enabled: true }, qui: { enabled: true }, sex: { enabled: true }, sab: { enabled: false } } },
  { id: '2', name: 'Pedro Costa', photo_url: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop', specialty: 'Barba Premium', phone: '11987654321', active: true, working_days: [0,2,4,5,6], start_hour: '09:00', end_hour: '20:00', schedule: { dom: { enabled: true }, seg: { enabled: false }, ter: { enabled: true }, qua: { enabled: false }, qui: { enabled: true }, sex: { enabled: true }, sab: { enabled: true } } },
]

const initialAppointments: Appointment[] = []

const initialGallery: GalleryPhoto[] = [
  { id: '1', image_url: 'https://images.unsplash.com/photo-1622286342621-4bd786c2447c?w=400&h=400&fit=crop', caption: 'Corte moderninho', category: 'corte', featured: true, active: true },
  { id: '2', image_url: '/images.jpg', caption: 'Barba perfeitamente desenhada', category: 'barba', featured: true, active: true },
  { id: '3', image_url: '/corte-de-cabelo-masculino-low-fade.jpg', caption: 'Degradê impecável', category: 'degradê', featured: false, active: true },
]

export const initialState: AppState = {
  services: initialServices,
  barbers: initialBarbers,
  appointments: initialAppointments,
  settings: initialSettings,
  gallery: initialGallery,
  clients: [],
  reviews: [],
  coupons: [],
  referrals: [],
  waitlist: [],
  clientGallery: [],
  isAdmin: false,
  currentClientId: undefined,
}

type Action =
  | { type: 'SET_SERVICES'; payload: Service[] }
  | { type: 'SET_BARBERS'; payload: Barber[] }
  | { type: 'SET_APPOINTMENTS'; payload: Appointment[] }
  | { type: 'SET_SETTINGS'; payload: ShopSettings }
  | { type: 'SET_GALLERY'; payload: GalleryPhoto[] }
  | { type: 'SET_CLIENTS'; payload: Client[] }
  | { type: 'SET_REVIEWS'; payload: Review[] }
  | { type: 'SET_COUPONS'; payload: Coupon[] }
  | { type: 'SET_REFERRALS'; payload: Referral[] }
  | { type: 'SET_WAITLIST'; payload: WaitlistEntry[] }
  | { type: 'SET_CLIENT_GALLERY'; payload: ClientGalleryPhoto[] }
  | { type: 'SET_ADMIN'; payload: boolean }
  | { type: 'SET_CURRENT_CLIENT'; payload: string | undefined }
  | { type: 'ADD_SERVICE'; payload: Service }
  | { type: 'UPDATE_SERVICE'; payload: Service }
  | { type: 'DELETE_SERVICE'; payload: string }
  | { type: 'ADD_BARBER'; payload: Barber }
  | { type: 'UPDATE_BARBER'; payload: Barber }
  | { type: 'DELETE_BARBER'; payload: string }
  | { type: 'ADD_APPOINTMENT'; payload: Appointment }
  | { type: 'UPDATE_APPOINTMENT'; payload: Appointment }
  | { type: 'DELETE_APPOINTMENT'; payload: string }
  | { type: 'ADD_GALLERY_PHOTO'; payload: GalleryPhoto }
  | { type: 'UPDATE_GALLERY_PHOTO'; payload: GalleryPhoto }
  | { type: 'DELETE_GALLERY_PHOTO'; payload: string }
  | { type: 'ADD_CLIENT'; payload: Client }
  | { type: 'UPDATE_CLIENT'; payload: Client }
  | { type: 'ADD_CLIENT_GALLERY_PHOTO'; payload: ClientGalleryPhoto }
  | { type: 'UPDATE_CLIENT_GALLERY_PHOTO'; payload: ClientGalleryPhoto }
  | { type: 'DELETE_CLIENT_GALLERY_PHOTO'; payload: string }
  | { type: 'ADD_COUPON'; payload: Coupon }
  | { type: 'UPDATE_COUPON'; payload: Coupon }
  | { type: 'DELETE_COUPON'; payload: string }
  | { type: 'ADD_REVIEW'; payload: Review }
  | { type: 'ADD_REFERRAL'; payload: Referral }
  | { type: 'UPDATE_REFERRAL'; payload: Referral }
  | { type: 'ADD_WAITLIST_ENTRY'; payload: WaitlistEntry }
  | { type: 'UPDATE_WAITLIST_ENTRY'; payload: WaitlistEntry }
  | { type: 'DELETE_WAITLIST_ENTRY'; payload: string }
  | { type: 'RESET' }

// Função auxiliar para garantir estrutura do barbeiro
const ensureBarberStructure = (barber: any): Barber => {
  const defaultSchedule = {
    dom: { enabled: false },
    seg: { enabled: true },
    ter: { enabled: true },
    qua: { enabled: true },
    qui: { enabled: true },
    sex: { enabled: true },
    sab: { enabled: false }
  }
  
  return {
    id: barber.id,
    name: barber.name,
    photo_url: barber.photo_url || 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop',
    specialty: barber.specialty || '',
    phone: barber.phone || '',
    active: barber.active !== false,
    working_days: barber.working_days || [1, 2, 3, 4, 5],
    start_hour: barber.start_hour || '09:00',
    end_hour: barber.end_hour || '19:00',
    schedule: barber.schedule || defaultSchedule
  }
}

function appReducer(state: AppState, action: Action): AppState {
  switch (action.type) {
    case 'RESET':
      return { ...initialState }
    case 'SET_SERVICES':
      return { ...state, services: action.payload }
    case 'SET_BARBERS':
      // Garante que todos os barbeiros tenham estrutura correta
      const safeBarbers = action.payload.map(ensureBarberStructure)
      return { ...state, barbers: safeBarbers }
    case 'SET_APPOINTMENTS':
      return { ...state, appointments: action.payload }
    case 'SET_SETTINGS':
      return { ...state, settings: action.payload }
    case 'SET_GALLERY':
      return { ...state, gallery: action.payload }
    case 'SET_CLIENTS':
      return { ...state, clients: action.payload }
    case 'SET_REVIEWS':
      return { ...state, reviews: action.payload }
    case 'SET_COUPONS':
      return { ...state, coupons: action.payload }
    case 'SET_REFERRALS':
      return { ...state, referrals: action.payload }
    case 'SET_WAITLIST':
      return { ...state, waitlist: action.payload }
    case 'SET_CLIENT_GALLERY':
      return { ...state, clientGallery: action.payload }
    case 'SET_ADMIN':
      return { ...state, isAdmin: action.payload }
    case 'SET_CURRENT_CLIENT':
      return { ...state, currentClientId: action.payload }
    case 'ADD_SERVICE':
      return { ...state, services: [...state.services, action.payload] }
    case 'UPDATE_SERVICE':
      return { ...state, services: state.services.map(s => s.id === action.payload.id ? action.payload : s) }
    case 'DELETE_SERVICE':
      return { ...state, services: state.services.filter(s => s.id !== action.payload) }
    case 'ADD_BARBER':
      return { ...state, barbers: [...state.barbers, ensureBarberStructure(action.payload)] }
    case 'UPDATE_BARBER':
      return { ...state, barbers: state.barbers.map(b => b.id === action.payload.id ? ensureBarberStructure(action.payload) : b) }
    case 'DELETE_BARBER':
      return { ...state, barbers: state.barbers.filter(b => b.id !== action.payload) }
    case 'ADD_APPOINTMENT':
      return { ...state, appointments: [...state.appointments, action.payload] }
    case 'UPDATE_APPOINTMENT':
      return { ...state, appointments: state.appointments.map(a => a.id === action.payload.id ? action.payload : a) }
    case 'DELETE_APPOINTMENT':
      return { ...state, appointments: state.appointments.filter(a => a.id !== action.payload) }
    case 'ADD_CLIENT':
      return { ...state, clients: [...state.clients, action.payload] }
    case 'UPDATE_CLIENT':
      return { ...state, clients: state.clients.map(c => c.id === action.payload.id ? action.payload : c) }
    case 'ADD_CLIENT_GALLERY_PHOTO':
      return { ...state, clientGallery: [...state.clientGallery, action.payload] }
    case 'UPDATE_CLIENT_GALLERY_PHOTO':
      return { ...state, clientGallery: state.clientGallery.map(p => p.id === action.payload.id ? action.payload : p) }
    case 'DELETE_CLIENT_GALLERY_PHOTO':
      return { ...state, clientGallery: state.clientGallery.filter(p => p.id !== action.payload) }
    case 'ADD_COUPON':
      return { ...state, coupons: [...state.coupons, action.payload] }
    case 'UPDATE_COUPON':
      return { ...state, coupons: state.coupons.map(c => c.id === action.payload.id ? action.payload : c) }
    case 'DELETE_COUPON':
      return { ...state, coupons: state.coupons.filter(c => c.id !== action.payload) }
    case 'ADD_REVIEW':
      return { ...state, reviews: [...state.reviews, action.payload] }
    case 'ADD_REFERRAL':
      return { ...state, referrals: [...state.referrals, action.payload] }
    case 'UPDATE_REFERRAL':
      return { ...state, referrals: state.referrals.map(r => r.id === action.payload.id ? action.payload : r) }
    case 'ADD_WAITLIST_ENTRY':
      return { ...state, waitlist: [...state.waitlist, action.payload] }
    case 'UPDATE_WAITLIST_ENTRY':
      return { ...state, waitlist: state.waitlist.map(w => w.id === action.payload.id ? action.payload : w) }
    case 'DELETE_WAITLIST_ENTRY':
      return { ...state, waitlist: state.waitlist.filter(w => w.id !== action.payload) }
    default:
      return state
  }
}

interface AppContextType extends AppState {
  dispatch: React.Dispatch<Action>
}

const AppContext = createContext<AppContextType | undefined>(undefined)

export function useAppContext() {
  const context = useContext(AppContext)
  if (!context) throw new Error('useAppContext must be used within AppProvider')
  return context
}

function AnimatedRoutes() {
  const location = useLocation()
  return (
    <Routes location={location}>
      <Route path="/" element={<Landing />} />
      <Route path="/booking" element={<Booking />} />
      <Route path="/login" element={<Login />} />
      <Route path="/client/profile" element={<ClientProfile />} />
      <Route path="/client/mylook" element={<ClientMyLook />} />
      <Route path="/client/history" element={<ClientHistory />} />
      <Route path="/admin" element={<ProtectedRoute><AdminDashboard /></ProtectedRoute>} />
      <Route path="/admin/day" element={<ProtectedRoute><AdminDay /></ProtectedRoute>} />
      <Route path="/admin/week" element={<ProtectedRoute><AdminWeek /></ProtectedRoute>} />
      <Route path="/admin/appointments" element={<ProtectedRoute><AdminAppointments /></ProtectedRoute>} />
      <Route path="/admin/services" element={<ProtectedRoute><AdminServices /></ProtectedRoute>} />
      <Route path="/admin/barbers" element={<ProtectedRoute><AdminBarbers /></ProtectedRoute>} />
      <Route path="/admin/gallery" element={<ProtectedRoute><AdminGallery /></ProtectedRoute>} />
      <Route path="/admin/coupons" element={<ProtectedRoute><AdminCoupons /></ProtectedRoute>} />
      <Route path="/admin/qrcode" element={<ProtectedRoute><AdminQrcode /></ProtectedRoute>} />
      <Route path="/admin/waitlist" element={<ProtectedRoute><AdminWaitlist /></ProtectedRoute>} />
      <Route path="/admin/reviews" element={<ProtectedRoute><AdminReviews /></ProtectedRoute>} />
      <Route path="/admin/settings" element={<ProtectedRoute><AdminSettings /></ProtectedRoute>} />
    </Routes>
  )
}

function App() {
  const [state, dispatch] = useReducer(appReducer, initialState)

  useEffect(() => {
    const safeParse = (value: string | null) => {
      try {
        return value ? JSON.parse(value) : undefined
      } catch {
        return undefined
      }
    }
    
    const savedServices = localStorage.getItem('seekbarber_services')
    const savedBarbers = localStorage.getItem('seekbarber_barbers')
    const savedAppointments = localStorage.getItem('seekbarber_appointments')
    const savedSettings = localStorage.getItem('seekbarber_settings')
    const savedGallery = localStorage.getItem('seekbarber_gallery')
    const savedIsAdmin = localStorage.getItem('seekbarber_isAdmin')
    const savedClients = localStorage.getItem('seekbarber_clients')
    const savedReviews = localStorage.getItem('seekbarber_reviews')
    const savedCoupons = localStorage.getItem('seekbarber_coupons')
    const savedReferrals = localStorage.getItem('seekbarber_referrals')
    const savedWaitlist = localStorage.getItem('seekbarber_waitlist')
    const savedClientGallery = localStorage.getItem('seekbarber_client_gallery')
    const savedCurrentClientId = localStorage.getItem('seekbarber_current_client')

    const services = safeParse(savedServices)
    const barbers = safeParse(savedBarbers)
    const appointments = safeParse(savedAppointments)
    const settings = safeParse(savedSettings)
    const gallery = safeParse(savedGallery)
    const isAdmin = safeParse(savedIsAdmin)
    const clients = safeParse(savedClients)
    const reviews = safeParse(savedReviews)
    const coupons = safeParse(savedCoupons)
    const referrals = safeParse(savedReferrals)
    const waitlist = safeParse(savedWaitlist)
    const clientGallery = safeParse(savedClientGallery)
    const currentClientId = safeParse(savedCurrentClientId)

    if (services) dispatch({ type: 'SET_SERVICES', payload: services })
    if (barbers) dispatch({ type: 'SET_BARBERS', payload: barbers })
    if (appointments) dispatch({ type: 'SET_APPOINTMENTS', payload: appointments })
    if (settings) dispatch({ type: 'SET_SETTINGS', payload: settings })
    if (gallery) dispatch({ type: 'SET_GALLERY', payload: gallery })
    if (typeof isAdmin === 'boolean') dispatch({ type: 'SET_ADMIN', payload: isAdmin })
    if (clients) dispatch({ type: 'SET_CLIENTS', payload: clients })
    if (reviews) dispatch({ type: 'SET_REVIEWS', payload: reviews })
    if (coupons) dispatch({ type: 'SET_COUPONS', payload: coupons })
    if (referrals) dispatch({ type: 'SET_REFERRALS', payload: referrals })
    if (waitlist) dispatch({ type: 'SET_WAITLIST', payload: waitlist })
    if (clientGallery) dispatch({ type: 'SET_CLIENT_GALLERY', payload: clientGallery })
    if (currentClientId) dispatch({ type: 'SET_CURRENT_CLIENT', payload: currentClientId })
  }, [])

  useEffect(() => {
    localStorage.setItem('seekbarber_services', JSON.stringify(state.services))
    localStorage.setItem('seekbarber_barbers', JSON.stringify(state.barbers))
    localStorage.setItem('seekbarber_appointments', JSON.stringify(state.appointments))
    localStorage.setItem('seekbarber_settings', JSON.stringify(state.settings))
    localStorage.setItem('seekbarber_gallery', JSON.stringify(state.gallery))
    localStorage.setItem('seekbarber_isAdmin', JSON.stringify(state.isAdmin))
    localStorage.setItem('seekbarber_clients', JSON.stringify(state.clients))
    localStorage.setItem('seekbarber_reviews', JSON.stringify(state.reviews))
    localStorage.setItem('seekbarber_coupons', JSON.stringify(state.coupons))
    localStorage.setItem('seekbarber_referrals', JSON.stringify(state.referrals))
    localStorage.setItem('seekbarber_waitlist', JSON.stringify(state.waitlist))
    localStorage.setItem('seekbarber_client_gallery', JSON.stringify(state.clientGallery))
    localStorage.setItem('seekbarber_current_client', JSON.stringify(state.currentClientId))
  }, [state])

  return (
    <AppContext.Provider value={{ ...state, dispatch }}>
      <BrowserRouter>
        <AnimatedRoutes />
      </BrowserRouter>
    </AppContext.Provider>
  )
}

function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const { isAdmin } = useAppContext()
  if (!isAdmin) return <Navigate to="/login" replace />
  return <>{children}</>
}

export default App
