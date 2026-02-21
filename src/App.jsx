import React, { useState, useEffect } from 'react';

const styles = `
  @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,700;0,900;1,400;1,700&family=DM+Sans:wght@300;400;500&display=swap');

  * { margin: 0; padding: 0; box-sizing: border-box; }

  :root {
    --cream: #fdf6ec;
    --warm-white: #faf7f2;
    --amber: #c97b2e;
    --amber-light: #e8973d;
    --dark: #1a1208;
    --dark-mid: #2e1f0e;
    --muted: #8a7560;
    --rose: #c4534a;
  }

  body {
    font-family: 'DM Sans', sans-serif;
    background: var(--cream);
    color: var(--dark);
    overflow-x: hidden;
  }

  /* ── NAV ── */
  .nav {
    position: fixed;
    top: 0; left: 0; right: 0;
    z-index: 100;
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 22px 6%;
    mix-blend-mode: normal;
    transition: background 0.4s ease, backdrop-filter 0.4s ease;
  }
  .nav.scrolled {
    background: rgba(253,246,236,0.88);
    backdrop-filter: blur(16px);
    border-bottom: 1px solid rgba(201,123,46,0.15);
  }
  .nav-logo {
    font-family: 'Playfair Display', serif;
    font-size: 1.4rem;
    font-weight: 700;
    color: var(--dark);
    letter-spacing: -0.5px;
    display: flex;
    align-items: center;
    gap: 10px;
  }
  .nav-logo span {
    display: inline-block;
    width: 30px; height: 30px;
    background: var(--amber);
    border-radius: 50%;
    flex-shrink: 0;
  }
  .nav-links {
    display: flex;
    gap: 36px;
    align-items: center;
  }
  .nav-links a {
    font-size: 0.88rem;
    font-weight: 400;
    letter-spacing: 0.06em;
    text-transform: uppercase;
    color: var(--muted);
    text-decoration: none;
    transition: color 0.2s;
  }
  .nav-links a:hover { color: var(--dark); }
  .nav-cta {
    background: var(--dark);
    color: var(--cream) !important;
    padding: 11px 26px;
    border-radius: 4px;
    font-size: 0.82rem !important;
    letter-spacing: 0.1em !important;
    transition: background 0.2s !important;
  }
  .nav-cta:hover { background: var(--dark-mid) !important; color: var(--cream) !important; }

  /* ── HERO ── */
  .hero {
    min-height: 100vh;
    display: grid;
    grid-template-columns: 1fr 1fr;
    align-items: center;
    padding: 100px 6% 80px;
    gap: 60px;
    background: var(--cream);
    position: relative;
    overflow: hidden;
  }
  .hero::before {
    content: '';
    position: absolute;
    top: -200px; right: -200px;
    width: 700px; height: 700px;
    background: radial-gradient(circle, rgba(201,123,46,0.12) 0%, transparent 70%);
    pointer-events: none;
  }
  .hero-tag {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    font-size: 0.75rem;
    letter-spacing: 0.18em;
    text-transform: uppercase;
    color: var(--amber);
    font-weight: 500;
    margin-bottom: 28px;
  }
  .hero-tag::before {
    content: '';
    display: inline-block;
    width: 24px; height: 1px;
    background: var(--amber);
  }
  .hero h1 {
    font-family: 'Playfair Display', serif;
    font-size: clamp(3.2rem, 5.5vw, 5.5rem);
    line-height: 1.08;
    font-weight: 900;
    margin-bottom: 28px;
    letter-spacing: -1.5px;
  }
  .hero h1 em {
    font-style: italic;
    color: var(--amber);
    display: block;
  }
  .hero-desc {
    font-size: 1.05rem;
    line-height: 1.75;
    color: var(--muted);
    max-width: 420px;
    margin-bottom: 48px;
    font-weight: 300;
  }
  .hero-actions {
    display: flex;
    gap: 16px;
    align-items: center;
  }
  .btn-primary {
    background: var(--amber);
    color: white;
    border: none;
    padding: 15px 34px;
    border-radius: 4px;
    font-size: 0.85rem;
    letter-spacing: 0.1em;
    text-transform: uppercase;
    font-weight: 500;
    cursor: pointer;
    transition: background 0.2s, transform 0.2s;
    font-family: 'DM Sans', sans-serif;
  }
  .btn-primary:hover { background: var(--amber-light); transform: translateY(-1px); }
  .btn-ghost {
    background: none;
    border: 1.5px solid rgba(26,18,8,0.2);
    color: var(--dark);
    padding: 15px 34px;
    border-radius: 4px;
    font-size: 0.85rem;
    letter-spacing: 0.1em;
    text-transform: uppercase;
    font-weight: 500;
    cursor: pointer;
    transition: border-color 0.2s, transform 0.2s;
    font-family: 'DM Sans', sans-serif;
  }
  .btn-ghost:hover { border-color: var(--amber); color: var(--amber); transform: translateY(-1px); }

  .hero-right {
    position: relative;
    display: flex;
    align-items: center;
    justify-content: center;
  }
  .hero-img-wrap {
    position: relative;
    width: 100%;
    max-width: 520px;
  }
  .hero-img-wrap img {
    width: 100%;
    border-radius: 12px;
    display: block;
    aspect-ratio: 4/5;
    object-fit: cover;
  }
  .hero-badge {
    position: absolute;
    bottom: -20px;
    left: -30px;
    background: var(--dark);
    color: var(--cream);
    padding: 20px 24px;
    border-radius: 8px;
    font-size: 0.78rem;
    letter-spacing: 0.05em;
    line-height: 1.6;
  }
  .hero-badge strong {
    display: block;
    font-family: 'Playfair Display', serif;
    font-size: 1.5rem;
    color: var(--amber);
    line-height: 1.1;
    margin-bottom: 4px;
  }
  .hero-stat-row {
    display: flex;
    gap: 40px;
    margin-top: 48px;
    padding-top: 40px;
    border-top: 1px solid rgba(26,18,8,0.1);
  }
  .hero-stat h3 {
    font-family: 'Playfair Display', serif;
    font-size: 2rem;
    font-weight: 700;
    color: var(--amber);
    line-height: 1;
    margin-bottom: 4px;
  }
  .hero-stat p {
    font-size: 0.78rem;
    color: var(--muted);
    letter-spacing: 0.05em;
    text-transform: uppercase;
  }

  /* ── MARQUEE ── */
  .marquee-section {
    overflow: hidden;
    background: var(--dark);
    padding: 18px 0;
    white-space: nowrap;
  }
  .marquee-track {
    display: inline-flex;
    gap: 0;
    animation: marquee 22s linear infinite;
  }
  .marquee-item {
    font-family: 'Playfair Display', serif;
    font-style: italic;
    font-size: 0.9rem;
    color: rgba(253,246,236,0.4);
    padding: 0 32px;
    display: inline-flex;
    align-items: center;
    gap: 32px;
    flex-shrink: 0;
  }
  .marquee-item::after {
    content: '◆';
    color: var(--amber);
    font-size: 0.5rem;
  }
  @keyframes marquee {
    from { transform: translateX(0); }
    to   { transform: translateX(-50%); }
  }

  /* ── MENU SECTION ── */
  .menu-section {
    padding: 120px 6%;
    background: var(--warm-white);
  }
  .section-header {
    display: flex;
    justify-content: space-between;
    align-items: flex-end;
    margin-bottom: 60px;
  }
  .section-tag {
    font-size: 0.72rem;
    letter-spacing: 0.2em;
    text-transform: uppercase;
    color: var(--amber);
    font-weight: 500;
    margin-bottom: 12px;
  }
  .section-title {
    font-family: 'Playfair Display', serif;
    font-size: clamp(2rem, 4vw, 3.5rem);
    line-height: 1.1;
    font-weight: 800;
    letter-spacing: -1px;
  }
  .section-title em { font-style: italic; color: var(--amber); }
  .see-all {
    font-size: 0.8rem;
    letter-spacing: 0.12em;
    text-transform: uppercase;
    color: var(--muted);
    cursor: pointer;
    border-bottom: 1px solid var(--muted);
    padding-bottom: 2px;
    white-space: nowrap;
    align-self: flex-end;
    transition: color 0.2s;
    background: none;
    border-top: none;
    border-left: none;
    border-right: none;
    font-family: 'DM Sans', sans-serif;
    cursor: pointer;
  }
  .see-all:hover { color: var(--amber); border-color: var(--amber); }

  .menu-grid {
    display: grid;
    grid-template-columns: 1.4fr 1fr 1fr;
    gap: 24px;
  }
  .menu-card {
    border-radius: 10px;
    overflow: hidden;
    background: white;
    cursor: pointer;
    transition: transform 0.3s ease, box-shadow 0.3s ease;
    border: 1px solid rgba(26,18,8,0.06);
  }
  .menu-card:hover {
    transform: translateY(-6px);
    box-shadow: 0 24px 48px -12px rgba(26,18,8,0.15);
  }
  .menu-card-img {
    width: 100%;
    aspect-ratio: 4/3;
    object-fit: cover;
    display: block;
    background: linear-gradient(135deg, #e8d5b7, #c9a97c);
  }
  .menu-card-img-placeholder {
    width: 100%;
    aspect-ratio: 4/3;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 4rem;
  }
  .menu-card.featured .menu-card-img-placeholder {
    aspect-ratio: unset;
    height: 280px;
  }
  .menu-card-body {
    padding: 24px 26px;
  }
  .menu-card-category {
    font-size: 0.7rem;
    letter-spacing: 0.15em;
    text-transform: uppercase;
    color: var(--amber);
    font-weight: 500;
    margin-bottom: 8px;
  }
  .menu-card-name {
    font-family: 'Playfair Display', serif;
    font-size: 1.3rem;
    font-weight: 700;
    margin-bottom: 8px;
    line-height: 1.2;
  }
  .menu-card-desc {
    font-size: 0.85rem;
    color: var(--muted);
    line-height: 1.6;
    margin-bottom: 18px;
    font-weight: 300;
  }
  .menu-card-footer {
    display: flex;
    justify-content: space-between;
    align-items: center;
  }
  .menu-card-price {
    font-family: 'Playfair Display', serif;
    font-size: 1.2rem;
    font-weight: 700;
    color: var(--dark);
  }
  .menu-card-add {
    width: 34px; height: 34px;
    border-radius: 50%;
    background: var(--dark);
    color: var(--cream);
    border: none;
    font-size: 1.2rem;
    cursor: pointer;
    display: flex;
    align-items: center;
    justify-content: center;
    transition: background 0.2s, transform 0.2s;
  }
  .menu-card-add:hover { background: var(--amber); transform: scale(1.1); }

  /* ── STORY SECTION ── */
  .story-section {
    padding: 120px 6%;
    background: var(--dark);
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 80px;
    align-items: center;
    color: var(--cream);
    position: relative;
    overflow: hidden;
  }
  .story-section::after {
    content: '"';
    position: absolute;
    font-family: 'Playfair Display', serif;
    font-size: 40rem;
    color: rgba(255,255,255,0.02);
    right: 5%;
    top: -10%;
    line-height: 1;
    pointer-events: none;
  }
  .story-section .section-tag { color: rgba(201,123,46,0.8); }
  .story-section .section-title { color: var(--cream); }
  .story-body {
    font-size: 1.05rem;
    line-height: 1.85;
    color: rgba(253,246,236,0.6);
    font-weight: 300;
    margin-top: 24px;
  }
  .story-body p + p { margin-top: 16px; }
  .story-right {
    position: relative;
  }
  .story-img-grid {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 16px;
  }
  .story-img {
    border-radius: 8px;
    background: rgba(255,255,255,0.05);
    aspect-ratio: 1;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 3.5rem;
    border: 1px solid rgba(255,255,255,0.08);
  }
  .story-img:nth-child(1) { background: rgba(201,123,46,0.15); }
  .story-img:nth-child(2) { background: rgba(196,83,74,0.1); margin-top: 32px; }
  .story-img:nth-child(3) { background: rgba(255,255,255,0.04); margin-top: -16px; }
  .story-img:nth-child(4) { background: rgba(201,123,46,0.08); margin-top: 24px; }

  /* ── FEATURES ── */
  .features-section {
    padding: 120px 6%;
    background: var(--cream);
  }
  .features-section .section-header { margin-bottom: 72px; }
  .features-grid {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 1px;
    background: rgba(26,18,8,0.1);
    border: 1px solid rgba(26,18,8,0.1);
    border-radius: 12px;
    overflow: hidden;
  }
  .feature-cell {
    background: var(--cream);
    padding: 48px 40px;
    transition: background 0.3s;
  }
  .feature-cell:hover { background: white; }
  .feature-icon {
    width: 48px; height: 48px;
    background: rgba(201,123,46,0.12);
    border-radius: 10px;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 1.4rem;
    margin-bottom: 24px;
  }
  .feature-title {
    font-family: 'Playfair Display', serif;
    font-size: 1.2rem;
    font-weight: 700;
    margin-bottom: 12px;
    letter-spacing: -0.3px;
  }
  .feature-desc {
    font-size: 0.88rem;
    color: var(--muted);
    line-height: 1.7;
    font-weight: 300;
  }

  /* ── TESTIMONIAL ── */
  .testimonial-section {
    padding: 100px 6%;
    background: var(--warm-white);
    text-align: center;
  }
  .testimonial-quote {
    font-family: 'Playfair Display', serif;
    font-style: italic;
    font-size: clamp(1.4rem, 3vw, 2.4rem);
    line-height: 1.5;
    max-width: 720px;
    margin: 0 auto 40px;
    color: var(--dark);
    letter-spacing: -0.3px;
  }
  .testimonial-author {
    display: inline-flex;
    align-items: center;
    gap: 14px;
  }
  .author-avatar {
    width: 46px; height: 46px;
    border-radius: 50%;
    background: var(--amber);
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 1.2rem;
  }
  .author-name {
    font-weight: 500;
    font-size: 0.9rem;
    text-align: left;
    color: var(--dark);
  }
  .author-role {
    font-size: 0.78rem;
    color: var(--muted);
    margin-top: 2px;
  }

  /* ── CTA ── */
  .cta-section {
    margin: 0 6% 120px;
    background: var(--amber);
    border-radius: 16px;
    padding: 80px;
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 40px;
    overflow: hidden;
    position: relative;
  }
  .cta-section::after {
    content: '◉';
    position: absolute;
    right: -40px;
    top: -60px;
    font-size: 280px;
    color: rgba(255,255,255,0.08);
    line-height: 1;
  }
  .cta-section .section-tag { color: rgba(255,255,255,0.6); }
  .cta-section .section-title { color: white; margin-bottom: 0; }
  .cta-section .section-title em { color: var(--dark); font-style: normal; }
  .cta-right { flex-shrink: 0; }
  .btn-dark {
    background: var(--dark);
    color: var(--cream);
    border: none;
    padding: 18px 40px;
    border-radius: 6px;
    font-size: 0.85rem;
    letter-spacing: 0.1em;
    text-transform: uppercase;
    font-weight: 500;
    cursor: pointer;
    transition: transform 0.2s;
    font-family: 'DM Sans', sans-serif;
  }
  .btn-dark:hover { transform: translateY(-2px); }

  /* ── FOOTER ── */
  .footer {
    background: var(--dark);
    color: rgba(253,246,236,0.5);
    padding: 60px 6% 40px;
    display: grid;
    grid-template-columns: 2fr 1fr 1fr 1fr;
    gap: 60px;
  }
  .footer-logo {
    font-family: 'Playfair Display', serif;
    font-size: 1.5rem;
    font-weight: 700;
    color: var(--cream);
    margin-bottom: 16px;
  }
  .footer-tagline {
    font-size: 0.85rem;
    line-height: 1.7;
    font-weight: 300;
    max-width: 260px;
  }
  .footer-col-title {
    font-size: 0.7rem;
    letter-spacing: 0.18em;
    text-transform: uppercase;
    color: var(--amber);
    font-weight: 500;
    margin-bottom: 20px;
  }
  .footer-links {
    list-style: none;
    display: flex;
    flex-direction: column;
    gap: 12px;
  }
  .footer-links li {
    font-size: 0.85rem;
    cursor: pointer;
    transition: color 0.2s;
    font-weight: 300;
  }
  .footer-links li:hover { color: var(--cream); }
  .footer-bottom {
    grid-column: 1 / -1;
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding-top: 40px;
    border-top: 1px solid rgba(253,246,236,0.08);
    font-size: 0.78rem;
  }

  @media (max-width: 900px) {
    .hero { grid-template-columns: 1fr; padding-top: 120px; }
    .hero-right { display: none; }
    .menu-grid { grid-template-columns: 1fr 1fr; }
    .menu-card.featured { grid-column: 1 / -1; }
    .story-section { grid-template-columns: 1fr; }
    .features-grid { grid-template-columns: 1fr; }
    .footer { grid-template-columns: 1fr 1fr; }
    .cta-section { flex-direction: column; padding: 60px 40px; }
  }
`;

