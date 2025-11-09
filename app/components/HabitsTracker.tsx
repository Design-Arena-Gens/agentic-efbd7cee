'use client'

import { useState, useEffect } from 'react'
import { ArrowLeft, Plus, Trash2, Check } from 'lucide-react'
import { getHabitsData, saveHabitsData } from '../utils/storage'

interface HabitsTrackerProps {
  onBack: () => void
}

interface Habit {
  id: number
  name: string
  icon: string
  completedDates: string[]
}

export default function HabitsTracker({ onBack }: HabitsTrackerProps) {
  const [habits, setHabits] = useState<Habit[]>([])
  const [newHabitName, setNewHabitName] = useState('')
  const [newHabitIcon, setNewHabitIcon] = useState('✓')
  const today = new Date().toISOString().split('T')[0]

  useEffect(() => {
    setHabits(getHabitsData())
  }, [])

  const addHabit = () => {
    if (newHabitName) {
      const newHabit: Habit = {
        id: Date.now(),
        name: newHabitName,
        icon: newHabitIcon,
        completedDates: []
      }
      const updatedHabits = [...habits, newHabit]
      saveHabitsData(updatedHabits)
      setHabits(updatedHabits)
      setNewHabitName('')
      setNewHabitIcon('✓')
    }
  }

  const deleteHabit = (id: number) => {
    const updatedHabits = habits.filter(h => h.id !== id)
    saveHabitsData(updatedHabits)
    setHabits(updatedHabits)
  }

  const toggleHabit = (id: number) => {
    const updatedHabits = habits.map(habit => {
      if (habit.id === id) {
        const completedDates = habit.completedDates || []
        if (completedDates.includes(today)) {
          return { ...habit, completedDates: completedDates.filter(d => d !== today) }
        } else {
          return { ...habit, completedDates: [...completedDates, today] }
        }
      }
      return habit
    })
    saveHabitsData(updatedHabits)
    setHabits(updatedHabits)
  }

  const getStreak = (habit: Habit) => {
    let streak = 0
    const dates = habit.completedDates || []
    const sortedDates = dates.sort().reverse()

    for (let i = 0; i < sortedDates.length; i++) {
      const date = new Date(sortedDates[i])
      const expectedDate = new Date()
      expectedDate.setDate(expectedDate.getDate() - i)

      if (date.toISOString().split('T')[0] === expectedDate.toISOString().split('T')[0]) {
        streak++
      } else {
        break
      }
    }
    return streak
  }

  const iconOptions = ['✓', '💪', '📚', '🏃', '🧘', '💧', '🥗', '😊']

  return (
    <div className="min-h-screen p-6">
      <button onClick={onBack} className="glass px-4 py-2 rounded-lg mb-4 flex items-center gap-2 hover:bg-white/20">
        <ArrowLeft className="w-5 h-5" /> परत
      </button>

      <h1 className="text-3xl font-bold text-gold mb-6 text-center">सवयी ट्रॅकर</h1>

      {/* Add Habit */}
      <div className="glass p-6 rounded-2xl mb-6 max-w-2xl mx-auto">
        <h2 className="text-xl font-semibold text-gold mb-4">नवीन सवय जोडा</h2>
        <div className="space-y-3">
          <input
            type="text"
            value={newHabitName}
            onChange={(e) => setNewHabitName(e.target.value)}
            className="w-full bg-white/10 border border-white/20 rounded-lg px-4 py-2 text-white"
            placeholder="सवयीचे नाव (उदा. सकाळी व्यायाम)"
          />
          <div>
            <label className="block text-sm mb-2">आयकॉन निवडा</label>
            <div className="flex gap-2 flex-wrap">
              {iconOptions.map(icon => (
                <button
                  key={icon}
                  onClick={() => setNewHabitIcon(icon)}
                  className={`text-2xl p-2 rounded-lg ${newHabitIcon === icon ? 'bg-gold/30 border-2 border-gold' : 'bg-white/10'}`}
                >
                  {icon}
                </button>
              ))}
            </div>
          </div>
          <button
            onClick={addHabit}
            className="w-full bg-gold hover:bg-gold-dark text-primary-dark font-semibold py-2 rounded-lg flex items-center justify-center gap-2"
          >
            <Plus className="w-5 h-5" /> सवय जोडा
          </button>
        </div>
      </div>

      {/* Habits List */}
      <div className="max-w-2xl mx-auto space-y-3">
        {habits.length === 0 ? (
          <div className="glass p-6 rounded-2xl text-center text-white/60">
            तुमच्याकडे अजून कोणतीही सवय नाही. वरून एक जोडा!
          </div>
        ) : (
          habits.map(habit => {
            const isCompleted = habit.completedDates?.includes(today)
            const streak = getStreak(habit)

            return (
              <div key={habit.id} className="glass p-4 rounded-2xl flex items-center gap-4">
                <div className="text-3xl">{habit.icon}</div>
                <div className="flex-1">
                  <h3 className="text-lg font-semibold">{habit.name}</h3>
                  {streak > 0 && (
                    <p className="text-sm text-gold">🔥 {streak} दिवसांची स्ट्रीक</p>
                  )}
                </div>
                <button
                  onClick={() => toggleHabit(habit.id)}
                  className={`p-3 rounded-full transition-all ${
                    isCompleted
                      ? 'bg-green-500 text-white'
                      : 'bg-white/10 text-white/50 hover:bg-white/20'
                  }`}
                >
                  <Check className="w-6 h-6" />
                </button>
                <button
                  onClick={() => deleteHabit(habit.id)}
                  className="text-red-400 hover:text-red-300"
                >
                  <Trash2 className="w-5 h-5" />
                </button>
              </div>
            )
          })
        )}
      </div>

      {/* Stats */}
      {habits.length > 0 && (
        <div className="glass p-6 rounded-2xl mt-6 max-w-2xl mx-auto">
          <h2 className="text-xl font-semibold text-gold mb-4">आजचे सांख्यिकी</h2>
          <div className="text-center">
            <p className="text-4xl font-bold text-gold">
              {habits.filter(h => h.completedDates?.includes(today)).length} / {habits.length}
            </p>
            <p className="text-white/70 mt-2">सवयी पूर्ण झाल्या</p>
          </div>
        </div>
      )}
    </div>
  )
}
