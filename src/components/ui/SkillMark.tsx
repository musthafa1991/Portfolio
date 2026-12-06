import type { ReactNode } from 'react'
import type { IconType } from 'react-icons'
import {
  SiCss3,
  SiExpress,
  SiFirebase,
  SiGit,
  SiGithub,
  SiGraphql,
  SiHtml5,
  SiJavascript,
  SiMongodb,
  SiMicrosoftazure,
  SiNodedotjs,
  SiPostgresql,
  SiPostman,
  SiRazorpay,
  SiReact,
  SiSwagger,
  SiTailwindcss,
  SiTypescript,
  SiVisualstudiocode,
} from 'react-icons/si'
import type { SkillIcon } from '../../data/skills'

const brands: Partial<Record<SkillIcon, IconType>> = {
  react: SiReact,
  typescript: SiTypescript,
  javascript: SiJavascript,
  html: SiHtml5,
  css: SiCss3,
  tailwind: SiTailwindcss,
  node: SiNodedotjs,
  express: SiExpress,
  graphql: SiGraphql,
  postgres: SiPostgresql,
  mongodb: SiMongodb,
  cosmos: SiMicrosoftazure,
  git: SiGit,
  github: SiGithub,
  vscode: SiVisualstudiocode,
  swagger: SiSwagger,
  postman: SiPostman,
  firebase: SiFirebase,
  razorpay: SiRazorpay,
}

function Glyph({ children }: { children: ReactNode }) {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
      {children}
    </svg>
  )
}

function ConceptIcon({ icon }: { icon: SkillIcon }) {
  if (icon === 'responsive') {
    return (
      <Glyph>
        <rect x="3" y="5" width="12" height="9" rx="1.5" />
        <rect x="14" y="8" width="7" height="11" rx="1.5" />
      </Glyph>
    )
  }

  if (icon === 'rest') {
    return (
      <Glyph>
        <path d="M8 7H5v10h3" />
        <path d="M16 7h3v10h-3" />
        <path d="M10 12h4" />
      </Glyph>
    )
  }

  if (icon === 'integration') {
    return (
      <Glyph>
        <circle cx="6" cy="12" r="2.2" />
        <circle cx="18" cy="7" r="2.2" />
        <circle cx="18" cy="17" r="2.2" />
        <path d="M8 12h7M15.2 8.6 8.6 11.2M15.2 15.4 8.6 12.8" />
      </Glyph>
    )
  }

  if (icon === 'ai-coding') {
    return (
      <Glyph>
        <path d="m8 9-3 3 3 3" />
        <path d="m16 9 3 3-3 3" />
        <path d="m13 7-2 10" />
      </Glyph>
    )
  }

  if (icon === 'ai-workflow') {
    return (
      <Glyph>
        <circle cx="6" cy="7" r="2" />
        <circle cx="18" cy="12" r="2" />
        <circle cx="7" cy="18" r="2" />
        <path d="M8 8.2 16 11M8.2 16.6 16.2 13.2" />
      </Glyph>
    )
  }

  const label = icon === 'antigravity' ? 'Ag' : 'Cu'
  return (
    <span className="grid h-5 w-5 place-items-center text-[10px] font-semibold tracking-tight" aria-hidden="true">
      {label}
    </span>
  )
}

export function SkillMark({ icon }: { icon: SkillIcon }) {
  const Brand = brands[icon]
  if (Brand) {
    return <Brand className="h-5 w-5" aria-hidden="true" />
  }
  return <ConceptIcon icon={icon} />
}
