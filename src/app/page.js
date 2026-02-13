import Hero from '../components/Hero';
import ServiceCard from '../components/ServiceCard';
import PetCard from '../components/PetCard';
import { DUMMY_SERVICES, DUMMY_PETS, DUMMY_TESTIMONIALS } from '../lib/dummyData';
import Link from 'next/link';

export default function HomePage() {
  return (
    <>
      <Hero />

      {/* Services Preview */}
      <section className="section" style={{ background: 'var(--bg-warm)', paddingTop: '40px' }}>
        <div className="container">
          <div className="section-header">
            <h2>Our Services</h2>
            <p>Everything your furry friend needs, all in one place</p>
          </div>
          {/* 🐾 DUMMY CONTENT — DELETE BEFORE LAUNCH 🐾 */}
          <div className="services-grid stagger">
            {DUMMY_SERVICES.slice(0, 3).map((service) => (
              <ServiceCard key={service.id} service={service} />
            ))}
          </div>
          <div style={{ textAlign: 'center', marginTop: 'var(--space-2xl)' }}>
            <Link href="/services" className="btn btn-outline">
              View All Services →
            </Link>
          </div>
        </div>
      </section>

      {/* Meet Our Pups */}
      <section className="section">
        <div className="container">
          <div className="section-header">
            <h2>Meet Our Happy Guests</h2>
            <p>Some of the adorable pups who call HappyPaws their home away from home</p>
          </div>
          {/* 🐾 DUMMY CONTENT — DELETE BEFORE LAUNCH 🐾 */}
          <div className="pets-grid stagger">
            {DUMMY_PETS.slice(0, 8).map((pet) => (
              <PetCard key={pet.id} pet={pet} />
            ))}
          </div>
          <div style={{ textAlign: 'center', marginTop: 'var(--space-2xl)' }}>
            <Link href="/gallery" className="btn btn-secondary">
              Visit Full Gallery 📷
            </Link>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="section" style={{ background: 'var(--bg-warm)' }}>
        <div className="container">
          <div className="section-header">
            <h2>What Pet Parents Say</h2>
            <p>Don&apos;t just take our word for it — hear from our happy customers</p>
          </div>
          {/* 🐾 DUMMY CONTENT — DELETE BEFORE LAUNCH 🐾 */}
          <div className="testimonials-grid stagger">
            {DUMMY_TESTIMONIALS.slice(0, 3).map((testimonial) => (
              <div key={testimonial.id} className="testimonial-card">
                <div className="testimonial-stars">
                  {Array.from({ length: testimonial.rating }, (_, i) => (
                    <span key={i}>⭐</span>
                  ))}
                </div>
                <p className="testimonial-text">{testimonial.text}</p>
                <div className="testimonial-author">
                  <div className="testimonial-avatar">{testimonial.avatar}</div>
                  <div className="testimonial-info">
                    <h4>{testimonial.name}</h4>
                    <p>{testimonial.pet}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section">
        <div className="container">
          <div className="cta-glass-card">
            <h2 className="text-gradient">Ready to Give Your Pup the Best?</h2>
            <p>
              Book today and see why hundreds of pet parents trust HappyPaws
              with their furry family members.
            </p>
            <div className="hero-buttons" style={{ justifyContent: 'center' }}>
              <Link href="/booking" className="btn btn-primary btn-lg">
                Book a Stay ✨
              </Link>
              <Link href="/contact" className="btn btn-ghost btn-lg">
                Contact Us
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
