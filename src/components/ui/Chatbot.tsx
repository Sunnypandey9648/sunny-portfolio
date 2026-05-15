import { useState, useRef, useEffect, type FC, type FormEvent } from 'react';
import './Chatbot.css';

interface Message {
  id: number;
  text: string;
  sender: 'bot' | 'user';
  timestamp: Date;
}

interface QA {
  keywords: string[];
  response: string;
}

const knowledgeBase: QA[] = [
  {
    keywords: ['hello', 'hi', 'hey', 'greetings', 'good morning', 'good evening'],
    response: "Hey there! 👋 I'm Sunny's portfolio assistant. Ask me anything about his skills, experience, projects, or certifications!",
  },
  {
    keywords: ['who', 'about', 'introduction', 'yourself', 'sunny'],
    response: "Sunny Pandey is a Team Lead @ NeoSOFT and Senior ASP.Net Core Developer with 5+ years of experience. He specializes in building dynamic front-end apps with Angular & React, robust back-end solutions with .NET Core, and manages cloud deployments on AWS & Azure.",
  },
  {
    keywords: ['skill', 'tech', 'stack', 'technology', 'programming', 'language'],
    response: "Sunny's tech stack includes:\n• **Frontend**: Angular, React.js, TypeScript, RxJS, Tailwind CSS\n• **Backend**: ASP.NET Core, Web API, Entity Framework, LINQ\n• **Cloud**: Azure, AWS, Docker, CI/CD\n• **Databases**: SQL Server, MongoDB\n• **AI Tools**: ChatGPT, GitHub Copilot, Claude AI",
  },
  {
    keywords: ['experience', 'work', 'job', 'career', 'company', 'neosoft', 'manupatra', 'bursys'],
    response: "Sunny has 5+ years of professional experience:\n• **NeoSOFT** (Apr 2024 – Present) — Team Lead / Senior Software Engineer\n• **Manupatra** (Feb 2023 – Apr 2024) — Senior Software Developer\n• **Bursys Infotech** (Apr 2021 – Feb 2023) — Software Engineer\n\nHe has delivered 20+ projects across SaaS, Healthcare, HR Tech, and Legal Tech domains.",
  },
  {
    keywords: ['project', 'portfolio', 'built', 'developed', 'mainspring', 'pms', 'rcm', 'hrms', 'manucontract', 'fieldequip'],
    response: "Key projects Sunny has delivered:\n• **Mainspring** — Multi-Tenant SaaS Platform (React, .NET Core, AWS)\n• **PMS** — Performance Management for IREDA (Angular, Azure AD)\n• **RCM System** — Healthcare Revenue Cycle Management\n• **HRMS** — HR Platform with payroll & recruitment\n• **Manucontract** — AI-powered Contract Management\n• **FieldEquip** — SaaS Field Service Management",
  },
  {
    keywords: ['education', 'degree', 'college', 'university', 'btech', 'b.tech'],
    response: "Sunny holds a **B.Tech in Computer Science & Engineering** from Dr. A.P.J. Abdul Kalam Technical University, Lucknow (2016–2020) with a **CGPA of 8.9/10**.",
  },
  {
    keywords: ['certificate', 'certification', 'course', 'coursera', 'udemy', 'license'],
    response: "Sunny has earned **16 professional certifications** including:\n• ASP.NET Specialization (Board Infinity)\n• Data Structures & Algorithms (UC San Diego)\n• Front-End Developer Certificate (Meta)\n• Angular Complete Guide (Udemy)\n• UX Design (Google)\n• AI for Everyone (DeepLearning.AI)\n...and many more from Coursera, Udemy & Google!",
  },
  {
    keywords: ['contact', 'email', 'reach', 'hire', 'connect', 'phone'],
    response: "You can reach Sunny at:\n• **Email**: sunnypandey2017@gmail.com\n• **Phone**: +91-9648842336\n• **LinkedIn**: linkedin.com/in/sunny-pandey-36b632148\n• **GitHub**: github.com/sunnypandey\n• **Location**: Noida, Uttar Pradesh, India",
  },
  {
    keywords: ['resume', 'cv', 'download'],
    response: "You can download Sunny's resume by clicking the **Resume** button in the navigation bar, or use the direct link on the hero section. It's available as a PDF!",
  },
  {
    keywords: ['angular', 'react', 'frontend', 'front-end'],
    response: "Sunny is an expert in both **Angular** and **React.js**! He has:\n• Led Angular 11 → 15 migration at Manupatra\n• Built React-based SaaS platforms at NeoSOFT\n• Experience with RxJS, state management, lazy loading, and code splitting\n• Meta's Front-End Developer Professional Certificate",
  },
  {
    keywords: ['dotnet', '.net', 'asp.net', 'backend', 'back-end', 'api', 'csharp', 'c#'],
    response: "Sunny is a **.NET Core specialist** with deep expertise in:\n• ASP.NET Core Web API & MVC\n• Entity Framework Core & LINQ\n• RESTful API architecture\n• Microservices design patterns\n• SignalR for real-time features\n• He has a Coursera ASP.NET Specialization certification!",
  },
  {
    keywords: ['cloud', 'azure', 'aws', 'devops', 'docker', 'ci/cd', 'deploy'],
    response: "Sunny's Cloud & DevOps skills include:\n• **Microsoft Azure** & Azure DevOps\n• **AWS** (S3, EC2 fundamentals)\n• **Docker** containerization\n• CI/CD pipeline implementation with GitHub Actions\n• IIS Server configuration & production deployments\n• Zero-downtime release strategies",
  },
  {
    keywords: ['award', 'honor', 'achievement', 'hackathon', 'competition'],
    response: "Sunny's achievements include:\n• Hackathon & Blind Coding at BITS Pilani APOGEE\n• 1st Position — Blockchain Presentation at IILM IGNITE\n• 1st Position — Long Jump at IILM Sports Fest\n• 3rd Rank — Dr. Abdul Kalam Zonal Fest (G.L. Bajaj)\n• National Conference on Emerging Trends in Electronics & IT",
  },
  {
    keywords: ['ai', 'artificial intelligence', 'openai', 'machine learning', 'ml'],
    response: "Sunny explores **OpenAI-based solutions** to build intelligent applications. He holds certifications in:\n• AI for Everyone (DeepLearning.AI)\n• Getting Started with AWS Machine Learning\nHe also uses AI productivity tools like ChatGPT, GitHub Copilot, and Claude AI in daily development.",
  },
  {
    keywords: ['available', 'hire', 'freelance', 'opportunity', 'open'],
    response: "Yes! Sunny is **open to new opportunities**. He's available for full-time roles, freelance projects, and consulting. Feel free to reach out via email at sunnypandey2017@gmail.com or through the Contact section! 🚀",
  },
  {
    keywords: ['thank', 'thanks', 'bye', 'goodbye'],
    response: "You're welcome! 😊 Feel free to come back anytime. You can also reach Sunny directly via the Contact section. Have a great day!",
  },
];

