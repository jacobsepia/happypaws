import PetCard from '../../components/PetCard';
import { DUMMY_PETS } from '../../lib/dummyData';

export const metadata = {
    title: 'Gallery — HappyPaws',
    description: 'Browse photos and profiles of the adorable dogs at HappyPaws. See our happy guests!',
};

export default function GalleryPage() {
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
                        <h1 className="text-gradient text-shine">Our Gallery 📸</h1>
                        <p>Meet the adorable pups who make HappyPaws so special</p>
                    </div>
                </div>
            </div>

            <section className="section">
                <div className="container">
                    {/* 🐾 DUMMY CONTENT — DELETE BEFORE LAUNCH 🐾 */}
                    <div className="pets-grid stagger">
                        {DUMMY_PETS.map((pet) => (
                            <PetCard key={pet.id} pet={pet} />
                        ))}
                    </div>
                </div>
            </section>
        </>
    );
}
