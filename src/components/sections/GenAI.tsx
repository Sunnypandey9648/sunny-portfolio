import { type FC, type CSSProperties, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useInView } from '@/hooks/useInView';
import './GenAI.css';

interface GenAIConcept {
  id: string;
  title: string;
  icon: string;
  color: string;
  gradient: string;
  description: string;
  details: string;
  tools: string[];
  useCases: string[];
}

const genaiConcepts: GenAIConcept[] = [
  {
    id: 'llms',
    title: 'LLMs',
    icon: '🧠',
    color: '#8b5cf6',
    gradient: 'linear-gradient(135deg, #8b5cf6, #6366f1)',
    description: 'Large Language Models for intelligent text generation and understanding',
    details: 'Leveraging state-of-the-art language models like GPT-4, Gemini, Claude, and Llama for building conversational AI, code generation, content creation, and complex reasoning tasks.',
    tools: ['OpenAI GPT-4', 'Google Gemini', 'Meta Llama 3', 'Anthropic Claude', 'Mistral', 'Groq'],
    useCases: ['Conversational AI', 'Code Generation', 'Content Creation', 'Data Analysis'],
  },
  {
    id: 'rag',
    title: 'RAG',
    icon: '📚',
    color: '#00d4ff',
    gradient: 'linear-gradient(135deg, #00d4ff, #0ea5e9)',
    description: 'Retrieval-Augmented Generation for context-aware AI responses',
    details: 'Combining the power of LLMs with real-time knowledge retrieval from custom data sources. RAG enables AI to provide accurate, up-to-date answers grounded in your specific documents and databases.',
    tools: ['LangChain', 'LlamaIndex', 'Pinecone', 'ChromaDB', 'Weaviate', 'pgvector'],
    useCases: ['Document Q&A', 'Knowledge Base', 'Enterprise Search', 'Customer Support'],
  },
  {
    id: 'agents',
    title: 'AI Agents',
    icon: '🤖',
    color: '#10b981',
    gradient: 'linear-gradient(135deg, #10b981, #059669)',
    description: 'Autonomous AI agents that can plan, reason, and execute tasks',
    details: 'Building intelligent agents that can break down complex problems, use external tools, browse the web, write code, and execute multi-step workflows autonomously with human oversight.',
    tools: ['LangChain Agents', 'CrewAI', 'AutoGen', 'Vercel AI SDK', 'OpenAI Functions', 'Tool Calling'],
    useCases: ['Task Automation', 'Research Agents', 'Code Assistants', 'Workflow Orchestration'],
  },
  {
    id: 'prompt-engineering',
    title: 'Prompt Engineering',
    icon: '✨',
    color: '#f59e0b',
    gradient: 'linear-gradient(135deg, #f59e0b, #d97706)',
    description: 'Crafting optimal prompts for maximum AI performance',
    details: 'Mastering techniques like chain-of-thought, few-shot learning, system prompts, and structured outputs to unlock the full potential of LLMs and achieve consistent, high-quality results.',
    tools: ['Chain-of-Thought', 'Few-Shot Learning', 'System Prompts', 'ReAct Pattern', 'Self-Consistency', 'Tree of Thought'],
    useCases: ['Output Optimization', 'Instruction Design', 'Safety Guardrails', 'Format Control'],
  },
  {
    id: 'vector-databases',
    title: 'Vector Databases',
    icon: '🔮',
    color: '#ec4899',
    gradient: 'linear-gradient(135deg, #ec4899, #db2777)',
    description: 'High-dimensional vector storage for semantic search and similarity',
    details: 'Implementing vector databases for storing embeddings and performing lightning-fast similarity searches. Essential for RAG systems, recommendation engines, and semantic understanding.',
    tools: ['Pinecone', 'Weaviate', 'Qdrant', 'ChromaDB', 'pgvector', 'Milvus'],
    useCases: ['Semantic Search', 'Recommendations', 'Deduplication', 'Anomaly Detection'],
  },
  {
    id: 'mcp',
    title: 'MCP',
    icon: '🔗',
    color: '#6366f1',
    gradient: 'linear-gradient(135deg, #6366f1, #4f46e5)',
    description: 'Model Context Protocol for connecting LLMs to external tools and data',
    details: 'Implementing Anthropic\'s open protocol that standardizes how AI models connect to external data sources, APIs, and tools. Enables building composable, interoperable AI systems.',
    tools: ['MCP SDK', 'MCP Servers', 'Tool Integration', 'Claude Desktop', 'Cursor IDE', 'Custom Servers'],
    useCases: ['Tool Integration', 'Data Access', 'API Bridging', 'Plugin Systems'],
  },
  {
    id: 'fine-tuning',
    title: 'Fine-Tuning',
    icon: '🎯',
    color: '#f97316',
    gradient: 'linear-gradient(135deg, #f97316, #ea580c)',
    description: 'Custom model training for domain-specific AI applications',
    details: 'Fine-tuning open-source LLMs on custom datasets using techniques like LoRA, QLoRA, and RLHF to create specialized models that excel at specific tasks while being cost-efficient.',
    tools: ['Hugging Face', 'Unsloth', 'LoRA/QLoRA', 'PEFT', 'Axolotl', 'TRL'],
    useCases: ['Domain Adaptation', 'Style Transfer', 'Task Specialization', 'Cost Reduction'],
  },
  {
    id: 'llmops',
    title: 'LLMOps',
    icon: '📊',
    color: '#14b8a6',
    gradient: 'linear-gradient(135deg, #14b8a6, #0d9488)',
    description: 'Operations and observability for production AI systems',
    details: 'Managing the full lifecycle of LLM applications — from monitoring token usage and latency to evaluating output quality, managing prompts, and ensuring reliability at scale.',
    tools: ['LangSmith', 'Langfuse', 'Weights & Biases', 'Helicone', 'Phoenix', 'Prometheus'],
    useCases: ['Monitoring', 'Evaluation', 'Cost Tracking', 'A/B Testing'],
  },
];

