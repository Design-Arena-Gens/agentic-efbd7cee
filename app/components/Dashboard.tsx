'use client'

import { useEffect, useState } from 'react'
import { Book, Moon, CheckCircle, MessageCircle, Settings as SettingsIcon, Sparkles } from 'lucide-react'
import CircularProgress from './CircularProgress'
import { getStudyData, getSleepData, getHabitsData } from '../utils/storage'

interface DashboardProps {
  onNavigate: (screen: string) => void
}

export default function Dashboard({ onNavigate }: DashboardProps) {
  const [studyPercent, setStudyPercent] = useState(0)
  const [sleepPercent, setSleepPercent] = useState(0)
  const [habitsPercent, setHabitsPercent] = useState(0)
  const [todayStudy, setTodayStudy] = useState(0)
  const [todaySleep, setTodaySleep] = useState(0)

  useEffect(() => {
    const today = new Date().toISOString().split('T')[0]

    // Calculate study percentage (target 8 hours)
    const studyData = getStudyData()
    const todayStudyData = studyData.find(d => d.date === today)
    const studyHours = todayStudyData?.hours || 0
    setTodayStudy(studyHours)
    setStudyPercent(Math.min((studyHours / 8) * 100, 100))

    // Calculate sleep percentage (target 8 hours)
    const sleepData = getSleepData()
    const todaySleepData = sleepData.find(d => d.date === today)
    const sleepHours = todaySleepData?.hours || 0
    setTodaySleep(sleepHours)
    setSleepPercent(Math.min((sleepHours / 8) * 100, 100))

    // Calculate habits percentage
    const habitsData = getHabitsData()
    const totalHabits = habitsData.length
    const completedToday = habitsData.filter(h => h.completedDates?.includes(today)).length
    setHabitsPercent(totalHabits > 0 ? (completedToday / totalHabits) * 100 : 0)
  }, [])

  return (
    <div className="min-h-screen p-6">
      {/* Header */}
      <div className="text-center mb-8">
        <div className="flex items-center justify-center gap-2 mb-2">
          <Sparkles className="w-8 h-8 text-gold" />
          <h1 className="text-4xl font-bold text-gold">Learnnova</h1>
        </div>
        <p className="text-gold-light text-lg">तुझा स्मार्ट अभ्यास साथी</p>
      </div>

      {/* Progress Circles */}
      <div className="grid grid-cols-3 gap-4 mb-8 max-w-4xl mx-auto">
        <CircularProgress
          percentage={studyPercent}
          label="अभ्यास"
          value={`${todayStudy.toFixed(1)}h`}
          color="#fbbf24"
        />
        <CircularProgress
          percentage={sleepPercent}
          label="झोप"
          value={`${todaySleep.toFixed(1)}h`}
          color="#60a5fa"
        />
        <CircularProgress
          percentage={habitsPercent}
          label="सवयी"
          value={`${Math.round(habitsPercent)}%`}
          color="#34d399"
        />
      </div>

      {/* Navigation Buttons */}
      <div className="grid grid-cols-2 gap-4 max-w-2xl mx-auto">
        <button
          onClick={() => onNavigate('study')}
          className="glass p-6 rounded-2xl hover:bg-white/20 transition-all transform hover:scale-105 flex flex-col items-center gap-3"
        >
          <Book className="w-12 h-12 text-gold" />
          <span className="text-lg font-semibold">अभ्यास व्यवस्थापक</span>
        </button>

        <button
          onClick={() => onNavigate('sleep')}
          className="glass p-6 rounded-2xl hover:bg-white/20 transition-all transform hover:scale-105 flex flex-col items-center gap-3"
        >
          <Moon className="w-12 h-12 text-gold" />
          <span className="text-lg font-semibold">झोप ट्रॅकर</span>
        </button>

        <button
          onClick={() => onNavigate('habits')}
          className="glass p-6 rounded-2xl hover:bg-white/20 transition-all transform hover:scale-105 flex flex-col items-center gap-3"
        >
          <CheckCircle className="w-12 h-12 text-gold" />
          <span className="text-lg font-semibold">सवयी ट्रॅकर</span>
        </button>

        <button
          onClick={() => onNavigate('ai-chat')}
          className="glass-gold p-6 rounded-2xl hover:bg-gold/20 transition-all transform hover:scale-105 flex flex-col items-center gap-3"
        >
          <MessageCircle className="w-12 h-12 text-gold" />
          <span className="text-lg font-semibold">AI सहाय्यक</span>
        </button>
      </div>

      {/* Settings Button */}
      <div className="flex justify-center mt-6">
        <button
          onClick={() => onNavigate('settings')}
          className="glass px-6 py-3 rounded-full hover:bg-white/20 transition-all flex items-center gap-2"
        >
          <SettingsIcon className="w-5 h-5 text-gold" />
          <span>सेटिंग्ज</span>
        </button>
      </div>
    </div>
  )
}
