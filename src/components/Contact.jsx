import { useRef, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion, useScroll, useTransform } from 'motion/react'
import { profile, contact, stageNo } from '../data'
import { scrollToId } from '../lib/scroll'
import { GitHubIcon, LinkedInIcon, DownloadIcon, MailIcon, PhoneIcon, CopyIcon, CheckIcon } from './Icons'

const YEAR = new Date().getFullYear()
const EASE = [0.22, 1, 0.36, 1]

export function Contact() {
  const reduce = useReducedMotion()
  const sceneRef = useRef(null)
  // The closing scene uses its own image when one is set, and otherwise returns to the hero image.
  const src = contact.image || profile.heroImage
  const [hasImage, setHasImage] = useState(true)

  // Camera pull-back: the scene starts close on the workstation and widens as the section arrives.
  const { scrollYProgress } = useScroll({ target: sceneRef, offset: ['start end', 'end end'] })
  const scale = useTransform(scrollYProgress, [0, 1], reduce ? [1, 1] : [1.28, 1])

  const reveal = reduce
    ? {}
    : {
        initial: { opacity: 0, y: 24 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true, amount: 0.2 },
        transition: { duration: 0.8, ease: EASE },
      }

  const toTop = (e) => {
    e.preventDefault()
    scrollToId('entrance')
  }

  return (
    <section
      id="contact"
      className={`contact ${hasImage ? 'contact--image' : 'contact--plain'}`}
      aria-labelledby="contact-title"
    >
      <div className="contact__scene" ref={sceneRef}>
        {hasImage ? (
          <div className="contact__media">
            <motion.img
              src={src}
              alt={contact.imageAlt}
              width={contact.image ? contact.imageWidth : 1672}
              height={contact.image ? contact.imageHeight : 941}
              loading="lazy"
              decoding="async"
              style={{ scale }}
              onError={() => setHasImage(false)}
            />
            <div className="contact__shade" aria-hidden="true" />
          </div>
        ) : (
          <div className="contact__glow" aria-hidden="true" />
        )}

        <div className="container contact__inner">
          <motion.div className="contact__copy" {...reveal}>
            <p className="stage-tag">
              <span>{stageNo('contact')}</span> Let’s build together
            </p>
            <h2 id="contact-title" className="contact__title">
              {contact.title}
            </h2>
            <p className="contact__sub">{contact.sub}</p>

            <ul className="contact__actions">
              <li>
                <a className="btn btn--primary btn--large" href={`mailto:${profile.email}`}>
                  <MailIcon /> Contact me
                </a>
              </li>
              <li>
                <a className="btn btn--ghost btn--large" href={profile.github} target="_blank" rel="noreferrer">
                  <GitHubIcon /> GitHub
                </a>
              </li>
              <li>
                <a className="btn btn--ghost btn--large" href={profile.linkedin} target="_blank" rel="noreferrer">
                  <LinkedInIcon /> LinkedIn
                </a>
              </li>
              <li>
                <a className="btn btn--ghost btn--large" href={profile.cv} download>
                  <DownloadIcon /> Download CV
                </a>
              </li>
            </ul>

            <div className="contact__direct">
              <p>Or reach me directly</p>
              <div className="contact__direct-row">
                <CopyEmail />
                <a className="contact__phone" href={profile.phoneHref}>
                  <PhoneIcon width={18} height={18} /> {profile.phone}
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      <footer className="footer">
        <div className="container footer__inner">
          <p>© {YEAR} Hasan Mawassi</p>
          <a href="#entrance" className="footer__top" onClick={toTop}>
            Back to the start
          </a>
        </div>
      </footer>
    </section>
  )
}

function CopyEmail() {
  const [copied, setCopied] = useState(false)

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email)
      setCopied(true)
      setTimeout(() => setCopied(false), 2200)
    } catch {
      window.location.href = `mailto:${profile.email}`
    }
  }

  return (
    <button type="button" className="copy" onClick={copy} aria-label={`Copy email address ${profile.email}`}>
      <span className="copy__text">{profile.email}</span>
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={copied ? 'ok' : 'copy'}
          className={`copy__state ${copied ? 'is-ok' : ''}`}
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.8 }}
          transition={{ duration: 0.15 }}
        >
          {copied ? (
            <>
              <CheckIcon width={16} height={16} /> Copied
            </>
          ) : (
            <>
              <CopyIcon width={16} height={16} /> Copy
            </>
          )}
        </motion.span>
      </AnimatePresence>
      <span className="sr-only" aria-live="polite">
        {copied ? 'Email address copied' : ''}
      </span>
    </button>
  )
}
