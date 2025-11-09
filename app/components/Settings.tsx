'use client'

import { useState } from 'react'
import { ArrowLeft, Trash2 } from 'lucide-react'

interface SettingsProps {
  onBack: () => void
}

export default function Settings({ onBack }: SettingsProps) {
  const [showConfirm, setShowConfirm] = useState(false)

  const clearAllData = () => {
    if (typeof window !== 'undefined') {
      localStorage.clear()
      alert('सर्व डेटा डिलीट झाला!')
      setShowConfirm(false)
      onBack()
    }
  }

  const exportData = () => {
    if (typeof window !== 'undefined') {
      const data = {
        studyData: localStorage.getItem('studyData'),
        sleepData: localStorage.getItem('sleepData'),
        habitsData: localStorage.getItem('habitsData'),
        youtubeLinks: localStorage.getItem('youtubeLinks'),
      }
      const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' })
      const url = URL.createObjectURL(blob)
      const a = document.createElement('a')
      a.href = url
      a.download = 'learnnova-backup.json'
      a.click()
      URL.revokeObjectURL(url)
    }
  }

  return (
    <div className="min-h-screen p-6">
      <button onClick={onBack} className="glass px-4 py-2 rounded-lg mb-4 flex items-center gap-2 hover:bg-white/20">
        <ArrowLeft className="w-5 h-5" /> परत
      </button>

      <h1 className="text-3xl font-bold text-gold mb-6 text-center">सेटिंग्ज</h1>

      <div className="max-w-2xl mx-auto space-y-4">
        {/* App Info */}
        <div className="glass p-6 rounded-2xl">
          <h2 className="text-xl font-semibold text-gold mb-4">अॅप माहिती</h2>
          <div className="space-y-2 text-white/80">
            <p><strong>नाव:</strong> Learnnova</p>
            <p><strong>आवृत्ती:</strong> 1.0.0</p>
            <p><strong>टॅगलाइन:</strong> तुझा स्मार्ट अभ्यास साथी</p>
            <p><strong>भाषा:</strong> मराठी</p>
          </div>
        </div>

        {/* Features */}
        <div className="glass p-6 rounded-2xl">
          <h2 className="text-xl font-semibold text-gold mb-4">वैशिष्ट्ये</h2>
          <ul className="space-y-2 text-white/80">
            <li>✓ अभ्यास व्यवस्थापक</li>
            <li>✓ झोप ट्रॅकर</li>
            <li>✓ सवयी ट्रॅकर</li>
            <li>✓ AI चॅटबॉट</li>
            <li>✓ पोमोडोरो टायमर</li>
            <li>✓ प्रगती ग्राफ</li>
            <li>✓ YouTube व्याख्याने</li>
          </ul>
        </div>

        {/* Data Management */}
        <div className="glass p-6 rounded-2xl">
          <h2 className="text-xl font-semibold text-gold mb-4">डेटा व्यवस्थापन</h2>
          <div className="space-y-3">
            <button
              onClick={exportData}
              className="w-full bg-gold/20 hover:bg-gold/30 border border-gold text-white font-semibold py-3 rounded-lg transition-all"
            >
              डेटा एक्सपोर्ट करा (बॅकअप)
            </button>

            {!showConfirm ? (
              <button
                onClick={() => setShowConfirm(true)}
                className="w-full bg-red-500/20 hover:bg-red-500/30 border border-red-500 text-red-300 font-semibold py-3 rounded-lg transition-all flex items-center justify-center gap-2"
              >
                <Trash2 className="w-5 h-5" /> सर्व डेटा डिलीट करा
              </button>
            ) : (
              <div className="space-y-2">
                <p className="text-yellow-300 text-center">तुम्हाला खात्री आहे? हे रद्द करता येणार नाही!</p>
                <div className="flex gap-2">
                  <button
                    onClick={clearAllData}
                    className="flex-1 bg-red-500 hover:bg-red-600 text-white font-semibold py-3 rounded-lg transition-all"
                  >
                    होय, डिलीट करा
                  </button>
                  <button
                    onClick={() => setShowConfirm(false)}
                    className="flex-1 bg-white/10 hover:bg-white/20 text-white font-semibold py-3 rounded-lg transition-all"
                  >
                    रद्द करा
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* About */}
        <div className="glass p-6 rounded-2xl">
          <h2 className="text-xl font-semibold text-gold mb-4">बद्दल</h2>
          <p className="text-white/80 leading-relaxed">
            Learnnova हे एक AI-powered स्टुडंट असिस्टंट अॅप आहे. हे तुम्हाला तुमचा अभ्यास, झोप आणि सवयी ट्रॅक करण्यात मदत करते.
            तुमच्या शैक्षणिक यशासाठी आम्ही तुमच्यासोबत आहोत! 🌟
          </p>
        </div>
      </div>
    </div>
  )
}
