'use client';

import { useState } from 'react';
import AuthGuard from '../../../components/AuthGuard';
import { DUMMY_PETS } from '../../../lib/dummyData';
import Link from 'next/link';

export default function OwnerPetsPage() {
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [formData, setFormData] = useState({
        name: '',
        age: '',
        breed: '',
        notes: '',
        requirements: '',
    });

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        console.log('Adding pet:', formData);
        // Here we would normally hit an API
        setIsModalOpen(false);
        alert(`🐾 ${formData.name} has been added successfully!`);
    };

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
                                <Link href="/dashboard/bookings">
                                    <span style={{ fontSize: '1.2rem' }}>📅</span> My Bookings
                                </Link>
                            </li>
                            <li>
                                <Link href="/dashboard/pets" className="active">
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
                        marginBottom: 'var(--space-lg)'
                    }}>
                        <div>
                            <h1 className="text-gradient">My Pets 🐕</h1>
                            <p style={{ margin: 0 }}>View photos and updates of your furry friends</p>
                        </div>
                        <button
                            onClick={() => setIsModalOpen(true)}
                            className="btn btn-primary btn-sm"
                            style={{ boxShadow: 'var(--shadow-warm)', marginBottom: '4px' }}
                        >
                            Add Pet +
                        </button>
                    </div>

                    <div className="pets-grid animate-slide-in">
                        {DUMMY_PETS.slice(0, 4).map((pet) => (
                            <div key={pet.id} className="glass-card" style={{ textAlign: 'center' }}>
                                <div style={{
                                    width: '80px',
                                    height: '80px',
                                    borderRadius: '50%',
                                    background: `linear-gradient(135deg, ${pet.color}60, ${pet.color}30)`,
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    fontSize: '2.5rem',
                                    margin: '0 auto var(--space-md)',
                                }}>
                                    🐕
                                </div>
                                <h3>{pet.name}</h3>
                                <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>{pet.breed} · {pet.age}</p>
                                <div style={{ display: 'flex', gap: 'var(--space-sm)', justifyContent: 'center', marginTop: 'var(--space-md)', flexWrap: 'wrap' }}>
                                    {pet.personality.map((trait, i) => (
                                        <span key={i} className="badge badge-primary">{trait}</span>
                                    ))}
                                </div>
                                <Link href={`/gallery/${pet.id}`} className="btn btn-sm btn-outline" style={{ marginTop: 'var(--space-lg)' }}>
                                    View Photos
                                </Link>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Add Pet Modal */}
            {isModalOpen && (
                <div className="modal-overlay" onClick={() => setIsModalOpen(false)}>
                    <div className="modal-content" onClick={(e) => e.stopPropagation()}>
                        <div className="modal-header">
                            <h2 className="text-gradient">Add New Pet 🐾</h2>
                            <div className="modal-close" onClick={() => setIsModalOpen(false)}>×</div>
                        </div>

                        <form onSubmit={handleSubmit}>
                            <div className="form-grid">
                                <div className="form-group">
                                    <label>Pet Name</label>
                                    <input
                                        type="text"
                                        name="name"
                                        placeholder="e.g. Buddy"
                                        className="form-input"
                                        required
                                        value={formData.name}
                                        onChange={handleInputChange}
                                    />
                                </div>
                                <div className="form-group">
                                    <label>Age</label>
                                    <input
                                        type="text"
                                        name="age"
                                        placeholder="e.g. 3 years"
                                        className="form-input"
                                        required
                                        value={formData.age}
                                        onChange={handleInputChange}
                                    />
                                </div>
                            </div>

                            <div className="form-group">
                                <label>Breed</label>
                                <input
                                    type="text"
                                    name="breed"
                                    placeholder="e.g. Golden Retriever"
                                    className="form-input"
                                    required
                                    value={formData.breed}
                                    onChange={handleInputChange}
                                />
                            </div>

                            <div className="form-group">
                                <label>Pet Photo</label>
                                <div className="file-upload-preview">
                                    <span style={{ fontSize: '1.5rem' }}>📸</span>
                                    <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginTop: '4px' }}>Click to upload</p>
                                    <input type="file" style={{ display: 'none' }} />
                                </div>
                            </div>

                            <div className="form-group">
                                <label>Special Requirements</label>
                                <textarea
                                    name="requirements"
                                    placeholder="Any allergies or medications?"
                                    className="form-input"
                                    style={{ minHeight: '80px' }}
                                    value={formData.requirements}
                                    onChange={handleInputChange}
                                ></textarea>
                            </div>

                            <div className="form-group">
                                <label>Notes</label>
                                <textarea
                                    name="notes"
                                    placeholder="Tell us more about your pet's personality!"
                                    className="form-input"
                                    style={{ minHeight: '80px' }}
                                    value={formData.notes}
                                    onChange={handleInputChange}
                                ></textarea>
                            </div>

                            <div className="modal-footer">
                                <button type="button" className="btn btn-outline" onClick={() => setIsModalOpen(false)}>Cancel</button>
                                <button type="submit" className="btn btn-primary" style={{ boxShadow: 'var(--shadow-warm)' }}>Register Pet 🐾</button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </AuthGuard>
    );
}
