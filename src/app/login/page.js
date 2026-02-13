'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '../../context/AuthContext';
import { signIn, signUp, signInWithGoogle } from '../../lib/auth';
import Link from 'next/link';

export default function LoginPage() {
    const { user } = useAuth();
    const router = useRouter();

    useEffect(() => {
        if (user) {
            router.push('/dashboard');
        }
    }, [user, router]);

    const [isLogin, setIsLogin] = useState(true);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        password: '',
        confirmPassword: '',
    });

    if (user) return null;

    if (user) {
        router.push('/dashboard');
        return null;
    }

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setLoading(true);

        try {
            if (isLogin) {
                await signIn(formData.email, formData.password);
            } else {
                if (formData.password !== formData.confirmPassword) {
                    setError('Passwords do not match');
                    setLoading(false);
                    return;
                }
                await signUp(formData.email, formData.password, formData.name);
            }
            router.push('/dashboard');
        } catch (err) {
            setError(err.message || 'An error occurred');
        }
        setLoading(false);
    };

    const handleGoogleSignIn = async () => {
        setError('');
        setLoading(true);
        try {
            await signInWithGoogle();
            router.push('/dashboard');
        } catch (err) {
            setError(err.message || 'Google sign-in failed');
        }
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
                        <h1 className="text-gradient text-shine">{isLogin ? 'Welcome Back' : 'Join HappyPaws'} 🐾</h1>
                        <p>{isLogin ? 'Sign in to access your dashboard' : 'Create an account to get started'}</p>
                    </div>
                </div>
            </div>

            <section className="section" style={{ minHeight: '60vh', display: 'flex', alignItems: 'center' }}>
                <div className="container" style={{ maxWidth: '500px' }}>
                    <div className="form-card animate-slide-in">
                        {/* Toggle Tabs */}
                        <div style={{
                            display: 'flex',
                            gap: 'var(--space-xs)',
                            background: 'var(--bg)',
                            borderRadius: 'var(--radius-full)',
                            padding: '6px',
                            marginBottom: 'var(--space-xl)',
                        }}>
                            <button
                                onClick={() => { setIsLogin(true); setError(''); }}
                                style={{
                                    flex: 1,
                                    padding: 'var(--space-md)',
                                    borderRadius: 'var(--radius-full)',
                                    fontWeight: 700,
                                    background: isLogin ? 'var(--surface)' : 'transparent',
                                    boxShadow: isLogin ? 'var(--shadow-sm)' : 'none',
                                    color: isLogin ? 'var(--text)' : 'var(--text-secondary)',
                                    transition: 'all var(--transition-fast)',
                                    fontSize: '0.9rem',
                                    textTransform: 'uppercase',
                                    letterSpacing: '0.05em',
                                }}
                            >
                                Sign In
                            </button>
                            <button
                                onClick={() => { setIsLogin(false); setError(''); }}
                                style={{
                                    flex: 1,
                                    padding: 'var(--space-md)',
                                    borderRadius: 'var(--radius-full)',
                                    fontWeight: 700,
                                    background: !isLogin ? 'var(--surface)' : 'transparent',
                                    boxShadow: !isLogin ? 'var(--shadow-sm)' : 'none',
                                    color: !isLogin ? 'var(--text)' : 'var(--text-secondary)',
                                    transition: 'all var(--transition-fast)',
                                    fontSize: '0.9rem',
                                    textTransform: 'uppercase',
                                    letterSpacing: '0.05em',
                                }}
                            >
                                Sign Up
                            </button>
                        </div>

                        {error && (
                            <div style={{
                                background: 'rgba(225,112,85,0.1)',
                                color: 'var(--error)',
                                padding: 'var(--space-md)',
                                borderRadius: 'var(--radius-md)',
                                marginBottom: 'var(--space-lg)',
                                fontSize: '0.9rem',
                                border: '1px solid rgba(225,112,85,0.2)',
                                textAlign: 'center',
                            }}>
                                ⚠️ {error}
                            </div>
                        )}

                        <form onSubmit={handleSubmit}>
                            {!isLogin && (
                                <div className="form-group">
                                    <label>Full Name</label>
                                    <input
                                        type="text"
                                        className="form-input"
                                        placeholder="John Doe"
                                        value={formData.name}
                                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                        required
                                    />
                                </div>
                            )}

                            <div className="form-group">
                                <label>Email Address</label>
                                <input
                                    type="email"
                                    className="form-input"
                                    placeholder="john@example.com"
                                    value={formData.email}
                                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                    required
                                />
                            </div>

                            <div className="form-group">
                                <label>Password</label>
                                <input
                                    type="password"
                                    className="form-input"
                                    placeholder="••••••••"
                                    value={formData.password}
                                    onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                                    required
                                    minLength={6}
                                />
                            </div>

                            {!isLogin && (
                                <div className="form-group">
                                    <label>Confirm Password</label>
                                    <input
                                        type="password"
                                        className="form-input"
                                        placeholder="••••••••"
                                        value={formData.confirmPassword}
                                        onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
                                        required
                                        minLength={6}
                                    />
                                </div>
                            )}

                            <button
                                type="submit"
                                className="btn btn-primary btn-lg"
                                style={{ width: '100%', marginTop: 'var(--space-md)', boxShadow: 'var(--shadow-warm)' }}
                                disabled={loading}
                            >
                                {loading ? 'Please wait...' : (isLogin ? 'Sign In 🐾' : 'Create Account 🐾')}
                            </button>
                        </form>
                    </div>

                    <p style={{ textAlign: 'center', marginTop: 'var(--space-xl)', color: 'var(--text-light)', fontSize: '0.85rem' }}>
                        By continuing, you agree to our Terms of Service and Privacy Policy.
                    </p>
                </div>
            </section>
        </>
    );
}
