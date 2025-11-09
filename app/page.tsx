'use client'

import { useState, useEffect } from 'react'
import Dashboard from './components/Dashboard'
import StudyManager from './components/StudyManager'
import SleepTracker from './components/SleepTracker'
import HabitsTracker from './components/HabitsTracker'
import AIChat from './components/AIChat'
import Settings from './components/Settings'

export default function Home() {
  const [currentScreen, setCurrentScreen] = useState('dashboard')

  const renderScreen = () => {
    switch (currentScreen) {
      case 'dashboard':
        return <Dashboard onNavigate={setCurrentScreen} />
      case 'study':
        return <StudyManager onBack={() => setCurrentScreen('dashboard')} />
      case 'sleep':
        return <SleepTracker onBack={() => setCurrentScreen('dashboard')} />
      case 'habits':
        return <HabitsTracker onBack={() => setCurrentScreen('dashboard')} />
      case 'ai-chat':
        return <AIChat onBack={() => setCurrentScreen('dashboard')} />
      case 'settings':
        return <Settings onBack={() => setCurrentScreen('dashboard')} />
      default:
        return <Dashboard onNavigate={setCurrentScreen} />
    }
  }

  return (
    <main className="min-h-screen">
      {renderScreen()}
    </main>
  )
}
