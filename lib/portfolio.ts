import {
  Brain,
  Code,
  Code2,
  Cpu,
  Database,
  Github,
  Layers,
  Linkedin,
  Mail,
  Network,
  Server,
  Sparkles,
  type LucideIcon,
} from 'lucide-react';

/**
 * Portfolio information lives in this file so you only need to edit one place.
 * Empty values are intentional: the website hides unavailable links and shows
 * polished placeholders instead of displaying broken or invented information.
 *
 * Checklist for later:
 * - personal.profilePhoto: add a local path such as /profile.jpg or an image URL.
 * - social.github / linkedin / leetcode / email: add your real links.
 * - projects[].githubUrl / liveUrl / image: add links and screenshots per project.
 * - education.startYear / graduationYear: add your real dates.
 * - achievements: replace the empty array with real certifications and achievements.
 */

export type SocialKey = 'github' | 'linkedin' | 'leetcode' | 'email';

export type PortfolioProjectDetails = {
  overview?: string;
  problem?: string;
  solution?: string;
  approach?: string;
  architecture?: string;
  results?: string;
  challenges?: string;
  learned?: string;
};

export type PortfolioProject = {
  id: string;
  name: string;
  description: string;
  problem: string;
  solution?: string;
  technologies: string[];
  githubUrl?: string;
  liveUrl?: string;
  image?: string;
  featured: boolean;
  details: PortfolioProjectDetails;
};

export type Achievement = {
  title: string;
  description?: string;
  date?: string;
  certificateUrl?: string;
};

