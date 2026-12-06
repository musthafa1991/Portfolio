export interface RoleLink {
  label: string
  href: string
}

export interface Role {
  id: string
  title: string
  scope?: string
  organization: string
  period: string
  summary: string
  points: string[]
  links?: RoleLink[]
  note?: string
}

export const roles: Role[] = [
  {
    id: 'careping',
    title: 'Team Lead and Full Stack Developer',
    organization: 'CarePing Healthcare',
    period: 'From January 2026',
    summary:
      'Led the CarePing platform and built the admin panel end to end, across the React interface, the backend, and the database.',
    points: [
      'Designed the system and the backend architecture.',
      'Built the admin panel end to end: React interface, database integration, and backend.',
      'Designed the UI and user flows for the CarePing Healthcare patient app and the CarePing Professional app.',
    ],
    links: [
      {
        label: 'Patient app',
        href: 'https://play.google.com/store/apps/details?id=in.careping.patient&hl=en_IN',
      },
      {
        label: 'Professional app',
        href: 'https://play.google.com/store/apps/details?id=in.careping.professional&hl=en_IN',
      },
    ],
  },
  {
    id: 'naberly',
    title: 'Software Engineer',
    organization: 'Naberly Technologies',
    period: 'Oct 2022 – Jan 2024',
    summary:
      'Full-stack work on a CRM and real-estate product, across React interfaces and Node.js / GraphQL services backed by Azure Cosmos DB.',
    points: [
      'Built and maintained features with React, HTML, CSS, Node.js, and GraphQL.',
      'Converted an existing HTML site into React and added components for new product features.',
      'Developed GraphQL APIs and converted Node APIs into GraphQL queries and mutations.',
      'Fixed bugs and published the changes to the product repositories on GitHub.',
    ],
  },
  {
    id: 'guvi',
    title: 'Full Stack Developer Intern',
    organization: 'GUVI Geek Network',
    period: 'Nov 2021 – Sep 2022',
    summary:
      'Full-stack internship covering the MERN stack, from assigned interface work through Node.js and MongoDB.',
    points: [
      'Completed the internship program in HTML, CSS, JavaScript, Bootstrap, React, Node.js, and MongoDB.',
      'Delivered assigned frontend and backend tasks as part of the program.',
    ],
  },
]

export const earlierRoles = [
  {
    id: 'vfs',
    title: 'Operation Officer',
    organization: 'VFS Global',
    period: 'Mar 2019 – Dec 2020',
  },
  {
    id: 'aradhana',
    title: 'Production Engineer',
    organization: 'Aradhana Enterprises',
    period: 'Jun 2015 – Jul 2016',
  },
] as const
