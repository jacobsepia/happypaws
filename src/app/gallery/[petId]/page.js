import { DUMMY_PETS } from '../../../lib/dummyData';
import Link from 'next/link';
import { notFound } from 'next/navigation';

// export async function generateStaticParams() {
//     return DUMMY_PETS.map((pet) => ({ petId: pet.id }));
// }

export async function generateMetadata({ params }) {
    const { petId } = await params;
    const pet = DUMMY_PETS.find((p) => p.id === petId);
    if (!pet) return { title: 'Pet Not Found' };
    return {
        title: `${pet.name} the ${pet.breed} — HappyPaws Gallery`,
        description: pet.bio,
    };
}

export default async function PetProfilePage({ params }) {
    const { petId } = await params;
    /* 🐾 DUMMY CONTENT — DELETE BEFORE LAUNCH 🐾 */
    const pet = DUMMY_PETS.find((p) => p.id === petId);

    if (!pet) {
        notFound();
    }

    return (
        <>

            <section className="section" style={{ paddingTop: '120px' }}>
                <div className="container">
                    <div style={{
                        display: 'grid',
                        gridTemplateColumns: 'minmax(300px, 3.5fr) 6.5fr',
                        gap: 'var(--space-xxl)',
                        alignItems: 'start'
                    }} className="pet-profile-grid">

                        {/* Left Column: Pet Info (30%) */}
                        <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-xl)' }}>
                            <div className="glass-card" style={{
                                padding: 'var(--space-xl)',
                                position: 'relative',
                                overflow: 'hidden'
                            }}>
                                {/* Subtle background mesh for the card */}
                                <div style={{
                                    position: 'absolute',
                                    top: '-20%',
                                    right: '-10%',
                                    width: '60%',
                                    height: '60%',
                                    background: `radial-gradient(circle, ${pet.color}25 0%, transparent 70%)`,
                                    filter: 'blur(40px)',
                                    zIndex: 0
                                }}></div>

                                <div style={{ position: 'relative', zIndex: 1 }}>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-md)', marginBottom: 'var(--space-xl)' }}>
                                        <div style={{ fontSize: '3rem' }}>🐕</div>
                                        <div>
                                            <h1 className="text-gradient" style={{ fontSize: '2.5rem', marginBottom: '0' }}>{pet.name}</h1>
                                            <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                                                {pet.breed}
                                            </p>
                                        </div>
                                    </div>

                                    <div style={{ marginBottom: 'var(--space-xl)' }}>
                                        <p style={{ fontSize: '1.2rem', color: 'var(--text)', fontWeight: 500 }}>{pet.age} Friendly Companion</p>
                                    </div>

                                    <div style={{ marginBottom: 'var(--space-xl)' }}>
                                        <h4 style={{ fontSize: '0.9rem', textTransform: 'uppercase', letterSpacing: '0.1em', color: 'var(--primary)', marginBottom: 'var(--space-sm)' }}>
                                            About {pet.name}
                                        </h4>
                                        <p style={{ color: 'var(--text)', lineHeight: 1.8, fontSize: '1rem' }}>
                                            {pet.bio}
                                        </p>
                                    </div>

                                    <div>
                                        <h4 style={{ fontSize: '0.9rem', textTransform: 'uppercase', letterSpacing: '0.1em', color: 'var(--primary)', marginBottom: 'var(--space-md)' }}>
                                            Personality
                                        </h4>
                                        <div style={{ display: 'flex', gap: 'var(--space-xs)', flexWrap: 'wrap' }}>
                                            {pet.personality.map((trait, i) => (
                                                <span key={i} className="badge badge-primary" style={{ fontSize: '0.8rem', padding: '6px 12px' }}>
                                                    {trait}
                                                </span>
                                            ))}
                                        </div>
                                    </div>
                                </div>

                                <Link
                                    href="/gallery"
                                    className="btn btn-outline btn-sm"
                                    style={{
                                        alignSelf: 'flex-start',
                                        padding: '4px 12px',
                                        fontSize: '0.8rem',
                                        fontWeight: 500,
                                        marginTop: 'var(--space-md)'
                                    }}
                                >
                                    ← Back to Gallery
                                </Link>
                            </div>
                        </div>

                        {/* Right Column: Gallery (70%) */}
                        <div>
                            <div className="glass-card" style={{ padding: 'var(--space-xl)' }}>
                                <h3 style={{ marginBottom: 'var(--space-xl)', fontSize: '1.5rem' }}>Photo Gallery</h3>
                                <div style={{
                                    display: 'grid',
                                    gridTemplateColumns: 'repeat(2, 1fr)',
                                    gap: 'var(--space-lg)',
                                }}>
                                    {[1, 2, 3, 4, 5, 6].map((i) => (
                                        <div
                                            key={i}
                                            style={{
                                                aspectRatio: '1.4',
                                                borderRadius: 'var(--radius-lg)',
                                                background: `linear-gradient(135deg, ${pet.color}30, ${pet.color}15)`,
                                                display: 'flex',
                                                alignItems: 'center',
                                                justifyContent: 'center',
                                                fontSize: '3rem',
                                                border: '1px solid var(--glass-border)',
                                                transition: 'transform 0.3s ease',
                                                cursor: 'pointer',
                                                '--pet-hover-bg': `linear-gradient(135deg, ${pet.color}40, ${pet.color}25)`
                                            }}
                                            className="gallery-item-hover"
                                        >
                                            📷
                                        </div>
                                    ))}
                                </div>
                                <div style={{
                                    marginTop: 'var(--space-xl)',
                                    padding: 'var(--space-md)',
                                    background: 'rgba(255,255,255,0.3)',
                                    borderRadius: 'var(--radius-md)',
                                    textAlign: 'center',
                                    fontSize: '0.85rem',
                                    color: 'var(--text-light)'
                                }}>
                                    🐾 DUMMY PHOTOS — Replace with real pet photos from S3
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
}
