'use client';

import { useState } from 'react';
import AdminGuard from '../../../components/AdminGuard';
import { DUMMY_PETS } from '../../../lib/dummyData';
import Link from 'next/link';

export default function AdminGalleryPage() {
    return (
        <AdminGuard>
            <AdminGalleryContent />
        </AdminGuard>
    );
}

function AdminGalleryContent() {
    const [pets, setPets] = useState(DUMMY_PETS);
    const [showAddPet, setShowAddPet] = useState(false);
    const [newPet, setNewPet] = useState({
        name: '',
        breed: '',
        age: '',
        bio: '',
        personality: '',
    });

    const handleAddPet = (e) => {
        e.preventDefault();
        const colors = ['#FFB347', '#87CEEB', '#DDA0DD', '#98FB98', '#F4A460', '#FFB6C1'];
        const pet = {
            id: `pet-${Date.now()}`,
            name: newPet.name,
            breed: newPet.breed,
            age: newPet.age,
            bio: newPet.bio,
            personality: newPet.personality.split(',').map((s) => s.trim()),
            image: '/pets/new-pet.jpg',
            color: colors[Math.floor(Math.random() * colors.length)],
        };
        setPets([pet, ...pets]);
        setNewPet({ name: '', breed: '', age: '', bio: '', personality: '' });
        setShowAddPet(false);
    };

    const handleDeletePet = (petId) => {
        if (confirm('Are you sure you want to remove this pet?')) {
            setPets(pets.filter((p) => p.id !== petId));
        }
    };

    return (
        <div className="dashboard-layout">
            <aside className="dashboard-sidebar" style={{ paddingTop: 'var(--space-md)' }}>
                <nav>
                    <ul className="dashboard-sidebar-nav">
                        <li><Link href="/admin">📊 Dashboard</Link></li>
                        <li><Link href="/admin/bookings">📅 Bookings</Link></li>
                        <li><Link href="/admin/availability">🚫 Availability</Link></li>
                        <li><Link href="/admin/blog">📝 Blog Posts</Link></li>
                        <li><Link href="/admin/gallery" className="active">📷 Gallery</Link></li>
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

                <div className="dashboard-header" style={{
                    position: 'relative',
                    zIndex: 1,
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    marginBottom: 'var(--space-md)'
                }}>
                    <div>
                        <h1 className="text-gradient">Manage Gallery 📷</h1>
                        <p>Curate your HappyPaws guests and site photos</p>
                    </div>
                    <div style={{ display: 'flex', gap: 'var(--space-md)' }}>
                        <button className="btn btn-outline" style={{ border: '1px solid var(--primary)', color: 'var(--primary)' }}>
                            📤 Upload Photos (S3)
                        </button>
                        <button
                            className="btn btn-primary"
                            onClick={() => setShowAddPet(!showAddPet)}
                            style={{ background: 'var(--gradient-warm)', border: 'none', boxShadow: 'var(--shadow-warm)' }}
                        >
                            {showAddPet ? 'Cancel' : '+ Add Pet Profile'}
                        </button>
                    </div>
                </div>

                {/* S3 Upload Note */}
                <div style={{
                    background: 'rgba(116,185,255,0.1)',
                    backdropFilter: 'blur(4px)',
                    padding: 'var(--space-md)',
                    borderRadius: 'var(--radius-md)',
                    color: '#2980B9',
                    border: '1px solid rgba(116,185,255,0.3)',
                    marginBottom: 'var(--space-xl)',
                    fontSize: '0.9rem',
                    position: 'relative',
                    zIndex: 1,
                }}>
                    ℹ️ Photo uploads will use AWS S3. Configure your S3 bucket in <code>.env.local</code> to enable live file storage.
                </div>

                {/* Add Pet Form */}
                {showAddPet && (
                    <div className="glass-card animate-fade-in" style={{ marginBottom: 'var(--space-xl)', position: 'relative', zIndex: 1 }}>
                        <h3 className="text-gradient" style={{ marginBottom: 'var(--space-lg)' }}>Add New Guest Profile</h3>
                        <form onSubmit={handleAddPet}>
                            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--space-lg)' }}>
                                <div className="form-group">
                                    <label>Pet Name</label>
                                    <input type="text" className="form-input" placeholder="e.g., Buddy" value={newPet.name} onChange={(e) => setNewPet({ ...newPet, name: e.target.value })} required />
                                </div>
                                <div className="form-group">
                                    <label>Breed</label>
                                    <input type="text" className="form-input" placeholder="e.g., Golden Retriever" value={newPet.breed} onChange={(e) => setNewPet({ ...newPet, breed: e.target.value })} required />
                                </div>
                            </div>
                            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--space-lg)' }}>
                                <div className="form-group">
                                    <label>Age</label>
                                    <input type="text" className="form-input" placeholder="e.g., 3 years" value={newPet.age} onChange={(e) => setNewPet({ ...newPet, age: e.target.value })} required />
                                </div>
                                <div className="form-group">
                                    <label>Personality (comma separated)</label>
                                    <input type="text" className="form-input" placeholder="e.g., Playful, Friendly, Gentle" value={newPet.personality} onChange={(e) => setNewPet({ ...newPet, personality: e.target.value })} required />
                                </div>
                            </div>
                            <div className="form-group">
                                <label>Bio</label>
                                <textarea className="form-input" placeholder="Tell us about this pup..." value={newPet.bio} onChange={(e) => setNewPet({ ...newPet, bio: e.target.value })} required style={{ minHeight: '100px' }}></textarea>
                            </div>
                            <button type="submit" className="btn btn-primary" style={{ background: 'var(--gradient-warm)', border: 'none' }}>Register Guest ✨</button>
                        </form>
                    </div>
                )}

                {/* 🐾 DUMMY CONTENT — DELETE BEFORE LAUNCH 🐾 */}
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 'var(--space-xl)', position: 'relative', zIndex: 1 }}>
                    {pets.map((pet) => (
                        <div key={pet.id} className="glass-card" style={{ position: 'relative', overflow: 'hidden' }}>
                            <div style={{
                                width: '100%',
                                height: '180px',
                                borderRadius: 'var(--radius-md)',
                                background: `linear-gradient(135deg, ${pet.color}20, ${pet.color}40)`,
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                fontSize: '4rem',
                                marginBottom: 'var(--space-md)',
                                border: `1px solid ${pet.color}20`,
                            }}>
                                🐕
                            </div>
                            <h3 className="text-gradient" style={{ fontSize: '1.25rem' }}>{pet.name}</h3>
                            <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginBottom: 'var(--space-md)' }}>{pet.breed} · {pet.age}</p>
                            <div style={{ display: 'flex', gap: '8px', marginTop: 'var(--space-sm)', flexWrap: 'wrap' }}>
                                {pet.personality.map((trait, i) => (
                                    <span key={i} className="badge" style={{ fontSize: '0.7rem', background: 'rgba(255,255,255,0.6)', color: 'var(--text)' }}>{trait}</span>
                                ))}
                            </div>
                            <div style={{ display: 'flex', gap: 'var(--space-sm)', marginTop: 'var(--space-xl)' }}>
                                <Link href={`/gallery/${pet.id}`} className="btn btn-sm btn-outline" style={{ flex: 1, fontSize: '0.75rem' }}>
                                    View Profile
                                </Link>
                                <button
                                    className="btn btn-sm btn-outline"
                                    style={{ color: 'var(--error)', borderColor: 'var(--error)', padding: '0 12px', fontSize: '0.75rem' }}
                                    onClick={() => handleDeletePet(pet.id)}
                                >
                                    ✕
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            </main>
        </div>
    );
}
