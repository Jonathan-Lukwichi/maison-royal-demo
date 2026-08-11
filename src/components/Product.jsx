import { useReveal } from '../lib/useReveal'
import { product } from '../data/content'

export default function Product() {
  useReveal()
  return (
    <section className="section prod" id="product">
      <div className="container prod__grid">
        <div className="reveal">
          <p className="eyebrow">The Piece</p>
          <h2 className="display prod__name">{product.name}</h2>
          <p className="prod__sub">{product.sub}</p>
          <p className="prod__desc">{product.desc}</p>
          <div className="prod__price">
            <b>{product.price}</b>
            <span>Made to order</span>
          </div>
          <div className="prod__actions">
            <a className="btn btn--gold" href="#order">Order on WhatsApp</a>
            <a className="btn btn--ghost" href="#craft">See the detail</a>
          </div>
        </div>
        <div className="prod__media reveal">
          <img src="/suit-hero.jpg" alt={`${product.name} — ${product.sub}`} loading="lazy" />
        </div>
      </div>
    </section>
  )
}
