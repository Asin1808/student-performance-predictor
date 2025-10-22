import PieDistribution from '../../components/Charts/PieDistribution.jsx'
import BarBySubject from '../../components/Charts/BarBySubject.jsx'
import { useState } from 'react'

const pieData = [
  { name: 'High', value: 35 },
  { name: 'Medium', value: 45 },
  { name: 'Low', value: 20 },
]

const classWise = [
  { subject: 'Class A', score: 80 },
  { subject: 'Class B', score: 75 },
  { subject: 'Class C', score: 68 },
  { subject: 'Class D', score: 82 },
]

export default function AdminDashboard() {
  const [users, setUsers] = useState([
    { id: 1, name: 'Alice', role: 'Student', email: 'alice@example.com' },
    { id: 2, name: 'Bob', role: 'Teacher', email: 'bob@example.com' },
  ])
  const [form, setForm] = useState({ name: '', email: '', role: 'Student' })
  const onChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const addUser = () => {
    setUsers((u) => [...u, { id: Date.now(), ...form }])
    setForm({ name: '', email: '', role: 'Student' })
  }
  const deleteUser = (id) => setUsers((u) => u.filter((x) => x.id !== id))

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-white shadow-lg rounded-2xl p-6 hover:shadow-xl transition-all">
          <div className="text-sm text-slate-500">Total Students</div>
          <div className="text-3xl font-semibold mt-2">420</div>
        </div>
        <div className="bg-white shadow-lg rounded-2xl p-6 hover:shadow-xl transition-all">
          <div className="text-sm text-slate-500">Total Teachers</div>
          <div className="text-3xl font-semibold mt-2">32</div>
        </div>
        <div className="bg-white shadow-lg rounded-2xl p-6 hover:shadow-xl transition-all">
          <div className="text-sm text-slate-500">At Risk</div>
          <div className="text-3xl font-semibold mt-2">18%</div>
        </div>
        <div className="bg-white shadow-lg rounded-2xl p-6 hover:shadow-xl transition-all">
          <div className="text-sm text-slate-500">Avg Performance</div>
          <div className="text-3xl font-semibold mt-2">76%</div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div className="bg-white shadow-lg rounded-2xl p-6 hover:shadow-xl transition-all">
          <div className="text-lg font-semibold mb-2">Class-wise Analytics</div>
          <BarBySubject data={classWise} />
        </div>
        <div className="bg-white shadow-lg rounded-2xl p-6 hover:shadow-xl transition-all">
          <div className="text-lg font-semibold mb-2">Performance Distribution</div>
          <PieDistribution data={pieData} />
        </div>
      </div>

      <div className="bg-white shadow-lg rounded-2xl p-6 hover:shadow-xl transition-all overflow-x-auto">
        <div className="text-lg font-semibold mb-4">Manage Users</div>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-3 mb-4">
          <input name="name" value={form.name} onChange={onChange} placeholder="Name" className="px-3 py-2 rounded-lg border" />
          <input name="email" value={form.email} onChange={onChange} placeholder="Email" className="px-3 py-2 rounded-lg border" />
          <select name="role" value={form.role} onChange={onChange} className="px-3 py-2 rounded-lg border">
            <option>Student</option>
            <option>Teacher</option>
            <option>Admin</option>
          </select>
          <button onClick={addUser} className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700">Add</button>
        </div>
        <table className="min-w-full text-sm">
          <thead>
            <tr className="text-left text-slate-600">
              <th className="py-2">Name</th>
              <th className="py-2">Email</th>
              <th className="py-2">Role</th>
              <th className="py-2">Actions</th>
            </tr>
          </thead>
          <tbody>
            {users.map((u) => (
              <tr key={u.id} className="border-t">
                <td className="py-2 font-medium">{u.name}</td>
                <td className="py-2">{u.email}</td>
                <td className="py-2">{u.role}</td>
                <td className="py-2">
                  <button onClick={() => deleteUser(u.id)} className="px-3 py-1 rounded-lg border hover:bg-slate-50">Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
