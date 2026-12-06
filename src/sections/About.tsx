import portrait from '../assets/portrait.jpg'
import { Reveal } from '../components/animations/Reveal'
import { SectionHeading } from '../components/ui/SectionHeading'
import { earlierRoles } from '../data/experience'
import { profile } from '../data/profile'

export function About() {
  return (
    <section id="about" className="section border-t border-white/10 py-24 sm:py-32">
      <div className="shell grid gap-14 lg:grid-cols-[minmax(0,1fr)_280px] lg:items-start">
        <div>
          <SectionHeading
            eyebrow="About"
            title="Full stack, from interface to data."
            text={profile.introduction}
          />
          <Reveal>
            <div className="mt-8 max-w-2xl space-y-5 text-base leading-relaxed text-sand-100/90">
              <p>
                I build the parts of a product that have to work together: the interface, the services behind it, and the
                database those services use. That includes frontend applications, backend development, REST APIs,
                database integration, and third-party services. I use AI-assisted tools, including Cursor and Google
                Antigravity, while doing that work.
              </p>
              <p>
                At CarePing Healthcare I am Team Lead and Full Stack Developer. I designed the system and the
                backend, built the admin panel end to end, and designed the UI flows for the patient and professional
                apps.
              </p>
            </div>
          </Reveal>
          <Reveal delay={0.08}>
            <dl className="mt-10 grid gap-6 border-t border-white/10 pt-8 sm:grid-cols-2">
              <div>
                <dt className="text-[11px] uppercase tracking-[0.22em] text-sand-400">Education</dt>
                <dd className="mt-2 text-sand-50">B.E. Mechanical Engineering</dd>
                <dd className="mt-1 text-sm leading-relaxed text-mist">
                  KSR Institute for Engineering and Technology, Anna University, 2011–2015.
                </dd>
              </div>
              <div>
                <dt className="text-[11px] uppercase tracking-[0.22em] text-sand-400">Before software</dt>
                <dd className="mt-2 space-y-2 text-sm leading-relaxed text-mist">
                  {earlierRoles.map((role) => (
                    <p key={role.id}>
                      {role.title}, {role.organization}
                      <span className="block text-sand-100/80">{role.period}</span>
                    </p>
                  ))}
                </dd>
              </div>
            </dl>
          </Reveal>
        </div>
        <Reveal>
          <figure className="lg:sticky lg:top-28">
            <img
              src={portrait}
              alt="Portrait of Mohamed Musthafa"
              className="aspect-[3/4] w-full rounded-[1.6rem] border border-white/10 object-cover object-center"
            />
            <figcaption className="mt-3 text-sm text-mist">{profile.location}</figcaption>
          </figure>
        </Reveal>
      </div>
    </section>
  )
}
