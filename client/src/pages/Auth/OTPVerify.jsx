import { useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { toast } from 'react-toastify'
import { verifyOtp } from '../../services/api.js'

export default function OTPVerify() {
  const navigate = useNavigate()
  const location = useLocation()
  const email = location.state?.email || ''
  const [loading, setLoading] = useState(false)
  const [otp, setOtp] = useState('')

  const onSubmit = async (e) => {
    e.preventDefault()
    try {
      setLoading(true)
      await verifyOtp({ email, otp })
      toast.success('Account verified. Please log in.')
      navigate('/login')
    } catch (err) {
      // handled globally
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-sky-100 p-4">
      <div className="w-full max-w-md bg-white shadow-lg rounded-2xl p-6">
        <h2 className="text-2xl font-semibold text-center mb-2">Verify OTP</h2>
        <p className="text-sm text-center text-slate-600 mb-4">Enter the 6-digit code sent to {email || 'your email'}.</p>
        <form onSubmit={onSubmit} className="space-y-4">
          <input
            inputMode="numeric"
            pattern="[0-9]*"
            maxLength={6}
            value={otp}
            onChange={(e) => setOtp(e.target.value.replace(/\D/g, ''))}
            className="w-full text-center tracking-widest text-xl px-4 py-3 rounded-lg border focus:outline-none focus:ring-2 focus:ring-blue-600"
            placeholder="XXXXXX"
          />
          <button disabled={loading} className="w-full bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition disabled:opacity-50">
            {loading ? 'Verifying...' : 'Verify'}
          </button>
          <button type="button" onClick={() => toast.info('OTP resent (demo)')} className="w-full bg-slate-100 text-slate-800 px-4 py-2 rounded-lg hover:bg-slate-200 transition">
            Resend OTP
          </button>
        </form>
      </div>
    </div>
  )
}
