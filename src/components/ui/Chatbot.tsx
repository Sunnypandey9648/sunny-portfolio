import { useState, useRef, useEffect, type FC, type FormEvent } from 'react';
import { aiService } from '@/services/ai.service';
import './Chatbot.css';

interface Message {
  id: number;
  text: string;
  sender: 'bot' | 'user';
  timestamp: Date;
  source?: string;
}

const SUGGESTIONS = [
  "What GenAI skills does Sunny have?",
  "Tell me about his projects",
  "How is this chatbot built?",
  "What's his tech stack?",
  "Work experience?",
  "How to contact?",
];

function formatMessage(text: string): string {
  return text
    .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
    .replace(/\n/g, '<br/>');
}

const Chatbot: FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 0,
      text: "Hi! 👋 I'm Sunny's **AI-powered** portfolio assistant, built with **RAG**, **LLM integration**, and **Prompt Engineering**. Ask me anything about his skills, experience, projects, or GenAI expertise!",
      sender: 'bot',
      timestamp: new Date(),
      source: 'System',
    },
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [showStats, setShowStats] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  useEffect(() => {
    if (isOpen) inputRef.current?.focus();
  }, [isOpen]);

  const sendMessage = async (text: string) => {
    if (!text.trim()) return;

    const userMsg: Message = {
      id: Date.now(),
      text: text.trim(),
      sender: 'user',
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMsg]);
    setInput('');
    setIsTyping(true);

    try {
      const response = await aiService.chat(text);
      const botMsg: Message = {
        id: Date.now() + 1,
        text: response.text,
        sender: 'bot',
        timestamp: new Date(),
        source: response.source,
      };
      setMessages((prev) => [...prev, botMsg]);
    } catch {
      const errorMsg: Message = {
        id: Date.now() + 1,
        text: "Sorry, I encountered an error. Please try again! You can ask about Sunny's **skills**, **projects**, or **GenAI expertise**.",
        sender: 'bot',
        timestamp: new Date(),
        source: 'Error Handler',
      };
      setMessages((prev) => [...prev, errorMsg]);
    } finally {
      setIsTyping(false);
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    sendMessage(input);
  };

  const handleSuggestion = (s: string) => {
    sendMessage(s);
  };

  const clearChat = () => {
    aiService.clearHistory();
    setMessages([
      {
        id: Date.now(),
        text: "Chat cleared! 👋 I'm ready for new questions. Ask me about Sunny's **GenAI expertise**, **projects**, or **skills**!",
        sender: 'bot',
        timestamp: new Date(),
        source: 'System',
      },
    ]);
  };

  const stats = aiService.getStats();

  return (
    <>
      <button
        className={`chatbot-toggle ${isOpen ? 'chatbot-toggle--open' : ''}`}
        onClick={() => setIsOpen(!isOpen)}
        aria-label="Toggle AI chatbot"
      >
        {isOpen ? (
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <line x1="18" y1="6" x2="6" y2="18" />
            <line x1="6" y1="6" x2="18" y2="18" />
          </svg>
        ) : (
          <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z" />
          </svg>
        )}
        {!isOpen && <span className="chatbot-toggle__pulse" />}
      </button>

      <div className={`chatbot ${isOpen ? 'chatbot--open' : ''}`}>
        <div className="chatbot__header">
          <div className="chatbot__header-avatar">
            <div className="chatbot__header-ai-icon">🤖</div>
            <span className="chatbot__header-online" />
          </div>
          <div className="chatbot__header-info">
            <div className="chatbot__header-name">AI Assistant</div>
            <div className="chatbot__header-status">
              Powered by RAG + LLM • {stats.modelBackend}
            </div>
          </div>
          <button
            className="chatbot__header-btn"
            onClick={() => setShowStats(!showStats)}
            aria-label="AI Stats"
            title="AI Stats"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M18 20V10M12 20V4M6 20v-6" />
            </svg>
          </button>
          <button className="chatbot__header-btn" onClick={clearChat} aria-label="Clear chat" title="Clear chat">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="3 6 5 6 21 6" />
              <path d="M19 6v14a2 2 0 01-2 2H7a2 2 0 01-2-2V6m3 0V4a2 2 0 012-2h4a2 2 0 012 2v2" />
            </svg>
          </button>
          <button className="chatbot__header-btn" onClick={() => setIsOpen(false)} aria-label="Close chat" title="Close">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
        </div>

        {showStats && (
          <div className="chatbot__stats">
            <div className="chatbot__stat">
              <span className="chatbot__stat-label">Model</span>
              <span className="chatbot__stat-value">{stats.modelBackend}</span>
            </div>
            <div className="chatbot__stat">
              <span className="chatbot__stat-label">RAG Chunks</span>
              <span className="chatbot__stat-value">{stats.ragChunks}</span>
            </div>
            <div className="chatbot__stat">
              <span className="chatbot__stat-label">Messages</span>
              <span className="chatbot__stat-value">{stats.messagesProcessed}</span>
            </div>
            <div className="chatbot__stat">
              <span className="chatbot__stat-label">Vector Dims</span>
              <span className="chatbot__stat-value">{stats.vectorDimensions}</span>
            </div>
          </div>
        )}

        <div className="chatbot__messages">
          {messages.map((msg) => (
            <div key={msg.id} className={`chatbot__msg chatbot__msg--${msg.sender}`}>
              {msg.sender === 'bot' && (
                <div className="chatbot__msg-avatar">
                  <span>🤖</span>
                </div>
              )}
              <div className="chatbot__msg-bubble">
                <div dangerouslySetInnerHTML={{ __html: formatMessage(msg.text) }} />
                <div className="chatbot__msg-meta">
                  <span className="chatbot__msg-time">
                    {msg.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </span>
                  {msg.source && msg.sender === 'bot' && (
                    <span className="chatbot__msg-source">{msg.source}</span>
                  )}
                </div>
              </div>
            </div>
          ))}

          {isTyping && (
            <div className="chatbot__msg chatbot__msg--bot">
              <div className="chatbot__msg-avatar">
                <span>🤖</span>
              </div>
              <div className="chatbot__msg-bubble chatbot__typing">
                <span /><span /><span />
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        {messages.length <= 1 && (
          <div className="chatbot__suggestions">
            {SUGGESTIONS.map((s) => (
              <button key={s} className="chatbot__suggestion" onClick={() => handleSuggestion(s)}>
                {s}
              </button>
            ))}
          </div>
        )}

        <form className="chatbot__input-area" onSubmit={handleSubmit}>
          <input
            ref={inputRef}
            type="text"
            className="chatbot__input"
            placeholder="Ask about GenAI, skills, projects..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
          />
          <button type="submit" className="chatbot__send" disabled={!input.trim()} aria-label="Send message">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <line x1="22" y1="2" x2="11" y2="13" />
              <polygon points="22 2 15 22 11 13 2 9 22 2" />
            </svg>
          </button>
        </form>
      </div>
    </>
  );
};

export default Chatbot;
