import { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import EventCategories from './components/EventCategories';
import Venues from './components/Venues';
import Partners from './components/Partners';
import FAQ from './components/FAQ';
import ContactForm from './components/ContactForm';
import Footer from './components/Footer';
import RegistrationModal from './components/RegistrationModal';

function App() {
  const [isRegistrationOpen, setIsRegistrationOpen] = useState(false);

  return (
    <div className="min-h-screen bg-black text-white">
      <h1 className="text-4xl font-bold text-center py-10 text-red-500">Welcome to EventPro</h1>
      <Navbar onRegisterClick={() => setIsRegistrationOpen(true)} />
      <Hero onRegisterClick={() => setIsRegistrationOpen(true)} />
      <EventCategories />
      <Venues />
      <Partners />
  {/* <FAQ /> removed as per user request */}
      <ContactForm />
      <Footer />
      <RegistrationModal
        isOpen={isRegistrationOpen}
        onClose={() => setIsRegistrationOpen(false)}
      />
    </div>
  );
}

export default App;
