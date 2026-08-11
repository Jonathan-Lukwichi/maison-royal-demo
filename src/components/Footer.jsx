import { brand } from '../data/content'

export default function Footer() {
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
            <a href="#product">The Regent</a>
            <a href="#craft">The Detail</a>
            <a href="#order">Order</a>
            <a href={brand.instagram} target="_blank" rel="noopener noreferrer">Instagram</a>
            <a href={`mailto:${brand.email}`}>{brand.email}</a>
          </nav>
        </div>
        <div className="footer__legal">
          <span>© {2026} {brand.name}. Made to order.</span>
          <span>Dressed to Reign.</span>
        </div>
      </div>
    </footer>
  )
}
