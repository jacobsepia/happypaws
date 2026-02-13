'use client';

import { useState, useEffect } from 'react';
import AdminGuard from '../../../components/AdminGuard';
import { DayPicker } from 'react-day-picker';
import { format } from 'date-fns';
import { getBlockedDates, setBlockedDate, removeBlockedDate } from '../../../lib/firestore';
import Link from 'next/link';
import 'react-day-picker/dist/style.css';

export default function AdminAvailabilityPage() {
    return (
        <AdminGuard>
            <AvailabilityContent />
        </AdminGuard>
    );
}

function AvailabilityContent() {
    const [blockedDates, setBlockedDates] = useState([]); // Array of Date objects
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        loadAvailability();
    }, []);

    const loadAvailability = async () => {
        setLoading(true);
        const dates = await getBlockedDates(); // Returns strings 'YYYY-MM-DD'
        // Convert strings to Date objects for DayPicker (fixing timezone issues by appending T12:00:00)
        const dateObjects = dates.map(d => new Date(d + 'T12:00:00'));
        setBlockedDates(dateObjects);
        setLoading(false);
    };

    const handleDayClick = async (day, modifiers) => {
        if (!day) return;
        const dateStr = format(day, 'yyyy-MM-dd');

        if (modifiers.selected) {
            // Already blocked -> Unblock it
            await removeBlockedDate(dateStr);
            setBlockedDates(prev => prev.filter(d => format(d, 'yyyy-MM-dd') !== dateStr));
        } else {
            // Not blocked -> Block it
            await setBlockedDate(dateStr);
            setBlockedDates(prev => [...prev, day]);
        }
    };

    return (
        <div className="dashboard-layout">
            <aside className="dashboard-sidebar" style={{ paddingTop: 'var(--space-md)' }}>
                <nav>
                    <ul className="dashboard-sidebar-nav">
                        <li><Link href="/admin">📊 Dashboard</Link></li>
                        <li><Link href="/admin/bookings">📅 Bookings</Link></li>
                        <li><Link href="/admin/availability" className="active">🚫 Availability</Link></li>
                        <li><Link href="/admin/blog">📝 Blog Posts</Link></li>
                        <li><Link href="/admin/gallery">📷 Gallery</Link></li>
                        <li><Link href="/admin/messages">💬 Messages</Link></li>
                    </ul>
                </nav>
            </aside>

            <main className="dashboard-main" style={{ position: 'relative' }}>
                <div className="hero-bg-mesh" style={{ opacity: 0.15 }}>
                    <div className="hero-blob blob-1"></div>
                    <div className="hero-blob blob-2"></div>
                </div>

                <div className="dashboard-header" style={{ position: 'relative', zIndex: 1 }}>
                    <h1 className="text-gradient">Manage Availability 🚫</h1>
                    <p>Click dates to block or unblock them for bookings.</p>
                </div>

                <div className="glass-card" style={{ position: 'relative', zIndex: 1, maxWidth: '800px' }}>
                    {loading ? (
                        <div style={{ padding: 'var(--space-xl)', textAlign: 'center' }}>Loading calendar...</div>
                    ) : (
                        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                            <style>{`
                                .rdp {
                                    --rdp-cell-size: 50px !important;
                                    --rdp-accent-color: var(--error) !important;
                                    --rdp-background-color: rgba(225, 112, 85, 0.1) !important;
                                    margin: 0 !important;
                                }
                                .rdp-day_selected:not([disabled]) { 
                                    background-color: var(--error) !important;
                                    color: white !important;
                                    font-weight: bold;
                                }
                                .rdp-day_selected:hover:not([disabled]) { 
                                    background-color: var(--error) !important;
                                    opacity: 0.8;
                                }
                                .rdp-button:hover:not([disabled]):not(.rdp-day_selected) {
                                    background-color: rgba(0,0,0,0.05) !important;
                                }
                            `}</style>

                            <DayPicker
                                mode="multiple"
                                selected={blockedDates}
                                onDayClick={handleDayClick}
                                modifiersClassNames={{
                                    selected: 'my-selected',
                                }}
                            />

                            <div style={{ marginTop: 'var(--space-lg)', display: 'flex', gap: 'var(--space-md)', alignItems: 'center' }}>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                                    <div style={{ width: '16px', height: '16px', background: 'var(--error)', borderRadius: '4px' }}></div>
                                    <span>Blocked (Unavailable)</span>
                                </div>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                                    <div style={{ width: '16px', height: '16px', border: '1px solid var(--text-light)', borderRadius: '4px' }}></div>
                                    <span>Available</span>
                                </div>
                            </div>

                            <p style={{ marginTop: 'var(--space-md)', color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
                                * Changes are saved automatically instantly.
                            </p>
                        </div>
                    )}
                </div>
            </main>
        </div>
    );
}
