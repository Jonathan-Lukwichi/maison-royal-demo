import { useContent } from '../lib/i18n'

export default function Footer() {
  const c = useContent()
  const { brand, ui } = c
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__grid">
          <div>
            <div className="footer__brand">
              <span className="nav__mono">{brand.monogram}</span>
              <span className="nav__word">{brand.name}</span>
            </div>
            <p className="footer__tag">{brand.tagline}</p>
          </div>
          <nav className="footer__links" aria-label="Footer">
            <a href="#product">{ui.footer.product}</a>
            <a href="#craft">{ui.footer.detail}</a>
            <a href="#order">{ui.footer.order}</a>
            <a href={brand.instagram} target="_blank" rel="noopener noreferrer">Instagram</a>
            <a href={`mailto:${brand.email}`}>{brand.email}</a>
          </nav>
        </div>
        <div className="footer__credit">
          <span className="footer__crown">♛</span>
          <span><b>Made by LWC Group Marketing</b> — Your partner in marketing design</span>
        </div>

        <div className="footer__legal">
          <span>© {2026} {brand.name}. {ui.madeToOrder}.</span>
          <span>{brand.tagline}</span>
        </div>
      </div>
    </footer>
  )
}
