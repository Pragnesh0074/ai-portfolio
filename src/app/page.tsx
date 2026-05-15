'use client';

import ThreeBackground from '@/components/ThreeBackground';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  BadgeCheck,
  Bot,
  Brain,
  CheckCircle2,
  Cpu,
  Database,
  ExternalLink,
  Mail,
  MessageCircle,
  Network,
  Phone,
  Rocket,
  Search,
  Shield,
  Sparkles,
  Workflow,
  Zap,
} from 'lucide-react';

const GithubIcon = ({ size = 20 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
);

const LinkedinIcon = ({ size = 20 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect width="4" height="12" x="2" y="9" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

const SKILLS_DATA = [
  {
    category: 'AI & Machine Learning',
    icon: <Brain size={24} />,
    tone: 'violet',
    items: ['Neural networks', 'Model training loops', 'Optimizers', 'Evaluation metrics', 'Supervised learning'],
  },
  {
    category: 'Generative AI',
    icon: <Sparkles size={24} />,
    tone: 'pink',
    items: ['LLM orchestration', 'Prompt systems', 'Structured outputs', 'Summarization', 'Hugging Face'],
  },
  {
    category: 'RAG Systems',
    icon: <Search size={24} />,
    tone: 'cyan',
    items: ['Vector search', 'Semantic chunking', 'Hybrid retrieval', 'Reranking', 'Context grounding'],
  },
  {
    category: 'AI Agents',
    icon: <Bot size={24} />,
    tone: 'green',
    items: ['ReAct patterns', 'Planning loops', 'Tool calling', 'Memory design', 'Multi-step reasoning'],
  },
  {
    category: 'System Design',
    icon: <Workflow size={24} />,
    tone: 'amber',
    items: ['AI architecture', 'Data flow design', 'Component contracts', 'RAG pipelines', 'API integration'],
  },
  {
    category: 'MLOps & Deployment',
    icon: <Cpu size={24} />,
    tone: 'blue',
    items: ['Docker', 'Cloud Run', 'Monitoring', 'Version control', 'Release hygiene'],
  },
];

const PROJECTS = [
  {
    title: 'Document QA System',
    type: 'RAG Architecture',
    description: 'An enterprise-ready retrieval system with semantic search, source-aware answers, and multi-format document ingestion.',
    tech: ['LangChain', 'OpenAI', 'ChromaDB'],
    icon: <Database size={24} />,
  },
  {
    title: 'Autonomous AI Agent',
    type: 'Agentic Workflow',
    description: 'A tool-using agent that breaks complex tasks into steps, reasons through state, and executes repeatable workflows.',
    tech: ['LangGraph', 'GPT-4o', 'Tavily'],
    icon: <Network size={24} />,
  },
  {
    title: 'Mail Automation Agent',
    type: 'AI Automation',
    description: 'A smart inbox assistant that classifies, summarizes, and drafts context-aware responses for faster operations.',
    tech: ['Python', 'n8n', 'LLMs'],
    icon: <Zap size={24} />,
  },
];

const ABOUT_POINTS = [
  'I work across the full product stack, from user-facing AI interfaces to backend APIs, retrieval pipelines, and deployment.',
  'My focus is building AI systems that are useful in real workflows: grounded answers, repeatable automation, clear UX, and measurable output quality.',
];

const SERVICES = [
  {
    title: 'Fullstack AI Apps',
    description: 'Production-ready web apps with AI chat, dashboards, APIs, auth-ready flows, and polished user experiences.',
    icon: <Cpu size={24} />,
  },
  {
    title: 'RAG Knowledge Systems',
    description: 'Document ingestion, chunking, vector search, reranking, and source-grounded answers for private knowledge.',
    icon: <Search size={24} />,
  },
  {
    title: 'AI Agents & Automation',
    description: 'Tool-using agents that plan, call APIs, process data, draft responses, and automate repetitive operations.',
    icon: <Bot size={24} />,
  },
  {
    title: 'AI Architecture',
    description: 'Clean system design for LLM workflows, model evaluation, prompt structure, and deployment-ready pipelines.',
    icon: <Workflow size={24} />,
  },
];

const TECH_STACK = [
  { group: 'Frontend', tools: ['Next.js', 'React', 'TypeScript', 'Framer Motion'] },
  { group: 'AI / LLM', tools: ['OpenAI', 'LangChain', 'LangGraph', 'Hugging Face'] },
  { group: 'Retrieval', tools: ['ChromaDB', 'FAISS', 'Vector Search', 'Reranking'] },
  { group: 'Backend', tools: ['Python', 'Node.js', 'REST APIs', 'n8n'] },
  { group: 'Deployment', tools: ['Docker', 'GCP Cloud Run', 'Monitoring', 'Git'] },
];

const PROCESS = [
  {
    title: 'Discover',
    description: 'Understand the workflow, users, data sources, and the decision the AI system needs to support.',
  },
  {
    title: 'Design',
    description: 'Map the app architecture, retrieval strategy, prompts, tools, evaluation path, and user experience.',
  },
  {
    title: 'Build',
    description: 'Implement the fullstack product, connect models and tools, and keep the interface fast and understandable.',
  },
  {
    title: 'Improve',
    description: 'Test outputs, reduce failure modes, tune retrieval, monitor quality, and prepare the system for real use.',
  },
];

export default function Home() {
  return (
    <main>
      <div className="site-atmosphere" aria-hidden="true">
        <span className="aurora aurora-one" />
        <span className="aurora aurora-two" />
        <span className="aurora aurora-three" />
      </div>

      <nav className="nav-container" aria-label="Primary navigation">
        <a href="#" className="brand-mark" aria-label="Pragnesh AI home">
          Pragnesh <span>AI</span>
        </a>
        <div className="nav-links">
          <a href="#about">About</a>
          <a href="#services">Services</a>
          <a href="#projects">Work</a>
          <a href="#contact">Contact</a>
        </div>
      </nav>

      <section className="hero-section">
        <ThreeBackground />

        <motion.div
          className="hero-content"
          initial={{ opacity: 0, y: 34 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="eyebrow">
            <BadgeCheck size={16} />
            Fullstack AI/ML Developer
          </div>
          <h1>Pragnesh Vagadiya</h1>
          <p className="hero-lede">
            I build generative AI products, RAG architectures, and autonomous agent workflows that turn messy information into useful decisions.
          </p>

          <div className="hero-actions">
            <a href="#projects" className="button button-primary">
              View work
              <ArrowRight size={18} />
            </a>
            <a href="#contact" className="button button-secondary">
              Let&apos;s talk
              <MessageCircle size={18} />
            </a>
          </div>
        </motion.div>
      </section>

      <section id="about" className="section-block about-section">
        <div className="about-grid">
          <div className="section-heading align-left">
            <div className="eyebrow">
              <Sparkles size={16} />
              About me
            </div>
            <h2>Fullstack builder for practical AI products</h2>
          </div>
          <div className="about-copy">
            {ABOUT_POINTS.map((point) => (
              <p key={point}>{point}</p>
            ))}
            <div className="about-proof">
              <span>LLM apps</span>
              <span>RAG systems</span>
              <span>AI agents</span>
            </div>
          </div>
        </div>
      </section>

      <section id="services" className="section-block">
        <div className="section-heading">
          <div className="eyebrow">
            <Rocket size={16} />
            Services
          </div>
          <h2>What I can build for you</h2>
          <p>
            From the first product idea to the deployed AI workflow, I can help design and ship the complete system.
          </p>
        </div>

        <div className="service-grid">
          {SERVICES.map((service, index) => (
            <motion.article
              key={service.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ delay: index * 0.06 }}
              className="service-card"
            >
              <div className="service-icon">{service.icon}</div>
              <h3>{service.title}</h3>
              <p>{service.description}</p>
            </motion.article>
          ))}
        </div>
      </section>

      <section id="skills" className="section-block">
        <div className="section-heading">
          <div className="eyebrow">
            <Shield size={16} />
            Technical stack
          </div>
          <h2>AI expertise with production shape</h2>
          <p>
            A practical mix of model thinking, retrieval design, agent orchestration, and deployment discipline.
          </p>
        </div>

        <div className="skill-grid">
          {SKILLS_DATA.map((skill, index) => (
            <motion.article
              key={skill.category}
              initial={{ opacity: 0, y: 26 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ delay: index * 0.06 }}
              className={`feature-card tone-${skill.tone}`}
            >
              <div className="card-icon">{skill.icon}</div>
              <h3>{skill.category}</h3>
              <div className="skill-list">
                {skill.items.map((item) => (
                  <div key={item} className="skill-item">
                    <CheckCircle2 size={16} />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </motion.article>
          ))}
        </div>
      </section>

      <section id="tech-stack" className="section-block tech-stack-section">
        <div className="section-heading align-left">
          <div className="eyebrow">
            <Database size={16} />
            Tech stack
          </div>
          <h2>Tools I use to ship AI systems</h2>
          <p>
            A focused stack for fullstack interfaces, LLM workflows, retrieval, automation, and deployment.
          </p>
        </div>

        <div className="stack-grid">
          {TECH_STACK.map((stack) => (
            <article key={stack.group} className="stack-card">
              <h3>{stack.group}</h3>
              <div>
                {stack.tools.map((tool) => (
                  <span key={tool}>{tool}</span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </section>

      <section id="process" className="section-block process-section">
        <div className="section-heading">
          <div className="eyebrow">
            <Workflow size={16} />
            Process
          </div>
          <h2>How I turn an AI idea into a working product</h2>
        </div>

        <div className="process-rail">
          {PROCESS.map((step, index) => (
            <article key={step.title} className="process-step">
              <span>{String(index + 1).padStart(2, '0')}</span>
              <h3>{step.title}</h3>
              <p>{step.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section id="projects" className="section-block projects-band">
        <div className="section-heading align-left">
          <div className="eyebrow">
            <Rocket size={16} />
            Featured work
          </div>
          <h2>Systems designed for real AI workflows</h2>
          <p>
            Focused projects that show retrieval, automation, and agentic reasoning in complete product flows.
          </p>
        </div>

        <div className="project-grid">
          {PROJECTS.map((project, index) => (
            <motion.article
              key={project.title}
              initial={{ opacity: 0, y: 26 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ delay: index * 0.08 }}
              className="project-card"
            >
              <div className="project-card-top">
                <div className="project-icon">{project.icon}</div>
                <span>{project.type}</span>
              </div>
              <h3>{project.title}</h3>
              <p>{project.description}</p>
              <div className="tag-row">
                {project.tech.map((tech) => (
                  <span key={tech}>{tech}</span>
                ))}
              </div>
              <a href="#contact" className="project-link">
                Discuss similar build
                <ExternalLink size={16} />
              </a>
            </motion.article>
          ))}
        </div>
      </section>

      <section id="contact" className="contact-section">
        <div className="contact-panel">
          <div className="contact-copy">
            <div className="eyebrow">
              <Mail size={16} />
              Contact
            </div>
            <h2>Let&apos;s build the AI system your workflow needs.</h2>
            <p>
              Share the idea, the messy process, or the product gap. I&apos;ll help shape it into a practical generative AI, RAG, or agent workflow.
            </p>

            <div className="contact-actions">
              <a href="mailto:PragneshVagadiya0074@gmail.com" className="button button-primary">
                <Mail size={18} />
                Email me
              </a>
              <a href="tel:+919624720074" className="button button-secondary">
                <Phone size={18} />
                +91 9624720074
              </a>
            </div>

            <div className="profile-links">
              <a href="https://github.com/Pragnesh0074" target="_blank" rel="noreferrer">
                <GithubIcon size={20} />
                GitHub
              </a>
              <a href="https://www.linkedin.com/in/pragneshvagadiya" target="_blank" rel="noreferrer">
                <LinkedinIcon size={20} />
                LinkedIn
              </a>
            </div>
          </div>
        </div>
      </section>

      <footer>
        <p>PRAGNESH VAGADIYA &copy; 2026 / FULLSTACK AI/ML DEVELOPER</p>
      </footer>
    </main>
  );
}
