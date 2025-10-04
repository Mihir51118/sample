import { ArrowRight } from 'lucide-react';

interface HeroProps {
  onRegisterClick: () => void;
}

export default function Hero({ onRegisterClick }: HeroProps) {
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center bg-cover bg-center" style={{ backgroundImage: "url('https://anaxdevelopments.com/wp-content/uploads/2024/03/ELLE-Residences-Dubai-Islands.jpg')" }}>
      {/* Overlay */}
      <div className="absolute inset-0 bg-black/30"></div>

      {/* Top bar with logo and icons */}
      <div className="absolute top-0 left-0 w-full flex items-center justify-between px-8 py-6 z-20">
        <img src="https://anaxdevelopments.com/wp-content/uploads/2023/12/ANAX-Logo-Gold.svg" alt="ANAX Logo" className="h-12 md:h-16" />
        <div className="flex items-center gap-6">
          {/* Phone icon */}
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="white" className="w-8 h-8 cursor-pointer">
            <path strokeLinecap="round" strokeLinejoin="round" d="M2 6.5C2 5.12 3.12 4 4.5 4h15A2.5 2.5 0 0122 6.5v11A2.5 2.5 0 0119.5 20h-15A2.5 2.5 0 012 17.5v-11z" />
            <path strokeLinecap="round" strokeLinejoin="round" d="M6 8h12M6 12h8" />
          </svg>
          {/* Menu icon */}
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="white" className="w-8 h-8 cursor-pointer">
            <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </div>
      </div>

      {/* Main content */}
      <div className="relative z-10 flex flex-col items-end justify-center w-full pr-16 md:pr-32" style={{ minHeight: '80vh' }}>
        <div className="text-right">
          <h1 className="text-white text-[5rem] md:text-[7rem] font-serif font-extrabold mb-2 tracking-widest drop-shadow-lg" style={{ letterSpacing: '0.2em' }}>
            ELLE
          </h1>
          <h2 className="text-white text-3xl md:text-4xl font-serif font-light mb-2 tracking-widest drop-shadow-lg" style={{ letterSpacing: '0.2em' }}>
            RESIDENCES
          </h2>
          <h3 className="text-white text-xl md:text-2xl font-sans font-medium mb-10 drop-shadow-lg">DUBAI ISLANDS</h3>
          <button
            onClick={onRegisterClick}
            className="bg-white text-black px-8 py-4 rounded-lg font-semibold text-lg shadow-lg hover:bg-gray-200 transition-all"
          >
            Register Your Interest
          </button>
        </div>
      </div>
    </section>
  );
}