const menuItems = [
  { id: 1, name: 'Midnight Espresso Ring', category: 'Signature', price: '$5.80', desc: 'Dark cocoa glaze, espresso buttercream, single-origin cacao nibs.', emoji: '🍩', featured: true },
  { id: 2, name: 'Honey Cardamom Twist', category: 'Seasonal', price: '$4.90', desc: 'Warm-spiced dough, raw wildflower honey drizzle.', emoji: '🥐' },
  { id: 3, name: 'Rose Pistachio Cloud', category: 'Artisan', price: '$5.50', desc: 'Chilled rosewater cream, crushed Sicilian pistachio.', emoji: '🌹' },
  { id: 4, name: 'Burnt Caramel Brûlée', category: 'Classic', price: '$4.40', desc: 'Torched sugar top, salted caramel filling, fleur de sel.', emoji: '🔥' },
  { id: 5, name: 'Matcha Sesame Bar', category: 'New', price: '$5.20', desc: 'Ceremonial grade matcha, black sesame paste, white chocolate.', emoji: '🍵' },
];

const features = [
  { icon: '🥚', title: 'Organic Ingredients', desc: 'Every batch is made with stone-milled flour, pasture-raised eggs, and cultured butter sourced from family farms.' },
  { icon: '🔥', title: 'Fired Daily at Dawn', desc: 'We bake in small batches starting at 4 AM so every item on the shelf is never more than a few hours old.' },
  { icon: '📦', title: 'Same-Day Delivery', desc: 'Our refrigerated courier network covers the city. Order before noon, receive by 6 PM — or we refund your order.' },
  { icon: '🌍', title: 'Climate Conscious', desc: 'Compostable packaging, carbon-offset delivery routes, and 1% of every order donated to reforestation.' },
  { icon: '🎂', title: 'Custom Orders', desc: 'Planning an event? We create bespoke collections — flavours, aesthetics, quantities — just for your occasion.' },
  { icon: '☕', title: 'Coffee Pairings', desc: 'Each donut comes with a recommended single-origin brew from our partnered micro-roasters.' },
];

