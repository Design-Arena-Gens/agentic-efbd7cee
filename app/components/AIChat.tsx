'use client'

import { useState, useRef, useEffect } from 'react'
import { ArrowLeft, Send, Bot } from 'lucide-react'

interface AIChatProps {
  onBack: () => void
}

interface Message {
  id: number
  text: string
  isUser: boolean
}

export default function AIChat({ onBack }: AIChatProps) {
  const [messages, setMessages] = useState<Message[]>([
    { id: 1, text: 'नमस्कार! मी तुमचा AI सहाय्यक आहे. मी तुम्हाला अभ्यास, मोटिवेशन आणि सवयींबद्दल मदत करू शकतो. तुम्हाला काय मदत हवी आहे?', isUser: false }
  ])
  const [input, setInput] = useState('')
  const messagesEndRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages])

  const getAIResponse = (userMessage: string): string => {
    const lowerMessage = userMessage.toLowerCase()

    // Study help
    if (lowerMessage.includes('अभ्यास') || lowerMessage.includes('study')) {
      return 'अभ्यासासाठी काही टिप्स:\n\n1. पोमोडोरो तंत्र वापरा (25 मिनिटे अभ्यास + 5 मिनिटे ब्रेक)\n2. शांत आणि व्यवस्थित ठिकाणी अभ्यास करा\n3. दररोज एकाच वेळी अभ्यास करा\n4. नोट्स घ्या आणि रिव्हिजन करा\n5. फोन दूर ठेवा\n\nतुम्ही स्टडी मॅनेजर वापरून तुमचा अभ्यास ट्रॅक करू शकता!'
    }

    // Motivation
    if (lowerMessage.includes('मोटिवेशन') || lowerMessage.includes('motivation') || lowerMessage.includes('प्रेरणा')) {
      return '💪 तुम्ही हे करू शकता!\n\n"यश हे रात्रभर येत नाही. तो रोजच्या छोट्या प्रयत्नांचा परिणाम आहे."\n\nलक्षात ठेवा:\n• प्रत्येक छोटी प्रगती महत्त्वाची आहे\n• चुका करणं ठीक आहे, त्यातून शिका\n• तुमच्यावर विश्वास ठेवा\n• सातत्य हेच यशाचे रहस्य आहे\n\nचला आज एक छोटेसे काम करूया! 🌟'
    }

    // Sleep
    if (lowerMessage.includes('झोप') || lowerMessage.includes('sleep')) {
      return 'चांगल्या झोपेसाठी:\n\n😴 रोज 7-8 तास झोप घ्या\n📱 झोपण्यापूर्वी 1 तास फोन बंद करा\n🌙 खोली अंधारात ठेवा\n☕ संध्याकाळी कॅफिन टाळा\n🧘 झोपण्यापूर्वी मेडिटेशन करा\n\nझोप ट्रॅकर वापरून तुमची झोप नोंदवा!'
    }

    // Habits
    if (lowerMessage.includes('सवय') || lowerMessage.includes('habit')) {
      return 'चांगल्या सवयी कशा घडवाव्या:\n\n1. लहान सुरुवात करा\n2. दररोज एकाच वेळी करा\n3. 21 दिवस सातत्याने करा\n4. प्रगती ट्रॅक करा\n5. रिवॉर्ड द्या स्वतःला\n\nसवयी ट्रॅकर वापरून तुमच्या सवयी ट्रॅक करा आणि स्ट्रीक बनवा! 🔥'
    }

    // Exam tips
    if (lowerMessage.includes('परीक्षा') || lowerMessage.includes('exam')) {
      return '📝 परीक्षेसाठी टिप्स:\n\n1. टाइम टेबल बनवा\n2. सर्व टॉपिक्स कव्हर करा\n3. मागील पेपर्स सोडवा\n4. रिव्हिजन करा\n5. पुरेशी झोप घ्या\n6. हेल्दी खा\n7. पॉझिटिव्ह राहा\n\nपरीक्षेच्या आदल्या दिवशी रिलॅक्स करा. शुभेच्छा! 🌟'
    }

    // Time management
    if (lowerMessage.includes('वेळ') || lowerMessage.includes('time')) {
      return '⏰ वेळ व्यवस्थापन:\n\n1. प्राधान्यक्रम ठरवा\n2. टू-डू लिस्ट बनवा\n3. टाइम ब्लॉकिंग वापरा\n4. डिस्ट्रॅक्शन टाळा\n5. ब्रेक घ्या\n6. ना म्हणायला शिका\n\nपोमोडोरो टायमर तुम्हाला फोकस राहायला मदत करेल!'
    }

    // Default responses
    const responses = [
      'मला तुमची मदत करायची आहे! तुम्ही अभ्यास, सवयी, झोप, मोटिवेशन किंवा परीक्षेबद्दल विचारू शकता.',
      'मला अधिक सांगा. तुम्हाला कशाबद्दल माहिती हवी आहे?',
      'तुमचा प्रश्न मला समजला नाही. कृपया अधिक विशिष्ट विचारा. उदा: "अभ्यासासाठी टिप्स द्या" किंवा "मोटिवेशन हवे"',
    ]

    return responses[Math.floor(Math.random() * responses.length)]
  }

  const sendMessage = () => {
    if (!input.trim()) return

    const userMessage: Message = {
      id: Date.now(),
      text: input,
      isUser: true
    }

    setMessages(prev => [...prev, userMessage])
    setInput('')

    // Simulate AI thinking
    setTimeout(() => {
      const aiMessage: Message = {
        id: Date.now(),
        text: getAIResponse(input),
        isUser: false
      }
      setMessages(prev => [...prev, aiMessage])
    }, 500)
  }

  return (
    <div className="min-h-screen p-6 flex flex-col">
      <button onClick={onBack} className="glass px-4 py-2 rounded-lg mb-4 flex items-center gap-2 hover:bg-white/20 w-fit">
        <ArrowLeft className="w-5 h-5" /> परत
      </button>

      <h1 className="text-3xl font-bold text-gold mb-6 text-center">AI सहाय्यक</h1>

      {/* Chat Container */}
      <div className="flex-1 glass rounded-2xl p-4 mb-4 max-w-3xl mx-auto w-full overflow-y-auto" style={{ maxHeight: '60vh' }}>
        <div className="space-y-4">
          {messages.map(message => (
            <div key={message.id} className={`flex ${message.isUser ? 'justify-end' : 'justify-start'}`}>
              <div className={`max-w-[80%] p-4 rounded-2xl ${
                message.isUser
                  ? 'bg-gold text-primary-dark'
                  : 'bg-white/10 text-white'
              }`}>
                {!message.isUser && <Bot className="w-5 h-5 inline mr-2 text-gold" />}
                <span className="whitespace-pre-line">{message.text}</span>
              </div>
            </div>
          ))}
          <div ref={messagesEndRef} />
        </div>
      </div>

      {/* Input */}
      <div className="glass p-4 rounded-2xl max-w-3xl mx-auto w-full">
        <div className="flex gap-2">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && sendMessage()}
            className="flex-1 bg-white/10 border border-white/20 rounded-lg px-4 py-3 text-white"
            placeholder="तुमचा प्रश्न विचारा..."
          />
          <button
            onClick={sendMessage}
            className="bg-gold hover:bg-gold-dark text-primary-dark p-3 rounded-lg transition-all"
          >
            <Send className="w-6 h-6" />
          </button>
        </div>
      </div>

      {/* Quick suggestions */}
      <div className="flex flex-wrap gap-2 justify-center mt-4 max-w-3xl mx-auto">
        {['अभ्यासासाठी टिप्स', 'मोटिवेशन हवे', 'झोपेसाठी मदत', 'सवयी कशा घडवाव्या'].map(suggestion => (
          <button
            key={suggestion}
            onClick={() => setInput(suggestion)}
            className="glass-gold px-4 py-2 rounded-full text-sm hover:bg-gold/20 transition-all"
          >
            {suggestion}
          </button>
        ))}
      </div>
    </div>
  )
}
