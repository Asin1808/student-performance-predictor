import { NavLink, useNavigate } from 'react-router-dom'
import { BarChart3, FileChartColumn, Home, LogOut, PieChart, User } from 'lucide-react'
import { useUI } from './UIContext.jsx'

function NavItem({ to, icon: Icon, label, onClick }) {
  return (
    <NavLink
      to={to}
      onClick={onClick}
      className={({ isActive }) => `flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-blue-50 dark:hover:bg-slate-800 transition ${isActive ? 'bg-blue-600 text-white hover:bg-blue-600' : 'text-slate-700 dark:text-slate-200'}`}
    >
      <Icon className="w-5 h-5" />
      <span className="text-sm font-medium">{label}</span>
    </NavLink>
  )
}

export default function Sidebar() {
  const { isSidebarOpen, closeSidebar } = useUI()
  const navigate = useNavigate()
  const role = typeof window !== 'undefined' ? localStorage.getItem('role') : 'Student'

  const dashboardPath = role === 'Admin' ? '/dashboard/admin' : role === 'Teacher' ? '/dashboard/teacher' : '/dashboard/student'

  const logout = () => {
    localStorage.removeItem('token')
    localStorage.removeItem('role')
    localStorage.removeItem('user')
    navigate('/login', { replace: true })
  }

  return (
    <>
      {/* Mobile overlay */}
      <div
        onClick={closeSidebar}
        className={`fixed inset-0 bg-black/30 z-40 md:hidden transition-opacity ${isSidebarOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
      />

      <aside className={`fixed md:static z-50 md:z-0 inset-y-0 left-0 w-72 md:w-64 bg-white dark:bg-slate-900 border-r border-slate-200 dark:border-slate-800 p-4 flex flex-col gap-2 transition-transform ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'}`}>
        <div className="px-2 py-3">
          <div className="text-xl font-bold bg-gradient-to-r from-blue-600 to-sky-400 bg-clip-text text-transparent">AI Student Performance</div>
        </div>
        <nav className="flex-1 flex flex-col gap-1">
          <NavItem to={dashboardPath} icon={Home} label="Dashboard" onClick={closeSidebar} />
          <NavItem to="/reports" icon={BarChart3} label="Reports" onClick={closeSidebar} />
          <NavItem to="/profile" icon={User} label="Profile" onClick={closeSidebar} />
        </nav>
        <div className="pt-2 border-t border-slate-200 dark:border-slate-800">
          <button onClick={logout} className="w-full inline-flex items-center justify-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition">
            <LogOut className="w-4 h-4" /> Logout
          </button>
        </div>
        <div className="mt-4 text-xs text-slate-500 dark:text-slate-400">© {new Date().getFullYear()} AI Performance</div>
      </aside>
    </>
  )
}
