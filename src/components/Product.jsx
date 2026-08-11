import { useReveal } from '../lib/useReveal'
import { useContent } from '../lib/i18n'

export default function Product() {
  useReveal()
  const c = useContent()
  const { product, ui } = c
  return (
    <section className="section prod" id="product">
      <div className="container prod__grid">
        <div className="reveal">
          <p className="eyebrow">{product.eyebrow}</p>
          <h2 className="display prod__name">{product.name}</h2>
          <p className="prod__sub">{product.sub}</p>
          <p className="prod__desc">{product.desc}</p>
          <div className="prod__price">
            <b>{product.price}</b>
            <span>{ui.madeToOrder}</span>
          </div>
          <div className="prod__actions">
            <a className="btn btn--gold" href="#order">{ui.orderOnWhatsApp}</a>
            <a className="btn btn--ghost" href="#craft">{ui.seeDetail}</a>
          </div>
        </div>
        <div className="prod__media reveal">
          <img src={product.heroImage} alt={`${product.name} — ${product.sub}`} loading="lazy" />
        </div>
      </div>
    </section>
  )
}
