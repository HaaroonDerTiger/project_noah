import React from 'react';
import { Package, Shield, Zap, BarChart3, ChevronRight, Globe, CheckCircle2 } from 'lucide-react';

interface LandingPageProps {
  onGetStarted: () => void;
}

const LandingPage: React.FC<LandingPageProps> = ({ onGetStarted }) => {
  return (
    <div className="landing-wrapper">
      <nav className="landing-nav">
        <div className="logo">
          <Package className="accent-icon" size={24} />
          <span>SwissLog ERP</span>
        </div>
        <div className="nav-links">
          <a href="#features">Features</a>
          <a href="#about">About</a>
          <button onClick={onGetStarted} className="login-link">Sign In</button>
          <button onClick={onGetStarted} className="primary-button">Get Started</button>
        </div>
      </nav>

      <header className="hero">
        <div className="hero-content">
          <div className="badge">Next-Gen Warehouse Management</div>
          <h1>Warehouse operations, <span className="gradient-text">reimagined.</span></h1>
          <p>The first ERP solution built specifically for Swiss logistics. Fully compliant with QR-bill standards, real-time inventory tracking, and deep analytics.</p>
          <div className="hero-actions">
            <button onClick={onGetStarted} className="primary-button large">
              Start Free Trial <ChevronRight size={20} />
            </button>
            <button className="secondary-button large">View Demo</button>
          </div>
        </div>
        <div className="hero-visual">
          <div className="dashboard-preview-card">
            <div className="preview-header">
              <div className="dots"><span /><span /><span /></div>
            </div>
            <div className="preview-body">
              <div className="preview-sidebar" />
              <div className="preview-main">
                <div className="preview-chart" />
                <div className="preview-list">
                  <div className="preview-item" />
                  <div className="preview-item" />
                  <div className="preview-item" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>

      <section id="features" className="features-grid-section">
        <div className="section-header">
          <h2>Everything you need to scale</h2>
          <p>Ditch the legacy software. SwissLog provides the modern tools your warehouse deserves.</p>
        </div>
        
        <div className="features-container">
          <div className="feature-card skewed-card">
            <div className="feature-icon"><Zap size={24} /></div>
            <h3>QR-Bill Ready</h3>
            <p>Generate fully compliant Swiss QR-bills in seconds. No more manual data entry or formatting errors.</p>
          </div>
          <div className="feature-card skewed-card delay-1">
            <div className="feature-icon"><BarChart3 size={24} /></div>
            <h3>Advanced Analytics</h3>
            <p>Deep dive into your stock movements with shaded maps and interactive doughnut charts.</p>
          </div>
          <div className="feature-card skewed-card delay-2">
            <div className="feature-icon"><Shield size={24} /></div>
            <h3>Swiss Security</h3>
            <p>Data hosted locally with enterprise-grade encryption. Built for the highest compliance standards.</p>
          </div>
        </div>
      </section>

      <footer className="landing-footer">
        <div className="footer-content">
          <div className="footer-logo">
            <Package size={20} className="accent-icon" />
            <span>SwissLog ERP</span>
          </div>
          <p>© 2026 Student Portfolio Project. Built with React & TypeScript.</p>
        </div>
      </footer>

      <style>{`
        .landing-wrapper {
          background-color: var(--bg-dark);
          color: var(--text-primary);
          min-height: 100vh;
          overflow-x: hidden;
        }
        .landing-nav {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 1.5rem 4rem;
          max-width: 1400px;
          margin: 0 auto;
        }
        .nav-links {
          display: flex;
          align-items: center;
          gap: 2rem;
        }
        .nav-links a {
          color: var(--text-secondary);
          font-size: 0.875rem;
          transition: color 0.2s;
        }
        .nav-links a:hover { color: var(--text-primary); }
        .login-link { color: var(--text-secondary); font-size: 0.875rem; }

        .hero {
          display: flex;
          align-items: center;
          gap: 4rem;
          padding: 6rem 4rem;
          max-width: 1400px;
          margin: 0 auto;
        }
        .hero-content { flex: 1; }
        .badge {
          display: inline-block;
          padding: 0.5rem 1rem;
          background-color: rgba(46, 125, 50, 0.1);
          color: var(--accent-light);
          border-radius: 20px;
          font-size: 0.75rem;
          font-weight: 600;
          margin-bottom: 1.5rem;
          border: 1px solid rgba(46, 125, 50, 0.2);
        }
        .hero h1 {
          font-size: 4rem;
          line-height: 1.1;
          margin-bottom: 1.5rem;
          font-weight: 800;
        }
        .gradient-text {
          background: linear-gradient(135deg, var(--accent-light), #81c784);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
        }
        .hero p {
          font-size: 1.25rem;
          color: var(--text-secondary);
          margin-bottom: 2.5rem;
          line-height: 1.6;
        }
        .hero-actions { display: flex; gap: 1rem; }
        .large { padding: 1rem 2rem; font-size: 1rem; display: flex; align-items: center; gap: 0.5rem; }

        .hero-visual {
          flex: 1;
          perspective: 1000px;
        }
        .dashboard-preview-card {
          background-color: var(--bg-card);
          border: 1px solid var(--border-color);
          border-radius: 12px;
          width: 100%;
          height: 400px;
          transform: rotateY(-20deg) rotateX(10deg);
          box-shadow: -20px 20px 50px rgba(0,0,0,0.5);
          overflow: hidden;
          display: flex;
          flex-direction: column;
        }
        .preview-header { height: 30px; border-bottom: 1px solid var(--border-color); padding: 0 10px; display: flex; align-items: center; }
        .dots { display: flex; gap: 6px; }
        .dots span { width: 8px; height: 8px; border-radius: 50%; background: var(--border-color); }
        .preview-body { flex: 1; display: flex; }
        .preview-sidebar { width: 60px; border-right: 1px solid var(--border-color); background: rgba(255,255,255,0.02); }
        .preview-main { flex: 1; padding: 20px; display: flex; flex-direction: column; gap: 15px; }
        .preview-chart { height: 100px; background: rgba(46, 125, 50, 0.1); border-radius: 8px; border: 1px dashed var(--accent-color); }
        .preview-item { height: 40px; background: var(--bg-accent); border-radius: 6px; }

        .features-grid-section { padding: 8rem 4rem; max-width: 1400px; margin: 0 auto; }
        .section-header { text-align: center; margin-bottom: 4rem; }
        .section-header h2 { font-size: 2.5rem; margin-bottom: 1rem; }
        .section-header p { color: var(--text-secondary); }

        .features-container {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 2rem;
        }
        .feature-card {
          background-color: var(--bg-card);
          border: 1px solid var(--border-color);
          padding: 2.5rem;
          border-radius: 16px;
          transition: transform 0.3s ease;
        }
        .skewed-card { transform: skewY(-2deg); }
        .skewed-card:hover { transform: skewY(0deg) translateY(-10px); }
        .feature-icon {
          width: 48px;
          height: 48px;
          background: rgba(46, 125, 50, 0.1);
          color: var(--accent-light);
          border-radius: 12px;
          display: flex;
          align-items: center;
          justify-content: center;
          margin-bottom: 1.5rem;
        }
        .feature-card h3 { margin-bottom: 1rem; font-size: 1.25rem; }
        .feature-card p { color: var(--text-secondary); line-height: 1.6; font-size: 0.9375rem; }

        .landing-footer {
          border-top: 1px solid var(--border-color);
          padding: 4rem;
          text-align: center;
        }
        .footer-logo { display: flex; align-items: center; justify-content: center; gap: 0.5rem; font-weight: 700; margin-bottom: 1rem; }
        .footer-content p { color: var(--text-secondary); font-size: 0.875rem; }
      `}</style>
    </div>
  );
};

export default LandingPage;
