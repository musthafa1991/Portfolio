import { profile } from '../../data/profile'

export function Footer() {
  return (
    <footer className="border-t border-white/10">
      <div className="shell flex flex-col gap-4 py-8 text-sm text-mist sm:flex-row sm:items-center sm:justify-between">
        <p>
          © {new Date().getFullYear()} {profile.name}
        </p>
        <div className="flex flex-wrap gap-x-5 gap-y-2">
          <a className="hover:text-sand-100" href={`mailto:${profile.email}`}>
            {profile.email}
          </a>
          <a className="hover:text-sand-100" href={profile.github} target="_blank" rel="noreferrer noopener">
            GitHub
          </a>
          <a className="hover:text-sand-100" href={profile.linkedin} target="_blank" rel="noreferrer noopener">
            LinkedIn
          </a>
          <a className="hover:text-sand-100" href={profile.resume} download>
            Resume
          </a>
        </div>
      </div>
    </footer>
  )
}
