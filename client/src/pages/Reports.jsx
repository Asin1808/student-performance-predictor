import { useMemo, useState } from 'react'
import LineTrend from '../components/Charts/LineTrend.jsx'
import PieDistribution from '../components/Charts/PieDistribution.jsx'
import { getReports } from '../services/api.js'
import { toast } from 'react-toastify'
import jsPDF from 'jspdf'

export default function Reports() {
  const [filters, setFilters] = useState({ subject: 'All', term: '2025', year: '3' })
  const [loading, setLoading] = useState(false)
  const [data, setData] = useState(null)

  const trend = useMemo(() => (
    [
      { label: 'Term 1', value: 72 },
      { label: 'Term 2', value: 76 },
      { label: 'Term 3', value: 79 },
      { label: 'Term 4', value: 83 },
    ]
  ), [])

  const distribution = useMemo(() => (
    [
      { name: 'High', value: 40 },
      { name: 'Medium', value: 45 },
      { name: 'Low', value: 15 },
    ]
  ), [])

  const onChange = (e) => setFilters({ ...filters, [e.target.name]: e.target.value })

  const fetchReports = async () => {
    try {
      setLoading(true)
      const { data } = await getReports(filters)
      setData(data)
      toast.success('Reports loaded')
    } catch (e) {
      // handled globally
    } finally {
      setLoading(false)
    }
  }

  const exportCSV = () => {
    const rows = [
      ['Label', 'Value'],
      ...trend.map((d) => [d.label, d.value]),
    ]
    const csv = rows.map((r) => r.join(',')).join('\n')
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = 'report.csv'
    a.click()
    URL.revokeObjectURL(url)
  }

  const exportPDF = () => {
    const doc = new jsPDF()
    doc.text('Reports & Analytics', 14, 16)
    trend.forEach((t, i) => doc.text(`${t.label}: ${t.value}`, 14, 26 + i * 8))
    doc.save('report.pdf')
  }

  return (
    <div className="space-y-6">
      <div className="bg-white shadow-lg rounded-2xl p-6 hover:shadow-xl transition-all">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
          <select name="subject" value={filters.subject} onChange={onChange} className="px-3 py-2 rounded-lg border">
            <option>All</option>
            <option>Math</option>
            <option>Science</option>
            <option>English</option>
          </select>
          <select name="term" value={filters.term} onChange={onChange} className="px-3 py-2 rounded-lg border">
            <option>2025</option>
            <option>2024</option>
            <option>2023</option>
          </select>
          <select name="year" value={filters.year} onChange={onChange} className="px-3 py-2 rounded-lg border">
            <option>1</option>
            <option>2</option>
            <option>3</option>
            <option>4</option>
          </select>
          <button onClick={fetchReports} disabled={loading} className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition disabled:opacity-50">{loading ? 'Loading...' : 'Apply Filters'}</button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div className="bg-white shadow-lg rounded-2xl p-6 hover:shadow-xl transition-all">
          <div className="flex items-center justify-between mb-2">
            <div className="text-lg font-semibold">Student Trend</div>
            <div className="flex items-center gap-2">
              <button onClick={exportCSV} className="px-3 py-1 rounded-lg border hover:bg-slate-50">CSV</button>
              <button onClick={exportPDF} className="px-3 py-1 rounded-lg border hover:bg-slate-50">PDF</button>
            </div>
          </div>
          <LineTrend data={trend} />
        </div>
        <div className="bg-white shadow-lg rounded-2xl p-6 hover:shadow-xl transition-all">
          <div className="text-lg font-semibold mb-2">Performance Distribution</div>
          <PieDistribution data={distribution} />
        </div>
      </div>

      {data && (
        <div className="bg-white shadow-lg rounded-2xl p-6 hover:shadow-xl transition-all">
          <div className="text-lg font-semibold mb-2">API Data (Demo)</div>
          <pre className="text-xs bg-slate-50 p-3 rounded-lg overflow-auto">{JSON.stringify(data, null, 2)}</pre>
        </div>
      )}
    </div>
  )
}
