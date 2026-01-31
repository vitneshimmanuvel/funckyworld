
import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import GamesSection from './components/GamesSection';
import BookingFlow from './components/BookingFlow';
import TicketWallet from './components/TicketWallet';
import Logo from './components/Logo';
import { Booking } from './types';

const App: React.FC = () => {
  const [currentPage, setCurrentPage] = useState('home');
  const [selectedGameId, setSelectedGameId] = useState<string | null>(null);
  const [bookings, setBookings] = useState<Booking[]>([]);

  // Load bookings from local storage
  useEffect(() => {
    const saved = localStorage.getItem('funky_world_bookings');
    if (saved) {
      try {
        setBookings(JSON.parse(saved));
      } catch (e) {
        console.error("Failed to parse bookings", e);
      }
    }
  }, []);

  // Save bookings to local storage
  useEffect(() => {
    localStorage.setItem('funky_world_bookings', JSON.stringify(bookings));
  }, [bookings]);

  const handleBookingComplete = (bookingData: any) => {
    const newBooking: Booking = {
      id: Math.random().toString(36).substr(2, 9),
      ...bookingData,
      timestamp: Date.now(),
      qrCode: 'mock-qr-code'
    };
    setBookings([newBooking, ...bookings]);
    setCurrentPage('wallet');
  };

  const handleBookGame = (gameId: string) => {
    setSelectedGameId(gameId);
    setCurrentPage('book');
  };

  const handleRemoveBooking = (id: string) => {
    setBookings(bookings.filter(b => b.id !== id));
  };

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return (
          <div className="animate-in fade-in duration-700">
            <Hero onBookNow={() => setCurrentPage('book')} />
            <GamesSection onBookGame={handleBookGame} />
            
            {/* Quick Stats/About Section */}
            <section className="py-24 border-y border-white/10 bg-[#050505]">
              <div className="max-w-7xl mx-auto px-4 flex flex-col items-center text-center space-y-12">
                <h2 className="text-4xl md:text-6xl font-bangers tracking-wider">
                  WHY <span className="text-pink-500">FUNKY WORLD?</span>
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-12 w-full">
                  <div className="space-y-4 p-8 rounded-3xl bg-white/5 border border-white/10">
                    <div className="text-4xl font-bangers text-purple-500">01.</div>
                    <h3 className="text-2xl font-bold uppercase tracking-widest">Safety First</h3>
                    <p className="text-gray-400">Certified shock-absorbent flooring and expert marshals on duty 24/7.</p>
                  </div>
                  <div className="space-y-4 p-8 rounded-3xl bg-white/5 border border-white/10">
                    <div className="text-4xl font-bangers text-pink-500">02.</div>
                    <h3 className="text-2xl font-bold uppercase tracking-widest">Premium Gear</h3>
                    <p className="text-gray-400">High-performance trampolines used by Olympic trainers and pro athletes.</p>
                  </div>
                  <div className="space-y-4 p-8 rounded-3xl bg-white/5 border border-white/10">
                    <div className="text-4xl font-bangers text-green-500">03.</div>
                    <h3 className="text-2xl font-bold uppercase tracking-widest">Epic Vibes</h3>
                    <p className="text-gray-400">Neon-lit environment with pumping sound systems for the ultimate thrill.</p>
                  </div>
                </div>
              </div>
            </section>

            {/* Gallery Preview */}
            <section className="py-24 overflow-hidden">
               <div className="max-w-7xl mx-auto px-4 mb-12">
                 <h2 className="text-4xl font-bangers tracking-wider">THE <span className="text-purple-500">CHAOS.</span></h2>
               </div>
               <div className="flex space-x-6 animate-[scroll_40s_linear_infinite] hover:pause">
                 {[1,2,3,4,5,6].map(i => (
                   <img key={i} src={`https://picsum.photos/600/400?random=${i+20}`} className="w-[400px] h-[300px] object-cover rounded-2xl flex-shrink-0 border border-white/10" alt="Arena" />
                 ))}
                 {[1,2,3,4,5,6].map(i => (
                   <img key={i+6} src={`https://picsum.photos/600/400?random=${i+30}`} className="w-[400px] h-[300px] object-cover rounded-2xl flex-shrink-0 border border-white/10" alt="Arena" />
                 ))}
               </div>
            </section>
          </div>
        );
      case 'games':
        return <div className="pt-24 animate-in slide-in-from-bottom duration-500"><GamesSection onBookGame={handleBookGame} /></div>;
      case 'book':
        return (
          <div className="pt-24 animate-in zoom-in duration-500">
            <BookingFlow initialGameId={selectedGameId} onComplete={handleBookingComplete} />
          </div>
        );
      case 'wallet':
        return (
          <div className="pt-24 animate-in slide-in-from-right duration-500">
            <TicketWallet bookings={bookings} onRemove={handleRemoveBooking} />
          </div>
        );
      default:
        return <Hero onBookNow={() => setCurrentPage('book')} />;
    }
  };

  return (
    <div className="min-h-screen bg-black text-white selection:bg-pink-500 selection:text-white">
      <Navbar currentPage={currentPage} onNavigate={(page) => {
        setCurrentPage(page);
        if (page !== 'book') setSelectedGameId(null);
        window.scrollTo(0,0);
      }} />
      
      <main>
        {renderPage()}
      </main>

      <footer className="bg-black border-t border-white/10 py-16 mt-24">
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-12">
          <div className="space-y-6">
            <div className="flex items-center">
              <Logo className="h-32" />
            </div>
            <p className="text-gray-500 text-sm leading-relaxed">
              Erode's first and biggest trampoline and indoor play arena. High energy, futuristic, and premium fun for all ages.
            </p>
          </div>
          
          <div className="space-y-6">
            <h4 className="text-lg font-bold uppercase tracking-widest text-white">Quick Links</h4>
            <ul className="space-y-4 text-gray-500 text-sm uppercase font-bold tracking-widest">
              <li><button onClick={() => setCurrentPage('home')} className="hover:text-pink-500 transition-colors">Safety Rules</button></li>
              <li><button onClick={() => setCurrentPage('games')} className="hover:text-pink-500 transition-colors">Game Pricing</button></li>
              <li><button onClick={() => setCurrentPage('home')} className="hover:text-pink-500 transition-colors">Group Events</button></li>
              <li><button onClick={() => setCurrentPage('home')} className="hover:text-pink-500 transition-colors">Privacy Policy</button></li>
            </ul>
          </div>

          <div className="space-y-6">
             <h4 className="text-lg font-bold uppercase tracking-widest text-white">Visit Us</h4>
             <p className="text-gray-500 text-sm leading-relaxed">
               123 Arena Street, Perundurai Road,<br />
               Erode, Tamil Nadu 638011
             </p>
             <div className="text-pink-500 font-bold">Mon - Sun: 10AM - 10PM</div>
          </div>

          <div className="space-y-6">
             <h4 className="text-lg font-bold uppercase tracking-widest text-white">Newsletter</h4>
             <p className="text-gray-500 text-sm">Get exclusive deals and arena updates.</p>
             <div className="flex">
               <input 
                 type="email" 
                 placeholder="Your Email" 
                 className="bg-white/5 border border-white/10 px-4 py-2 rounded-l-lg focus:outline-none focus:border-pink-500 w-full"
               />
               <button className="bg-pink-500 px-4 py-2 rounded-r-lg font-bold uppercase text-xs">Join</button>
             </div>
          </div>
        </div>
        <div className="max-w-7xl mx-auto px-4 mt-16 pt-8 border-t border-white/5 text-center text-gray-600 text-[10px] uppercase tracking-widest">
          &copy; 2025 Funky World Arena. All Rights Reserved. Built for Bouncers.
        </div>
      </footer>
      
      <style>{`
        @keyframes scroll {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .pause:hover {
          animation-play-state: paused;
        }
        .no-scrollbar::-webkit-scrollbar {
          display: none;
        }
        .no-scrollbar {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}</style>
    </div>
  );
};

export default App;
