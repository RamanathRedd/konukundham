import { useEffect, useRef, useState } from 'react'
import type { CSSProperties } from 'react'
import type { Product } from '../types/product'

interface ProductCardProps {
  product: Product
  revealDelay: string
}

export function ProductCard({ product, revealDelay }: ProductCardProps) {
  const cardRef = useRef<HTMLElement>(null)
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const card = cardRef.current
    if (!card) return

    if (typeof IntersectionObserver === 'undefined') {
      const frame = window.requestAnimationFrame(() => setIsVisible(true))
      return () => window.cancelAnimationFrame(frame)
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          setIsVisible(true)
          observer.unobserve(entry.target)
        }
      },
      { threshold: 0.14, rootMargin: '0px 0px -24px 0px' },
    )

    observer.observe(card)
    return () => observer.disconnect()
  }, [])

  return (
    <article
      className={`product-card${isVisible ? ' is-visible' : ''}`}
      ref={cardRef}
      style={{ transitionDelay: revealDelay } as CSSProperties}
    >
      <a
        className={`product-image product-image--${product.color}`}
        href={product.productUrl}
        target="_blank"
        rel="noreferrer"
        aria-label={`View #${String(product.number).padStart(2, '0')} ${product.name} on ${product.retailer}`}
      >
        <img src={product.imageUrl} alt={product.imageAlt} loading="lazy" />
        <span className="product-category">{product.category}</span>
        <span className="product-number">
          #{String(product.number).padStart(2, '0')}
        </span>
        <span className="product-arrow" aria-hidden="true">
          <svg viewBox="0 0 20 20" fill="none">
            <path d="M4.5 10h10m-4-4 4 4-4 4" />
          </svg>
        </span>
      </a>
      <div className="product-info">
        <h3>{product.name}</h3>
        <span className="retailer-label">Shop on {product.retailer}</span>
      </div>
    </article>
  )
}
