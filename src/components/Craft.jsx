import { useReveal } from '../lib/useReveal'
import { craft, product } from '../data/content'

export default function Craft() {
  useReveal()
  return (
    <section className="section craft" id="craft">
      <div className="container craft__grid">
        <div className="craft__media reveal">
          <img src="/suit-detail.jpg" alt="The Regent — components laid out: jacket, shirt, silk and regalia" loading="lazy" />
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
