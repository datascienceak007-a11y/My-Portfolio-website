import { portfolio, navItems, journeySteps, learningTopics, achievements, socialDefinitions, isConfigured, type PortfolioProject, type PortfolioProjectDetails } from './portfolio';

export { portfolio, navItems, journeySteps, learningTopics, achievements, socialDefinitions, isConfigured };
export type { PortfolioProject, PortfolioProjectDetails };

export const personalInfo = {
  name: portfolio.personal.name,
  role: portfolio.personal.role,
  tagline: portfolio.personal.tagline,
  bio: portfolio.personal.shortBio,
  location: portfolio.personal.location,
  email: portfolio.social.email,
  profilePhoto: portfolio.personal.profilePhoto,
  availability: portfolio.personal.availability,
};

export const socialLinks = socialDefinitions
  .map((definition) => {
    const value = portfolio.social[definition.key];
    return {
      label: definition.label,
      href: definition.key === 'email' && value ? `mailto:${value}` : value,
      icon: definition.icon,
    };
  })
  .filter((link): link is { label: string; href: string; icon: typeof socialDefinitions[number]['icon'] } => isConfigured(link.href));

export const aboutInfo = portfolio.about;
export const skillGroups = portfolio.skills;

export type ProjectDetail = PortfolioProjectDetails & { technologies?: string[] };
export type Project = PortfolioProject & {
  shortDescription: string;
  problemSolved: string;
  githubUrl?: string;
  liveUrl?: string;
  detail: ProjectDetail;
};

export const projects: Project[] = portfolio.projects.map((project) => ({
  ...project,
  shortDescription: project.description,
  problemSolved: project.problem,
  detail: {
    ...project.details,
    technologies: project.technologies,
  },
}));

export const education = portfolio.education.map((item) => ({
  degree: item.degree,
  institution: item.institution,
  startYear: item.startYear || 'Add start year',
  endYear: item.graduationYear || 'Add graduation year',
  coursework: item.coursework,
}));

export const problemSolving = {
  leetCodeUsername: portfolio.leetcode.username || 'Not added yet',
  problemsSolved: portfolio.leetcode.problemsSolved || '',
  primaryLanguage: portfolio.leetcode.primaryLanguage,
  topics: portfolio.leetcode.topics,
  leetCodeUrl: portfolio.leetcode.profileUrl,
  easy: portfolio.leetcode.easy,
  medium: portfolio.leetcode.medium,
  hard: portfolio.leetcode.hard,
};

export const githubInfo = {
  username: portfolio.github.username,
  profileUrl: portfolio.github.profileUrl,
  repositoryCount: portfolio.github.repositories,
  contributions: portfolio.github.contributions,
  followers: portfolio.github.followers,
  stars: portfolio.github.stars,
  topRepos: portfolio.github.topRepos,
};

export const contactInfo = {
  ...portfolio.contact,
  email: portfolio.social.email,
  linkedin: portfolio.social.linkedin,
  github: portfolio.social.github,
};
