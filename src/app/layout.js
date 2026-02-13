import './globals.css';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { AuthProvider } from '../context/AuthContext';

export const metadata = {
  title: 'HappyPaws — Premium Dog Boarding & Care',
  description: 'Where every pup gets the royal treatment. Premium dog boarding, grooming, training, and walking services. Book your dog\'s stay today!',
  keywords: 'dog boarding, dog grooming, dog training, pet care, dog daycare, dog walking',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <AuthProvider>
          <Navbar />
          <main>{children}</main>
          <Footer />
        </AuthProvider>
      </body>
    </html>
  );
}
