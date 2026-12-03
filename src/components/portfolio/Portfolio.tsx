'use client'

import Image from 'next/image'
import { useEffect, useRef, useState } from 'react'
import {
  achievements,
  education,
  profile,
  pullRequests,
  skills,
  work,
} from '@/content/site'
import { Icon } from './Icons'
import ProjectVisual from './ProjectVisual'

const categories = ['All work', 'Systems', 'Web apps', 'Applied ML'] as const
const projects = [
  {
    id: 'minilang',
    category: 'Systems',
    label: 'Compiler & virtual machine',
    title: 'MiniLang',
    description:
      'A language of my own. From a hand-written parser to a bytecode VM and a browser IDE.',
    stack: ['C++17', 'WebAssembly', 'Monaco'],
  },
  {
    id: 'load-balancer',
    category: 'Systems',
    label: 'Distributed systems',
    title: 'Load Balancer',
    description:
      'A fault-tolerant load balancer that keeps its cool under 2,500 concurrent users. Zero errors.',
    stack: ['Go', 'PostgreSQL', 'Docker'],
  },
  {
    id: 'algorace',
    category: 'Web apps',
    label: 'Real-time web application',
    title: 'AlgoRace',
    description:
      'Two developers. One problem. A live coding arena with ELO matchmaking and real-time progress.',
    stack: ['React', 'TypeScript', 'Socket.IO'],
  },
  {
    id: 'nishad',
    category: 'Applied ML',
    label: 'Research & applied machine learning',
    title: 'NISHAD',
    description:
      'Estimating hemoglobin from a fingertip video. Machine learning with a purpose beyond the screen.',
    stack: ['Python', 'PyTorch', 'Raspberry Pi'],
  },
]
const nav = [
  { href: '#work', label: 'Work' },
  { href: '#about', label: 'About' },
  { href: '#experience', label: 'Experience' },
]

function Navigation() {
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('')
  const menuButton = useRef<HTMLButtonElement>(null)
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries)
          if (entry.isIntersecting)
            setActive(entry.target.id === 'home' ? '' : `#${entry.target.id}`)
      },
      { rootMargin: '-15% 0px -65% 0px' },
    )
    for (const id of ['home', 'work', 'about', 'experience', 'contact']) {
      const section = document.getElementById(id)
      if (section) observer.observe(section)
    }
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && open) {
        setOpen(false)
        menuButton.current?.focus()
      }
    }
    window.addEventListener('keydown', onKey)
    return () => {
      observer.disconnect()
      window.removeEventListener('keydown', onKey)
    }
  }, [open])
  return (
    <header className="site-header">
      <div className="header-inner container">
        <a
          href="#home"
          className="wordmark"
          aria-label="Roshan Raj, home"
          onClick={() => setOpen(false)}
        >
          <span className="monogram">
            r<span>r</span>
            <i />
          </span>
          <span>
            Roshan Raj<span className="wordmark-dot">.</span>
          </span>
        </a>
        <nav
          id="site-navigation"
          className={`navigation ${open ? 'is-open' : ''}`}
          aria-label="Main navigation"
        >
          {nav.map((item) => (
            <a
              key={item.href}
              href={item.href}
              aria-current={active === item.href ? 'location' : undefined}
              onClick={() => setOpen(false)}
            >
              {item.label}
            </a>
          ))}
          <a
            className="mobile-contact"
            href="#contact"
            onClick={() => setOpen(false)}
          >
            Let’s talk <Icon name="arrow" width="15" />
          </a>
        </nav>
        <a className="header-contact" href="#contact">
          Let’s talk <Icon name="arrow" width="16" />
        </a>
        <button
          ref={menuButton}
          className="menu-toggle"
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-controls="site-navigation"
          aria-expanded={open}
          onClick={() => setOpen(!open)}
        >
          <Icon name={open ? 'close' : 'menu'} />
        </button>
      </div>
    </header>
  )
}