export const portfolio = {
  personal: {
    name: 'Amit Kumar',
    role: 'AI/ML Engineer | Software Engineer | Data Science Enthusiast',
    shortBio:
      "I'm Amit Kumar — an AI/ML engineer and software developer focused on machine learning, deep learning, algorithms, and building intelligent products.",
    tagline: 'Building Intelligent Systems That Solve Real Problems.',
    profilePhoto: '', // TODO: Add a local image path or image URL.
    location: 'India',
    availability: 'Available for opportunities',
  },
  social: {
    github: '', // TODO: Add GitHub URL.
    linkedin: '', // TODO: Add LinkedIn URL.
    leetcode: '', // TODO: Add LeetCode profile URL.
    email: '', // TODO: Add email address.
    twitter: '', // TODO: Add Twitter/X URL if needed.
    otherLinks: [] as { label: string; url: string }[],
  },
  about: {
    description:
      "I'm a B.Sc student specializing in AI/ML and software development, building expertise across the full machine learning lifecycle — from data engineering and model training to deployment. I focus on creating practical, scalable AI systems that solve meaningful problems.",
    focusAreas: [
      'Machine Learning',
      'Deep Learning',
      'Data Structures & Algorithms',
      'Python',
      'Backend Development',
      'Data Analysis',
      'AI Systems',
    ],
    currentlyLearning: [
      'Advanced Machine Learning',
      'Deep Learning',
      'System Design',
      'Generative AI',
      'LLMs',
      'MLOps',
    ],
  },
  education: [
    {
      degree: 'B.Sc — AI/ML Focused Program',
      institution: 'IIT Patna',
      startYear: '', // TODO: Add start year.
      graduationYear: '', // TODO: Add graduation year.
      coursework: [
        'Machine Learning',
        'Statistics',
        'Data Structures & Algorithms',
        'Mathematics',
        'Financial Economics',
      ],
    },
  ],
  skills: [
    {
      title: 'Programming',
      icon: Code,
      color: 'from-blue-500 to-cyan-500',
      skills: ['Python', 'SQL', 'JavaScript', 'TypeScript'],
    },
    {
      title: 'AI / ML',
      icon: Brain,
      color: 'from-cyan-500 to-sky-500',
      skills: [
        'NumPy',
        'Pandas',
        'Scikit-learn',
        'TensorFlow',
        'PyTorch',
        'Machine Learning',
        'Deep Learning',
        'NLP',
        'Generative AI',
      ],
    },
    {
      title: 'Development',
      icon: Server,
      color: 'from-emerald-500 to-teal-500',
      skills: ['FastAPI', 'Flask', 'REST APIs', 'Git', 'GitHub', 'Docker'],
    },
    {
      title: 'Computer Science',
      icon: Cpu,
      color: 'from-amber-500 to-orange-500',
      skills: [
        'Data Structures',
        'Algorithms',
        'OOP',
        'DBMS',
        'Operating Systems',
        'Computer Networks',
      ],
    },
  ] as { title: string; icon: LucideIcon; color: string; skills: string[] }[],
  projects: [
    {
      id: 'movie-recommendation',
      name: 'AI Movie Recommendation System',
      description:
        'An intelligent recommendation engine combining content-based filtering and collaborative filtering into a hybrid architecture.',
      problem:
        'Helping users discover relevant movies from massive catalogs by combining multiple recommendation strategies.',
      technologies: [
        'Python',
        'Scikit-learn',
        'FastAPI',
        'Streamlit',
        'TMDB API',
        'Pandas',
        'NumPy',
      ],
      githubUrl: '', // TODO: Add project GitHub URL.
      liveUrl: '', // TODO: Add project live demo URL.
      image: '', // TODO: Add a project screenshot path or URL.
      featured: true,
      details: {
        overview:
          'A hybrid movie recommendation system that leverages both content-based and collaborative filtering techniques to deliver personalized movie suggestions. The system uses the TMDB API for rich movie metadata and exposes predictions through a FastAPI backend with a Streamlit frontend.',
        problem:
          'Users face information overload when browsing large movie catalogs. Traditional single-method recommenders either suffer from cold-start problems (collaborative) or lack personalization (content-based).',
        solution:
          'A hybrid approach combines multiple recommendation strategies to address the limitations of relying on only one method.',
        approach:
          'Built a content-based recommender using TF-IDF vectorization of movie overviews, genres, and cast. Implemented collaborative filtering using user-item interaction matrices and combined both into a hybrid scoring model.',
        architecture:
          'TMDB API → Data Pipeline → Feature Engineering → Content-Based Model + Collaborative Filter → Hybrid Scorer → FastAPI REST API → Streamlit Frontend',
        challenges:
          'Handling the cold-start problem for new users, managing sparse interaction matrices, and optimizing similarity computations for large datasets.',
        learned:
          'Hybrid recommendation architectures, feature engineering from unstructured metadata, API design with FastAPI, and the trade-offs between recommendation strategies.',
      },
    },
    {
      id: 'house-price-prediction',
      name: 'House Price Prediction',
      description:
        'An end-to-end regression pipeline covering data preprocessing, EDA, feature engineering, model training, and evaluation.',
      problem:
        'Predicting house prices from structured property data to support real-estate decision making.',
      technologies: [
        'Python',
        'Scikit-learn',
        'Pandas',
        'NumPy',
        'Matplotlib',
        'Seaborn',
      ],
      githubUrl: '', // TODO: Add project GitHub URL.
      liveUrl: '', // TODO: Add project live demo URL.
      image: '', // TODO: Add a project screenshot path or URL.
      featured: false,
      details: {
        overview:
          'A complete machine learning pipeline that predicts house prices from structured property features. Covers every stage from raw data cleaning through to model evaluation and prediction.',
        problem:
          'House prices depend on many interacting features such as location, size, and amenities. Accurately modeling these relationships requires careful feature engineering and model selection.',
        solution:
          'An end-to-end regression workflow organizes preprocessing, exploration, feature engineering, training, and evaluation into one repeatable pipeline.',
        approach:
          'Performed EDA to identify feature distributions and correlations, engineered new features, and compared multiple regression models.',
        architecture:
          'Raw Data → Preprocessing → EDA → Feature Engineering → Model Training → Evaluation → Prediction',
        challenges:
          'Handling missing values, encoding categorical variables, dealing with outliers, and preventing overfitting on limited data.',
        learned:
          'End-to-end regression workflows, the importance of EDA, feature engineering techniques, and model evaluation practices.',
      },
    },
  ] as PortfolioProject[],
  leetcode: {
    username: '', // TODO: Add LeetCode username.
    profileUrl: '', // TODO: Add LeetCode profile URL.
    problemsSolved: '', // TODO: Add verified total.
    easy: '', // TODO: Add verified easy count.
    medium: '', // TODO: Add verified medium count.
    hard: '', // TODO: Add verified hard count.
    primaryLanguage: 'Python',
    topics: [
      'Arrays',
      'Strings',
      'Binary Search',
      'Trees',
      'Graphs',
      'Dynamic Programming',
      'Recursion',
      'Sorting',
      'Hashing',
    ],
  },
  github: {
    username: '', // TODO: Add GitHub username.
    profileUrl: '', // TODO: Add GitHub URL.
    repositories: '', // TODO: Connect verified repository count.
    contributions: '', // TODO: Connect verified contribution count.
    followers: '', // TODO: Connect verified follower count.
    stars: '', // TODO: Connect verified star count.
    topRepos: [] as { name: string; description: string; stars: string; language: string }[],
  },
  achievements: [] as Achievement[], // TODO: Add certifications and achievements.
  contact: {
    headline: 'Have an idea worth building?',
    subtext:
      "I'm always interested in interesting problems, ambitious projects, and opportunities to build useful technology.",
  },
};

