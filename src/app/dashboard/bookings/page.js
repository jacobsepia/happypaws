'use client';

import AuthGuard from '../../../components/AuthGuard';
import { DUMMY_BOOKINGS } from '../../../lib/dummyData';
import Link from 'next/link';

export default function OwnerBookingsPage() {
    return (
        <AuthGuard>
            <div className="dashboard-layout">
                {/* Fixed Mesh Background Positioning */}
                <div className="hero-bg-mesh" style={{ opacity: 0.15, position: 'fixed', zIndex: 0 }}>
                    <div className="hero-blob hero-blob-1" style={{ top: '10%', left: '10%', width: '40%', height: '40%' }}></div>
                    <div className="hero-blob hero-blob-2" style={{ bottom: '10%', right: '10%', width: '40%', height: '40%' }}></div>
                </div>

                <aside className="dashboard-sidebar" style={{ paddingTop: 'var(--space-md)' }}>
                    <nav>
                        <ul className="dashboard-sidebar-nav">
                            <li>
                                <Link href="/dashboard">
                                    <span style={{ fontSize: '1.2rem' }}>📊</span> Overview
                                </Link>
                            </li>
                            <li>
                                <Link href="/dashboard/bookings" className="active">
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
                                            const { signOutUser } = await import('../../../lib/auth');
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

                <div className="dashboard-main" style={{ position: 'relative', zIndex: 1 }}>
                    <div className="dashboard-header animate-fade-in" style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'flex-end',
                        marginBottom: 'var(--space-md)'
                    }}>
                        <div>
                            <h1 className="text-gradient">My Bookings 📅</h1>
                            <p style={{ margin: 0 }}>View and manage your pet boarding reservations</p>
                        </div>
                        <Link href="/booking" className="btn btn-primary btn-sm" style={{ boxShadow: 'var(--shadow-warm)', marginBottom: '4px' }}>
                            New Booking +
                        </Link>
                    </div>

                    <div className="glass-card animate-slide-in">
                        <table className="data-table">
                            <thead>
                                <tr>
                                    <th>Pet</th>
                                    <th>Service</th>
                                    <th>Start Date</th>
                                    <th>End Date</th>
                                    <th>Total</th>
                                    <th>Status</th>
                                </tr>
                            </thead>
                            <tbody>
                                {DUMMY_BOOKINGS.map((booking) => (
                                    <tr key={booking.id}>
                                        <td><strong>{booking.petName}</strong></td>
                                        <td>{booking.service}</td>
                                        <td>{booking.startDate}</td>
                                        <td>{booking.endDate}</td>
                                        <td style={{ fontWeight: 600 }}>{booking.total}</td>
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
            </div>
        </AuthGuard>
    );
}
