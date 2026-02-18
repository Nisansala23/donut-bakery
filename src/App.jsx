import React from 'react';

function App() {
  return (
    <div style={{
      fontFamily: "'Segoe UI', Roboto, sans-serif",
      color: '#2d3436',
      backgroundColor: '#fff5f8',
      minHeight: '100vh',
      width: '100vw',
      margin: 0,
      padding: 0
    }}>
      {/* Navigation */}
      <nav style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: '20px 8%',
        backgroundColor: 'white',
        boxShadow: '0 2px 10px rgba(0,0,0,0.05)',
        position: 'sticky',
        top: 0,
        zIndex: 100
      }}>
        <h2 style={{ color: '#d63384', margin: 0, display: 'flex', alignItems: 'center', gap: '10px' }}>
          🍩 <span style={{ letterSpacing: '-1px' }}>DonutCloud Bakery</span>
        </h2>
        <div style={{ display: 'flex', gap: '30px', alignItems: 'center', fontWeight: '500' }}>
          <span style={{ cursor: 'pointer', color: '#636e72' }}>Menu</span>
          <span style={{ cursor: 'pointer', color: '#636e72' }}>DevOps API</span>
          <button style={{
            backgroundColor: '#d63384',
            color: 'white',
            border: 'none',
            padding: '12px 25px',
            borderRadius: '50px',
            cursor: 'pointer',
            fontWeight: '640'
          }}>Order Now</button>
        </div>
      </nav>

      {/* Hero Section */}
      <header style={{
        display: 'flex',
        flexWrap: 'wrap',
        alignItems: 'center',
        padding: '60px 8%',
        gap: '40px',
        background: 'linear-gradient(135deg, #fff 60%, #ffe3ec 100%)'
      }}>
        <div style={{ flex: '1', minWidth: '300px' }}>
          <h1 style={{ fontSize: '3.8rem', lineHeight: '1.2', marginBottom: '20px', color: '#2d3436' }}>
            Baking <span style={{ color: '#d63384' }}>Automation</span> <br /> Into Every Bite.
          </h1>
          <p style={{ fontSize: '1.2rem', color: '#636e72', marginBottom: '35px', maxWidth: '500px' }}>
            The world's first CI/CD powered bakery. Experience 99.9% sprinkle uptime and containerized flavors delivered to your doorstep.
          </p>
          <div style={{ display: 'flex', gap: '15px' }}>
            <button style={primaryBtn}>Explore Flavors</button>
            <button style={secondaryBtn}>View Github</button>
          </div>
        </div>

        <div style={{ flex: '1', minWidth: '300px', textAlign: 'center' }}>
          {/* Replace this src with your actual filename from the public folder */}
          <img
            src="/donut.avif"
            alt="Main Donut"
            style={{ width: '100%', maxWidth: '500px', borderRadius: '30px', boxShadow: '0 25px 50px -12px rgba(214, 51, 132, 0.25)' }}
          />
        </div>
      </header>

      {/* Feature Grid */}
      <section style={{ padding: '80px 8%', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '40px' }}>
        <div style={cardStyle}>
          <img src="/renders-br-aDHbOYF5flE-unsplash.jpg" alt="Flavor 1" style={cardImgStyle} />
          <h3 style={{ marginTop: '20px' }}>⚡ High Speed Delivery</h3>
          <p style={{ color: '#636e72' }}>Our global CDN (Carbohydrate Delivery Network) ensures your donuts arrive warm.</p>
        </div>

        <div style={cardStyle}>
          {/* You can use the same image or a different one here */}
          <img src="/renders-br-aDHbOYF5flE-unsplash.jpg" alt="Flavor 2" style={cardImgStyle} />
          <h3 style={{ marginTop: '20px' }}>📦 Scalable Clusters</h3>
          <p style={{ color: '#636e72' }}>Whether you order 1 or 1,000, our dough clusters scale automatically.</p>
        </div>

        <div style={cardStyle}>
          <div style={{ fontSize: '4rem', padding: '40px 0' }}>🥯</div>
          <h3 style={{ marginTop: '20px' }}>🛡️ Secure Glaze</h3>
          <p style={{ color: '#636e72' }}>End-to-end encrypted chocolate coating for maximum privacy.</p>
        </div>
      </section>

      {/* Footer */}
      <footer style={{ textAlign: 'center', padding: '60px', backgroundColor: '#2d3436', color: '#dfe6e9' }}>
        <p style={{ margin: 0 }}>© 2026 Donut Cloud Bakery | Developed by Nisa</p>
        <p style={{ fontSize: '0.9rem', marginTop: '10px', color: '#b2bec3' }}>Built with React, Vite, WSL2, and Docker</p>
      </footer>
    </div>
  );
}

// Styles
const primaryBtn = { backgroundColor: '#d63384', color: 'white', border: 'none', padding: '16px 32px', borderRadius: '12px', fontSize: '1.1rem', cursor: 'pointer', fontWeight: 'bold', boxShadow: '0 4px 15px rgba(214, 51, 132, 0.3)' };
const secondaryBtn = { backgroundColor: 'white', color: '#d63384', border: '2px solid #d63384', padding: '16px 32px', borderRadius: '12px', fontSize: '1.1rem', cursor: 'pointer', fontWeight: 'bold' };
const cardStyle = { backgroundColor: 'white', padding: '20px', borderRadius: '24px', boxShadow: '0 10px 20px rgba(0,0,0,0.03)', textAlign: 'center', border: '1px solid #eee' };
const cardImgStyle = { width: '100%', height: '200px', objectFit: 'cover', borderRadius: '15px' };

export default App;