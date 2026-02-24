import { Article, Category } from '../types';

const generateSummary = (): string => {
  const summaries = [
    "Researchers have made a groundbreaking discovery in artificial intelligence that promises to revolutionize how machines process information. The new algorithm demonstrates unprecedented accuracy in natural language understanding tasks.",
    "A major tech company unveiled its latest robotics platform featuring advanced machine learning capabilities. The system can now perform complex tasks with minimal human intervention, marking a significant milestone in automation technology.",
    "Leading scientists have published a comprehensive study on neural network architectures. Their findings suggest that hybrid models combining transformer and recurrent elements outperform existing approaches on multiple benchmarks.",
    "Venture capital firms invested record amounts in AI startups this quarter. The surge in funding reflects growing confidence in the commercial applications of artificial intelligence across various industries.",
    "A collaboration between universities has resulted in a new benchmark for robotic dexterity. The robot successfully completed intricate assembly tasks previously thought to require human-level fine motor skills.",
    "Industry experts gathered at the annual AI conference to discuss ethical guidelines for autonomous systems. The conference emphasized the importance of responsible AI development and deployment strategies.",
    "A breakthrough in quantum computing has accelerated AI research capabilities. Scientists can now simulate larger neural networks more efficiently, opening new possibilities for machine learning applications.",
    "Tech giants announced partnerships with research institutions to advance AI safety. The collaborative effort aims to develop robust frameworks for ensuring AI systems operate reliably and transparently.",
    "A new startup has developed an innovative platform for automated content creation. The AI-powered tool generates high-quality articles and reports, potentially transforming the media industry.",
    "Government agencies are increasingly adopting AI technologies for policy analysis. The integration of machine learning in public sector operations promises improved efficiency and data-driven decision making."
  ];
  return summaries[Math.floor(Math.random() * summaries.length)];
};

const generateArticles = (category: Category, startIndex: number): Article[] => {
  const titles: Record<Category, string[]> = {
    AI: [
      "New GPT Model Achieves Human-Level Performance",
      "AI Breakthrough in Medical Diagnosis",
      "Deep Learning Revolutionizes Image Recognition",
      "Natural Language Processing Reaches New Heights",
      "AI Ethics Board Proposes New Guidelines"
    ],
    Robotics: [
      "Humanoid Robots Now Assist in Surgery",
      "Boston Dynamics Unveils Next-Gen Atlas",
      "Autonomous Drones Deliver Medical Supplies",
      "Soft Robotics Breakthrough Enables Safe Human Interaction",
      "Industrial Robots Achieve Human-Level Dexterity"
    ]
  };

  return titles[category].map((title, index) => ({
    id: `${category.toLowerCase()}-${startIndex + index}`,
    title,
    summary: generateSummary(),
    imageUrl: `https://picsum.photos/seed/${category}${startIndex + index}/400/200`,
    source: ['TechCrunch', 'Wired', 'The Verge', 'Ars Technica', 'MIT Technology Review'][index % 5],
    category,
    publishedAt: new Date(Date.now() - index * 3600000).toISOString()
  }));
};

export const getArticlesByCategory = (category: Category): Article[] => {
  const startIndexMap: Record<Category, number> = {
    AI: 1,
    Robotics: 11
  };
  return generateArticles(category, startIndexMap[category]);
};

export const getAllArticles = (): Article[] => {
  const categories: Category[] = ['AI', 'Robotics'];
  return categories.flatMap(category => getArticlesByCategory(category));
};

export const getArticleById = (id: string): Article | undefined => {
  const allArticles = getAllArticles();
  return allArticles.find(article => article.id === id);
};