const GenAI: FC = () => {
  const [headerRef, headerInView] = useInView();
  const [selectedConcept, setSelectedConcept] = useState<GenAIConcept | null>(null);

  return (
    <section className="section genai" id="genai">
      <div className="container">
        <div
          className={`genai__header ${headerInView ? 'animate-in' : ''}`}
          ref={headerRef as React.RefObject<HTMLDivElement>}
        >
          <p className="section-tag">// generative_ai</p>
          <h2 className="section-title">
            GenAI <span className="gradient-text">Concepts</span>
          </h2>
          <p className="section-subtitle">
            Building intelligent applications with cutting-edge AI technologies and frameworks.
          </p>
        </div>

        <div className="genai__neural-bg" aria-hidden="true">
          {Array.from({ length: 20 }).map((_, i) => (
            <div
              key={i}
              className="genai__particle"
              style={{
                '--particle-x': `${Math.random() * 100}%`,
                '--particle-y': `${Math.random() * 100}%`,
                '--particle-delay': `${Math.random() * 5}s`,
                '--particle-duration': `${3 + Math.random() * 4}s`,
              } as CSSProperties}
            />
          ))}
        </div>

        <div className="genai__grid">
          {genaiConcepts.map((concept, i) => (
            <motion.div
              key={concept.id}
              className="genai-card"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              whileHover={{ y: -8, scale: 1.02 }}
              onClick={() => setSelectedConcept(concept)}
              style={{
                '--card-color': concept.color,
                '--card-gradient': concept.gradient,
              } as CSSProperties}
            >
              <div className="genai-card__glow" />
              <div className="genai-card__icon-wrapper">
                <span className="genai-card__icon">{concept.icon}</span>
                <div className="genai-card__pulse" />
              </div>
              <h3 className="genai-card__title">{concept.title}</h3>
              <p className="genai-card__desc">{concept.description}</p>
              <div className="genai-card__tools">
                {concept.tools.slice(0, 3).map((tool) => (
                  <span key={tool} className="genai-card__tool">{tool}</span>
                ))}
                {concept.tools.length > 3 && (
                  <span className="genai-card__tool genai-card__tool--more">
                    +{concept.tools.length - 3}
                  </span>
                )}
              </div>
              <div className="genai-card__arrow">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              </div>
            </motion.div>
          ))}
        </div>

        <AnimatePresence>
          {selectedConcept && (
            <motion.div
              className="genai-modal__overlay"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedConcept(null)}
            >
              <motion.div
                className="genai-modal"
                initial={{ opacity: 0, scale: 0.9, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9, y: 20 }}
                onClick={(e) => e.stopPropagation()}
                style={{ '--card-color': selectedConcept.color } as CSSProperties}
              >
                <button
                  className="genai-modal__close"
                  onClick={() => setSelectedConcept(null)}
                  aria-label="Close"
                >
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M18 6L6 18M6 6l12 12" />
                  </svg>
                </button>

                <div className="genai-modal__header">
                  <span className="genai-modal__icon">{selectedConcept.icon}</span>
                  <h3 className="genai-modal__title">{selectedConcept.title}</h3>
                </div>

                <p className="genai-modal__details">{selectedConcept.details}</p>

                <div className="genai-modal__section">
                  <h4>Tools & Technologies</h4>
                  <div className="genai-modal__tags">
                    {selectedConcept.tools.map((tool) => (
                      <span key={tool} className="genai-modal__tag">{tool}</span>
                    ))}
                  </div>
                </div>

                <div className="genai-modal__section">
                  <h4>Use Cases</h4>
                  <div className="genai-modal__usecases">
                    {selectedConcept.useCases.map((uc) => (
                      <div key={uc} className="genai-modal__usecase">
                        <span className="genai-modal__usecase-dot" />
                        {uc}
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        <motion.div
          className="genai__cta"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          <div className="genai__cta-badge">
            <span className="genai__cta-pulse" />
            AI-Powered Portfolio
          </div>
          <p className="genai__cta-text">
            This portfolio features an AI-powered chatbot using <strong>LLM</strong>, <strong>RAG</strong>, and <strong>Prompt Engineering</strong> — try it out!
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default GenAI;
