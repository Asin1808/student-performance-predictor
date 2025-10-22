import LineTrend from '../../components/Charts/LineTrend.jsx'
import BarBySubject from '../../components/Charts/BarBySubject.jsx'
import { predictPerformance } from '../../services/api.js'
import { useState } from 'react'
import { toast } from 'react-toastify'

const marksTrend = [
  { label: 'Jan', value: 68 },
  { label: 'Feb', value: 72 },
  { label: 'Mar', value: 74 },
  { label: 'Apr', value: 78 },
  { label: 'May', value: 81 },
  { label: 'Jun', value: 84 },
]

const bySubject = [
  { subject: 'Math', score: 85 },
  { subject: 'Science', score: 78 },
  { subject: 'English', score: 88 },
  { subject: 'History', score: 74 },
  { subject: 'CS', score: 91 },
]

export default function StudentDashboard() {
  const [loading, setLoading] = useState(false)
  const [prediction, setPrediction] = useState('Likely to Improve')

  const runPrediction = async () => {
    try {
      setLoading(true)
      const { data } = await predictPerformance({ /* demo payload */ })
      const outcome = data?.prediction || 'Likely to Improve'
      setPrediction(outcome)
      toast.success('Prediction updated')
    } catch (err) {
      // handled globally
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-white shadow-lg rounded-2xl p-6 hover:shadow-xl transition-all">
          <div className="text-sm text-slate-500">Current GPA</div>
          <div className="text-3xl font-semibold mt-2">3.6</div>
        </div>
        <div className="bg-white shadow-lg rounded-2xl p-6 hover:shadow-xl transition-all">
          <div className="text-sm text-slate-500">Attendance</div>
          <div className="text-3xl font-semibold mt-2">92%</div>
        </div>
        <div className="bg-white shadow-lg rounded-2xl p-6 hover:shadow-xl transition-all">
          <div className="text-sm text-slate-500">Predicted Performance</div>
          <div className="text-3xl font-semibold mt-2">{prediction}</div>
          <button onClick={runPrediction} disabled={loading} className="mt-4 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition disabled:opacity-50">{loading ? 'Running...' : 'Run Prediction'}</button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div className="bg-white shadow-lg rounded-2xl p-6 hover:shadow-xl transition-all">
          <div className="text-lg font-semibold mb-2">Marks Trend</div>
          <LineTrend data={marksTrend} />
        </div>
        <div className="bg-white shadow-lg rounded-2xl p-6 hover:shadow-xl transition-all">
          <div className="text-lg font-semibold mb-2">Performance by Subject</div>
          <BarBySubject data={bySubject} />
        </div>
      </div>

      <div className="bg-white shadow-lg rounded-2xl p-6 hover:shadow-xl transition-all">
        <div className="text-lg font-semibold mb-2">Personalized Recommendations</div>
        <ul className="list-disc pl-6 space-y-1 text-slate-700">
          <li>Focus on History and Science for targeted improvement.</li>
          <li>Study 45 mins/day with active recall techniques.</li>
          <li>Attend weekly tutoring for Math problem-solving.</li>
        </ul>
      </div>
    </div>
  )
}
