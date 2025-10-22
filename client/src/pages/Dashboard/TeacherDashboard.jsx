import { useMemo, useState } from 'react'
import BarBySubject from '../../components/Charts/BarBySubject.jsx'

const initialStudents = Array.from({ length: 24 }).map((_, i) => ({
  id: i + 1,
  name: `Student ${i + 1}`,
  attendance: Math.floor(70 + Math.random() * 30),
  average: Math.floor(60 + Math.random() * 40),
  category: ['At Risk', 'Stable', 'Improving'][Math.floor(Math.random() * 3)],
}))

export default function TeacherDashboard() {
  const [page, setPage] = useState(1)
  const pageSize = 8
  const [students, setStudents] = useState(initialStudents)

  const totalPages = Math.ceil(students.length / pageSize)
  const items = useMemo(() => students.slice((page - 1) * pageSize, page * pageSize), [students, page])

  const [form, setForm] = useState({ name: '', marks: '', subject: '' })
  const onChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })
  const addPerformance = () => {
    // demo only
    setForm({ name: '', marks: '', subject: '' })
  }

  const classData = [
    { subject: 'Math', score: 78 },
    { subject: 'Science', score: 72 },
    { subject: 'English', score: 81 },
    { subject: 'History', score: 69 },
    { subject: 'CS', score: 85 },
  ]

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <div className="bg-white shadow-lg rounded-2xl p-6 hover:shadow-xl transition-all">
          <div className="text-sm text-slate-500">Students</div>
          <div className="text-3xl font-semibold mt-2">{students.length}</div>
        </div>
        <div className="bg-white shadow-lg rounded-2xl p-6 hover:shadow-xl transition-all">
          <div className="text-sm text-slate-500">At Risk</div>
          <div className="text-3xl font-semibold mt-2">{students.filter(s => s.category === 'At Risk').length}</div>
        </div>
        <div className="bg-white shadow-lg rounded-2xl p-6 hover:shadow-xl transition-all">
          <div className="text-sm text-slate-500">Class Average</div>
          <div className="text-3xl font-semibold mt-2">{Math.round(students.reduce((a, s) => a + s.average, 0) / students.length)}%</div>
        </div>
      </div>

      <div className="bg-white shadow-lg rounded-2xl p-6 hover:shadow-xl transition-all">
        <div className="text-lg font-semibold mb-4">Add Performance</div>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
          <input name="name" value={form.name} onChange={onChange} placeholder="Student name" className="px-3 py-2 rounded-lg border" />
          <input name="subject" value={form.subject} onChange={onChange} placeholder="Subject" className="px-3 py-2 rounded-lg border" />
          <input name="marks" value={form.marks} onChange={onChange} placeholder="Marks" className="px-3 py-2 rounded-lg border" />
          <button onClick={addPerformance} className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700">Add</button>
        </div>
      </div>

      <div className="bg-white shadow-lg rounded-2xl p-6 hover:shadow-xl transition-all overflow-x-auto">
        <div className="text-lg font-semibold mb-4">Students</div>
        <table className="min-w-full text-sm">
          <thead>
            <tr className="text-left text-slate-600">
              <th className="py-2">Name</th>
              <th className="py-2">Attendance</th>
              <th className="py-2">Average</th>
              <th className="py-2">Category</th>
            </tr>
          </thead>
          <tbody>
            {items.map((s) => (
              <tr key={s.id} className="border-t">
                <td className="py-2 font-medium">{s.name}</td>
                <td className="py-2">{s.attendance}%</td>
                <td className="py-2">{s.average}%</td>
                <td className="py-2">
                  <span className={`px-2 py-1 rounded-full text-xs ${
                    s.category === 'At Risk' ? 'bg-red-100 text-red-700' : s.category === 'Improving' ? 'bg-emerald-100 text-emerald-700' : 'bg-blue-100 text-blue-700'
                  }`}>{s.category}</span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        <div className="flex items-center justify-end gap-2 mt-4">
          <button disabled={page === 1} onClick={() => setPage((p) => p - 1)} className="px-3 py-1 rounded-lg border disabled:opacity-50">Prev</button>
          <div className="text-sm">Page {page} of {totalPages}</div>
          <button disabled={page === totalPages} onClick={() => setPage((p) => p + 1)} className="px-3 py-1 rounded-lg border disabled:opacity-50">Next</button>
        </div>
      </div>

      <div className="bg-white shadow-lg rounded-2xl p-6 hover:shadow-xl transition-all">
        <div className="text-lg font-semibold mb-2">Overall Class Performance</div>
        <BarBySubject data={classData} />
      </div>

      <div className="bg-white shadow-lg rounded-2xl p-6 hover:shadow-xl transition-all">
        <div className="text-lg font-semibold mb-2">Notifications</div>
        <ul className="list-disc pl-6 space-y-1 text-slate-700">
          <li>Student 3 missed 3 sessions this week.</li>
          <li>Student 12 shows improving trend in English.</li>
        </ul>
      </div>
    </div>
  )
}
