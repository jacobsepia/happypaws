import Link from 'next/link';

export default function Footer() {
    return (
        <footer className="footer">
            <div className="container">
                <div className="footer-grid">
                    <div className="footer-brand">
                        <h3 className="text-gradient">🐾 HappyPaws</h3>
                        <p>
                            Where tails never stop wagging! We provide premium dog boarding,
                            grooming, training, and walking services with love and care.
                        </p>
                        <div className="footer-social">
                            <a href="#" aria-label="Facebook">📘</a>
                            <a href="#" aria-label="Instagram">📷</a>
                            <a href="#" aria-label="Twitter">🐦</a>
                            <a href="#" aria-label="YouTube">🎬</a>
                        </div>
                    </div>

                    <div className="footer-col">
                        <h4>Services</h4>
                        <ul>
                            <li><Link href="/services">Day Boarding</Link></li>
                            <li><Link href="/services">Overnight Stays</Link></li>
                            <li><Link href="/services">Dog Walking</Link></li>
                        </ul>
                    </div>

                    <div className="footer-col">
                        <h4>Company</h4>
                        <ul>
                            <li><Link href="/blog">Blog</Link></li>
                            <li><Link href="/gallery">Gallery</Link></li>
                            <li><Link href="/contact">Contact Us</Link></li>
                            <li><Link href="/booking">Book Now</Link></li>
                        </ul>
                    </div>

                    <div className="footer-col">
                        <h4>Contact</h4>
                        <ul>
                            <li><span className="footer-contact-icon">📍</span> 123 Pawsome Lane</li>
                            <li><span className="footer-contact-icon">📍</span> Barkville, CA 90210</li>
                            <li><span className="footer-contact-icon">📞</span> (555) PAW-LOVE</li>
                            <li><span className="footer-contact-icon">✉️</span> hello@happypaws.com</li>
                        </ul>
                    </div>
                </div>

                <div className="footer-bottom">
                    <p>© {new Date().getFullYear()} HappyPaws. All rights reserved. Made with ❤️ for dogs everywhere.</p>
                </div>
            </div>
        </footer>
    );
}
