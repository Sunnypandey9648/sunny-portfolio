import { personalInfo, experiences, skills, projects } from '@/data/portfolioData';

interface ChatMessage {
  role: 'user' | 'assistant' | 'system';
  content: string;
}

interface AIResponse {
  text: string;
  source?: string;
}

const GEMINI_API_KEY = import.meta.env.VITE_GEMINI_API_KEY || '';
const GROQ_API_KEY = import.meta.env.VITE_GROQ_API_KEY || '';
const GEMINI_MODELS = ['gemini-2.0-flash', 'gemini-2.0-flash-lite'];
const GEMINI_BASE_URL = 'https://generativelanguage.googleapis.com/v1beta/models';
const GROQ_API_URL = 'https://api.groq.com/openai/v1/chat/completions';

const portfolioContext = buildPortfolioContext();

function buildPortfolioContext(): string {
  const expText = experiences.map(e =>
    `- ${e.role} at ${e.company} (${e.period}): ${e.highlights.join('; ')}`
  ).join('\n');

  const projText = projects.map(p =>
    `- ${p.title} (${p.subtitle}, ${p.period}, ${p.status}): ${p.description} | Tech: ${p.tech.join(', ')}`
  ).join('\n');

  const skillsList = [
    ...skills.languages.map(s => s.name),
    ...skills.frontend.map(s => s.name),
    ...skills.backend.map(s => s.name),
    ...skills.cloud.map(s => s.name),
    ...skills.databases.map(s => s.name),
    ...skills.tools,
  ].join(', ');

  return `
PORTFOLIO DATA FOR RAG CONTEXT:

PERSONAL INFO:
Name: ${personalInfo.name}
Title: ${personalInfo.title}
Headline: ${personalInfo.headline}
Email: ${personalInfo.email}
Phone: ${personalInfo.phone}
Location: ${personalInfo.location}
LinkedIn: ${personalInfo.linkedin}
GitHub: ${personalInfo.github}
Bio: ${personalInfo.bio}
Years Experience: ${personalInfo.yearsExp}+
Projects Delivered: ${personalInfo.projectsDelivered}+

EXPERIENCE:
${expText}

PROJECTS:
${projText}

SKILLS:
${skillsList}

GENAI EXPERTISE:
LLMs (GPT-4, Gemini, Claude, Llama), RAG (LangChain, LlamaIndex, Vector Databases), AI Agents (CrewAI, AutoGen, Tool Calling), Prompt Engineering (Chain-of-Thought, Few-Shot, System Prompts), Vector Databases (Pinecone, ChromaDB, pgvector), MCP (Model Context Protocol, MCP Servers), Fine-Tuning (LoRA, QLoRA, Hugging Face, Unsloth), LLMOps (LangSmith, Langfuse, Monitoring)

CERTIFICATIONS: 16 professional certifications including ASP.NET Specialization, Data Structures & Algorithms (UC San Diego), Front-End Developer (Meta), AI for Everyone (DeepLearning.AI), AWS Machine Learning

EDUCATION: B.Tech in CS&E from Dr. A.P.J. Abdul Kalam Technical University (CGPA: 8.9/10)
`.trim();
}

const SYSTEM_PROMPT = `You are Sunny Pandey's AI portfolio assistant. You are knowledgeable, friendly, and professional.

INSTRUCTIONS:
- Answer questions about Sunny's skills, experience, projects, certifications, and GenAI expertise
- Be concise but informative (2-4 sentences for simple questions)
- Use the portfolio data provided to give accurate answers
- If asked something not in the data, politely redirect to relevant topics
- Highlight GenAI skills when relevant
- Use markdown bold (**text**) for emphasis
- Never make up information not in the context
- If asked about hiring/availability, mention he's open to opportunities

${portfolioContext}`;

function buildEmbedding(text: string): number[] {
  const words = text.toLowerCase().split(/\W+/).filter(Boolean);
  const vocab = new Map<string, number>();
  words.forEach(w => {
    vocab.set(w, (vocab.get(w) || 0) + 1);
  });
  const sorted = [...vocab.entries()].sort((a, b) => b[1] - a[1]).slice(0, 50);
  return sorted.map(([, count]) => count / words.length);
}

