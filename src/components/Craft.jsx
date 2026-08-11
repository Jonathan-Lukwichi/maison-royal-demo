import { useReveal } from '../lib/useReveal'
import { useContent } from '../lib/i18n'

export default function Craft() {
  useReveal()
  const c = useContent()
  const { craft, product } = c
  return (
    <section className="section craft" id="craft">
      <div className="container craft__grid">
        <div className="craft__media reveal">
          <img src={product.detailImage} alt={`${product.name} — ${craft.title}`} loading="lazy" />
        </div>
        <div className="reveal">
          <p className="eyebrow">{craft.tag}</p>
          <h2 className="display">{craft.title}</h2>
          <p className="prod__desc">{craft.p}</p>
          <ul className="feat">
            {product.features.map(([k, v]) => (
              <li key={k}>
                <b>{k}</b>
                <span>{v}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
