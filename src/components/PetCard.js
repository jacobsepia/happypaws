import Link from 'next/link';

export default function PetCard({ pet }) {
    return (
        <Link href={`/gallery/${pet.id}`} className="pet-card">
            <div
                className="pet-card-bg"
                style={{
                    background: `linear-gradient(135deg, ${pet.color}20, ${pet.color}10)`,
                }}
            >
                {/* 🐾 Using emoji since images are dummy, but in a "picture frame" 🐾 */}
                <span style={{ fontSize: '4rem', filter: 'drop-shadow(0 5px 10px rgba(0,0,0,0.1))' }}>
                    {pet.id === 'pet-1' ? '🐕' :
                        pet.id === 'pet-2' ? '🐺' :
                            pet.id === 'pet-3' ? '🐶' :
                                pet.id === 'pet-4' ? '🐩' :
                                    pet.id === 'pet-5' ? '🐕‍🦺' : '🐕'}
                </span>
            </div>
            <div className="pet-card-overlay">
                <h3>{pet.name}</h3>
                <p>{pet.breed} • {pet.age}</p>
                <div className="pet-card-tags">
                    {pet.personality.map((trait, i) => (
                        <span key={i} className="pet-card-tag">{trait}</span>
                    ))}
                </div>
            </div>
        </Link>
    );
}
