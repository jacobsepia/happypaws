import Link from 'next/link';

export default function Hero() {
    return (
        <section className="hero-v2">
            {/* Animated Background Mesh */}
            <div className="hero-bg-mesh">
                <div className="hero-blob hero-blob-1"></div>
                <div className="hero-blob hero-blob-2"></div>
                <div className="hero-blob hero-blob-3"></div>
            </div>

            <div className="hero-container">

                {/* Left Content */}
                <div className="hero-text-content">
                    <div className="hero-badge-top" style={{ color: 'var(--primary)', borderColor: 'var(--primary-light)', backgroundColor: 'var(--surface)' }}>
                        <span style={{ fontSize: '1rem' }}>🏆</span>
                        <span style={{ fontSize: '0.8rem', fontWeight: 700, flex: 1, color: 'var(--text)', letterSpacing: '0.04em' }}>#1 Voted Pet Care</span>
                    </div>

                    <h1 className="hero-title">
                        Premium Care for Your <br />
                        <span className="hero-highlight">
                            Furry Best Friend
                        </span>
                    </h1>

                    <p style={{ fontSize: '1.1rem', color: 'var(--text-secondary)', lineHeight: 1.6, fontWeight: 300, maxWidth: '600px', margin: '0 auto' }}>
                        Experience the ultimate in dog boarding, grooming, and training.
                        Where luxury meets love, and every tail wag is a 5-star review.
                    </p>

                    <div className="hero-buttons-v2">
                        <Link href="/booking" className="btn-hero-primary">
                            Book a Stay ✨
                        </Link>
                        <Link href="/services" className="btn btn-outline btn-lg" style={{ display: 'inline-flex', alignItems: 'center', gap: '8px' }}>
                            Explore Services <span>→</span>
                        </Link>
                    </div>

                    <div style={{ paddingTop: '32px', display: 'flex', gap: '24px', justifyContent: 'center', fontSize: '0.85rem', fontWeight: 500, color: 'var(--text-secondary)' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                            <div style={{ width: 8, height: 8, borderRadius: '50%', background: '#22c55e', boxShadow: '0 0 0 2px rgba(34,197,94,0.2)' }}></div>
                            24/7 Supervision
                        </div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                            <span style={{ color: '#e11d48' }}>❤️</span>
                            Vet on Call
                        </div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                            <span style={{ color: '#8b5cf6' }}>🛡️</span>
                            Insured & Bonded
                        </div>
                    </div>
                </div>

                {/* Right Visuals - Floating Composition */}
                <div className="hero-visual-content">

                    {/* Main Glass Card */}
                    <div className="hero-main-card">
                        <div style={{ fontSize: '12rem', filter: 'drop-shadow(0 20px 30px rgba(0,0,0,0.15))' }}>
                            🐶
                        </div>
                    </div>

                    {/* Floating Badges */}
                    <div className="hero-float-badge badge-1">
                        <div style={{ width: 40, height: 40, borderRadius: '50%', background: '#fef3c7', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.2rem' }}>⭐</div>
                        <div>
                            <div style={{ fontWeight: 'bold', fontSize: '0.95rem', color: 'var(--text)' }}>5.0 Rating</div>
                            <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>from 200+ Owners</div>
                        </div>
                    </div>

                    <div className="hero-float-badge badge-2">
                        <div style={{ width: 40, height: 40, borderRadius: '50%', background: '#fce7f3', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.2rem' }}>🦴</div>
                        <div>
                            <div style={{ fontWeight: 'bold', fontSize: '0.95rem', color: 'var(--text)' }}>Healthy Treats</div>
                            <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>All Natural</div>
                        </div>
                    </div>

                    <div className="hero-float-badge badge-3">
                        <span style={{ fontSize: '1.5rem' }}>🏡</span>
                        <span style={{ fontWeight: 'bold', fontSize: '0.95rem', color: 'var(--text)' }}>Huge Play Area</span>
                    </div>

                </div>
            </div>
        </section>
    );
}
