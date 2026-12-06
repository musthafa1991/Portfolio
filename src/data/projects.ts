import grocery from '../projects/Grocery.png'
import vidcom from '../projects/VidCom.png'
import chat from '../projects/letweChat.jpg'
import activity from '../projects/Mern Auth.png'

export interface ProjectLink {
  label: string
  href: string
}

export interface WorkGroup {
  title: string
  points: string[]
}

export interface Project {
  slug: string
  title: string
  eyebrow: string
  summary: string
  problem: string
  features: string[]
  work: WorkGroup[]
  stack: string[]
  stackNote?: string
  surfaces?: string[]
  links: ProjectLink[]
  footnote?: string
}

export interface SideProject {
  slug: string
  title: string
  summary: string
  image: string
  imageAlt: string
  liveUrl: string
  githubUrl: string
}

export const featuredProjects: Project[] = [
  {
    slug: 'careping',
    title: 'CarePing Healthcare',
    eyebrow: 'Team Lead and Full Stack Developer',
    summary:
      'A healthcare platform for online consultations, clinic appointments, and home healthcare. Patients use the CarePing Healthcare app. Practitioners use CarePing Professional. An admin panel operates the product behind those apps.',
    problem:
      'The platform had to support three ways of delivering care, two mobile audiences, and an admin operation, with one system design holding the backend, the data, and the user flows together.',
    features: [
      'Online video consultations',
      'Clinic appointments',
      'Home healthcare services',
      'Patient application',
      'Healthcare professional application',
      'Admin panel',
    ],
    work: [
      {
        title: 'Contribution',
        points: [
          'Led the platform as Team Lead and Full Stack Developer.',
          'Designed the system and the backend architecture.',
          'Built the admin panel end to end: React interface, database integration, and backend.',
          'Designed the UI and user flows for the patient and professional apps.',
        ],
      },
    ],
    stack: [
      'React',
      'TypeScript',
      'Tailwind CSS',
      'Node.js',
      'Express.js',
      'PostgreSQL',
      'Firebase',
    ],
    stackNote: 'Stack for the admin panel and the platform work.',
    surfaces: ['Patient app', 'Professional app', 'Admin panel'],
    links: [
      {
        label: 'Patient app on Google Play',
        href: 'https://play.google.com/store/apps/details?id=in.careping.patient&hl=en_IN',
      },
      {
        label: 'Professional app on Google Play',
        href: 'https://play.google.com/store/apps/details?id=in.careping.professional&hl=en_IN',
      },
    ],
  },
  {
    slug: 'intelliagent',
    title: 'IntelliAgent CRM & Real Estate',
    eyebrow: 'Full-stack feature work',
    summary:
      'A CRM and real-estate product from Naberly Technologies. It includes a CRM and user-facing websites that agents can design for customers in the US who want to buy, sell, rent, or lease property. The resume notes a partnership with Fathom Realty.',
    problem:
      'Real-estate teams needed an internal CRM and public websites they could shape for property customers.',
    features: [
      'CRM for the real-estate workflow',
      'User-facing websites that users can design',
      'Property journeys for buying, selling, renting, and leasing',
    ],
    work: [
      {
        title: 'What I did',
        points: [
          'Worked on frontend and backend features in the product.',
          'Resolved bugs in the existing application.',
          'Used React on the interface, and Node.js with Express and Koa middleware plus GraphQL on the API side.',
          'Worked with Azure Cosmos DB for the data layer.',
        ],
      },
    ],
    stack: ['React', 'Node.js', 'Express.js', 'GraphQL', 'Azure Cosmos DB'],
    surfaces: ['CRM', 'Agent websites', 'Property listings'],
    links: [],
    footnote: 'No public repository or live demo is available for this product.',
  },
]

export const sideProjects: SideProject[] = [
  {
    slug: 'green-cart',
    title: 'Green Cart',
    summary: 'Grocery e-commerce application.',
    image: grocery,
    imageAlt: 'Green Cart grocery e-commerce application',
    liveUrl: 'https://grocery-frondend.vercel.app/',
    githubUrl: 'https://github.com/musthafa1991/Grocery_Ecommerce',
  },
  {
    slug: 'vidcom',
    title: 'VidCom',
    summary: 'Video and chat application.',
    image: vidcom,
    imageAlt: 'VidCom video and chat application',
    liveUrl: 'https://vidcom-550y.onrender.com/',
    githubUrl: 'https://github.com/musthafa1991/VidCom',
  },
  {
    slug: 'let-we-chat',
    title: 'Let We Chat',
    summary: 'Chat application.',
    image: chat,
    imageAlt: 'Let We Chat chat application',
    liveUrl: 'https://letwechat-app.onrender.com',
    githubUrl: 'https://github.com/musthafa1991/letwechat-app',
  },
  {
    slug: 'user-activity',
    title: 'User Activity',
    summary: 'User activity logging system.',
    image: activity,
    imageAlt: 'User activity logging system',
    liveUrl: 'https://useractivitylogs.netlify.app',
    githubUrl: 'https://github.com/musthafa1991/userActivityLogs-frontend',
  },
]
