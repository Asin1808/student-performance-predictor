import { useEffect, useState } from 'react'
import { getStudentProfile, updateStudentProfile } from '../services/api.js'
import { toast } from 'react-toastify'

export default function Profile() {
  const [loading, setLoading] = useState(false)
  const [form, setForm] = useState({ name: '', email: '', department: '', year: '', attendance: '' })
  const [avatar, setAvatar] = useState(null)

  useEffect(() => {
    const load = async () => {
      try {
        const { data } = await getStudentProfile()
        const profile = data || JSON.parse(localStorage.getItem('user') || '{}')
        setForm({
          name: profile.name || '',
          email: profile.email || '',
          department: profile.department || 'Computer Science',
          year: profile.year || '3',
          attendance: profile.attendance || '92',
        })
      } catch (e) {
        // handled globally
      }
    }
    load()
  }, [])

  const onChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })
  const onAvatar = (e) => setAvatar(e.target.files?.[0] || null)

  const onSubmit = async (e) => {
    e.preventDefault()
    try {
      setLoading(true)
      await updateStudentProfile(form)
      toast.success('Profile updated')
      localStorage.setItem('user', JSON.stringify({ ...JSON.parse(localStorage.getItem('user') || '{}'), ...form }))
    } catch (err) {
      // handled globally
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="max-w-3xl mx-auto">
      <div className="bg-white shadow-lg rounded-2xl p-6 hover:shadow-xl transition-all">
        <div className="flex items-center gap-4">
          <div className="w-20 h-20 rounded-full bg-gradient-to-tr from-blue-600 to-sky-400 overflow-hidden flex items-center justify-center text-white text-2xl font-semibold">
            {avatar ? <img src={URL.createObjectURL(avatar)} alt="avatar" className="w-full h-full object-cover" /> : form.name?.[0] || 'A'}
          </div>
          <div>
            <div className="text-xl font-semibold">{form.name || 'Your Name'}</div>
            <div className="text-slate-500">{form.email || 'you@example.com'}</div>
          </div>
        </div>

        <form onSubmit={onSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-6">
          <div>
            <label className="block text-sm font-medium mb-1">Name</label>
            <input name="name" value={form.name} onChange={onChange} className="w-full px-4 py-2 rounded-lg border" />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Email</label>
            <input name="email" type="email" value={form.email} onChange={onChange} className="w-full px-4 py-2 rounded-lg border" />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Department</label>
            <input name="department" value={form.department} onChange={onChange} className="w-full px-4 py-2 rounded-lg border" />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Year</label>
            <input name="year" value={form.year} onChange={onChange} className="w-full px-4 py-2 rounded-lg border" />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Attendance (%)</label>
            <input name="attendance" value={form.attendance} onChange={onChange} className="w-full px-4 py-2 rounded-lg border" />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Profile Picture</label>
            <input type="file" accept="image/*" onChange={onAvatar} className="w-full" />
          </div>
          <div className="md:col-span-2">
            <button disabled={loading} className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition disabled:opacity-50">
              {loading ? 'Saving...' : 'Save Changes'}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
