export const projects = [
  {
    title: 'Agent Hub',
    description: 'RAG-based discovery system for reusing existing agents across teams. 97% accuracy across 3 LLM models on 48K data points.',
    tags: ['RAG', 'Vector Search', 'Python', 'LLM', 'Gemini', 'Llama3'],
    link: '#',
    image: '/projects/agent_hub.webp',
  },
  {
    title: 'Monet AI — AI-Assisted Bug Reporting',
    description: 'TypeScript microservice (Hono + Vercel AI SDK) routing inference through SAP AI Core via LiteLLM. Cuts keyword selection from 47+ to 3–5 AI suggestions. MLflow tracks prompt and model experiments with evaluation metrics across versions.',
    tags: ['TypeScript', 'Hono', 'SAP AI Core', 'LiteLLM', 'MLflow', 'MCP', 'SAP UI5'],
    link: '#',
    image: '/projects/monet_ai.webp',
  },
  {
    title: 'Multi-Agent UI Test Automation',
    description: 'Hierarchical 7-agent system automating end-to-end UI testing for SAP Fiori/UI5 with LLMs and Playwright. Reduced testing time by 65%.',
    tags: ['Multi-Agent', 'Playwright', 'LLM', 'GPT-4o'],
    link: '#',
    image: '/projects/multi_agent_ui_test.webp',
  },
  {
    title: 'Automated Secret Rotation',
    description: 'Automated credential rotation across external APIs, container registries, and app secrets — 12× rotation frequency across 5 production systems.',
    tags: ['DevOps', 'Security', 'Automation', 'Vault'],
    link: '#',
    image: '/projects/secret-rotation.webp',
  },
  {
    title: 'Domain Knowledge Injection',
    description: 'Human-in-the-loop pipeline where an LLM queries experts for missing domain knowledge, reused via vector search on SAP HANA. +40% task success.',
    tags: ['HITL', 'RAG', 'SAP HANA', 'Vector Search'],
    link: '#',
    image: '/projects/domain_knowledge.webp',
  },
]
