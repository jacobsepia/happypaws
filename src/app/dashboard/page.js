'use client';

import AuthGuard from '../../components/AuthGuard';
import { useAuth } from '../../context/AuthContext';
import { DUMMY_BOOKINGS, DUMMY_STATS } from '../../lib/dummyData';
import Link from 'next/link';

export default function DashboardPage() {
    return (
        <AuthGuard>
            <DashboardContent />
        </AuthGuard>
    );
}

function DashboardContent() {
    const { user } = useAuth();

    return (
        <div className="dashboard-layout">
            <aside className="dashboard-sidebar" style={{ paddingTop: 'var(--space-md)' }}>
                <nav>
                    <ul className="dashboard-sidebar-nav">
                        <li>
                            <Link href="/dashboard" className="active">
                                <span style={{ fontSize: '1.2rem' }}>📊</span> Overview
                            </Link>
                        </li>
                        <li>
                            <Link href="/dashboard/bookings">
                                <span style={{ fontSize: '1.2rem' }}>📅</span> My Bookings
                            </Link>
                        </li>
                        <li>
                            <Link href="/dashboard/pets">
                                <span style={{ fontSize: '1.2rem' }}>🐕</span> My Pets
                            </Link>
                        </li>
                        <li>
                            <Link href="/dashboard/messages">
                                <span style={{ fontSize: '1.2rem' }}>💬</span> Messages
                            </Link>
                        </li>
                        <li style={{ marginTop: 'auto', paddingTop: 'var(--space-xl)' }}>
                            <button
                                onClick={async () => {
                                    try {
                                        const { signOutUser } = await import('../../lib/auth');
                                        await signOutUser();
                                    } catch (err) {
                                        console.error('Sign out error:', err);
                                    }
                                }}
                                className="dashboard-sidebar-link-btn"
                                style={{
                                    width: '100%',
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: 'var(--space-md)',
                                    padding: 'var(--space-md) var(--space-lg)',
                                    borderRadius: 'var(--radius-md)',
                                    color: 'var(--primary)',
                                    fontWeight: '700',
                                    background: 'rgba(255, 107, 107, 0.05)',
                                    border: 'none',
                                    cursor: 'pointer',
                                    transition: 'all 0.2s ease',
                                    textAlign: 'left'
                                }}
                            >
                                <span style={{ fontSize: '1.2rem' }}>🚪</span> Sign Out
                            </button>
                        </li>
                    </ul>
                </nav>
            </aside>

            <main className="dashboard-main" style={{ position: 'relative', overflow: 'hidden' }}>
                {/* Fixed Mesh Background Positioning */}
                <div className="hero-bg-mesh" style={{ opacity: 0.3 }}>
                    <div className="hero-blob hero-blob-1" style={{ top: '10%', left: '10%', width: '40%', height: '40%' }}></div>
                    <div className="hero-blob hero-blob-2" style={{ bottom: '10%', right: '10%', width: '40%', height: '40%' }}></div>
                </div>

                <div className="dashboard-header animate-fade-in" style={{ position: 'relative', zIndex: 1 }}>
                    <h1 className="text-gradient">Welcome back, {user?.displayName || 'Pet Parent'}! 👋</h1>
                    <p>Here&apos;s a quick look at your furry family&apos;s schedule.</p>
                </div>

                {/* Stats */}
                <div className="stats-grid">
                    <div className="stat-card" style={{ animationDelay: '0s' }}>
                        <div className="stat-card-icon">📅</div>
                        <h3>3</h3>
                        <p>Upcoming Bookings</p>
                    </div>
                    <div className="stat-card" style={{ animationDelay: '-3s' }}>
                        <div className="stat-card-icon">🐕</div>
                        <h3>2</h3>
                        <p>Registered Pets</p>
                    </div>
                    <div className="stat-card" style={{ animationDelay: '-6s' }}>
                        <div className="stat-card-icon">📸</div>
                        <h3>24</h3>
                        <p>New Photos</p>
                    </div>
                    <div className="stat-card" style={{ animationDelay: '-9s' }}>
                        <div className="stat-card-icon">💬</div>
                        <h3>1</h3>
                        <p>Unread Messages</p>
                    </div>
                </div>

                {/* Recent Bookings - Now Full Width */}
                <div className="glass-card" style={{ padding: 'var(--space-lg)', marginBottom: 'var(--space-xl)' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 'var(--space-lg)' }}>
                        <h2 style={{ fontSize: '1.3rem', fontWeight: '800' }}>Recent Bookings</h2>
                        <Link href="/booking" className="btn btn-primary btn-sm" style={{ boxShadow: 'var(--shadow-warm)' }}>
                            New Booking +
                        </Link>
                    </div>
                    <div className="data-table-container">
                        <table className="data-table">
                            <thead>
                                <tr>
                                    <th>Pet</th>
                                    <th>Service</th>
                                    <th>Date</th>
                                    <th>Status</th>
                                </tr>
                            </thead>
                            <tbody>
                                {DUMMY_BOOKINGS.map((booking) => (
                                    <tr key={booking.id}>
                                        <td>
                                            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                                                <span style={{ fontSize: '1.2rem' }}>🐕</span>
                                                <strong>{booking.petName}</strong>
                                            </div>
                                        </td>
                                        <td>{booking.service}</td>
                                        <td>{booking.startDate}</td>
                                        <td>
                                            <span className={`badge ${booking.status === 'confirmed' ? 'badge-success' :
                                                booking.status === 'pending' ? 'badge-warning' :
                                                    'badge-info'
                                                }`}>
                                                {booking.status}
                                            </span>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>

                {/* Quick Actions Row */}
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 'var(--space-lg)' }}>
                    <Link href="/booking" className="glass-card hover-lift" style={{ textAlign: 'center', textDecoration: 'none' }}>
                        <div style={{ fontSize: '2.5rem', marginBottom: 'var(--space-md)' }}>✨</div>
                        <h3 style={{ fontSize: '1.1rem', fontWeight: '800' }}>Book a Stay</h3>
                        <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Reserve a spot for your pup</p>
                    </Link>
                    <Link href="/gallery" className="glass-card hover-lift" style={{ textAlign: 'center', textDecoration: 'none' }}>
                        <div style={{ fontSize: '2.5rem', marginBottom: 'var(--space-md)' }}>📸</div>
                        <h3 style={{ fontSize: '1.1rem', fontWeight: '800' }}>View Gallery</h3>
                        <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>See latest photos & videos</p>
                    </Link>
                    <Link href="/dashboard/pets" className="glass-card hover-lift" style={{ textAlign: 'center', textDecoration: 'none' }}>
                        <div style={{ fontSize: '2.5rem', marginBottom: 'var(--space-md)' }}>🐾</div>
                        <h3 style={{ fontSize: '1.1rem', fontWeight: '800' }}>My Pets</h3>
                        <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Manage your pet profiles</p>
                    </Link>
                </div>
            </main>
        </div>
    );
}
