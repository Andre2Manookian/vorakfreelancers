import { Link } from 'react-router-dom'
import { useLanguage } from '../contexts/LanguageContext'
import wsaLogo from '../assets/WSA National Nominee 2026.svg'

export default function Footer() {
  const { t } = useLanguage()
  return (
    <footer style={{
      background: 'var(--bg-secondary)',
      borderTop: '1px solid var(--border)',
      padding: '40px 0 24px',
    }}>
      <div style={{
        maxWidth: '1280px',
        margin: '0 auto',
        padding: '0 24px',
      }}>
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'flex-start',
          flexWrap: 'wrap',
          gap: '32px',
          marginBottom: '32px',
        }}>
          <div>
            <div style={{
              fontSize: '16px',
              fontWeight: '800',
              color: '#0F6E56',
              letterSpacing: '2px',
              marginBottom: '8px',
            }}>
              VORAK FREELANCE
            </div>
            <p style={{
              fontSize: '13px',
              color: 'var(--text-secondary)',
              maxWidth: '240px',
              lineHeight: '1.6',
            }}>
              {t('footer.marketplace')}
            </p>
          </div>

          <div style={{
            display: 'flex',
            gap: '48px',
            flexWrap: 'wrap',
          }}>
            {[
              {
                title: t('footer.platform'),
                links: [
                  ['/talent', t('footer.browseTalent')],
                  ['/services', t('footer.browseServices')],
                  ['/jobs', t('footer.browseJobs')],
                  ['/about', t('footer.about')],
                ]
              },
              {
                title: t('footer.legal'),
                links: [
                  ['/terms', t('footer.terms')],
                  ['/privacy', t('footer.privacy')],
                  ['/faq', t('footer.faq')],
                  ['/roadmap', t('footer.roadmap')],
                ]
              },
              {
                title: t('footer.account'),
                links: [
                  ['/signup', t('nav.signup')],
                  ['/login', t('nav.login')],
                  ['/dashboard', t('nav.dashboard')],
                  ['/settings', t('nav.settings')],
                ]
              },
            ].map(col => (
              <div key={col.title}>
                <div style={{
                  fontSize: '11px',
                  fontWeight: '700',
                  color: 'var(--text-tertiary)',
                  textTransform: 'uppercase',
                  letterSpacing: '0.8px',
                  marginBottom: '12px',
                }}>
                  {col.title}
                </div>
                {col.links.map(([to, label]) => (
                  <Link key={to} to={to} style={{
                    display: 'block',
                    fontSize: '13px',
                    color: 'var(--text-secondary)',
                    textDecoration: 'none',
                    marginBottom: '8px',
                    transition: 'color 0.2s',
                  }}
                    onMouseEnter={e => {
                      e.target.style.color = '#0F6E56'
                    }}
                    onMouseLeave={e => {
                      e.target.style.color =
                        'var(--text-secondary)'
                    }}>
                    {label}
                  </Link>
                ))}
              </div>
            ))}
          </div>
        </div>

        <div style={{
          borderTop: '1px solid var(--border)',
          paddingTop: '20px',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '12px',
        }}>
          <p style={{
            fontSize: '12px',
            color: 'var(--text-tertiary)',
          }}>
            © 2026 Vorak Freelance.
            Founded by Andre Manookian —
            Yerevan, Armenia 🇦🇲
          </p>
          <div style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'flex-end',
            gap: '16px',
            flexWrap: 'wrap',
          }}>
            <a
              href="https://wsa-global.org"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="World Summit Awards"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                flexShrink: 0,
              }}
            >
              <img
                src={wsaLogo}
                alt={t('about.wsaLogoAlt')}
                style={{
                  width: 'clamp(74px, 9vw, 104px)',
                  height: 'auto',
                  display: 'block',
                }}
              />
            </a>
            {[
              ['https://instagram.com/vorakfreelancers',
                '@vorakfreelancers'],
              ['https://tiktok.com/@vorak.freelancers',
                '@vorak.freelancers'],
            ].map(([href, label]) => (
              <a key={href} href={href}
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  fontSize: '12px',
                  color: 'var(--text-tertiary)',
                  textDecoration: 'none',
                  transition: 'color 0.2s',
                }}
                onMouseEnter={e => {
                  e.target.style.color = '#0F6E56'
                }}
                onMouseLeave={e => {
                  e.target.style.color =
                    'var(--text-tertiary)'
                }}>
                {label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}
