'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useAuth } from '../context/AuthContext';
import { signOutUser } from '../lib/auth';

export default function Navbar() {
    const { user, isAdmin } = useAuth();
    const [scrolled, setScrolled] = useState(false);
    const [menuOpen, setMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 50);
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const handleSignOut = async () => {
        try {
            await signOutUser();
        } catch (err) {
            console.error('Sign out error:', err);
        }
    };

    return (
        <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
            <div className="navbar-inner">
                <Link href="/" className="navbar-logo">
                    <span className="navbar-logo-icon">🐾</span>
                    <span>HappyPaws</span>
                </Link>

                <button
                    className="navbar-toggle"
                    onClick={() => setMenuOpen(!menuOpen)}
                    aria-label="Toggle menu"
                >
                    <span></span>
                    <span></span>
                    <span></span>
                </button>

                <ul className={`navbar-links ${menuOpen ? 'open' : ''}`}>
                    <li><Link href="/" onClick={() => setMenuOpen(false)}>Home</Link></li>
                    <li><Link href="/services" onClick={() => setMenuOpen(false)}>Services</Link></li>
                    <li><Link href="/gallery" onClick={() => setMenuOpen(false)}>Gallery</Link></li>
                    <li><Link href="/blog" onClick={() => setMenuOpen(false)}>Blog</Link></li>
                    <li><Link href="/contact" onClick={() => setMenuOpen(false)}>Contact</Link></li>
                    <li><Link href="/booking" onClick={() => setMenuOpen(false)}>Book Now</Link></li>
                </ul>

                <div className="navbar-auth">
                    {user ? (
                        <div style={{ display: 'flex', gap: 'var(--space-sm)' }}>
                            <Link href="/dashboard" className="btn btn-sm btn-brand">
                                Dashboard
                            </Link>
                            {isAdmin && (
                                <Link href="/admin" className="btn btn-sm btn-admin-nav">
                                    Administrator
                                </Link>
                            )}
                            <button
                                onClick={handleSignOut}
                                className="btn btn-sm btn-signout"
                            >
                                Sign Out
                            </button>
                        </div>
                    ) : (
                        <Link href="/login" className="btn btn-sm btn-primary">
                            Sign In
                        </Link>
                    )}
                </div>
            </div>
        </nav>
    );
}
