import { useState, useEffect, useRef } from 'react'
import './App.css'

const initialMessages = [
  {
    id: 1,
    role: 'ai',
    text: 'Hello! I am your AI assistant. Type a message and I will answer in a friendly tone.',
  },
  {
    id: 2,
    role: 'user',
    text: 'Hi there! Can you show me a modern chat UI?',
  },
]

function App() {
  const [messages, setMessages] = useState(initialMessages)
  const [inputValue, setInputValue] = useState('')
  const [isTyping, setIsTyping] = useState(false)
  const messagesEndRef = useRef(null)

  useEffect(() => {
    if (messagesEndRef.current) {
      messagesEndRef.current.scrollIntoView({ behavior: 'smooth', block: 'nearest' })
    }
  }, [messages, isTyping])

  



  const handleKeyDown = (event) => {
    if (event.key === 'Enter') {
      event.preventDefault()
      handleSend()
    }
  }

  const handleSend = async () => {
    const trimmed = inputValue.trim()

    if (!trimmed) {
      return
    }

    const userMessage = {
      id: Date.now(),
      role: 'user',
      text: trimmed,
    }

    setMessages((current) => [...current, userMessage])
    setInputValue('')
    setIsTyping(true)

    setTimeout(() => {
      setMessages((current) => [
        ...current,
        {
          id: Date.now() + 1,
          role: 'ai',
          text: 'Thanks for your message! I received it and will reply soon.',
        },
      ])
      setIsTyping(false)
    }, 1000)
  }

  return (
    <div className="app-shell">
      <div className="chat-card">
        <header className="chat-header">
          <div>
            <p className="chat-label">AI Chat</p>
            <h1 className="chat-title">Modern dark chat UI</h1>
          </div>
          <span className="chat-status">Online</span>
        </header>

        <div className="chat-body">
          <div className="messages">
            {messages.map((message) => (
              <div
                key={message.id}
                className={`message-row ${message.role === 'ai' ? 'ai' : 'user'}`}
              >
                <div className="message-bubble">
                  <p>{message.text}</p>
                </div>
              </div>
            ))}
            {isTyping && (
              <div className="message-row ai">
                <div className="message-bubble typing">
                  <p>Typing...</p>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>
        </div>

        <div className="chat-input-area">
          <input
            type="text"
            placeholder="Type your message..."
            value={inputValue}
            onChange={(event) => setInputValue(event.target.value)}
            onKeyDown={handleKeyDown}
          />
          <button type="button" onClick={handleSend}>
            Send
          </button>
        </div>
      </div>
    </div>
  )
}

export default App
