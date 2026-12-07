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

export const skillNotes: Record<SkillIcon, string> = {
  react:
    'React is a JavaScript library for building interfaces from components. When state changes, React updates the parts of the page that depend on it.',
  typescript:
    'TypeScript is JavaScript with static types. The types are checked before the code runs, so mismatched props, arguments, and return values show up in the editor.',
  javascript:
    'JavaScript is the language of the browser and of Node.js. It handles interaction, data, and the logic that runs the interface.',
  html: 'HTML5 is the structure of a page: headings, sections, forms, images, and the meaning of the content the browser reads.',
  css: 'CSS3 is the presentation of that structure: layout, color, type, spacing, and motion.',
  tailwind:
    'Tailwind CSS is a set of utility classes applied in the markup, so spacing, type, and layout live with the component that uses them.',
  responsive:
    'Responsive web design is layout that changes with the screen: a phone, a tablet, and a wide desktop each get a usable arrangement of the same page.',
  node: 'Node.js is a JavaScript runtime outside the browser. It runs servers, scripts, and the tools around an application.',
  express:
    'Express.js is a Node.js framework for HTTP servers. Routes and middleware receive a request and send a response.',
  rest: 'A REST API exposes resources over HTTP. Clients use methods such as GET and POST, and the response shape is part of the contract.',
  graphql:
    'GraphQL is a query language for an API. The client names the fields it needs, and the server returns that shape in one response.',
  integration:
    'API integration is the work of calling another service: authentication, the request, the errors, and the data that comes back.',
  postgres:
    'PostgreSQL is a relational database. Data lives in tables, and SQL is used to query and relate it.',
  mongodb:
    'MongoDB is a document database. A record is a JSON-like document, rather than a row in a fixed table.',
  cosmos:
    'Azure Cosmos DB is Microsoft’s distributed database service. In this work it is the document store behind a product.',
  git: 'Git is version control. It records changes so work can be branched, compared, and merged.',
  github: 'GitHub hosts Git repositories. Pull requests and review happen there before a change is kept.',
  vscode: 'Visual Studio Code is the editor used to write, search, and navigate the codebase.',
  swagger:
    'Swagger, through the OpenAPI specification, describes an HTTP API: the paths, the parameters, and the payloads.',
  postman: 'Postman is a client for calling an API while it is being built, including the headers, body, and response.',
  firebase:
    'Firebase is Google’s app platform. It provides services such as authentication, a document database, and hosting.',
  razorpay:
    'Razorpay is a payments API. A product uses it to create an order and confirm that a payment succeeded.',
  cursor:
    'Cursor is a code editor with a model beside the file. It is used while drafting, explaining, and revising code.',
  antigravity:
    'Google Antigravity is Google’s agent-based development environment. Agents can inspect a project, plan a change, and edit the code.',
  'ai-coding':
    'AI-assisted coding is using a model to draft or revise code while the developer decides what is correct and what ships.',
  'ai-workflow':
    'An AI-powered workflow is the loop around that help: describe the change, review the draft, and keep only what belongs in the product.',
}

export interface SkillCategory {
  id: string
  title: string
  summary: string
  explanation: string
  items: SkillItem[]
}

export const skillBodies = [
  { id: 'sun', categoryId: 'frontend', label: 'Frontend' },
  { id: 'ember', categoryId: 'backend', label: 'Backend' },
  { id: 'tide', categoryId: 'databases', label: 'Databases' },
  { id: 'dune', categoryId: 'tools', label: 'Tools' },
  { id: 'halo', categoryId: 'ai', label: 'AI-Assisted' },
] as const

export type SkillBodyId = (typeof skillBodies)[number]['id']

export const skillCategories: SkillCategory[] = [
  {
    id: 'frontend',
    title: 'Frontend Development',
    summary: 'Application interfaces, component structure, and responsive layout.',
    explanation:
      'Interfaces for the products I build: React and TypeScript components, JavaScript, HTML, CSS, and Tailwind, including layouts that hold up across screen sizes.',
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
    explanation:
      'Services behind those interfaces: Node.js and Express, REST and GraphQL APIs, and the integrations those APIs call.',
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
    explanation:
      'Data stores in the products I have worked on: PostgreSQL, MongoDB, and Azure Cosmos DB.',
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
    explanation:
      'Day-to-day tools for that work: Git, GitHub, and VS Code, Swagger and Postman for APIs, and Firebase and Razorpay where a product needs them.',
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
    explanation:
      'Cursor and Google Antigravity, used while designing, writing, and reviewing application code.',
    items: [
      { name: 'Cursor', icon: 'cursor' },
      { name: 'Google Antigravity', icon: 'antigravity' },
      { name: 'AI-Assisted Coding', icon: 'ai-coding' },
      { name: 'AI-Powered Development Workflows', icon: 'ai-workflow' },
    ],
  },
]