const marqueeItems = [
  'Handcrafted Daily', 'Small Batch', 'Organic Ingredients', 'Same-Day Delivery',
  'Pastry Excellence', 'Zero Compromise', 'Est. 2019', 'Award Winning',
  'Handcrafted Daily', 'Small Batch', 'Organic Ingredients', 'Same-Day Delivery',
  'Pastry Excellence', 'Zero Compromise', 'Est. 2019', 'Award Winning',
];

export default function App() {
  const [scrolled, setScrolled] = useState(false);
  const [cart, setCart] = useState([]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const addToCart = (id) => setCart(c => [...c, id]);

  return (
    <>
      <style>{styles}</style>

      {/* NAV */}
      <nav className={`nav ${scrolled ? 'scrolled' : ''}`}>
        <div className="nav-logo">
          <span />
          Aurore Bakery
        </div>
        <div className="nav-links">
          <a href="#">Menu</a>
          <a href="#">Our Story</a>
          <a href="#">Events</a>
          <a href="#" className="nav-cta">Order Now {cart.length > 0 && `(${cart.length})`}</a>
        </div>
      </nav>

      {/* HERO */}
      <section className="hero">
        <div className="hero-left">
          <div className="hero-tag">Artisan Pastry — New York City</div>
          <h1>
            Crafted for
            <em>those who</em>
            taste the difference.
          </h1>
          <p className="hero-desc">
            Small-batch donuts made with intention. Every glaze, every filling, every crumb — obsessed over from first fold to your first bite.
          </p>
          <div className="hero-actions">
            <button className="btn-primary">Explore the Menu</button>
            <button className="btn-ghost">Our Story</button>
          </div>
          <div className="hero-stat-row">
            <div className="hero-stat">
              <h3>47</h3>
              <p>Flavors crafted</p>
            </div>
            <div className="hero-stat">
              <h3>4AM</h3>
              <p>Daily bake time</p>
            </div>
            <div className="hero-stat">
              <h3>100%</h3>
              <p>Organic dairy</p>
            </div>
          </div>
        </div>

        <div className="hero-right">
          <div className="hero-img-wrap">
            <img
              src="/donut.avif"
              alt="Artisan donut"
              style={{ background: 'linear-gradient(135deg, #e8d5b7 0%, #c9a97c 100%)' }}
              onError={e => {
                e.target.style.display = 'none';
                e.target.nextSibling.style.display = 'flex';
              }}
            />
            <div style={{
              display: 'none',
              width: '100%',
              maxWidth: 520,
              borderRadius: 12,
              background: 'linear-gradient(135deg, #f3e5cc 0%, #e8c89a 50%, #d4a96a 100%)',
              aspectRatio: '4/5',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '12rem',
              boxShadow: '0 40px 80px -20px rgba(201,123,46,0.35)'
            }}>
              🍩
            </div>
            <div className="hero-badge">
              <strong>4.9★</strong>
              Rated by 2,400+ customers
            </div>
          </div>
        </div>
      </section>

      {/* MARQUEE */}
      <div className="marquee-section">
        <div className="marquee-track">
          {marqueeItems.map((item, i) => (
            <span key={i} className="marquee-item">{item}</span>
          ))}
        </div>
      </div>

      {/* MENU */}
      <section className="menu-section">
        <div className="section-header">
          <div>
            <div className="section-tag">Today's Selection</div>
            <h2 className="section-title">The <em>Collection</em></h2>
          </div>
          <button className="see-all">View Full Menu →</button>
        </div>

        <div className="menu-grid">
          {menuItems.map((item, i) => (
            <div key={item.id} className={`menu-card ${i === 0 ? 'featured' : ''}`}>
              <div
                className="menu-card-img-placeholder"
                style={{
                  background: i === 0
                    ? 'linear-gradient(135deg, #2e1f0e, #6b3d1e)'
                    : i === 1
                      ? 'linear-gradient(135deg, #f5e6cc, #e8c88a)'
                      : i === 2
                        ? 'linear-gradient(135deg, #fce4ec, #f8bbd0)'
                        : i === 3
                          ? 'linear-gradient(135deg, #fff3e0, #ffe0b2)'
                          : 'linear-gradient(135deg, #e8f5e9, #c8e6c9)',
                  height: i === 0 ? 260 : undefined,
                }}
              >
                {item.emoji}
              </div>
              <div className="menu-card-body">
                <div className="menu-card-category">{item.category}</div>
                <div className="menu-card-name">{item.name}</div>
                <div className="menu-card-desc">{item.desc}</div>
                <div className="menu-card-footer">
                  <span className="menu-card-price">{item.price}</span>
                  <button className="menu-card-add" onClick={() => addToCart(item.id)}>+</button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* STORY */}
      <section className="story-section">
        <div className="story-left">
          <div className="section-tag">Behind the Glaze</div>
          <h2 className="section-title">Made with <em>obsession,</em><br />not shortcuts.</h2>
          <div className="story-body">
            <p>Aurore began in a Brooklyn apartment in 2019, when our founder Elise Morin started experimenting with laminated dough at 3 AM after her restaurant shift.</p>
            <p>What started as a weekend market stall became the city's most talked-about pastry destination — not through marketing, but through word of mouth from people who couldn't stop thinking about that first bite.</p>
            <p>We still proof our dough for 18 hours. We still glaze by hand. We still taste every batch before it leaves the kitchen. Some things shouldn't scale.</p>
          </div>
        </div>
        <div className="story-right">
          <div className="story-img-grid">
            {['🌾', '🧈', '🥚', '🍫'].map((emoji, i) => (
              <div key={i} className="story-img">{emoji}</div>
            ))}
          </div>
        </div>
      </section>

      {/* FEATURES */}
      <section className="features-section">
        <div className="section-header">
          <div>
            <div className="section-tag">Why Aurore</div>
            <h2 className="section-title">The standard<br /><em>we hold ourselves to.</em></h2>
          </div>
        </div>
        <div className="features-grid">
          {features.map((f, i) => (
            <div key={i} className="feature-cell">
              <div className="feature-icon">{f.icon}</div>
              <div className="feature-title">{f.title}</div>
              <div className="feature-desc">{f.desc}</div>
            </div>
          ))}
        </div>
      </section>

      {/* TESTIMONIAL */}
      <section className="testimonial-section">
        <p className="testimonial-quote">
          "I've eaten pastry in Paris, Copenhagen, Tokyo. Aurore's midnight espresso ring is the best thing I've put in my mouth. I'm not being dramatic."
        </p>
        <div className="testimonial-author">
          <div className="author-avatar">✍</div>
          <div>
            <div className="author-name">Marcus Chen</div>
            <div className="author-role">Food Critic, New York Magazine</div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <div className="cta-section">
        <div>
          <div className="section-tag">Don't wait until they're gone</div>
          <h2 className="section-title">Order today.<br /><em>Arrive by dinner.</em></h2>
        </div>
        <div className="cta-right">
          <button className="btn-dark">Browse the Menu →</button>
        </div>
      </div>

      {/* FOOTER */}
      <footer className="footer">
        <div>
          <div className="footer-logo">Aurore Bakery</div>
          <div className="footer-tagline">Small-batch artisan pastry, baked daily in Brooklyn, New York. Delivered to your door.</div>
        </div>
        <div>
          <div className="footer-col-title">Menu</div>
          <ul className="footer-links">
            {['Signature Collection', 'Seasonal Flavors', 'Vegan Options', 'Custom Orders', 'Gift Boxes'].map(l => <li key={l}>{l}</li>)}
          </ul>
        </div>
        <div>
          <div className="footer-col-title">Company</div>
          <ul className="footer-links">
            {['Our Story', 'Sustainability', 'Press', 'Careers', 'Wholesale'].map(l => <li key={l}>{l}</li>)}
          </ul>
        </div>
        <div>
          <div className="footer-col-title">Connect</div>
          <ul className="footer-links">
            {['Instagram', 'Newsletter', 'Contact Us', 'FAQ', 'Locations'].map(l => <li key={l}>{l}</li>)}
          </ul>
        </div>
        <div className="footer-bottom">
          <span>© 2026 Aurore Bakery. All rights reserved.</span>
          <span>Privacy · Terms · Cookies</span>
        </div>
      </footer>
    </>
  );
}
