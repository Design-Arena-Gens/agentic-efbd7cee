'use client'

import { useState, useEffect } from 'react'
import { ArrowLeft, Plus, Play, Pause, RotateCcw, Trash2 } from 'lucide-react'
import { Line } from 'react-chartjs-2'
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler
} from 'chart.js'
import { getStudyData, saveStudyData, getYoutubeLinks, saveYoutubeLinks } from '../utils/storage'

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler
)

interface StudyManagerProps {
  onBack: () => void
}

export default function StudyManager({ onBack }: StudyManagerProps) {
  const [hours, setHours] = useState('')
  const [minutes, setMinutes] = useState('')
  const [chartData, setChartData] = useState<any>(null)
  const [pomodoroTime, setPomodoroTime] = useState(25 * 60)
  const [isRunning, setIsRunning] = useState(false)
  const [youtubeLinks, setYoutubeLinks] = useState<any[]>([])
  const [newLinkTitle, setNewLinkTitle] = useState('')
  const [newLinkUrl, setNewLinkUrl] = useState('')

  useEffect(() => {
    loadChartData()
    setYoutubeLinks(getYoutubeLinks())
  }, [])

  useEffect(() => {
    let interval: NodeJS.Timeout
    if (isRunning && pomodoroTime > 0) {
      interval = setInterval(() => {
        setPomodoroTime(prev => prev - 1)
      }, 1000)
    } else if (pomodoroTime === 0) {
      setIsRunning(false)
    }
    return () => clearInterval(interval)
  }, [isRunning, pomodoroTime])

  const loadChartData = () => {
    const data = getStudyData()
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
          label: 'अभ्यास तास',
          data: last7Days.map(d => d.hours),
          borderColor: '#fbbf24',
          backgroundColor: 'rgba(251, 191, 36, 0.1)',
          fill: true,
          tension: 0.4
        }
      ]
    })
  }

  const saveTime = () => {
    const totalHours = parseFloat(hours || '0') + parseFloat(minutes || '0') / 60
    if (totalHours > 0) {
      const today = new Date().toISOString().split('T')[0]
      const data = getStudyData()
      const existingIndex = data.findIndex(d => d.date === today)

      if (existingIndex >= 0) {
        data[existingIndex].hours += totalHours
      } else {
        data.push({ date: today, hours: totalHours })
      }

      saveStudyData(data)
      setHours('')
      setMinutes('')
      loadChartData()
      alert('अभ्यास वेळ जतन झाला!')
    }
  }

  const addYoutubeLink = () => {
    if (newLinkTitle && newLinkUrl) {
      const links = [...youtubeLinks, { id: Date.now(), title: newLinkTitle, url: newLinkUrl }]
      saveYoutubeLinks(links)
      setYoutubeLinks(links)
      setNewLinkTitle('')
      setNewLinkUrl('')
    }
  }

  const deleteLink = (id: number) => {
    const links = youtubeLinks.filter(l => l.id !== id)
    saveYoutubeLinks(links)
    setYoutubeLinks(links)
  }

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`
  }

  return (
    <div className="min-h-screen p-6">
      <button onClick={onBack} className="glass px-4 py-2 rounded-lg mb-4 flex items-center gap-2 hover:bg-white/20">
        <ArrowLeft className="w-5 h-5" /> परत
      </button>

      <h1 className="text-3xl font-bold text-gold mb-6 text-center">अभ्यास व्यवस्थापक</h1>

      {/* Time Input */}
      <div className="glass p-6 rounded-2xl mb-6 max-w-2xl mx-auto">
        <h2 className="text-xl font-semibold text-gold mb-4">आजचा अभ्यास वेळ नोंदवा</h2>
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
        <button
          onClick={saveTime}
          className="w-full bg-gold hover:bg-gold-dark text-primary-dark font-semibold py-3 rounded-lg transition-all"
        >
          वेळ जतन करा
        </button>
      </div>

      {/* Chart */}
      {chartData && (
        <div className="glass p-6 rounded-2xl mb-6 max-w-2xl mx-auto">
          <h2 className="text-xl font-semibold text-gold mb-4">७-दिवसांची प्रगती</h2>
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

      {/* Pomodoro Timer */}
      <div className="glass p-6 rounded-2xl mb-6 max-w-2xl mx-auto text-center">
        <h2 className="text-xl font-semibold text-gold mb-4">फोकस टायमर (पोमोडोरो)</h2>
        <div className="text-6xl font-bold text-gold mb-6">{formatTime(pomodoroTime)}</div>
        <div className="flex gap-4 justify-center">
          <button
            onClick={() => setIsRunning(!isRunning)}
            className="glass-gold px-6 py-3 rounded-lg hover:bg-gold/20 flex items-center gap-2"
          >
            {isRunning ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5" />}
            {isRunning ? 'थांबवा' : 'सुरू करा'}
          </button>
          <button
            onClick={() => { setPomodoroTime(25 * 60); setIsRunning(false); }}
            className="glass px-6 py-3 rounded-lg hover:bg-white/20 flex items-center gap-2"
          >
            <RotateCcw className="w-5 h-5" /> रीसेट
          </button>
        </div>
      </div>

      {/* YouTube Links */}
      <div className="glass p-6 rounded-2xl max-w-2xl mx-auto">
        <h2 className="text-xl font-semibold text-gold mb-4">YouTube व्याख्याने</h2>
        <div className="space-y-3 mb-4">
          <input
            type="text"
            value={newLinkTitle}
            onChange={(e) => setNewLinkTitle(e.target.value)}
            className="w-full bg-white/10 border border-white/20 rounded-lg px-4 py-2 text-white"
            placeholder="शीर्षक"
          />
          <input
            type="url"
            value={newLinkUrl}
            onChange={(e) => setNewLinkUrl(e.target.value)}
            className="w-full bg-white/10 border border-white/20 rounded-lg px-4 py-2 text-white"
            placeholder="YouTube लिंक"
          />
          <button
            onClick={addYoutubeLink}
            className="w-full bg-gold hover:bg-gold-dark text-primary-dark font-semibold py-2 rounded-lg flex items-center justify-center gap-2"
          >
            <Plus className="w-5 h-5" /> लिंक जोडा
          </button>
        </div>
        <div className="space-y-2">
          {youtubeLinks.map(link => (
            <div key={link.id} className="bg-white/5 p-3 rounded-lg flex items-center justify-between">
              <a href={link.url} target="_blank" rel="noopener noreferrer" className="flex-1 hover:text-gold">
                {link.title}
              </a>
              <button onClick={() => deleteLink(link.id)} className="text-red-400 hover:text-red-300">
                <Trash2 className="w-5 h-5" />
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
