import { useState } from 'react'
import { resumeData } from './data/resumeData'
import './App.css'

function PhoneIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="contact-icon">
      <path
        fill="currentColor"
        d="M6.62 10.79a15.05 15.05 0 0 0 6.59 6.59l2.2-2.2a1 1 0 0 1 1.02-.24c1.12.37 2.33.57 3.57.57a1 1 0 0 1 1 1V20a1 1 0 0 1-1 1C10.61 21 3 13.39 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.24.2 2.45.57 3.57a1 1 0 0 1-.25 1.02l-2.2 2.2Z"
      />
    </svg>
  )
}

function MailIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="contact-icon">
      <path
        fill="currentColor"
        d="M20 4H4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2Zm0 4-8 5-8-5V6l8 5 8-5v2Z"
      />
    </svg>
  )
}

function PinIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="contact-icon">
      <path
        fill="currentColor"
        d="M12 2a7 7 0 0 0-7 7c0 5.25 7 13 7 13s7-7.75 7-13a7 7 0 0 0-7-7Zm0 9.5A2.5 2.5 0 1 1 14.5 9 2.5 2.5 0 0 1 12 11.5Z"
      />
    </svg>
  )
}

function PrintIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="btn-icon">
      <path
        fill="currentColor"
        d="M19 8H5a3 3 0 0 0-3 3v6h4v4h12v-4h4v-6a3 3 0 0 0-3-3Zm-3 11H8v-5h8v5Zm3-7a1 1 0 1 1 1-1 1 1 0 0 1-1 1ZM18 3H6v4h12V3Z"
      />
    </svg>
  )
}

function SkillDiamonds({ level, max = 5 }) {
  return (
    <span className="skill-diamonds" aria-label={`${level} out of ${max}`}>
      {Array.from({ length: max }).map((_, idx) => (
        <span
          key={idx}
          className={`diamond ${idx < level ? 'diamond--filled' : 'diamond--empty'}`}
        />
      ))}
    </span>
  )
}

function App() {
  const [copied, setCopied] = useState(false)

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(resumeData.contact.email)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      window.location.href = resumeData.contact.emailHref
    }
  }

  return (
    <div className="page-shell">
      <div className="action-bar no-print">
        <button type="button" className="action-btn" onClick={handleCopyEmail}>
          {copied ? 'Email Copied!' : 'Copy Email'}
        </button>
        <button
          type="button"
          className="action-btn action-btn--primary"
          onClick={() => window.print()}
        >
          <PrintIcon />
          <span>Print / Save PDF</span>
        </button>
      </div>

      <main className="resume-sheet">
        <header className="resume-header">
          <div className="monogram" aria-hidden="true">
            <span>{resumeData.monogram.left}</span>
            <span className="monogram-diamond" />
            <span>{resumeData.monogram.right}</span>
          </div>

          <h1 className="resume-name">{resumeData.name}</h1>
          <p className="resume-role">{resumeData.role}</p>

          <div className="contact-strip">
            <a className="contact-item" href={resumeData.contact.phoneHref}>
              <PhoneIcon />
              <span>{resumeData.contact.phone}</span>
            </a>

            <a className="contact-item" href={resumeData.contact.emailHref}>
              <MailIcon />
              <span>{resumeData.contact.email}</span>
            </a>

            <div className="contact-item">
              <PinIcon />
              <span>{resumeData.contact.location}</span>
            </div>
          </div>
        </header>

        <div className="resume-body">
          <aside className="resume-sidebar">
            <section className="resume-section">
              <h2 className="section-heading">Education</h2>
              {resumeData.education.map((edu) => (
                <div key={edu.degree} className="sidebar-item">
                  <h3 className="sidebar-item-title">{edu.degree}</h3>
                  <p className="sidebar-item-meta">{edu.period}</p>
                  <p className="sidebar-item-sub">{edu.institution}</p>
                </div>
              ))}
            </section>

            <section className="resume-section">
              <h2 className="section-heading">Achievements</h2>
              {resumeData.achievements.map((award) => (
                <div key={award.title} className="sidebar-item">
                  <h3 className="sidebar-item-title">{award.title}</h3>
                  <p className="sidebar-item-meta">
                    {award.year} &middot; {award.organization}
                  </p>
                  <p className="sidebar-item-sub">{award.description}</p>
                </div>
              ))}
            </section>

            <section className="resume-section">
              <h2 className="section-heading">Skills</h2>
              <ul className="skills-list">
                {resumeData.skills.map((skill) => (
                  <li key={skill.label} className="skill-row">
                    <span className="skill-label">{skill.label}</span>
                    <SkillDiamonds level={skill.level} />
                  </li>
                ))}
              </ul>
            </section>

            <section className="resume-section">
              <h2 className="section-heading">Strengths</h2>
              <ul className="strengths-list">
                {resumeData.strengths.map((strength) => (
                  <li key={strength} className="strength-item">
                    <span className="bullet-diamond" aria-hidden="true" />
                    <span>{strength}</span>
                  </li>
                ))}
              </ul>
            </section>
          </aside>

          <div className="resume-main">
            <section className="resume-section">
              <h2 className="section-heading">Professional Summary</h2>
              <p className="summary-text">{resumeData.summary}</p>
            </section>

            <section className="resume-section">
              <h2 className="section-heading">Experience</h2>

              <div className="experience-list">
                {resumeData.experience.map((job) => (
                  <article key={`${job.company}-${job.period}`} className="experience-entry">
                    <div className="experience-meta">
                      <h3 className="company-name">
                        {job.company}
                        {job.location ? ` — ${job.location}` : ''}
                      </h3>
                      <p className="job-period">{job.period}</p>
                    </div>

                    <div className="experience-content">
                      <span className="timeline-diamond" aria-hidden="true" />
                      <h3 className="job-role">{job.role}</h3>

                      {job.projects ? (
                        <div className="projects-group">
                          <p className="projects-label">Notable Projects:</p>
                          {job.projects.map((project) => (
                            <div key={project.name} className="project-block">
                              <h4 className="project-name">{project.name}</h4>
                              <ul className="bullet-list">
                                {project.highlights.map((point) => (
                                  <li key={point}>{point}</li>
                                ))}
                              </ul>
                            </div>
                          ))}
                        </div>
                      ) : (
                        <ul className="bullet-list">
                          {job.highlights.map((point) => (
                            <li key={point}>{point}</li>
                          ))}
                        </ul>
                      )}
                    </div>
                  </article>
                ))}
              </div>
            </section>

            <section className="resume-section">
              <h2 className="section-heading">Links</h2>
              <ul className="links-list">
                {resumeData.links.map((link) => (
                  <li key={link.label} className="link-item">
                    <span className="bullet-diamond" aria-hidden="true" />
                    <span className="link-label">{link.label}:</span>
                    <a href={link.href} className="link-anchor">
                      {link.text}
                    </a>
                  </li>
                ))}
              </ul>
            </section>
          </div>
        </div>
      </main>
    </div>
  )
}

export default App
