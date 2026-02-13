'use client';

import AdminGuard from '../../components/AdminGuard';
import { DUMMY_STATS, DUMMY_BOOKINGS } from '../../lib/dummyData';
import Link from 'next/link';

export default function AdminPage() {
    return (
        <AdminGuard>
            <AdminContent />
        </AdminGuard>
    );
}

function AdminContent() {
    return (
        <div className="dashboard-layout">
            <aside className="dashboard-sidebar" style={{ paddingTop: 'var(--space-md)' }}>
                <nav>
                    <ul className="dashboard-sidebar-nav">
                        <li><Link href="/admin" className="active">📊 Dashboard</Link></li>
                        <li><Link href="/admin/bookings">📅 Bookings</Link></li>
                        <li><Link href="/admin/availability">🚫 Availability</Link></li>
                        <li><Link href="/admin/blog">📝 Blog Posts</Link></li>
                        <li><Link href="/admin/gallery">📷 Gallery</Link></li>
                        <li><Link href="/admin/messages">💬 Messages</Link></li>
                    </ul>
                </nav>
            </aside>

            <main className="dashboard-main" style={{ position: 'relative' }}>
                {/* Background Decor */}
                <div className="hero-bg-mesh" style={{ opacity: 0.15 }}>
                    <div className="hero-blob blob-1"></div>
                    <div className="hero-blob blob-2"></div>
                </div>

                <div className="dashboard-header" style={{ position: 'relative', zIndex: 1 }}>
                    <h1 className="text-gradient">Admin Dashboard ⚙️</h1>
                    <p>Manage your HappyPaws business ecosystem</p>
                </div>

                {/* 🐾 DUMMY CONTENT — DELETE BEFORE LAUNCH 🐾 */}
                <div className="stats-grid" style={{ position: 'relative', zIndex: 1 }}>
                    <div className="stat-card glass-card">
                        <div className="stat-card-icon">📅</div>
                        <h3>{DUMMY_STATS.totalBookings}</h3>
                        <p>Total Bookings</p>
                    </div>
                    <div className="stat-card glass-card">
                        <div className="stat-card-icon">🐕</div>
                        <h3>{DUMMY_STATS.activeBoards}</h3>
                        <p>Active Boarders</p>
                    </div>
                    <div className="stat-card glass-card">
                        <div className="stat-card-icon">😊</div>
                        <h3>{DUMMY_STATS.happyCustomers}</h3>
                        <p>Happy Customers</p>
                    </div>
                    <div className="stat-card glass-card">
                        <div className="stat-card-icon">⭐</div>
                        <h3>{DUMMY_STATS.fiveStarReviews}</h3>
                        <p>5-Star Reviews</p>
                    </div>
                </div>

                {/* Recent Activity */}
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--space-xl)', position: 'relative', zIndex: 1 }}>
                    <div className="glass-card">
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 'var(--space-lg)' }}>
                            <h3 className="text-gradient" style={{ fontSize: '1.25rem' }}>Recent Bookings</h3>
                            <Link href="/admin/bookings" className="btn btn-sm btn-ghost" style={{ fontSize: '0.8rem' }}>View All →</Link>
                        </div>
                        <div style={{ display: 'grid', gap: 'var(--space-sm)' }}>
                            {DUMMY_BOOKINGS.slice(0, 3).map((booking) => (
                                <div key={booking.id} style={{
                                    display: 'flex',
                                    justifyContent: 'space-between',
                                    alignItems: 'center',
                                    padding: 'var(--space-md)',
                                    borderRadius: 'var(--radius-md)',
                                    background: 'rgba(255, 255, 255, 0.4)',
                                    border: '1px solid var(--glass-border)',
                                }}>
                                    <div>
                                        <div style={{ fontWeight: 700, color: 'var(--text)' }}>{booking.userName}</div>
                                        <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginTop: '2px' }}>
                                            {booking.petName} — {booking.service}
                                        </p>
                                    </div>
                                    <span className={`badge ${booking.status === 'confirmed' ? 'badge-success' :
                                        booking.status === 'pending' ? 'badge-warning' :
                                            'badge-info'
                                        }`} style={{ padding: '4px 10px', fontSize: '0.7rem' }}>{booking.status}</span>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="glass-card">
                        <h3 className="text-gradient" style={{ fontSize: '1.25rem', marginBottom: 'var(--space-lg)' }}>Quick Actions</h3>
                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--space-md)' }}>
                            <Link href="/admin/blog" className="btn btn-outline" style={{ justifyContent: 'center', textAlign: 'center', height: 'auto', padding: 'var(--space-lg)' }}>
                                <div style={{ textAlign: 'center' }}>
                                    <div style={{ fontSize: '1.5rem', marginBottom: '8px' }}>📝</div>
                                    <div style={{ fontSize: '0.9rem', fontWeight: 600 }}>New Blog</div>
                                </div>
                            </Link>
                            <Link href="/admin/gallery" className="btn btn-outline" style={{ justifyContent: 'center', textAlign: 'center', height: 'auto', padding: 'var(--space-lg)' }}>
                                <div style={{ textAlign: 'center' }}>
                                    <div style={{ fontSize: '1.5rem', marginBottom: '8px' }}>📷</div>
                                    <div style={{ fontSize: '0.9rem', fontWeight: 600 }}>Add Photos</div>
                                </div>
                            </Link>
                            <Link href="/admin/bookings" className="btn btn-outline" style={{ justifyContent: 'center', textAlign: 'center', height: 'auto', padding: 'var(--space-lg)' }}>
                                <div style={{ textAlign: 'center' }}>
                                    <div style={{ fontSize: '1.5rem', marginBottom: '8px' }}>📅</div>
                                    <div style={{ fontSize: '0.9rem', fontWeight: 600 }}>Manage Bookings</div>
                                </div>
                            </Link>
                            <Link href="/admin/messages" className="btn btn-outline" style={{ justifyContent: 'center', textAlign: 'center', height: 'auto', padding: 'var(--space-lg)' }}>
                                <div style={{ textAlign: 'center' }}>
                                    <div style={{ fontSize: '1.5rem', marginBottom: '8px' }}>💬</div>
                                    <div style={{ fontSize: '0.9rem', fontWeight: 600 }}>Messages</div>
                                </div>
                            </Link>
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
}
