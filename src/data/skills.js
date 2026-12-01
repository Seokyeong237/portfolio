export const skills = [
  { category: 'AI / LLM', items: ['LangChain', 'OpenAI API', 'Anthropic SDK', 'RAG', 'Vector Embeddings', 'Multi-Agent Systems', 'SAP AI Core', 'LiteLLM', 'MLflow', 'MCP'] },
  { category: 'Languages', items: ['Python', 'Java', 'TypeScript', 'Go'] },
  { category: 'Frameworks', items: ['React', 'Next.js', 'SAPUI5', 'Hono', 'Spring Boot', 'Flask'] },
  { category: 'Databases', items: ['MySQL', 'SAP HANA', 'PostgreSQL', 'MongoDB'] },
  { category: 'Cloud & DevOps', items: ['Kubernetes', 'Docker', 'Helm', 'ArgoCD', 'Vault', 'AWS', 'SAP BTP', 'GitHub Actions', 'JFrog Artifactory'] },
]

// Hovering a skill highlights the skills it connects to (+ itself).
export const connections = {
  // AI / LLM
  'LangChain': ['Python', 'TypeScript', 'OpenAI API', 'Anthropic SDK', 'RAG', 'MCP'],
  'OpenAI API': ['Python', 'TypeScript', 'LangChain', 'LiteLLM', 'Vector Embeddings'],
  'Anthropic SDK': ['Python', 'TypeScript', 'LangChain', 'MCP'],
  'RAG': ['LangChain', 'Vector Embeddings', 'PostgreSQL', 'SAP HANA'],
  'Vector Embeddings': ['RAG', 'OpenAI API', 'PostgreSQL', 'SAP HANA'],
  'Multi-Agent Systems': ['Python', 'LangChain', 'MCP', 'MLflow'],
  'SAP AI Core': ['SAP BTP', 'LiteLLM', 'Python'],
  'LiteLLM': ['Python', 'OpenAI API', 'SAP AI Core', 'MLflow'],
  'MLflow': ['Python', 'LangChain', 'LiteLLM', 'Multi-Agent Systems'],
  'MCP': ['Python', 'TypeScript', 'LangChain', 'Multi-Agent Systems'],
  // Languages
  'Python': ['LangChain', 'Flask', 'MLflow', 'LiteLLM', 'MCP'],
  'Java': ['Spring Boot', 'MySQL', 'SAP HANA'],
  'TypeScript': ['React', 'Next.js', 'SAPUI5', 'Hono', 'MCP'],
  'Go': ['Kubernetes', 'Docker', 'Vault'],
  // Frameworks
  'React': ['TypeScript', 'Next.js'],
  'Next.js': ['React', 'TypeScript', 'OpenAI API'],
  'SAPUI5': ['TypeScript', 'SAP BTP'],
  'Hono': ['TypeScript', 'React', 'MCP'],
  'Spring Boot': ['Java', 'MySQL', 'PostgreSQL', 'SAP HANA'],
  'Flask': ['Python', 'LangChain', 'Docker'],
  // Databases
  'MySQL': ['Java', 'Spring Boot', 'Flask'],
  'SAP HANA': ['SAP BTP', 'RAG', 'Vector Embeddings'],
  'PostgreSQL': ['RAG', 'Vector Embeddings', 'Spring Boot', 'Flask'],
  'MongoDB': ['TypeScript', 'Hono', 'Flask'],
  // Cloud & DevOps
  'Kubernetes': ['Docker', 'Helm', 'ArgoCD', 'Vault', 'AWS'],
  'Docker': ['Kubernetes', 'GitHub Actions', 'JFrog Artifactory'],
  'Helm': ['Kubernetes', 'ArgoCD'],
  'ArgoCD': ['Kubernetes', 'Helm', 'GitHub Actions'],
  'Vault': ['Kubernetes', 'Go', 'GitHub Actions'],
  'AWS': ['Kubernetes', 'Docker', 'PostgreSQL'],
  'SAP BTP': ['SAP AI Core', 'SAP HANA', 'SAPUI5'],
  'GitHub Actions': ['Docker', 'ArgoCD', 'JFrog Artifactory'],
  'JFrog Artifactory': ['Docker', 'Helm', 'GitHub Actions'],
}
