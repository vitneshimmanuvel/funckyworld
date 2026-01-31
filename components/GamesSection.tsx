
import React from 'react';
import { GAMES } from '../constants';
import { Timer, Star, ChevronRight } from 'lucide-react';

interface GamesSectionProps {
  onBookGame: (gameId: string) => void;
}

const GamesSection: React.FC<GamesSectionProps> = ({ onBookGame }) => {
  return (
    <section className="py-24 bg-black relative" id="games">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 space-y-6 md:space-y-0">
          <div className="space-y-4">
            <h2 className="text-5xl font-bangers tracking-wider text-white">
              CHOOSE YOUR <span className="text-pink-500">ARENA.</span>
            </h2>
            <p className="text-gray-400 max-w-xl">
              From low-impact zones for kids to high-intensity training grounds for athletes, we have the perfect square foot for you.
            </p>
          </div>
          <button className="group flex items-center space-x-2 text-pink-500 font-bold uppercase tracking-widest">
            <span>View All Games</span>
            <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {GAMES.map((game) => (
            <div 
              key={game.id}
              className="group relative bg-white/5 border border-white/10 rounded-3xl overflow-hidden transition-all hover:border-pink-500/50 hover:bg-white/[0.08]"
            >
              <div className="aspect-[4/3] overflow-hidden relative">
                <img 
                  src={game.imageUrl} 
                  alt={game.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute top-4 right-4 bg-black/60 backdrop-blur-md px-3 py-1.5 rounded-full border border-white/10 flex items-center space-x-2">
                  <Star className={`w-3 h-3 ${game.difficulty === 'Extreme' ? 'text-red-500' : 'text-yellow-400'}`} fill="currentColor" />
                  <span className="text-[10px] font-bold uppercase tracking-tighter">{game.difficulty}</span>
                </div>
                <div className="absolute bottom-0 left-0 w-full p-6 bg-gradient-to-t from-black to-transparent">
                  <div className="flex items-center space-x-4 text-xs font-bold uppercase tracking-widest text-white/70">
                    <span className="flex items-center space-x-1">
                      <Timer className="w-3.5 h-3.5" />
                      <span>{game.duration}</span>
                    </span>
                    <span>•</span>
                    <span>{game.ageRange} Years</span>
                  </div>
                </div>
              </div>

              <div className="p-6 space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="text-2xl font-bangers tracking-wide text-white">{game.name}</h3>
                  <div className="text-xl font-bangers text-pink-500">₹{game.price}</div>
                </div>
                <p className="text-gray-400 text-sm line-clamp-2 leading-relaxed">
                  {game.description}
                </p>
                <button
                  onClick={() => onBookGame(game.id)}
                  className="w-full py-4 bg-white/10 hover:bg-pink-500 rounded-xl font-bold uppercase tracking-widest transition-all hover:text-white"
                >
                  Quick Book
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default GamesSection;