const SUGGESTIONS = [
  "Who is Sunny?",
  "What are his skills?",
  "Work experience?",
  "Projects built?",
  "Certifications?",
  "How to contact?",
];

function findResponse(input: string): string {
  const lower = input.toLowerCase();
  let bestMatch: QA | null = null;
  let bestScore = 0;

  for (const qa of knowledgeBase) {
    let score = 0;
    for (const kw of qa.keywords) {
      if (lower.includes(kw)) score++;
    }
    if (score > bestScore) {
      bestScore = score;
      bestMatch = qa;
    }
  }

  if (bestMatch && bestScore > 0) return bestMatch.response;

  return "I'm not sure about that, but you can ask me about Sunny's **skills**, **experience**, **projects**, **certifications**, **education**, or **contact info**! 😊";
}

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
      text: "Hi! 👋 I'm Sunny's portfolio assistant. Ask me anything about his skills, experience, projects, or certifications!",
      sender: 'bot',
      timestamp: new Date(),
    },
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  useEffect(() => {
    if (isOpen) inputRef.current?.focus();
  }, [isOpen]);

  const sendMessage = (text: string) => {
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

    const delay = 600 + Math.random() * 800;
    setTimeout(() => {
      const response = findResponse(text);
      const botMsg: Message = {
        id: Date.now() + 1,
        text: response,
        sender: 'bot',
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, botMsg]);
      setIsTyping(false);
    }, delay);
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    sendMessage(input);
  };

  const handleSuggestion = (s: string) => {
    sendMessage(s);
  };

  const clearChat = () => {
    setMessages([
      {
        id: Date.now(),
        text: "Chat cleared! 👋 Ask me anything about Sunny's skills, experience, projects, or certifications!",
        sender: 'bot',
        timestamp: new Date(),
      },
    ]);
  };

  return (
    <>
      {/* Floating toggle button */}
      <button
        className={`chatbot-toggle ${isOpen ? 'chatbot-toggle--open' : ''}`}
        onClick={() => setIsOpen(!isOpen)}
        aria-label="Toggle chatbot"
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

      {/* Chat window */}
      <div className={`chatbot ${isOpen ? 'chatbot--open' : ''}`}>
        <div className="chatbot__header">
          <div className="chatbot__header-avatar">
            <img src="/sunny-pandey.png" alt="Sunny" />
            <span className="chatbot__header-online" />
          </div>
          <div className="chatbot__header-info">
            <div className="chatbot__header-name">Sunny's Assistant</div>
            <div className="chatbot__header-status">Online • Ask me anything</div>
          </div>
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

        <div className="chatbot__messages">
          {messages.map((msg) => (
            <div key={msg.id} className={`chatbot__msg chatbot__msg--${msg.sender}`}>
              {msg.sender === 'bot' && (
                <div className="chatbot__msg-avatar">
                  <img src="/sunny-pandey.png" alt="" />
                </div>
              )}
              <div className="chatbot__msg-bubble">
                <div dangerouslySetInnerHTML={{ __html: formatMessage(msg.text) }} />
                <span className="chatbot__msg-time">
                  {msg.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                </span>
              </div>
            </div>
          ))}

          {isTyping && (
            <div className="chatbot__msg chatbot__msg--bot">
              <div className="chatbot__msg-avatar">
                <img src="/sunny-pandey.png" alt="" />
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
            placeholder="Type a message..."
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
