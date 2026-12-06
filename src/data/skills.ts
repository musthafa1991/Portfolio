export type SkillIcon =
  | 'react'
  | 'typescript'
  | 'javascript'
  | 'html'
  | 'css'
  | 'tailwind'
  | 'responsive'
  | 'node'
  | 'express'
  | 'rest'
  | 'graphql'
  | 'integration'
  | 'postgres'
  | 'mongodb'
  | 'cosmos'
  | 'git'
  | 'github'
  | 'vscode'
  | 'swagger'
  | 'postman'
  | 'firebase'
  | 'razorpay'
  | 'cursor'
  | 'antigravity'
  | 'ai-coding'
  | 'ai-workflow'

export interface SkillItem {
  name: string
  icon: SkillIcon
}

export interface SkillCategory {
  id: string
  title: string
  summary: string
  items: SkillItem[]
}

export const skillCategories: SkillCategory[] = [
  {
    id: 'frontend',
    title: 'Frontend Development',
    summary: 'Application interfaces, component structure, and responsive layout.',
    items: [
      { name: 'React.js', icon: 'react' },
      { name: 'TypeScript', icon: 'typescript' },
      { name: 'JavaScript', icon: 'javascript' },
      { name: 'HTML5', icon: 'html' },
      { name: 'CSS3', icon: 'css' },
      { name: 'Tailwind CSS', icon: 'tailwind' },
      { name: 'Responsive Web Design', icon: 'responsive' },
    ],
  },
  {
    id: 'backend',
    title: 'Backend Development',
    summary: 'Services, API design, and integration with the products that consume them.',
    items: [
      { name: 'Node.js', icon: 'node' },
      { name: 'Express.js', icon: 'express' },
      { name: 'REST API Development', icon: 'rest' },
      { name: 'GraphQL', icon: 'graphql' },
      { name: 'API Integration', icon: 'integration' },
    ],
  },
  {
    id: 'databases',
    title: 'Databases',
    summary: 'Data stores used in the products I have worked on.',
    items: [
      { name: 'PostgreSQL', icon: 'postgres' },
      { name: 'MongoDB', icon: 'mongodb' },
      { name: 'Azure Cosmos DB', icon: 'cosmos' },
    ],
  },
  {
    id: 'tools',
    title: 'Tools and Development Technologies',
    summary: 'Day-to-day tools for source control, API work, and product integrations.',
    items: [
      { name: 'Git', icon: 'git' },
      { name: 'GitHub', icon: 'github' },
      { name: 'VS Code', icon: 'vscode' },
      { name: 'Swagger', icon: 'swagger' },
      { name: 'Postman', icon: 'postman' },
      { name: 'Firebase', icon: 'firebase' },
      { name: 'Razorpay', icon: 'razorpay' },
    ],
  },
  {
    id: 'ai',
    title: 'AI-Assisted Development',
    summary: 'Tools I use while designing, writing, and reviewing application code.',
    items: [
      { name: 'Cursor', icon: 'cursor' },
      { name: 'Google Antigravity', icon: 'antigravity' },
      { name: 'AI-Assisted Coding', icon: 'ai-coding' },
      { name: 'AI-Powered Development Workflows', icon: 'ai-workflow' },
    ],
  },
]
