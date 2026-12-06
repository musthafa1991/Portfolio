import { useEffect, useRef, useState, type FormEvent } from 'react'
import { FaGithub, FaLinkedin } from 'react-icons/fa'
import { FiArrowUpRight } from 'react-icons/fi'
import { Reveal } from '../components/animations/Reveal'
import { RocketLaunch } from '../components/animations/RocketLaunch'
import { SectionHeading } from '../components/ui/SectionHeading'
import { profile } from '../data/profile'
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion'

const channels = [
  { label: 'Email', value: profile.email, href: `mailto:${profile.email}` },
  { label: 'Phone', value: profile.phoneDisplay, href: profile.phoneHref },
  { label: 'GitHub', value: 'musthafa1991', href: profile.github },
  { label: 'LinkedIn', value: 'Mohamed Musthafa', href: profile.linkedin },
]

export function Contact() {
  const formRef = useRef<HTMLFormElement>(null)
  const sending = useRef(false)
  const reduce = usePrefersReducedMotion()
  const [launch, setLaunch] = useState<{ x: number; y: number } | null>(null)
  const [sent, setSent] = useState(false)

  useEffect(() => {
    if (!launch) return
    const timer = window.setTimeout(() => {
      sending.current = false
      setLaunch(null)
      setSent(true)
      formRef.current?.reset()
    }, reduce ? 250 : 1450)
    return () => window.clearTimeout(timer)
  }, [launch, reduce])

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    if (sending.current) {
      event.preventDefault()
      return
    }
    sending.current = true
    const button = event.currentTarget.querySelector('button')
    const rect = button?.getBoundingClientRect()
    setSent(false)
    setLaunch({
      x: (rect?.left ?? window.innerWidth / 2) + (rect?.width ?? 0) / 2,
      y: (rect?.top ?? window.innerHeight * 0.7) + (rect?.height ?? 0) / 2,
    })
  }

  return (
    <section id="contact" className="section border-t border-white/10 py-24 sm:py-32">
      <div className="shell grid gap-14 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
        <div>
          <SectionHeading
            eyebrow="Contact"
            title="Open to full-stack roles."
            text="Email, phone, GitHub, LinkedIn, and the resume are the direct ways to reach me. The form is there if you would rather write here."
          />
          <Reveal>
            <ul className="mt-10 space-y-4">
              {channels.map((channel) => (
                <li key={channel.label}>
                  <a
                    href={channel.href}
                    {...(channel.href.startsWith('http')
                      ? { target: '_blank', rel: 'noreferrer noopener' }
                      : {})}
                    className="group flex items-center justify-between gap-4 border-b border-white/10 py-3"
                  >
                    <span>
                      <span className="block text-[11px] uppercase tracking-[0.18em] text-sand-400">{channel.label}</span>
                      <span className="mt-1 block text-sand-50">{channel.value}</span>
                    </span>
                    {channel.label === 'GitHub' ? (
                      <FaGithub className="text-mist group-hover:text-sand-300" aria-hidden="true" />
                    ) : channel.label === 'LinkedIn' ? (
                      <FaLinkedin className="text-mist group-hover:text-sand-300" aria-hidden="true" />
                    ) : (
                      <FiArrowUpRight className="text-mist group-hover:text-sand-300" aria-hidden="true" />
                    )}
                  </a>
                </li>
              ))}
            </ul>
            <a
              href={profile.resume}
              download
              className="mt-6 inline-flex text-sm font-semibold text-sand-300 hover:text-sand-100"
            >
              Download resume
            </a>
          </Reveal>
        </div>
        <Reveal>
          <iframe
            name="contact-delivery"
            title="Contact form delivery"
            className="pointer-events-none absolute h-px w-px overflow-hidden opacity-0"
            tabIndex={-1}
          />
          <form
            ref={formRef}
            action="https://getform.io/f/c0090602-916d-42cd-9af3-d91e8e7d0cb6"
            method="POST"
            target="contact-delivery"
            onSubmit={onSubmit}
            onInput={() => setSent(false)}
            className="rounded-[1.6rem] border border-white/10 bg-white/[0.02] p-6 sm:p-8"
          >
            <div className="space-y-5">
              <label className="block">
                <span className="text-sm text-sand-100">Name</span>
                <input
                  type="text"
                  name="name"
                  required
                  autoComplete="name"
                  className="mt-2 w-full rounded-xl border border-white/10 bg-ink-950 px-4 py-3 text-sand-50 outline-none transition focus:border-sand-400"
                />
              </label>
              <label className="block">
                <span className="text-sm text-sand-100">Email</span>
                <input
                  type="email"
                  name="Email"
                  required
                  autoComplete="email"
                  className="mt-2 w-full rounded-xl border border-white/10 bg-ink-950 px-4 py-3 text-sand-50 outline-none transition focus:border-sand-400"
                />
              </label>
              <label className="block">
                <span className="text-sm text-sand-100">Message</span>
                <textarea
                  name="message"
                  required
                  rows={6}
                  className="mt-2 w-full resize-y rounded-xl border border-white/10 bg-ink-950 px-4 py-3 text-sand-50 outline-none transition focus:border-sand-400"
                />
              </label>
            </div>
            <button
              type="submit"
              disabled={Boolean(launch)}
              className="mt-6 rounded-full bg-sand-400 px-5 py-3 text-sm font-semibold text-ink-950 transition hover:bg-sand-300 disabled:opacity-70"
            >
              {launch ? 'Launching' : sent ? 'Message sent' : 'Send message'}
            </button>
            <p className="sr-only" aria-live="polite">
              {sent ? 'Message sent' : ''}
            </p>
          </form>
          {launch && !reduce ? <RocketLaunch x={launch.x} y={launch.y} /> : null}
        </Reveal>
      </div>
    </section>
  )
}
