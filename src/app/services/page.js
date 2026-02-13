import ServiceCard from '../../components/ServiceCard';
import { DUMMY_SERVICES } from '../../lib/dummyData';
import Link from 'next/link';

export const metadata = {
    title: 'Our Services — HappyPaws',
    description: 'Explore our premium dog care services including day boarding, overnight stays, grooming, training, and more.',
};

export default function ServicesPage() {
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
                        <h1 className="text-gradient text-shine">Our Services ✨</h1>
                        <p>Premium care for every kind of pup</p>
                    </div>
                </div>
            </div>

            <section className="section">
                <div className="container">
                    {/* 🐾 DUMMY CONTENT — DELETE BEFORE LAUNCH 🐾 */}
                    <div className="services-grid stagger">
                        {DUMMY_SERVICES.map((service) => (
                            <ServiceCard key={service.id} service={service} />
                        ))}
                    </div>
                </div>
            </section>

            <div className="services-cta-section">
                <div className="container">
                    <div className="services-cta-card">
                        <h2 className="text-shine">Ready to Book? 🐾</h2>
                        <p>
                            Choose your service and pick a date that works for you
                        </p>
                        <Link href="/booking" className="btn btn-ghost btn-lg" style={{ color: 'white', borderColor: 'white' }}>
                            Book Now →
                        </Link>
                    </div>
                </div>
            </div>
        </>
    );
}
