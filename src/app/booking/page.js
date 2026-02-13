'use client';

import { useState, useEffect } from 'react';
import { DUMMY_SERVICES } from '../../lib/dummyData';
import { useAuth } from '../../context/AuthContext';
import { DayPicker } from 'react-day-picker';
import { format } from 'date-fns';
import { createBooking, getBlockedDates } from '../../lib/firestore';
import Link from 'next/link';
import 'react-day-picker/dist/style.css';

export default function BookingPage() {
    const { user } = useAuth();
    const [step, setStep] = useState(1);
    const [booking, setBooking] = useState({
        service: '',
        dateRange: undefined, // { from, to }
        petName: '',
        petBreed: '',
        notes: '',
    });
    const [blockedDates, setBlockedDates] = useState([]);
    const [processing, setProcessing] = useState(false);
    const [confirmed, setConfirmed] = useState(false);

    useEffect(() => {
        // Load blocked dates
        const loadBlockedDates = async () => {
            const dates = await getBlockedDates();
            // Convert strings 'YYYY-MM-DD' to Date objects
            // We append T12:00:00 to avoid timezone shifts when parsing YYYY-MM-DD
            setBlockedDates(dates.map(d => new Date(d + 'T12:00:00')));
        };
        loadBlockedDates();
    }, []);

    const steps = [
        { num: 1, label: 'Service' },
        { num: 2, label: 'Dates' },
        { num: 3, label: 'Pet Info' },
        { num: 4, label: 'Review' },
        { num: 5, label: 'Payment' },
    ];

    const selectedService = DUMMY_SERVICES.find((s) => s.id === booking.service);

    const handlePayment = async () => {
        setProcessing(true);

        try {
            // 1. Create booking in Firestore
            await createBooking({
                userId: user?.uid || null,
                userName: user?.email || 'Guest', // In a real app we'd have a profile
                service: selectedService?.title || 'Unknown Service',
                serviceId: booking.service,
                startDate: format(booking.dateRange.from, 'yyyy-MM-dd'),
                endDate: format(booking.dateRange.to, 'yyyy-MM-dd'),
                petName: booking.petName,
                petBreed: booking.petBreed,
                notes: booking.notes,
                total: selectedService?.price || '$0',
                status: 'pending' // Default status
            });

            // 2. Simulate Payment Delay
            await new Promise((r) => setTimeout(r, 2000));

            setConfirmed(true);
        } catch (error) {
            console.error("Booking failed:", error);
            alert("Something went wrong. Please try again.");
        } finally {
            setProcessing(false);
        }
    };

    if (confirmed) {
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
                            <h1 className="text-gradient text-shine">Booking Confirmed! 🎉</h1>
                        </div>
                    </div>
                </div>
                <section className="section">
                    <div className="container booking-container">
                        <div className="payment-success">
                            <div className="checkmark">✓</div>
                            <h2>Your Booking is Confirmed!</h2>
                            <p style={{ color: 'var(--text-secondary)', marginTop: 'var(--space-md)', fontSize: '1.1rem' }}>
                                We&apos;re excited to welcome {booking.petName} to HappyPaws!
                            </p>
                            <div className="glass-card" style={{ marginTop: 'var(--space-xl)', textAlign: 'left' }}>
                                <h3 style={{ marginBottom: 'var(--space-md)' }}>Booking Details</h3>
                                <div style={{ display: 'grid', gap: 'var(--space-sm)' }}>
                                    <p><strong>Service:</strong> {selectedService?.title}</p>
                                    <p><strong>Pet:</strong> {booking.petName} ({booking.petBreed})</p>
                                    <p><strong>Dates:</strong> {booking.dateRange && `${format(booking.dateRange.from, 'MMM d, yyyy')} - ${format(booking.dateRange.to, 'MMM d, yyyy')}`}</p>
                                    <p><strong>Status:</strong> <span className="badge badge-warning">Pending Confirmation</span></p>
                                </div>
                            </div>
                            <div style={{ marginTop: 'var(--space-xl)', display: 'flex', gap: 'var(--space-md)', justifyContent: 'center' }}>
                                <Link href={user ? "/dashboard" : "/"} className="btn btn-primary">
                                    {user ? "View Dashboard" : "Back to Home"}
                                </Link>
                            </div>
                        </div>
                    </div>
                </section>
            </>
        );
    }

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
                        <h1 className="text-gradient text-shine">Book a Stay 📅</h1>
                        <p>Reserve a spot for your furry friend</p>
                    </div>
                </div>
            </div>

            <section className="section">
                <div className="container booking-container">
                    {/* Progress Steps */}
                    <div className="booking-steps">
                        {steps.map((s) => (
                            <div
                                key={s.num}
                                className={`booking-step ${step === s.num ? 'active' : ''} ${step > s.num ? 'completed' : ''}`}
                            >
                                <div className="booking-step-number">
                                    {step > s.num ? '✓' : s.num}
                                </div>
                                <span className="booking-step-label">{s.label}</span>
                            </div>
                        ))}
                    </div>

                    <div className="booking-form-card">
                        {/* Step 1: Select Service */}
                        {step === 1 && (
                            <div className="animate-fade-in">
                                <h2 style={{ marginBottom: 'var(--space-xl)' }}>Choose a Service</h2>
                                <div style={{ display: 'grid', gap: 'var(--space-md)' }}>
                                    {DUMMY_SERVICES.map((service) => (
                                        <label
                                            key={service.id}
                                            style={{
                                                display: 'flex',
                                                alignItems: 'center',
                                                gap: 'var(--space-lg)',
                                                padding: 'var(--space-lg)',
                                                borderRadius: 'var(--radius-md)',
                                                border: `2px solid ${booking.service === service.id ? 'var(--secondary)' : 'var(--border)'}`,
                                                cursor: 'pointer',
                                                transition: 'all var(--transition-fast)',
                                                background: booking.service === service.id ? 'rgba(78,205,196,0.05)' : 'transparent',
                                            }}
                                        >
                                            <input
                                                type="radio"
                                                name="service"
                                                value={service.id}
                                                checked={booking.service === service.id}
                                                onChange={(e) => setBooking({ ...booking, service: e.target.value })}
                                                style={{ display: 'none' }}
                                            />
                                            <span style={{ fontSize: '2rem' }}>{service.icon}</span>
                                            <div style={{ flex: 1 }}>
                                                <h4>{service.title}</h4>
                                                <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>{service.description}</p>
                                            </div>
                                            <span style={{ fontWeight: 700, color: 'var(--primary)', fontSize: '1.2rem' }}>{service.price}</span>
                                        </label>
                                    ))}
                                </div>
                            </div>
                        )}

                        {/* Step 2: Dates */}
                        {step === 2 && (
                            <div className="animate-fade-in">
                                <h2 style={{ marginBottom: 'var(--space-xl)' }}>Select Dates</h2>
                                <style>{`
                                    .rdp {
                                        --rdp-cell-size: 50px !important;
                                        --rdp-accent-color: var(--primary) !important;
                                        --rdp-background-color: rgba(78, 205, 196, 0.1) !important;
                                        margin: 0 auto !important;
                                    }
                                    .rdp-day_selected:not([disabled]) { 
                                        background-color: var(--primary) !important;
                                        color: white !important;
                                        font-weight: bold;
                                    }
                                    .rdp-day_selected:hover:not([disabled]) { 
                                        background-color: var(--primary) !important;
                                        opacity: 0.8;
                                    }
                                `}</style>
                                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                                    <DayPicker
                                        mode="range"
                                        selected={booking.dateRange}
                                        onSelect={(range) => setBooking({ ...booking, dateRange: range })}
                                        disabled={[
                                            { before: new Date() }, // Disable past dates
                                            ...blockedDates // Disable manually blocked dates
                                        ]}
                                    />
                                    <p style={{ marginTop: 'var(--space-md)', color: 'var(--text-secondary)' }}>
                                        {booking.dateRange?.from && booking.dateRange?.to
                                            ? `${format(booking.dateRange.from, 'MMM d, yyyy')} - ${format(booking.dateRange.to, 'MMM d, yyyy')}`
                                            : "Please select a check-in and check-out date"}
                                    </p>
                                </div>
                            </div>
                        )}

                        {/* Step 3: Pet Info */}
                        {step === 3 && (
                            <div className="animate-fade-in">
                                <h2 style={{ marginBottom: 'var(--space-xl)' }}>Tell Us About Your Pup</h2>
                                <div className="form-group">
                                    <label>Pet Name</label>
                                    <input
                                        type="text"
                                        className="form-input"
                                        placeholder="e.g., Max"
                                        value={booking.petName}
                                        onChange={(e) => setBooking({ ...booking, petName: e.target.value })}
                                        required
                                    />
                                </div>
                                <div className="form-group">
                                    <label>Breed</label>
                                    <input
                                        type="text"
                                        className="form-input"
                                        placeholder="e.g., Golden Retriever"
                                        value={booking.petBreed}
                                        onChange={(e) => setBooking({ ...booking, petBreed: e.target.value })}
                                        required
                                    />
                                </div>
                                <div className="form-group">
                                    <label>Special Notes</label>
                                    <textarea
                                        className="form-input"
                                        placeholder="Allergies, medications, favorite toys, special instructions..."
                                        value={booking.notes}
                                        onChange={(e) => setBooking({ ...booking, notes: e.target.value })}
                                    ></textarea>
                                </div>
                            </div>
                        )}

                        {/* Step 4: Review */}
                        {step === 4 && (
                            <div className="animate-fade-in">
                                <h2 style={{ marginBottom: 'var(--space-xl)' }}>Review Your Booking</h2>
                                <div style={{ display: 'grid', gap: 'var(--space-md)' }}>
                                    <div style={{ display: 'flex', justifyContent: 'space-between', padding: 'var(--space-md) 0', borderBottom: '1px solid var(--border-light)' }}>
                                        <span style={{ color: 'var(--text-secondary)' }}>Service</span>
                                        <strong>{selectedService?.title} {selectedService?.icon}</strong>
                                    </div>
                                    <div style={{ display: 'flex', justifyContent: 'space-between', padding: 'var(--space-md) 0', borderBottom: '1px solid var(--border-light)' }}>
                                        <span style={{ color: 'var(--text-secondary)' }}>Dates</span>
                                        <strong>{booking.dateRange && `${format(booking.dateRange.from, 'MMM d, yyyy')} - ${format(booking.dateRange.to, 'MMM d, yyyy')}`}</strong>
                                    </div>
                                    <div style={{ display: 'flex', justifyContent: 'space-between', padding: 'var(--space-md) 0', borderBottom: '1px solid var(--border-light)' }}>
                                        <span style={{ color: 'var(--text-secondary)' }}>Pet</span>
                                        <strong>{booking.petName} ({booking.petBreed})</strong>
                                    </div>
                                    {booking.notes && (
                                        <div style={{ padding: 'var(--space-md) 0', borderBottom: '1px solid var(--border-light)' }}>
                                            <span style={{ color: 'var(--text-secondary)' }}>Notes</span>
                                            <p style={{ marginTop: 'var(--space-xs)' }}>{booking.notes}</p>
                                        </div>
                                    )}
                                    <div style={{ display: 'flex', justifyContent: 'space-between', padding: 'var(--space-md) 0', fontSize: '1.2rem' }}>
                                        <strong>Total</strong>
                                        <strong style={{ color: 'var(--primary)' }}>{selectedService?.price}</strong>
                                    </div>
                                </div>
                            </div>
                        )}

                        {/* Step 5: Payment */}
                        {step === 5 && (
                            <div className="animate-fade-in">
                                {processing ? (
                                    <div className="payment-processing">
                                        <div className="card-visual">
                                            <span>•••• •••• •••• 4242</span>
                                        </div>
                                        <div className="loading-spinner"></div>
                                        <h3>Processing Payment...</h3>
                                        <p style={{ color: 'var(--text-secondary)', marginTop: 'var(--space-sm)' }}>
                                            Confirming with HappyPaws HQ...
                                        </p>
                                    </div>
                                ) : (
                                    <div>
                                        <h2 style={{ marginBottom: 'var(--space-xl)' }}>Payment Details</h2>
                                        <p style={{
                                            background: 'rgba(255,230,109,0.2)',
                                            padding: 'var(--space-md)',
                                            borderRadius: 'var(--radius-md)',
                                            color: '#E17D00',
                                            marginBottom: 'var(--space-xl)',
                                            fontSize: '0.9rem',
                                        }}>
                                            ⚠️ DUMMY PAYMENT — No card will be charged.
                                        </p>
                                        <div className="form-group">
                                            <label>Card Number</label>
                                            <input type="text" className="form-input" placeholder="4242 4242 4242 4242" defaultValue="4242 4242 4242 4242" disabled />
                                        </div>
                                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--space-lg)' }}>
                                            <div className="form-group">
                                                <label>Expiry</label>
                                                <input type="text" className="form-input" placeholder="12/25" defaultValue="12/25" disabled />
                                            </div>
                                            <div className="form-group">
                                                <label>CVC</label>
                                                <input type="text" className="form-input" placeholder="123" defaultValue="123" disabled />
                                            </div>
                                        </div>
                                        <button onClick={handlePayment} className="btn btn-primary btn-lg" style={{ width: '100%' }}>
                                            Complete Booking 🐾
                                        </button>
                                    </div>
                                )}
                            </div>
                        )}

                        {/* Navigation Buttons */}
                        {!processing && !confirmed && (
                            <div className="booking-actions">
                                {step > 1 ? (
                                    <button className="btn btn-outline" onClick={() => setStep(step - 1)}>
                                        ← Back
                                    </button>
                                ) : (
                                    <div></div>
                                )}
                                {step < 5 && (
                                    <button
                                        className="btn btn-primary"
                                        onClick={() => setStep(step + 1)}
                                        disabled={
                                            (step === 1 && !booking.service) ||
                                            (step === 2 && (!booking.dateRange?.from || !booking.dateRange?.to)) ||
                                            (step === 3 && (!booking.petName || !booking.petBreed))
                                        }
                                    >
                                        Next →
                                    </button>
                                )}
                            </div>
                        )}
                    </div>

                    {!user && step === 1 && (
                        <p style={{ textAlign: 'center', marginTop: 'var(--space-lg)', color: 'var(--text-secondary)' }}>
                            <Link href="/login" style={{ color: 'var(--primary)', fontWeight: 600 }}>Sign in</Link> to save your booking to your account
                        </p>
                    )}
                </div>
            </section>
        </>
    );
}
