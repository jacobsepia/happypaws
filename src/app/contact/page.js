'use client';

import { useState } from 'react';

export default function ContactPage() {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        subject: '',
        message: '',
    });
    const [submitted, setSubmitted] = useState(false);
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        // Simulate form submission
        await new Promise((r) => setTimeout(r, 1500));
        setSubmitted(true);
        setLoading(false);
    };

    return (
        <>
            <div className="page-header-v2">
                <div className="hero-bg-mesh">
                    <div className="hero-blob hero-blob-1"></div>
                    <div className="hero-blob hero-blob-2"></div>
                    <div className="hero-blob hero-blob-3"></div>
                </div>
                <div className="container">
                    <div className="hero-glass-card">
                        <h1 className="text-gradient text-shine">Contact Us 📬</h1>
                        <p>We&apos;d love to hear from you</p>
                    </div>
                </div>
            </div>

            <section className="section">
                <div className="container" style={{ maxWidth: '1100px' }}>
                    <div style={{ display: 'grid', gridTemplateColumns: '0.8fr 1.2fr', gap: 'var(--space-3xl)' }}>
                        {/* Contact Info */}
                        <div>
                            <h2 style={{ marginBottom: 'var(--space-xl)' }}>Get In Touch</h2>
                            {/* 🐾 DUMMY CONTENT — DELETE BEFORE LAUNCH 🐾 */}
                            <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-lg)' }}>
                                <div className="glass-card" style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-lg)' }}>
                                    <span style={{ fontSize: '2rem' }}>📍</span>
                                    <div>
                                        <h4>Visit Us</h4>
                                        <p style={{ color: 'var(--text-secondary)' }}>123 Pawsome Lane, Barkville, CA 90210</p>
                                    </div>
                                </div>

                                <div className="glass-card" style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-lg)' }}>
                                    <span style={{ fontSize: '2rem' }}>📞</span>
                                    <div>
                                        <h4>Call Us</h4>
                                        <p style={{ color: 'var(--text-secondary)' }}>(555) PAW-LOVE</p>
                                    </div>
                                </div>

                                <div className="glass-card" style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-lg)' }}>
                                    <span style={{ fontSize: '2rem' }}>✉️</span>
                                    <div>
                                        <h4>Email Us</h4>
                                        <p style={{ color: 'var(--text-secondary)' }}>hello@happypaws.com</p>
                                    </div>
                                </div>

                                <div className="glass-card" style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-lg)' }}>
                                    <span style={{ fontSize: '2rem' }}>🕐</span>
                                    <div>
                                        <h4>Hours</h4>
                                        <p style={{ color: 'var(--text-secondary)' }}>Mon-Sat: 7am - 7pm<br />Sun: 8am - 5pm</p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Contact Form */}
                        <div>
                            <h2 style={{ marginBottom: 'var(--space-xl)' }}>Send a Message</h2>
                            {submitted ? (
                                <div className="form-card" style={{ textAlign: 'center', padding: 'var(--space-3xl)' }}>
                                    <div style={{ fontSize: '4rem', marginBottom: 'var(--space-md)' }}>✅</div>
                                    <h3>Message Sent!</h3>
                                    <p style={{ color: 'var(--text-secondary)', marginTop: 'var(--space-sm)' }}>
                                        We&apos;ll get back to you within 24 hours. Thank you!
                                    </p>
                                    <button
                                        className="btn btn-outline"
                                        style={{ marginTop: 'var(--space-lg)', width: '100%' }}
                                        onClick={() => { setSubmitted(false); setFormData({ name: '', email: '', phone: '', subject: '', message: '' }); }}
                                    >
                                        Send Another
                                    </button>
                                </div>
                            ) : (
                                <form onSubmit={handleSubmit} className="form-card animate-slide-in">
                                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--space-md)' }}>
                                        <div className="form-group">
                                            <label>Your Name</label>
                                            <input
                                                type="text"
                                                className="form-input"
                                                placeholder="John Doe"
                                                value={formData.name}
                                                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                                required
                                            />
                                        </div>
                                        <div className="form-group">
                                            <label>Email</label>
                                            <input
                                                type="email"
                                                className="form-input"
                                                placeholder="john@example.com"
                                                value={formData.email}
                                                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                                required
                                            />
                                        </div>
                                    </div>

                                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--space-md)' }}>
                                        <div className="form-group">
                                            <label>Phone</label>
                                            <input
                                                type="tel"
                                                className="form-input"
                                                placeholder="(555) 123-4567"
                                                value={formData.phone}
                                                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                                            />
                                        </div>
                                        <div className="form-group">
                                            <label>Subject</label>
                                            <select
                                                className="form-input"
                                                value={formData.subject}
                                                onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                                                required
                                            >
                                                <option value="">Select subject...</option>
                                                <option value="boarding">Boarding Inquiry</option>
                                                <option value="grooming">Grooming Question</option>
                                                <option value="training">Training Info</option>
                                                <option value="general">General Question</option>
                                            </select>
                                        </div>
                                    </div>

                                    <div className="form-group">
                                        <label>Message</label>
                                        <textarea
                                            className="form-input"
                                            placeholder="Tell us about your pup and how we can help..."
                                            value={formData.message}
                                            onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                                            required
                                        ></textarea>
                                    </div>
                                    <button type="submit" className="btn btn-primary btn-lg" style={{ width: '100%', boxShadow: 'var(--shadow-warm)' }} disabled={loading}>
                                        {loading ? 'Sending...' : 'Send Message 🐾'}
                                    </button>
                                </form>
                            )}
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
}
