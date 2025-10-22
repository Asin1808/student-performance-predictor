import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { ToastContainer } from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'

import ProtectedRoute from './components/ProtectedRoute.jsx'
import Navbar from './components/Navbar.jsx'
import Sidebar from './components/Sidebar.jsx'

import Login from './pages/Auth/Login.jsx'
import Register from './pages/Auth/Register.jsx'
import OTPVerify from './pages/Auth/OTPVerify.jsx'
import ForgotPassword from './pages/Auth/ForgotPassword.jsx'
import ResetPassword from './pages/Auth/ResetPassword.jsx'

import StudentDashboard from './pages/Dashboard/StudentDashboard.jsx'
import TeacherDashboard from './pages/Dashboard/TeacherDashboard.jsx'
import AdminDashboard from './pages/Dashboard/AdminDashboard.jsx'
import Profile from './pages/Profile.jsx'
import Reports from './pages/Reports.jsx'
import NotFound from './pages/NotFound.jsx'

function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-gray-50 text-gray-900 dark:bg-slate-950 dark:text-slate-50 flex">
        <Sidebar />
        <div className="flex-1 flex flex-col min-w-0">
          <Navbar />
          <main className="p-4 md:p-6 lg:p-8">
            <Routes>
              {/* Auth */}
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Register />} />
              <Route path="/verify-otp" element={<OTPVerify />} />
              <Route path="/forgot-password" element={<ForgotPassword />} />
              <Route path="/reset-password" element={<ResetPassword />} />

              {/* Dashboards */}
              <Route
                path="/dashboard/student"
                element={<ProtectedRoute roles={["Student"]}><StudentDashboard /></ProtectedRoute>}
              />
              <Route
                path="/dashboard/teacher"
                element={<ProtectedRoute roles={["Teacher"]}><TeacherDashboard /></ProtectedRoute>}
              />
              <Route
                path="/dashboard/admin"
                element={<ProtectedRoute roles={["Admin"]}><AdminDashboard /></ProtectedRoute>}
              />

              {/* Common */}
              <Route path="/profile" element={<ProtectedRoute><Profile /></ProtectedRoute>} />
              <Route path="/reports" element={<ProtectedRoute><Reports /></ProtectedRoute>} />

              <Route path="/" element={<Navigate to="/login" replace />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </main>
        </div>
      </div>
      <ToastContainer position="top-right" autoClose={2500} newestOnTop />
    </BrowserRouter>
  )
}

export default App
