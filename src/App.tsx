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
}

export interface Appointment {
  id: string
  client_name: string
  client_phone: string
  service_id: string
  service_name: string
  barber_id: string
  barber_name: string
  date: string
  time: string
  price: number
  duration_minutes: number
  status: 'pending' | 'confirmed' | 'completed' | 'cancelled'
  notes: string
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
  isAdmin: boolean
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
  { id: '1', name: 'João Silva', photo_url: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop', specialty: 'Cortes Modernos', phone: '11912345678', active: true, working_days: [1, 2, 3, 4, 5], start_hour: '08:00', end_hour: '19:00' },
  { id: '2', name: 'Pedro Costa', photo_url: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop', specialty: 'Barba Premium', phone: '11987654321', active: true, working_days: [0, 2, 4, 5, 6], start_hour: '09:00', end_hour: '20:00' },
]

const initialAppointments: Appointment[] = []

const initialGallery: GalleryPhoto[] = [
  { id: '1', image_url: 'https://images.unsplash.com/photo-1622286342621-4bd786c2447c?w=400&h=400&fit=crop', caption: 'Corte moderninho', category: 'corte', featured: true, active: true },
  { id: '2', image_url: 'https://images.unsplash.com/photo-1534297635766-a277a19a6709?w=400&h=400&fit=crop', caption: 'Barba perfeitamente desenhada', category: 'barba', featured: true, active: true },
  { id: '3', image_url: 'https://images.unsplash.com/photo-1606897541736-43bdb3c64a5d?w=400&h=400&fit=crop', caption: 'Degradê impecável', category: 'degradê', featured: false, active: true },
]

const initialState: AppState = {
  services: initialServices,
  barbers: initialBarbers,
  appointments: initialAppointments,
  settings: initialSettings,
  gallery: initialGallery,
  isAdmin: false,
}

type Action =
  | { type: 'SET_SERVICES'; payload: Service[] }
  | { type: 'SET_BARBERS'; payload: Barber[] }
  | { type: 'SET_APPOINTMENTS'; payload: Appointment[] }
  | { type: 'SET_SETTINGS'; payload: ShopSettings }
  | { type: 'SET_GALLERY'; payload: GalleryPhoto[] }
  | { type: 'SET_ADMIN'; payload: boolean }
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

function appReducer(state: AppState, action: Action): AppState {
  switch (action.type) {
    case 'SET_SERVICES':
      return { ...state, services: action.payload }
    case 'SET_BARBERS':
      return { ...state, barbers: action.payload }
    case 'SET_APPOINTMENTS':
      return { ...state, appointments: action.payload }
    case 'SET_SETTINGS':
      return { ...state, settings: action.payload }
    case 'SET_GALLERY':
      return { ...state, gallery: action.payload }
    case 'SET_ADMIN':
      return { ...state, isAdmin: action.payload }
    case 'ADD_SERVICE':
      return { ...state, services: [...state.services, action.payload] }
    case 'UPDATE_SERVICE':
      return { ...state, services: state.services.map(s => s.id === action.payload.id ? action.payload : s) }
    case 'DELETE_SERVICE':
      return { ...state, services: state.services.filter(s => s.id !== action.payload) }
    case 'ADD_BARBER':
      return { ...state, barbers: [...state.barbers, action.payload] }
    case 'UPDATE_BARBER':
      return { ...state, barbers: state.barbers.map(b => b.id === action.payload.id ? action.payload : b) }
    case 'DELETE_BARBER':
      return { ...state, barbers: state.barbers.filter(b => b.id !== action.payload) }
    case 'ADD_APPOINTMENT':
      return { ...state, appointments: [...state.appointments, action.payload] }
    case 'UPDATE_APPOINTMENT':
      return { ...state, appointments: state.appointments.map(a => a.id === action.payload.id ? action.payload : a) }
    case 'DELETE_APPOINTMENT':
      return { ...state, appointments: state.appointments.filter(a => a.id !== action.payload) }
    case 'ADD_GALLERY_PHOTO':
      return { ...state, gallery: [...state.gallery, action.payload] }
    case 'UPDATE_GALLERY_PHOTO':
      return { ...state, gallery: state.gallery.map(p => p.id === action.payload.id ? action.payload : p) }
    case 'DELETE_GALLERY_PHOTO':
      return { ...state, gallery: state.gallery.filter(p => p.id !== action.payload) }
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
      <Route path="/admin" element={<ProtectedRoute><AdminDashboard /></ProtectedRoute>} />
      <Route path="/admin/day" element={<ProtectedRoute><AdminDay /></ProtectedRoute>} />
      <Route path="/admin/week" element={<ProtectedRoute><AdminWeek /></ProtectedRoute>} />
      <Route path="/admin/appointments" element={<ProtectedRoute><AdminAppointments /></ProtectedRoute>} />
      <Route path="/admin/services" element={<ProtectedRoute><AdminServices /></ProtectedRoute>} />
      <Route path="/admin/barbers" element={<ProtectedRoute><AdminBarbers /></ProtectedRoute>} />
      <Route path="/admin/gallery" element={<ProtectedRoute><AdminGallery /></ProtectedRoute>} />
      <Route path="/admin/settings" element={<ProtectedRoute><AdminSettings /></ProtectedRoute>} />
    </Routes>
  )
}

function App() {
  const [state, dispatch] = useReducer(appReducer, initialState)

  useEffect(() => {
    const savedServices = localStorage.getItem('seekbarber_services')
    const savedBarbers = localStorage.getItem('seekbarber_barbers')
    const savedAppointments = localStorage.getItem('seekbarber_appointments')
    const savedSettings = localStorage.getItem('seekbarber_settings')
    const savedGallery = localStorage.getItem('seekbarber_gallery')
    const savedIsAdmin = localStorage.getItem('seekbarber_isAdmin')

    if (savedServices) dispatch({ type: 'SET_SERVICES', payload: JSON.parse(savedServices) })
    if (savedBarbers) dispatch({ type: 'SET_BARBERS', payload: JSON.parse(savedBarbers) })
    if (savedAppointments) dispatch({ type: 'SET_APPOINTMENTS', payload: JSON.parse(savedAppointments) })
    if (savedSettings) dispatch({ type: 'SET_SETTINGS', payload: JSON.parse(savedSettings) })
    if (savedGallery) dispatch({ type: 'SET_GALLERY', payload: JSON.parse(savedGallery) })
    if (savedIsAdmin) dispatch({ type: 'SET_ADMIN', payload: JSON.parse(savedIsAdmin) })
  }, [])

  useEffect(() => {
    localStorage.setItem('seekbarber_services', JSON.stringify(state.services))
    localStorage.setItem('seekbarber_barbers', JSON.stringify(state.barbers))
    localStorage.setItem('seekbarber_appointments', JSON.stringify(state.appointments))
    localStorage.setItem('seekbarber_settings', JSON.stringify(state.settings))
    localStorage.setItem('seekbarber_gallery', JSON.stringify(state.gallery))
    localStorage.setItem('seekbarber_isAdmin', JSON.stringify(state.isAdmin))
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