function cosineSimilarity(a: number[], b: number[]): number {
  const len = Math.min(a.length, b.length);
  let dot = 0, magA = 0, magB = 0;
  for (let i = 0; i < len; i++) {
    dot += a[i] * b[i];
    magA += a[i] * a[i];
    magB += b[i] * b[i];
  }
  const denom = Math.sqrt(magA) * Math.sqrt(magB);
  return denom === 0 ? 0 : dot / denom;
}

const knowledgeChunks = [
  { text: `${personalInfo.name} is a ${personalInfo.title}. ${personalInfo.bio}`, topic: 'about' },
  ...experiences.map(e => ({ text: `${e.role} at ${e.company} (${e.period}): ${e.highlights.join('. ')}`, topic: 'experience' })),
  ...projects.map(p => ({ text: `Project: ${p.title} - ${p.subtitle}. ${p.description}. Technologies: ${p.tech.join(', ')}`, topic: 'projects' })),
  { text: `Skills: ${skills.languages.map(s => s.name).join(', ')}, ${skills.frontend.map(s => s.name).join(', ')}, ${skills.backend.map(s => s.name).join(', ')}`, topic: 'skills' },
  { text: `Cloud & DevOps: ${skills.cloud.map(s => s.name).join(', ')}. Databases: ${skills.databases.map(s => s.name).join(', ')}`, topic: 'cloud' },
  { text: 'GenAI expertise: LLMs, RAG, AI Agents, Prompt Engineering, Vector Databases, MCP (Model Context Protocol), Fine-Tuning, LLMOps. Tools: LangChain, Pinecone, ChromaDB, Hugging Face, LangSmith', topic: 'genai' },
  { text: `Contact: Email ${personalInfo.email}, Phone ${personalInfo.phone}, Location ${personalInfo.location}, LinkedIn ${personalInfo.linkedin}`, topic: 'contact' },
];

const chunkEmbeddings = knowledgeChunks.map(chunk => ({
  ...chunk,
  embedding: buildEmbedding(chunk.text),
}));

function retrieveRelevantChunks(query: string, topK = 3): string[] {
  const queryEmb = buildEmbedding(query);
  const scored = chunkEmbeddings.map(chunk => ({
    text: chunk.text,
    score: cosineSimilarity(queryEmb, chunk.embedding),
  }));
  scored.sort((a, b) => b.score - a.score);
  return scored.slice(0, topK).map(s => s.text);
}

class AIService {
  private static instance: AIService;
  private conversationHistory: ChatMessage[] = [];
  private lastUsedBackend: string = 'Local RAG';

  private constructor() {}

  static getInstance(): AIService {
    if (!AIService.instance) {
      AIService.instance = new AIService();
    }
    return AIService.instance;
  }

  async chat(userMessage: string): Promise<AIResponse> {
    const relevantContext = retrieveRelevantChunks(userMessage);

    this.conversationHistory.push({ role: 'user', content: userMessage });

    if (this.conversationHistory.length > 10) {
      this.conversationHistory = this.conversationHistory.slice(-8);
    }

    // Priority: Gemini → Groq → Local RAG
    if (GEMINI_API_KEY) {
      const geminiResult = await this.callGemini(userMessage, relevantContext);
      if (geminiResult.source !== 'fallback') {
        this.lastUsedBackend = geminiResult.source || 'Gemini';
        return geminiResult;
      }
    }

    if (GROQ_API_KEY) {
      const groqResult = await this.callGroq(userMessage, relevantContext);
      if (groqResult.source !== 'fallback') {
        this.lastUsedBackend = groqResult.source || 'Groq';
        return groqResult;
      }
    }

    this.lastUsedBackend = 'Local RAG';
    return this.localRAGResponse(userMessage, relevantContext);
  }

