import { useEffect, useState } from 'react'
import { useI18n } from '../lib/i18n'

const WaIcon = () => (
  <svg className="btn__wa" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M17.5 14.4c-.3-.15-1.77-.87-2.04-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.95 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48s1.06 2.88 1.21 3.08c.15.2 2.1 3.2 5.08 4.49.71.3 1.26.49 1.69.63.71.22 1.36.19 1.87.12.57-.09 1.77-.72 2.02-1.42.25-.7.25-1.3.17-1.42-.07-.13-.27-.2-.57-.35zM12 2A10 10 0 0 0 3.5 17.2L2 22l4.9-1.5A10 10 0 1 0 12 2zm0 18.2c-1.5 0-2.96-.4-4.24-1.16l-.3-.18-3.13.96.99-3.05-.2-.31A8.2 8.2 0 1 1 12 20.2z" />
  </svg>
)

export default function Nav() {
  const { lang, setLang, c } = useI18n()
  const [solid, setSolid] = useState(false)
  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])
  return (
    <nav className={`nav ${solid ? 'nav--solid' : ''}`}>
      <a className="nav__brand" href="#top" aria-label={c.brand.name}>
        <span className="nav__mono">{c.brand.monogram}</span>
        <span className="nav__word">{c.brand.name}</span>
      </a>
      <div className="nav__right">
        <div className="nav__lang" role="group" aria-label="Language">
          <button className={lang === 'en' ? 'is-on' : ''} onClick={() => setLang('en')} aria-pressed={lang === 'en'}>EN</button>
          <span className="nav__lang-sep">/</span>
          <button className={lang === 'fr' ? 'is-on' : ''} onClick={() => setLang('fr')} aria-pressed={lang === 'fr'}>FR</button>
        </div>
        <a className="btn btn--gold nav__cta" href="#order">
          <WaIcon /> {c.ui.order}
        </a>
      </div>
    </nav>
  )
}
