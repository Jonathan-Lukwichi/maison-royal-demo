import { useState } from 'react'
import { useReveal } from '../lib/useReveal'
import { useContent } from '../lib/i18n'

const WaIcon = () => (
  <svg className="btn__wa" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M17.5 14.4c-.3-.15-1.77-.87-2.04-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.95 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48s1.06 2.88 1.21 3.08c.15.2 2.1 3.2 5.08 4.49.71.3 1.26.49 1.69.63.71.22 1.36.19 1.87.12.57-.09 1.77-.72 2.02-1.42.25-.7.25-1.3.17-1.42-.07-.13-.27-.2-.57-.35zM12 2A10 10 0 0 0 3.5 17.2L2 22l4.9-1.5A10 10 0 1 0 12 2zm0 18.2c-1.5 0-2.96-.4-4.24-1.16l-.3-.18-3.13.96.99-3.05-.2-.31A8.2 8.2 0 1 1 12 20.2z" />
  </svg>
)

export default function Order() {
  useReveal()
  const c = useContent()
  const { brand, product, order, ui } = c
  const [size, setSize] = useState('')
  const [qty, setQty] = useState(1)

  const waLink = () => {
    const w = ui.wa
    const lines = [
      `${w.hello} ${brand.name} 👑`,
      `${w.want} ${product.name} — ${product.sub}.`,
      size ? `${w.size}: ${size}` : `${w.size}: ${w.sizeTBD}`,
      `${w.qty}: ${qty}`,
      w.confirm,
    ]
    return `https://wa.me/${brand.whatsapp}?text=${encodeURIComponent(lines.join('\n'))}`
  }

  return (
    <section className="section order" id="order">
      <div className="container">
        <div className="order__card reveal">
          <div className="order__head">
            <p className="eyebrow" style={{ justifyContent: 'center' }}>{order.tag}</p>
            <h2 className="display">{order.title}</h2>
            <p className="lede" style={{ marginTop: 14 }}>{order.sub}</p>
          </div>

          <div className="order__row">
            <span className="order__label">{product.sizeLabel}</span>
            <div className="sizes">
              {product.sizes.map((s) => (
                <button
                  key={s}
                  type="button"
                  className={`size ${size === s ? 'size--on' : ''}`}
                  onClick={() => setSize(s)}
                  aria-pressed={size === s}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>

          <div className="order__row">
            <span className="order__label">{ui.quantity}</span>
            <div className="qty">
              <button type="button" onClick={() => setQty((q) => Math.max(1, q - 1))} aria-label="-">–</button>
              <span>{qty}</span>
              <button type="button" onClick={() => setQty((q) => Math.min(20, q + 1))} aria-label="+">+</button>
            </div>
          </div>

          <a className="btn btn--gold order__submit" href={waLink()} target="_blank" rel="noopener noreferrer">
            <WaIcon /> {size ? ui.orderSize(size) : ui.orderOnWhatsApp}
          </a>
          <p className="order__note">{order.note}</p>
          <p className="order__mini">
            {ui.preferEmail}{' '}
            <a href={`mailto:${brand.email}?subject=${encodeURIComponent(`${ui.emailSubject} — ${product.name}`)}`}>{brand.email}</a>
          </p>
        </div>
      </div>
    </section>
  )
}
