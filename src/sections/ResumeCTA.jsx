import { Download, Eye, FileText } from 'lucide-react'
import Button from '../components/Button.jsx'
import { profile } from '../data/profile.js'

export default function ResumeCTA() {
  return (
    <section
      id="resume"
      className="resume-section"
      aria-labelledby="resume-title"
    >
      <div className="container">
        <div className="resume-panel" data-reveal>
          <div className="resume-copy">
            <span className="eyebrow">Resume</span>
            <h2 id="resume-title">Prefer the full picture in one PDF?</h2>
            <p>
              My resume covers the same experience, projects, skills and
              education — ready to share with your team.
            </p>
          </div>

          <div className="resume-actions">
            <Button
              href={profile.resumeUrl}
              download={profile.resumeFileName}
              icon={<Download size={17} />}
            >
              Download CV
            </Button>
            <Button
              href={profile.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              variant="secondary"
              icon={<Eye size={17} />}
            >
              Open in browser
            </Button>
          </div>

          <FileText
            className="resume-watermark"
            size={180}
            aria-hidden="true"
          />
        </div>
      </div>
    </section>
  )
}
