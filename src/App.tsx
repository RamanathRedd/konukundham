import { useMemo, useState } from "react";
import { ProductCard } from "./components/ProductCard";
import { products, productCategories } from "./data/products";
import "./App.css";

const currentYear = new Date().getFullYear();
const contactEmail = "konukundham@gmail.com";
const socialLinks = [
  {
    name: "Instagram",
    icon: "instagram",
    url: "https://www.instagram.com/konukundham?fqnt=b21ibHZqMTlxNmxy",
  },
  {
    name: "YouTube",
    icon: "youtube",
    url: "https://www.youtube.com/@Konukundham",
  },
  {
    name: "Facebook",
    icon: "facebook",
    url: "https://www.facebook.com/share/19SjdxwuBp/",
  },
  { name: "Telegram", icon: "telegram", url: "https://t.me/konukundham" },
] as const;

function App() {
  const [query, setQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");

  const visibleProducts = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
    const numberQuery = normalizedQuery.replace(/^#/, "");

    return products.filter((product) => {
      const matchesCategory =
        activeCategory === "All" || product.category === activeCategory;
      const matchesNumber =
        numberQuery.length > 0 &&
        String(product.number).padStart(2, "0").includes(numberQuery);
      const matchesQuery =
        normalizedQuery.length === 0 ||
        `${product.name} ${product.category}`
          .toLowerCase()
          .includes(normalizedQuery) ||
        matchesNumber;

      return matchesCategory && matchesQuery;
    });
  }, [activeCategory, query]);

  return (
    <main className="storefront">
      <header className="topbar">
        <a className="brand" href="#home" aria-label="Konukundham home">
          <img
            className="brand-mark"
            src="/konukundham-logo.png"
            alt=""
            aria-hidden="true"
          />
          <span>Konukundham</span>
        </a>
        <span className="topbar-note">Your Daily Finds</span>
      </header>

      <section className="intro" id="home">
        <div className="intro-copy">
          <span className="eyebrow">
            <span className="eyebrow-dot" />
            FIND BETTER, FASTER
          </span>
          <h1>
            Finds you’ll
            <br />
            <span>fall for.</span>
          </h1>
          <p>Thoughtful picks for the things you love.</p>
        </div>
        <div className="intro-logo-wrap" aria-hidden="true">
          <img className="intro-logo" src="/shopping-cart-icon.png" alt="" />
        </div>
      </section>

      <section className="browse" aria-label="Browse products">
        <label className="search-box">
          <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            className="search-icon"
            fill="none"
          >
            <circle cx="10.8" cy="10.8" r="6.8" />
            <path d="m16 16 4.2 4.2" />
          </svg>
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search your next favourite..."
            aria-label="Search products"
          />
          <span className="search-shortcut" aria-hidden="true">
            ⌕
          </span>
        </label>

        <div className="category-list" aria-label="Filter by category">
          {productCategories.map((category) => (
            <button
              className={`category-chip${activeCategory === category ? " is-active" : ""}`}
              key={category}
              type="button"
              onClick={() => setActiveCategory(category)}
              aria-pressed={activeCategory === category}
            >
              {category}
            </button>
          ))}
        </div>
      </section>

      <section className="product-section" aria-labelledby="product-heading">
        <div className="section-heading">
          <div>
            <span className="section-kicker">Made for your mood</span>
            <h2 id="product-heading">
              {activeCategory === "All" ? "Little obsessions" : activeCategory}
            </h2>
          </div>
          <span className="product-count">
            {visibleProducts.length.toString().padStart(2, "0")} finds
          </span>
        </div>

        {visibleProducts.length > 0 ? (
          <div className="product-grid">
            {visibleProducts.map((product, index) => (
              <ProductCard
                key={product.id}
                product={product}
                revealDelay={`${index * 55}ms`}
              />
            ))}
          </div>
        ) : (
          <div className="empty-state">
            <span aria-hidden="true">✳</span>
            <p>No finds just yet. Try another search.</p>
          </div>
        )}
      </section>

      <footer className="footer-note">
        <span className="footer-legend">Discover. Explore. Find the Best.</span>
        <p className="footer-tagline">Follow us for more amazing finds</p>
        <nav className="social-links" aria-label="Social media">
          {socialLinks.map((social) => (
            <a
              className="social-link"
              href={social.url}
              key={social.name}
              target="_blank"
              rel="noreferrer"
            >
              <svg
                className={`social-icon social-icon--${social.icon}`}
                viewBox="0 0 24 24"
                fill="none"
                aria-hidden="true"
              >
                {social.icon === "instagram" && (
                  <>
                    <rect x="3.5" y="3.5" width="17" height="17" rx="5" />
                    <circle cx="12" cy="12" r="4" />
                    <circle
                      className="social-icon-dot"
                      cx="17.7"
                      cy="6.8"
                      r="1"
                    />
                  </>
                )}
                {social.icon === "youtube" && (
                  <>
                    <path d="M21 7.5a2.5 2.5 0 0 0-1.8-1.8C17.6 5.2 12 5.2 12 5.2s-5.6 0-7.2.5A2.5 2.5 0 0 0 3 7.5 26 26 0 0 0 2.5 12c0 1.5.2 3 .5 4.5a2.5 2.5 0 0 0 1.8 1.8c1.6.5 7.2.5 7.2.5s5.6 0 7.2-.5a2.5 2.5 0 0 0 1.8-1.8c.3-1.5.5-3 .5-4.5s-.2-3-.5-4.5Z" />
                    <path
                      className="social-icon-fill"
                      d="m10 15.5 5-3.5-5-3.5v7Z"
                    />
                  </>
                )}
                {social.icon === "facebook" && (
                  <path
                    className="social-icon-fill"
                    d="M13.5 21v-8h2.7l.4-3h-3.1V8.1c0-.9.3-1.6 1.7-1.6h1.5V3.8c-.3 0-1.3-.1-2.5-.1-2.5 0-4.2 1.5-4.2 4.3V10H7.2v3H10v8h3.5Z"
                  />
                )}
                {social.icon === "telegram" && (
                  <path
                    className="social-icon-fill"
                    d="m21.4 4.1-2.8 14.4c-.2.9-1.2 1.3-1.9.8l-4.9-3.6-2.7 3.6c-.5.7-1.5.5-1.8-.3l-1.7-5.2-4.8-1.6c-.9-.3-1-1.5-.1-1.9l18.7-7.2c1-.4 2.1.4 2 1Zm-12.1 9.8 8.6-7.9-10.1 7.4 1.2 3.7.3-3.2Z"
                  />
                )}
              </svg>
              {social.name}
            </a>
          ))}
        </nav>
        <p className="affiliate-disclaimer">
          The products listed on this page contain affiliate links. When you
          purchase any product, Konukundham may earn a commission. If you have
          any queries, please contact us using the email below.
        </p>
        <a
          className="contact-link"
          href={`mailto:${contactEmail}?subject=Contact%20or%20collaboration`}
          aria-label={`Contact or collaborate by email at ${contactEmail}`}
        >
          <svg viewBox="0 0 20 20" fill="none" aria-hidden="true">
            <rect x="2.5" y="4" width="15" height="12" rx="2" />
            <path d="m3.5 5 6.5 5.2L16.5 5" />
          </svg>
          <span className="contact-label">Contact &amp; collaborations :</span>
          <span className="contact-email">{contactEmail}</span>
        </a>
        <span className="copyright">
          © {currentYear} Konukundham. All rights reserved.
        </span>
      </footer>
    </main>
  );
}

export default App;
