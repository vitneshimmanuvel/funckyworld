
import React from 'react';
import { ArrowRight, Zap, Trophy, Users } from 'lucide-react';

interface HeroProps {
  onBookNow: () => void;
}

const Hero: React.FC<HeroProps> = ({ onBookNow }) => {
  return (
    <section className="relative min-h-screen flex items-center pt-20 overflow-hidden">
      {/* Background Decorative Elements */}
      <div className="absolute top-0 left-0 w-full h-full -z-10">
        <div className="absolute top-1/4 -left-20 w-96 h-96 bg-pink-600/20 blur-[120px] rounded-full"></div>
        <div className="absolute bottom-1/4 -right-20 w-96 h-96 bg-purple-600/20 blur-[120px] rounded-full"></div>
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-10"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <div className="inline-flex items-center space-x-2 bg-white/5 border border-white/10 px-4 py-2 rounded-full backdrop-blur-sm animate-bounce">
              <Zap className="w-4 h-4 text-yellow-400 fill-yellow-400" />
              <span className="text-xs font-bold uppercase tracking-widest text-white/80">Erode's Biggest Play Arena</span>
            </div>
            
            <h1 className="text-6xl md:text-8xl font-bangers leading-none tracking-tight">
              BEYOND <span className="text-transparent bg-clip-text bg-gradient-to-r from-pink-500 to-purple-600">GRAVITY.</span><br />
              UNLEASH THE <span className="text-white">FUNK.</span>
            </h1>

            <p className="text-lg md:text-xl text-gray-400 max-w-lg leading-relaxed">
              Experience the ultimate high-energy trampoline arena. From elite ninja courses to neon-soaked dodgeball, we've redefined indoor play for Erode.
            </p>

            <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-6">
              <button
                onClick={onBookNow}
                className="group relative px-8 py-5 bg-pink-500 rounded-xl overflow-hidden transition-all hover:scale-105 active:scale-95"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-pink-600 to-purple-600 translate-y-full group-hover:translate-y-0 transition-transform duration-300"></div>
                <div className="relative flex items-center justify-center space-x-2">
                  <span className="text-lg font-bold uppercase tracking-widest">Book Your Slot</span>
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </div>
              </button>

              <button className="px-8 py-5 bg-white/5 border border-white/10 rounded-xl hover:bg-white/10 transition-all font-bold uppercase tracking-widest">
                Explore Games
              </button>
            </div>

            <div className="grid grid-cols-3 gap-8 pt-8 border-t border-white/10">
              <div>
                <div className="text-3xl font-bangers text-white">10+</div>
                <div className="text-xs uppercase tracking-widest text-gray-500">Premium Games</div>
              </div>
              <div>
                <div className="text-3xl font-bangers text-white">20k+</div>
                <div className="text-xs uppercase tracking-widest text-gray-500">Happy Jumpers</div>
              </div>
              <div>
                <div className="text-3xl font-bangers text-white">4.9/5</div>
                <div className="text-xs uppercase tracking-widest text-gray-500">Avg Rating</div>
              </div>
            </div>
          </div>

          <div className="relative">
            <div className="relative z-10 w-full aspect-square bg-gradient-to-tr from-pink-500/20 to-purple-600/20 rounded-3xl border border-white/20 p-4 overflow-hidden group">
              <img 
                src="https://picsum.photos/1000/1000?random=22" 
                alt="Arena Action" 
                className="w-full h-full object-cover rounded-2xl grayscale hover:grayscale-0 transition-all duration-700 scale-110 group-hover:scale-100"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent"></div>
              <div className="absolute bottom-8 left-8 right-8 flex items-center justify-between">
                <div className="flex -space-x-3">
                  {[1,2,3,4].map(i => (
                    <img key={i} src={`https://i.pravatar.cc/100?u=${i}`} className="w-10 h-10 rounded-full border-2 border-black" alt="User" />
                  ))}
                  <div className="w-10 h-10 rounded-full bg-pink-500 border-2 border-black flex items-center justify-center text-xs font-bold">+2k</div>
                </div>
                <div className="bg-black/50 backdrop-blur-md px-4 py-2 rounded-full border border-white/20 flex items-center space-x-2">
                  <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                  <span className="text-xs font-bold uppercase tracking-widest">Live: 42 Bouncing</span>
                </div>
              </div>
            </div>
            
            {/* Decorative background circle */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] -z-10">
              <div className="w-full h-full border border-pink-500/20 rounded-full animate-[spin_20s_linear_infinite]"></div>
              <div className="absolute inset-4 border border-purple-500/10 rounded-full animate-[spin_15s_linear_infinite_reverse]"></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
