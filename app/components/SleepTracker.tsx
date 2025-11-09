'use client'

import { useState, useEffect } from 'react'
import { ArrowLeft } from 'lucide-react'
import { Line } from 'react-chartjs-2'
import { getSleepData, saveSleepData } from '../utils/storage'

interface SleepTrackerProps {
  onBack: () => void
}

export default function SleepTracker({ onBack }: SleepTrackerProps) {
  const [hours, setHours] = useState('')
  const [minutes, setMinutes] = useState('')
  const [chartData, setChartData] = useState<any>(null)
  const [quality, setQuality] = useState(3)

  useEffect(() => {
    loadChartData()
  }, [])

  const loadChartData = () => {
    const data = getSleepData()
    const last7Days = []
    const today = new Date()

    for (let i = 6; i >= 0; i--) {
      const date = new Date(today)
      date.setDate(date.getDate() - i)
      const dateStr = date.toISOString().split('T')[0]
      const dayData = data.find(d => d.date === dateStr)
      last7Days.push({
        date: date.toLocaleDateString('mr-IN', { weekday: 'short' }),
        hours: dayData?.hours || 0
      })
    }

    setChartData({
      labels: last7Days.map(d => d.date),
      datasets: [
        {
          label: 'झोपेचे तास',
          data: last7Days.map(d => d.hours),
          borderColor: '#60a5fa',
          backgroundColor: 'rgba(96, 165, 250, 0.1)',
          fill: true,
          tension: 0.4
        }
      ]
    })
  }

  const saveSleep = () => {
    const totalHours = parseFloat(hours || '0') + parseFloat(minutes || '0') / 60
    if (totalHours > 0) {
      const today = new Date().toISOString().split('T')[0]
      const data = getSleepData()
      const existingIndex = data.findIndex(d => d.date === today)

      if (existingIndex >= 0) {
        data[existingIndex] = { date: today, hours: totalHours, quality }
      } else {
        data.push({ date: today, hours: totalHours, quality })
      }

      saveSleepData(data)
      setHours('')
      setMinutes('')
      loadChartData()
      alert('झोप डेटा जतन झाला!')
    }
  }

  return (
    <div className="min-h-screen p-6">
      <button onClick={onBack} className="glass px-4 py-2 rounded-lg mb-4 flex items-center gap-2 hover:bg-white/20">
        <ArrowLeft className="w-5 h-5" /> परत
      </button>

      <h1 className="text-3xl font-bold text-gold mb-6 text-center">झोप ट्रॅकर</h1>

      {/* Sleep Input */}
      <div className="glass p-6 rounded-2xl mb-6 max-w-2xl mx-auto">
        <h2 className="text-xl font-semibold text-gold mb-4">आजची झोप नोंदवा</h2>
        <div className="flex gap-4 mb-4">
          <div className="flex-1">
            <label className="block text-sm mb-2">तास</label>
            <input
              type="number"
              value={hours}
              onChange={(e) => setHours(e.target.value)}
              className="w-full bg-white/10 border border-white/20 rounded-lg px-4 py-2 text-white"
              placeholder="0"
              min="0"
            />
          </div>
          <div className="flex-1">
            <label className="block text-sm mb-2">मिनिटे</label>
            <input
              type="number"
              value={minutes}
              onChange={(e) => setMinutes(e.target.value)}
              className="w-full bg-white/10 border border-white/20 rounded-lg px-4 py-2 text-white"
              placeholder="0"
              min="0"
              max="59"
            />
          </div>
        </div>

        <div className="mb-4">
          <label className="block text-sm mb-2">झोपेची गुणवत्ता (1-5 तारे)</label>
          <div className="flex gap-2 justify-center">
            {[1, 2, 3, 4, 5].map(star => (
              <button
                key={star}
                onClick={() => setQuality(star)}
                className={`text-3xl ${star <= quality ? 'text-gold' : 'text-white/30'}`}
              >
                ★
              </button>
            ))}
          </div>
        </div>

        <button
          onClick={saveSleep}
          className="w-full bg-gold hover:bg-gold-dark text-primary-dark font-semibold py-3 rounded-lg transition-all"
        >
          झोप जतन करा
        </button>
      </div>

      {/* Chart */}
      {chartData && (
        <div className="glass p-6 rounded-2xl mb-6 max-w-2xl mx-auto">
          <h2 className="text-xl font-semibold text-gold mb-4">७-दिवसांची झोप</h2>
          <Line
            data={chartData}
            options={{
              responsive: true,
              plugins: {
                legend: { display: false },
              },
              scales: {
                y: {
                  beginAtZero: true,
                  ticks: { color: '#fff' },
                  grid: { color: 'rgba(255,255,255,0.1)' }
                },
                x: {
                  ticks: { color: '#fff' },
                  grid: { color: 'rgba(255,255,255,0.1)' }
                }
              }
            }}
          />
        </div>
      )}

      {/* Tips */}
      <div className="glass p-6 rounded-2xl max-w-2xl mx-auto">
        <h2 className="text-xl font-semibold text-gold mb-4">चांगल्या झोपेसाठी टिप्स</h2>
        <ul className="space-y-2 text-white/80">
          <li>• रोज एकाच वेळी झोपा आणि उठा</li>
          <li>• झोपण्यापूर्वी स्क्रीन टाळा</li>
          <li>• खोली थंड आणि अंधारात ठेवा</li>
          <li>• कॅफिन संध्याकाळी टाळा</li>
          <li>• दररोज व्यायाम करा</li>
        </ul>
      </div>
    </div>
  )
}
