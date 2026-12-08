import { useEffect } from 'react'
import { useLanguage } from '../contexts/LanguageContext'
import wsaLogo from '../assets/WSA National Nominee 2026.svg'
import './About.css'

export default function About() {
  const { t } = useLanguage()

  useEffect(() => {
    document.title = t('about.pageTitle')
  }, [t])

  return (
    <main className="about-page">
      <header className="about-hero">
        <h1>{t('about.title')}</h1>
        <p>{t('about.intro')}</p>
      </header>

      <section className="about-section">
        <div className="about-founder-grid">
          <div>
            <h2>{t('about.founderTitle')}</h2>
            <p>{t('about.founderBio')}</p>
            <a
              className="about-founder-link"
              href="https://linkedin.com/in/andre-manookian-3866a1357"
              target="_blank"
              rel="noopener noreferrer"
            >
              {t('about.linkedin')}
            </a>
          </div>
          <div className="about-founder-mark" aria-label="Andre Manookian">AM</div>
        </div>
      </section>

      <section className="about-section">
        <div className="about-wsa-grid">
          <a href="https://wsa-global.org" target="_blank" rel="noopener noreferrer" aria-label="World Summit Awards">
            <img className="about-wsa-logo" src={wsaLogo} alt={t('about.wsaLogoAlt')} />
          </a>
          <div>
            <h2>{t('about.wsaTitle')}</h2>
            <p>{t('about.wsaText')}</p>
          </div>
        </div>
      </section>

      <section className="about-section">
        <h2>{t('about.eventsTitle')}</h2>
        <p>{t('about.eventsIntro')}</p>
        <div className="about-event-grid">
          <article className="about-event">
            <h3>{t('about.forumTitle')}</h3>
            <p>{t('about.forumText')}</p>
          </article>
          <article className="about-event">
            <h3>{t('about.siliconTitle')}</h3>
            <p>{t('about.siliconText')}</p>
          </article>
        </div>
      </section>

      <section className="about-section about-vision">
        <h2>{t('about.visionTitle')}</h2>
        <p>{t('about.visionText')}</p>
      </section>
    </main>
  )
}
