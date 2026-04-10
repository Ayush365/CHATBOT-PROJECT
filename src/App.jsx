import React, { useState, useEffect, useRef } from 'react';
import { sendToGemini } from "./api/gemini";
import './App.css';

function App() {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [typing, setTyping] = useState(false);
  const chatBoxRef = useRef(null);

  useEffect(() => {
    const chats = JSON.parse(localStorage.getItem('campusmate_chat_history') || '[]');
    setMessages(chats);
  }, []);

  useEffect(() => {
    localStorage.setItem('campusmate_chat_history', JSON.stringify(messages));
  }, [messages]);

  useEffect(() => {
    if (chatBoxRef.current) {
      chatBoxRef.current.scrollTop = chatBoxRef.current.scrollHeight;
    }
  }, [messages, typing]);

  const handleSend = async () => {
    if (!input.trim()) return;

    const userMessage = {
      type: 'user',
      message: input,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages(prev => [...prev, userMessage]);

    const userText = input;
    setInput('');
    setTyping(true);

    const aiResponse = await sendToGemini(userText);
    setTyping(false);

    setMessages(prev => [...prev, {
      type: 'ai',
      message: aiResponse,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }]);
  };

  const handleClearChat = () => {
    setMessages([]);
    localStorage.removeItem('campusmate_chat_history');
  };

  return (
    <div className="app-container">
      <h1>CampusMate AI 💬</h1>

      <div style={{ textAlign: 'center', marginBottom: '10px' }}>
        <button onClick={handleClearChat}>Clear Chat</button>
      </div>

      <div className="chat-box" ref={chatBoxRef}>
        {messages.map((msg, idx) => (
          <div key={idx} className={`chat-bubble ${msg.type}`}>
            <span>{msg.message}</span>
            <div className="timestamp">{msg.timestamp}</div>
          </div>
        ))}
        {typing && <div className="chat-bubble ai typing">🤖 CampusMate is thinking...</div>}
      </div>

      <div className="input-box">
        <input
          value={input}
          onChange={e => setInput(e.target.value)}
          onKeyDown={e => e.key === 'Enter' && handleSend()}
          placeholder="Ask your question here..."
        />
        <button onClick={handleSend}>Send</button>
      </div>
    </div>
  );
}

export default App;