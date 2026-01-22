import Image from "next/image";
import styles from "./home.module.css";
import Link from "next/link";

export default function Home() {
  return (
    <main className={styles.main}>
      {/* Background Blobs */}
      <div className={`${styles.blob} ${styles.blob1}`}></div>
      <div className={`${styles.blob} ${styles.blob2}`}></div>

      <div className="container">
        {/* Navigation */}
        <nav className={styles.nav}>
          <div className={styles.logo}>
            <div className={styles.logoIcon}>C</div>
            <span>CareerForge Pro</span>
          </div>
          <div className={styles.navLinks}>
            <Link href="#features" className="nav-link">Features</Link>
            <Link href="#pricing" className="nav-link">Pricing</Link>
            <Link href="/login" className="nav-link">Login</Link>
            <Link href="/builder" className="btn btn-primary" style={{ padding: '0.5rem 1.5rem', fontSize: '0.9rem' }}>Get Started</Link>
          </div>
        </nav>

        {/* Hero Section */}
        <section className={styles.hero}>
          <div className={styles.badge}>
            <span className={styles.pulse}></span>
            <span>New: GPT-4o Resume Analysis</span>
          </div>

          <h1 className={styles.title}>
            Outsmart the <span className="text-gradient">ATS Robots</span>. <br />
            Land the Interview.
          </h1>

          <p className={styles.subtitle}>
            Upload your resume and a target job description. Our AI architect rewrites your experience to match keywords perfectly, boosting your ATS score by 300%.
          </p>

          <div className={styles.actions}>
            <Link href="/builder" className="btn btn-primary">Build My Resume</Link>
            <Link href="/api/sample-pdf" target="_blank" className="btn btn-secondary">View Sample PDF</Link>
          </div>

          <div className={`${styles.preview} glass-panel`}>
            <div style={{ height: '2rem', borderBottom: '1px solid rgba(255,255,255,0.1)', display: 'flex', alignItems: 'center', padding: '0 1rem', gap: '0.5rem', background: 'rgba(0,0,0,0.2)' }}>
              <div style={{ width: '10px', height: '10px', borderRadius: '50%', background: '#ef4444' }}></div>
              <div style={{ width: '10px', height: '10px', borderRadius: '50%', background: '#eab308' }}></div>
              <div style={{ width: '10px', height: '10px', borderRadius: '50%', background: '#22c55e' }}></div>
            </div>
            <div style={{ padding: '2rem', display: 'grid', gridTemplateColumns: '1fr 2fr', gap: '2rem', height: '100%' }}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                <div className="glass" style={{ height: '100px', width: '100%' }}></div>
                <div className="glass" style={{ height: '200px', width: '100%' }}></div>
              </div>
              <div className="glass" style={{ padding: '1.5rem', position: 'relative' }}>
                <div style={{ width: '40%', height: '20px', background: 'rgba(255,255,255,0.1)', marginBottom: '2rem', borderRadius: '4px' }}></div>
                <div style={{ width: '100%', height: '10px', background: 'rgba(255,255,255,0.05)', marginBottom: '1rem', borderRadius: '4px' }}></div>
                <div style={{ width: '90%', height: '10px', background: 'rgba(255,255,255,0.05)', marginBottom: '1rem', borderRadius: '4px' }}></div>
                <div style={{ width: '95%', height: '10px', background: 'rgba(255,255,255,0.05)', marginBottom: '1rem', borderRadius: '4px' }}></div>

                <div style={{ position: 'absolute', bottom: '2rem', right: '2rem', padding: '1rem', background: 'rgba(59, 130, 246, 0.15)', border: '1px solid rgba(59, 130, 246, 0.3)', borderRadius: '8px', maxWidth: '300px' }}>
                  <p style={{ fontSize: '0.8rem', color: '#60a5fa', marginBottom: '0.5rem', fontWeight: 'bold' }}>AI Optimization</p>
                  <p style={{ fontSize: '0.8rem', color: '#cbd5e1' }}>Replaced "Managed team" with "Orchestrated cross-functional Agile squad of 15 devs."</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Features */}
        <section id="features" className={styles.features}>
          <h2 className={styles.sectionTitle}>Built for <span className="text-gradient">Success</span></h2>

          <div className={styles.grid}>
            <div className={`${styles.card} glass`}>
              <div className={styles.icon}>⚡</div>
              <h3 className={styles.cardTitle}>JD Analysis Agent</h3>
              <p className={styles.cardText}>
                Deep semantic search extracts critical keywords from any job description to rank your resume against real requirements.
              </p>
            </div>

            <div className={`${styles.card} glass`}>
              <div className={styles.icon}>🤖</div>
              <h3 className={styles.cardTitle}>AI Rewrite Engine</h3>
              <p className={styles.cardText}>
                Our LLM rewrites your bullet points to naturally incorporate keywords, proving you have the experience they need.
              </p>
            </div>

            <div className={`${styles.card} glass`}>
              <div className={styles.icon}>📄</div>
              <h3 className={styles.cardTitle}>Puppeteer PDF</h3>
              <p className={styles.cardText}>
                Generate ATS-safe, pixel-perfect PDFs that bypass auto-reject filters and look stunning on every device.
              </p>
            </div>
          </div>
        </section>
      </div>

      <footer style={{ borderTop: '1px solid rgba(255,255,255,0.1)', padding: '2rem 0', textAlign: 'center', color: '#64748b' }}>
        <p>&copy; 2026 CareerForge Pro. All rights reserved.</p>
      </footer>
    </main>
  );
}