export default function Portfolio() {
  const [filter, setFilter] = useState<(typeof categories)[number]>('All work')
  const [copyState, setCopyState] = useState('')
  const copyTimer = useRef<ReturnType<typeof setTimeout> | null>(null)
  const visibleProjects = projects.filter(
    (project) => filter === 'All work' || project.category === filter,
  )
  useEffect(
    () => () => {
      if (copyTimer.current) clearTimeout(copyTimer.current)
    },
    [],
  )
  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(profile.email)
      setCopyState('Email copied')
    } catch {
      setCopyState('Select the email address to copy it.')
    }
    if (copyTimer.current) clearTimeout(copyTimer.current)
    copyTimer.current = setTimeout(() => setCopyState(''), 3500)
  }
  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <Navigation />
      <main id="main" tabIndex={-1}>
        <section
          className="hero container"
          id="home"
          aria-labelledby="hero-title"
        >
          <div className="hero-copy">
            <a className="availability" href="#contact">
              <span className="status-dot" /> Open to internships & new-grad
              roles <Icon name="arrow" width="12" />
            </a>
            <p className="hero-intro">
              Hey, I’m Roshan{' '}
              <span className="hello-mark" aria-hidden="true">
                ✳
              </span>
            </p>
            <h1 id="hero-title">
              Built from
              <br />
              curiosity.
            </h1>
            <p className="hero-description">
              I turn complex problems into thoughtful software. Computer science
              at IIT Bhilai, with a love for systems, the web, and everything
              underneath.
            </p>
            <div className="hero-actions">
              <a className="button button-light" href="#work">
                Explore my work <Icon name="down" width="17" />
              </a>
              <a
                className="button button-quiet"
                href={profile.github}
                target="_blank"
                rel="noreferrer"
              >
                <Icon name="github" width="18" /> GitHub{' '}
                <Icon name="arrow" width="13" />
              </a>
            </div>
            <div className="hero-footnote">
              <span>
                <Icon name="location" width="14" /> Based in India
              </span>
              <span className="small-divider" />
              <span>Graduating May 2027</span>
            </div>
          </div>
          <div className="hero-art">
            <div className="art-orbit orbit-one" />
            <div className="art-orbit orbit-two" />
            <div className="art-cross cross-one">+</div>
            <div className="art-cross cross-two">+</div>
            <Image
              className="sculpture"
              src="/curiosity-knot.webp"
              alt="An intertwined violet sculpture, a continuous path folding into itself"
              width={720}
              height={720}
              sizes="(max-width: 600px) 90vw, 600px"
              priority
            />
            <div className="art-label label-top">
              <span className="label-icon">
                <Icon name="code" width="17" />
              </span>
              <div>
                Think deeply.<span>Build thoughtfully.</span>
              </div>
            </div>
            <div className="art-label label-bottom">
              <span className="mini-spark">✳</span>
              <span>Always a work in progress.</span>
            </div>
            <span className="art-caption">
              A little structure. A lot of curiosity.
            </span>
          </div>
        </section>
        <div className="toolbelt container">
          <p>Ideas take shape with</p>
          <div>
            {['C++', 'Python', 'Go', 'React', 'PostgreSQL', 'Docker'].map(
              (tool, index) => (
                <span key={tool}>
                  <span
                    className={`tool-symbol tool-symbol-${index}`}
                    aria-hidden="true"
                  >
                    {['⌘', '⌁', '↝', '⚛', '◈', '▦'][index]}
                  </span>
                  {tool}
                </span>
              ),
            )}
          </div>
        </div>

        <section
          className="work-section container section-space"
          id="work"
          aria-labelledby="work-title"
        >
          <div className="section-heading">
            <div>
              <p className="section-note">
                <span /> A few things I’ve built
              </p>
              <h2 id="work-title">
                Selected work<span className="purple-period">.</span>
              </h2>
            </div>
            <p>
              Different problems. Same curiosity.
              <br /> Built to work, made to matter.
            </p>
          </div>
          <div className="work-toolbar">
            <div className="filters" role="group" aria-label="Filter projects">
              {categories.map((category) => (
                <button
                  key={category}
                  type="button"
                  aria-pressed={filter === category}
                  onClick={() => setFilter(category)}
                >
                  {category}
                  {category === 'All work' && <span>4</span>}
                </button>
              ))}
            </div>
            <span className="project-count" role="status">
              {visibleProjects.length} projects
            </span>
          </div>
          <div className="project-grid">
            {visibleProjects.map((project) => {
              const item = work.find((entry) => entry.id === project.id)!
              const primaryLink = item.links[0]
              return (
                <article
                  className={`project project-${item.id}`}
                  key={item.id}
                  id={item.id}
                >
                  <a
                    className="project-visual-link"
                    href={primaryLink.href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`${item.title}: ${primaryLink.label} (opens in a new tab)`}
                  >
                    <ProjectVisual id={item.id} />
                    <span className="visual-open">
                      <Icon name="arrow" width="18" />
                    </span>
                  </a>
                  <div className="project-info">
                    <p className="project-category">{project.label}</p>
                    <div className="project-title-row">
                      <h3>{project.title}</h3>
                      <a
                        href={primaryLink.href}
                        target="_blank"
                        rel="noreferrer"
                        aria-label={`Open ${item.title}`}
                      >
                        <Icon name="arrow" />
                      </a>
                    </div>
                    <p className="project-description">{project.description}</p>
                    <ul className="project-tags">
                      {project.stack.map((tag) => (
                        <li key={tag}>{tag}</li>
                      ))}
                    </ul>
                    <details className="project-details">
                      <summary>
                        Inside the project <span>+</span>
                      </summary>
                      <div className="project-details-body">
                        <h4>{item.title}</h4>
                        <p>{item.summary}</p>
                        <dl className="project-metrics">
                          {item.metrics.slice(0, 2).map((metric) => (
                            <div key={metric.label}>
                              <dt>{metric.value}</dt>
                              <dd>{metric.label}</dd>
                            </div>
                          ))}
                        </dl>
                        <ul>
                          {item.points.map((point) => (
                            <li key={point}>{point}</li>
                          ))}
                        </ul>
                        <div className="project-links">
                          {item.links.map((link) => (
                            <a
                              key={link.href}
                              href={link.href}
                              target="_blank"
                              rel="noreferrer"
                            >
                              {link.label}
                              <Icon name="arrow" width="13" />
                            </a>
                          ))}
                        </div>
                      </div>
                    </details>
                  </div>
                </article>
              )
            })}
          </div>
          <a
            className="github-more"
            href={profile.github}
            target="_blank"
            rel="noreferrer"
          >
            <Icon name="github" width="18" /> There’s more on GitHub{' '}
            <Icon name="arrow" width="14" />
          </a>
        </section>

        <section
          className="about-section section-space"
          id="about"
          aria-labelledby="about-title"
        >
          <div className="container about-grid">
            <div className="about-copy">
              <p className="section-note">
                <span /> The person behind the code
              </p>
              <h2 id="about-title">
                I like knowing
                <br />
                how it works.
              </h2>
              <p>
                Not just what a tool does, but what makes it tick. That
                curiosity has taken me from writing a compiler in C++ to
                training models on fingertip videos.
              </p>
              <p>
                I’m a computer science student at <strong>IIT Bhilai</strong>,
                graduating in 2027. I enjoy the kind of engineering where the
                details matter: a reliable service, a clear interface, a model
                that holds up to measurement.
              </p>
              <a
                className="text-link"
                href={profile.resume}
                target="_blank"
                rel="noreferrer"
              >
                A little more about me{' '}
                <span>
                  Résumé <Icon name="arrow" width="14" />
                </span>
              </a>
            </div>
            <div className="about-side">
              <div className="education-card">
                <span className="education-icon" aria-hidden="true">
                  ↗
                </span>
                <span className="education-date">2027</span>
                <p>Learning. Building. Repeating.</p>
                <h3>IIT Bhilai</h3>
                <p>{education.degree}</p>
                <span className="education-location">
                  <Icon name="location" width="13" /> Chhattisgarh, India
                </span>
              </div>
              <div className="achievement-row">
                <a href={profile.leetcode} target="_blank" rel="noreferrer">
                  <strong>
                    {achievements[0].value}
                    <Icon name="arrow" width="15" />
                  </strong>
                  <span>LeetCode problems solved</span>
                </a>
                <div>
                  <strong>
                    {achievements[1].value}
                    <span className="rank-detail">place</span>
                  </strong>
                  <span>District mathematics olympiad</span>
                </div>
              </div>
            </div>
            <div className="skills-area">
              <h3>My working toolkit</h3>
              <div className="skill-groups">
                {skills
                  .filter((group) =>
                    [
                      'Languages',
                      'Web & Backend',
                      'Machine Learning',
                      'Systems & Tools',
                    ].includes(group.group),
                  )
                  .map((group) => (
                    <div key={group.group}>
                      <h4>{group.group}</h4>
                      <p>{group.items.slice(0, 5).join(' / ')}</p>
                    </div>
                  ))}
              </div>
            </div>
          </div>
        </section>

        <section
          className="experience-section container section-space"
          id="experience"
          aria-labelledby="experience-title"
        >
          <div className="section-heading">
            <div>
              <p className="section-note">
                <span /> Beyond my own projects
              </p>
              <h2 id="experience-title">
                Making it count<span className="purple-period">.</span>
              </h2>
            </div>
            <p>
              Research with a purpose.
              <br /> Contributions to a community.
            </p>
          </div>
          <div className="experience-list">
            <article className="experience-item">
              <div className="experience-date">
                <span>Jun – Aug 2026</span>
                <span>Research</span>
              </div>
              <div className="experience-content">
                <h3>Summer Research Intern</h3>
                <p className="experience-org">
                  S3 Summer Labs, IIT Bhilai <span>with AIIMS Raipur</span>
                </p>
                <p>
                  Built the machine learning and embedded software for NISHAD, a
                  non-invasive anemia-screening device. From LED sequencing on a
                  Raspberry Pi to patient-grouped model validation.
                </p>
                <div className="experience-highlights">
                  <span>481 patients</span>
                  <span>91.4% anemia sensitivity</span>
                </div>
                <a
                  className="text-link"
                  href="https://github.com/roshanraj9136/hb-meter"
                  target="_blank"
                  rel="noreferrer"
                >
                  Explore the research code <Icon name="arrow" width="14" />
                </a>
              </div>
              <span className="experience-symbol" aria-hidden="true">
                ✳
              </span>
            </article>
            <article className="experience-item">
              <div className="experience-date">
                <span>Jun 2026</span>
                <span>Open source</span>
              </div>
              <div className="experience-content">
                <h3>A better experience for everyone.</h3>
                <p className="experience-org">
                  RateMyCourse <span>OpenLake, IIT Bhilai</span>
                </p>
                <p>
                  Five merged contributions to the campus course-review
                  platform, improving authentication security, review privacy,
                  and how sensitive data is handled.
                </p>
                <div className="pull-requests">
                  {pullRequests.map((pr) => (
                    <a
                      href={`https://github.com/OpenLake/RateMyCourse/pull/${pr.number}`}
                      key={pr.number}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`Pull request ${pr.number}: ${pr.title}`}
                      title={pr.title}
                    >
                      <Icon name="branch" width="13" />#{pr.number}
                    </a>
                  ))}
                </div>
                <a
                  className="text-link"
                  href={
                    work.find((item) => item.id === 'open-source')!.links[0]
                      .href
                  }
                  target="_blank"
                  rel="noreferrer"
                >
                  View the contributions <Icon name="arrow" width="14" />
                </a>
              </div>
              <span className="experience-symbol" aria-hidden="true">
                <Icon name="branch" width="36" height="36" />
              </span>
            </article>
          </div>
        </section>

        <section
          className="contact-section container"
          id="contact"
          aria-labelledby="contact-title"
        >
          <div className="contact-orbit" aria-hidden="true" />
          <div className="contact-top">
            <span className="availability">
              <span className="status-dot" /> Open to what’s next
            </span>
            <span className="contact-asterisk" aria-hidden="true">
              ✳
            </span>
          </div>
          <h2 id="contact-title">
            Good things start
            <br />
            with a conversation.
          </h2>
          <p>
            Have an interesting problem, a role, or just a hello?
            <br />
            I’d love to hear from you.
          </p>
          <div className="contact-actions">
            <a className="email-link" href={`mailto:${profile.email}`}>
              {profile.email}
              <Icon name="arrow" width="23" height="23" />
            </a>
            <button
              className="copy-email"
              type="button"
              aria-label="Copy email address"
              onClick={copyEmail}
            >
              <Icon
                name={copyState === 'Email copied' ? 'check' : 'copy'}
                width="17"
              />
            </button>
          </div>
          <span className="copy-feedback" role="status">
            {copyState}
          </span>
          <div className="contact-bottom">
            <span>Let’s build something worth building.</span>
            <a href={profile.resume} target="_blank" rel="noreferrer">
              View résumé <Icon name="arrow" width="14" />
            </a>
          </div>
        </section>
      </main>
      <footer className="site-footer container">
        <a href="#home" className="footer-name">
          Roshan Raj<span>.</span>
        </a>
        <p>Thoughtfully built. Always evolving.</p>
        <div>
          <a href={profile.github} target="_blank" rel="noreferrer">
            GitHub <Icon name="arrow" width="12" />
          </a>
          <a href={profile.linkedin} target="_blank" rel="noreferrer">
            LinkedIn <Icon name="arrow" width="12" />
          </a>
          <a href="#home" className="back-top" aria-label="Back to top">
            <Icon name="down" width="16" />
          </a>
        </div>
      </footer>
    </>
  )
}