export const isConfigured = (value?: string): value is string => Boolean(value?.trim());

export const socialDefinitions: {
  key: SocialKey;
  label: string;
  icon: LucideIcon;
}[] = [
  { key: 'github', label: 'GitHub', icon: Github },
  { key: 'linkedin', label: 'LinkedIn', icon: Linkedin },
  { key: 'leetcode', label: 'LeetCode', icon: Code2 },
  { key: 'email', label: 'Email', icon: Mail },
];

export const navItems = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Journey', href: '#journey' },
  { label: 'Contact', href: '#contact' },
];

export const journeySteps = [
  { title: 'Learning Programming', description: 'Started with Python fundamentals — variables, loops, functions, and the basics of computational thinking.', icon: Code },
  { title: 'Data Structures & Algorithms', description: 'Built a strong foundation in DSA — arrays, trees, graphs, dynamic programming, and problem-solving patterns.', icon: Layers },
  { title: 'Machine Learning', description: 'Explored supervised and unsupervised learning, feature engineering, and model evaluation with Scikit-learn.', icon: Brain },
  { title: 'Deep Learning', description: 'Dived into neural networks, CNNs, RNNs, and frameworks like TensorFlow and PyTorch for real-world tasks.', icon: Network },
  { title: 'Building AI Projects', description: 'Applied ML/DL to build end-to-end projects — recommendation systems, prediction pipelines, and AI-powered apps.', icon: Sparkles },
  { title: 'Advanced AI Systems', description: 'Exploring generative AI, LLMs, MLOps, and scalable system design for production-grade intelligent systems.', icon: Cpu },
];

export const learningTopics = [
  { title: 'Machine Learning', description: 'Supervised and unsupervised algorithms, model evaluation, feature engineering, and real-world ML pipelines.', icon: Brain },
  { title: 'Deep Learning', description: 'Neural network architectures, CNNs, RNNs, transformers, and training optimization techniques.', icon: Network },
  { title: 'Generative AI', description: 'Generative models, diffusion, GANs, and the landscape of modern generative AI applications.', icon: Sparkles },
  { title: 'Data Structures & Algorithms', description: 'Problem-solving patterns, complexity analysis, and structured approaches to algorithmic challenges.', icon: Layers },
  { title: 'System Design', description: 'Scalability, distributed systems, caching, load balancing, and designing for production scale.', icon: Server },
  { title: 'MLOps', description: 'Model deployment, monitoring, CI/CD for ML, experiment tracking, and production ML infrastructure.', icon: Cpu },
];

export const achievements = portfolio.achievements;