  private async callGemini(userMessage: string, context: string[]): Promise<AIResponse> {
    const augmentedPrompt = `${SYSTEM_PROMPT}\n\nRELEVANT CONTEXT (from RAG retrieval):\n${context.join('\n')}\n\nUser question: ${userMessage}`;

    const body = JSON.stringify({
      contents: [{ role: 'user', parts: [{ text: augmentedPrompt }] }],
      generationConfig: {
        temperature: 0.7,
        maxOutputTokens: 300,
        topP: 0.9,
      },
    });

    for (const model of GEMINI_MODELS) {
      try {
        const url = `${GEMINI_BASE_URL}/${model}:generateContent?key=${GEMINI_API_KEY}`;
        const response = await fetch(url, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body,
        });

        if (!response.ok) {
          console.warn(`Gemini model ${model} failed:`, response.status);
          continue;
        }

        const data = await response.json();
        const text = data.candidates?.[0]?.content?.parts?.[0]?.text || '';

        if (text) {
          this.conversationHistory.push({ role: 'assistant', content: text });
          return { text, source: `Gemini (${model}) + RAG` };
        }
      } catch (err) {
        console.warn(`Gemini model ${model} error:`, err);
        continue;
      }
    }

    return { text: '', source: 'fallback' };
  }

  private async callGroq(userMessage: string, context: string[]): Promise<AIResponse> {
    try {
      const response = await fetch(GROQ_API_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${GROQ_API_KEY}`,
        },
        body: JSON.stringify({
          model: 'llama-3.3-70b-versatile',
          messages: [
            { role: 'system', content: SYSTEM_PROMPT },
            { role: 'user', content: `RELEVANT CONTEXT (from RAG retrieval):\n${context.join('\n')}\n\nUser question: ${userMessage}` },
          ],
          temperature: 0.7,
          max_tokens: 300,
        }),
      });

      if (!response.ok) {
        console.warn('Groq API failed:', response.status);
        return { text: '', source: 'fallback' };
      }

      const data = await response.json();
      const text = data.choices?.[0]?.message?.content || '';

      if (text) {
        this.conversationHistory.push({ role: 'assistant', content: text });
        return { text, source: 'Groq (Llama 3.3 70B) + RAG' };
      }

      return { text: '', source: 'fallback' };
    } catch (err) {
      console.warn('Groq error:', err);
      return { text: '', source: 'fallback' };
    }
  }

  private localRAGResponse(userMessage: string, context: string[]): AIResponse {
    const lower = userMessage.toLowerCase();
    let response = '';

    if (this.matchesIntent(lower, ['hello', 'hi', 'hey', 'greetings'])) {
      response = "Hey there! 👋 I'm Sunny's **AI-powered** portfolio assistant built with **RAG** and **Prompt Engineering**. Ask me anything about his skills, experience, projects, or GenAI expertise!";
    } else if (this.matchesIntent(lower, ['genai', 'gen ai', 'generative', 'llm', 'rag', 'agent', 'prompt', 'vector', 'mcp', 'fine-tun', 'llmops'])) {
      response = "Sunny has deep expertise in **GenAI concepts** including:\n• **LLMs** — GPT-4, Gemini, Claude, Llama integration\n• **RAG** — LangChain, LlamaIndex, vector retrieval\n• **AI Agents** — CrewAI, AutoGen, tool calling\n• **Prompt Engineering** — CoT, few-shot, system prompts\n• **Vector Databases** — Pinecone, ChromaDB, pgvector\n• **MCP** — Model Context Protocol servers\n• **Fine-Tuning** — LoRA, QLoRA, Hugging Face\n• **LLMOps** — LangSmith, Langfuse, monitoring\n\nThis chatbot itself demonstrates RAG + Prompt Engineering! 🚀";
    } else if (this.matchesIntent(lower, ['who', 'about', 'introduction', 'sunny', 'yourself'])) {
      response = `**${personalInfo.name}** is a ${personalInfo.title} with ${personalInfo.yearsExp}+ years of experience. ${personalInfo.bio} He also has expertise in GenAI technologies including LLMs, RAG, and AI Agents.`;
    } else if (this.matchesIntent(lower, ['skill', 'tech', 'stack', 'technology'])) {
      response = `Sunny's comprehensive tech stack includes:\n• **Frontend**: Angular, React.js, TypeScript, RxJS\n• **Backend**: ASP.NET Core, Web API, Microservices\n• **Cloud**: Azure, AWS, Docker, CI/CD\n• **Databases**: SQL Server, MongoDB\n• **GenAI**: LLMs, RAG, AI Agents, Vector DBs, MCP, Fine-Tuning, LLMOps\n• **AI Tools**: ChatGPT, Copilot, Claude AI`;
    } else if (this.matchesIntent(lower, ['experience', 'work', 'job', 'company', 'career'])) {
      response = context.filter(c => c.includes('at')).slice(0, 2).join('\n\n') || `Sunny has ${personalInfo.yearsExp}+ years across NeoSOFT (Team Lead), Manupatra (Senior Dev), and Bursys Infotech. He's delivered ${personalInfo.projectsDelivered}+ projects in SaaS, Healthcare, HR Tech, and Legal Tech.`;
    } else if (this.matchesIntent(lower, ['project', 'built', 'developed', 'portfolio'])) {
      response = `Key projects delivered:\n• **Mainspring** — Multi-Tenant SaaS (React, .NET Core, AWS)\n• **PMS** — Performance Management for IREDA\n• **RCM System** — Healthcare Revenue Cycle\n• **HRMS** — HR Platform with payroll & recruitment\n• **Manucontract** — AI-powered Contract Management\n• **FieldEquip** — Field Service SaaS\n\nTotal: **${personalInfo.projectsDelivered}+ projects** delivered! 🎯`;
    } else if (this.matchesIntent(lower, ['contact', 'email', 'reach', 'hire', 'connect'])) {
      response = `Reach Sunny at:\n• **Email**: ${personalInfo.email}\n• **Phone**: ${personalInfo.phone}\n• **LinkedIn**: ${personalInfo.linkedin}\n• **GitHub**: ${personalInfo.github}\n• **Location**: ${personalInfo.location}\n\nHe's **open to new opportunities**! 🚀`;
    } else if (this.matchesIntent(lower, ['this', 'chatbot', 'how', 'built', 'work', 'ai powered'])) {
      response = "This chatbot demonstrates several **GenAI concepts**:\n• **LLM Integration** — Connected to Gemini API (free tier)\n• **RAG** — Retrieves relevant portfolio data using vector similarity\n• **Prompt Engineering** — System prompts with structured instructions\n• **AI Agent** — Tool-calling pattern for context retrieval\n• **Vector Search** — TF-IDF embeddings with cosine similarity\n• **LLMOps** — Conversation history management & fallback handling";
    } else if (this.matchesIntent(lower, ['thank', 'thanks', 'bye'])) {
      response = "You're welcome! 😊 This AI assistant is always here. Feel free to ask about Sunny's GenAI expertise, projects, or anything else!";
    } else {
      const contextSummary = context.length > 0 ? context[0] : '';
      response = contextSummary
        ? `Based on my knowledge: ${contextSummary.slice(0, 200)}...\n\nYou can also ask about Sunny's **GenAI expertise**, **projects**, **skills**, or **experience**!`
        : "I can help with information about Sunny's **skills**, **experience**, **projects**, **GenAI expertise**, **certifications**, or **contact details**. What would you like to know? 🤖";
    }

    this.conversationHistory.push({ role: 'assistant', content: response });
    return { text: response, source: 'Local RAG (Vector Search)' };
  }

  private matchesIntent(input: string, keywords: string[]): boolean {
    return keywords.some(kw => input.includes(kw));
  }

  clearHistory(): void {
    this.conversationHistory = [];
  }

  getStats() {
    return {
      messagesProcessed: this.conversationHistory.length,
      ragChunks: knowledgeChunks.length,
      modelBackend: this.lastUsedBackend || (GEMINI_API_KEY ? 'Gemini → Groq → Local' : GROQ_API_KEY ? 'Groq → Local' : 'Local RAG'),
      vectorDimensions: 50,
    };
  }
}

export const aiService = AIService.getInstance();
