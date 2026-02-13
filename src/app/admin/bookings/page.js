'use client';

import { useState, useEffect } from 'react';
import AdminGuard from '../../../components/AdminGuard';
import { getBookings, updateBookingStatus } from '../../../lib/firestore';
import Link from 'next/link';

export default function AdminBookingsPage() {
    return (
        <AdminGuard>
            <AdminBookingsContent />
        </AdminGuard>
    );
}

function AdminBookingsContent() {
    const [filter, setFilter] = useState('all');
    const [bookings, setBookings] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchBookings();
    }, []);

    const fetchBookings = async () => {
        setLoading(true);
        try {
            const data = await getBookings();
            setBookings(data);
        } catch (error) {
            console.error("Error fetching bookings:", error);
        } finally {
            setLoading(false);
        }
    };

    const filteredBookings = filter === 'all'
        ? bookings
        : bookings.filter((b) => b.status === filter);

    const handleStatusChange = async (bookingId, newStatus) => {
        // Optimistic update
        setBookings(prev => prev.map(b =>
            b.id === bookingId ? { ...b, status: newStatus } : b
        ));

        try {
            await updateBookingStatus(bookingId, newStatus);
        } catch (error) {
            console.error("Error updating status:", error);
            // Revert on error
            fetchBookings();
        }
    };

    return (
        <div className="dashboard-layout">
            <aside className="dashboard-sidebar" style={{ paddingTop: 'var(--space-md)' }}>
                <nav>
                    <ul className="dashboard-sidebar-nav">
                        <li><Link href="/admin">📊 Dashboard</Link></li>
                        <li><Link href="/admin/bookings" className="active">📅 Bookings</Link></li>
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
                    <h1 className="text-gradient">Manage Bookings 📅</h1>
                    <p>View, confirm, and manage all HappyPaws guest stays</p>
                </div>

                {/* Filters */}
                <div style={{ display: 'flex', gap: 'var(--space-sm)', marginBottom: 'var(--space-xl)', position: 'relative', zIndex: 1 }}>
                    {['all', 'pending', 'confirmed', 'completed', 'cancelled'].map((f) => (
                        <button
                            key={f}
                            className={`btn btn-sm ${filter === f ? 'btn-primary' : 'btn-outline'}`}
                            onClick={() => setFilter(f)}
                            style={filter === f ? { background: 'var(--gradient-warm)', border: 'none' } : {}}
                        >
                            {f.charAt(0).toUpperCase() + f.slice(1)}
                        </button>
                    ))}
                </div>

                <div className="glass-card" style={{ position: 'relative', zIndex: 1, padding: 0, overflow: 'hidden' }}>
                    {loading ? (
                        <div style={{ padding: 'var(--space-xl)', textAlign: 'center' }}>Loading bookings...</div>
                    ) : filteredBookings.length === 0 ? (
                        <div style={{ padding: 'var(--space-xl)', textAlign: 'center', color: 'var(--text-secondary)' }}>
                            No bookings found.
                        </div>
                    ) : (
                        <table className="data-table">
                            <thead>
                                <tr>
                                    <th>Customer</th>
                                    <th>Pet</th>
                                    <th>Service</th>
                                    <th>Dates</th>
                                    <th>Status</th>
                                    <th>Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {filteredBookings.map((booking) => (
                                    <tr key={booking.id}>
                                        <td>
                                            <div style={{ fontWeight: 700, color: 'var(--text)' }}>{booking.userName || 'Guest'}</div>
                                            <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>{booking.userId ? 'Registered' : 'Guest'}</div>
                                        </td>
                                        <td>
                                            <div style={{ fontWeight: 600 }}>{booking.petName}</div>
                                            <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>{booking.petBreed}</div>
                                        </td>
                                        <td style={{ color: 'var(--primary)', fontWeight: 600 }}>
                                            {/* We might need to map service ID to title if we only store ID */}
                                            {booking.service}
                                        </td>
                                        <td style={{ fontSize: '0.85rem' }}>
                                            {booking.startDate} <br /><span style={{ color: 'var(--text-light)' }}>to</span><br /> {booking.endDate}
                                        </td>
                                        <td>
                                            <span className={`badge ${booking.status === 'confirmed' ? 'badge-success' :
                                                booking.status === 'pending' ? 'badge-warning' :
                                                    booking.status === 'cancelled' ? 'badge-error' :
                                                        'badge-info'
                                                }`} style={{ padding: '4px 10px' }}>
                                                {booking.status}
                                            </span>
                                        </td>
                                        <td>
                                            <div style={{ display: 'flex', gap: 'var(--space-xs)', flexWrap: 'wrap' }}>
                                                {booking.status === 'pending' && (
                                                    <button
                                                        className="btn btn-sm btn-secondary"
                                                        onClick={() => handleStatusChange(booking.id, 'confirmed')}
                                                        style={{ fontSize: '0.75rem' }}
                                                    >
                                                        Confirm
                                                    </button>
                                                )}
                                                {booking.status !== 'completed' && booking.status !== 'cancelled' && (
                                                    <button
                                                        className="btn btn-sm btn-outline"
                                                        onClick={() => handleStatusChange(booking.id, 'cancelled')}
                                                        style={{ color: 'var(--error)', borderColor: 'var(--error)', fontSize: '0.75rem' }}
                                                    >
                                                        Cancel
                                                    </button>
                                                )}
                                                {booking.status === 'confirmed' && (
                                                    <button
                                                        className="btn btn-sm btn-outline"
                                                        onClick={() => handleStatusChange(booking.id, 'completed')}
                                                        style={{ fontSize: '0.75rem' }}
                                                    >
                                                        Complete
                                                    </button>
                                                )}
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    )}
                </div>
            </main>
        </div>
    );
}
