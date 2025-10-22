import { useMemo } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { Bell, Menu, Moon, Sun, LogOut } from 'lucide-react'
import { useUI } from './UIContext.jsx'

export default function Navbar() {
  const { toggleSidebar, isDark, toggleDark } = useUI()
  const location = useLocation()
  const navigate = useNavigate()

  const title = useMemo(() => {
    const p = location.pathname
    if (p.startsWith('/dashboard/student')) return 'Student Dashboard'
    if (p.startsWith('/dashboard/teacher')) return 'Teacher Dashboard'
    if (p.startsWith('/dashboard/admin')) return 'Admin Dashboard'
    if (p.startsWith('/reports')) return 'Reports & Analytics'
    if (p.startsWith('/profile')) return 'Profile'
    return 'AI Student Performance'
  }, [location.pathname])

  const handleLogout = () => {
    localStorage.removeItem('token')
    localStorage.removeItem('role')
    localStorage.removeItem('user')
    navigate('/login', { replace: true })
  }

  return (
    <header className="sticky top-0 z-30 bg-white/80 dark:bg-slate-900/80 backdrop-blur border-b border-slate-200 dark:border-slate-800">
      <div className="flex items-center justify-between px-4 md:px-6 h-16">
        <div className="flex items-center gap-3">
          <button onClick={toggleSidebar} className="md:hidden inline-flex items-center justify-center p-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800">
            <Menu className="w-5 h-5" />
          </button>
          <h1 className="text-lg md:text-xl font-semibold bg-gradient-to-r from-blue-600 to-sky-400 bg-clip-text text-transparent">{title}</h1>
        </div>
        <div className="flex items-center gap-2">
          <button onClick={toggleDark} className="p-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800">
            {isDark ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
          </button>
          <button className="p-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800">
            <Bell className="w-5 h-5" />
          </button>
          <button onClick={handleLogout} className="hidden md:inline-flex items-center gap-2 bg-blue-600 text-white px-3 py-2 rounded-lg hover:bg-blue-700 transition">
            <LogOut className="w-4 h-4" /> Logout
          </button>
          <div className="ml-2 w-8 h-8 rounded-full bg-gradient-to-tr from-blue-600 to-sky-400"/>
        </div>
      </div>
    </header>
  )
}
