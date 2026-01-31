
import React, { useState, useEffect } from 'react';
import { GAMES, TIME_SLOTS } from '../constants';
import { BookingStep, Game } from '../types';
import { Calendar, Clock, Users, ArrowRight, ArrowLeft, CheckCircle2, ShoppingCart } from 'lucide-react';

interface BookingFlowProps {
  initialGameId?: string | null;
  onComplete: (bookingData: any) => void;
}

const BookingFlow: React.FC<BookingFlowProps> = ({ initialGameId, onComplete }) => {
  const [step, setStep] = useState<BookingStep>('ACTIVITY');
  const [selectedGame, setSelectedGame] = useState<Game | null>(
    GAMES.find(g => g.id === initialGameId) || null
  );
  const [selectedDate, setSelectedDate] = useState<string>('');
  const [selectedTime, setSelectedTime] = useState<string>('');
  const [playerCount, setPlayerCount] = useState<number>(1);

  useEffect(() => {
    if (initialGameId) {
      setSelectedGame(GAMES.find(g => g.id === initialGameId) || null);
      setStep('DATE_TIME');
    }
  }, [initialGameId]);

  const nextStep = () => {
    if (step === 'ACTIVITY') setStep('DATE_TIME');
    else if (step === 'DATE_TIME') setStep('PLAYERS');
    else if (step === 'PLAYERS') setStep('CONFIRMATION');
  };

  const prevStep = () => {
    if (step === 'DATE_TIME') setStep('ACTIVITY');
    else if (step === 'PLAYERS') setStep('DATE_TIME');
    else if (step === 'CONFIRMATION') setStep('PLAYERS');
  };

  const handleFinish = () => {
    if (!selectedGame) return;
    onComplete({
      gameId: selectedGame.id,
      gameName: selectedGame.name,
      date: selectedDate || 'Today',
      timeSlot: selectedTime,
      playerCount,
      totalPrice: selectedGame.price * playerCount,
    });
  };

  const generateDates = () => {
    const dates = [];
    const today = new Date();
    for (let i = 0; i < 7; i++) {
      const date = new Date(today);
      date.setDate(today.getDate() + i);
      dates.push(date.toLocaleDateString('en-US', { weekday: 'short', day: 'numeric', month: 'short' }));
    }
    return dates;
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      {/* Progress Bar */}
      <div className="flex items-center justify-between mb-12 relative">
        <div className="absolute top-1/2 left-0 w-full h-0.5 bg-white/10 -translate-y-1/2 -z-10"></div>
        {['ACTIVITY', 'DATE_TIME', 'PLAYERS', 'CONFIRMATION'].map((s, idx) => {
          const isActive = step === s;
          const isCompleted = ['ACTIVITY', 'DATE_TIME', 'PLAYERS', 'CONFIRMATION'].indexOf(step) > idx;
          return (
            <div key={s} className="flex flex-col items-center">
              <div className={`w-10 h-10 rounded-full flex items-center justify-center border-2 transition-all ${
                isActive ? 'bg-pink-500 border-pink-500 text-white' : 
                isCompleted ? 'bg-green-500 border-green-500 text-white' : 
                'bg-black border-white/20 text-gray-500'
              }`}>
                {isCompleted ? <CheckCircle2 className="w-6 h-6" /> : (idx + 1)}
              </div>
              <span className={`mt-2 text-[10px] font-bold uppercase tracking-widest ${isActive ? 'text-pink-500' : 'text-gray-500'}`}>
                {s.replace('_', ' ')}
              </span>
            </div>
          );
        })}
      </div>

      <div className="bg-white/5 border border-white/10 rounded-3xl overflow-hidden min-h-[500px] flex flex-col">
        {/* Step Content */}
        <div className="flex-1 p-8">
          {step === 'ACTIVITY' && (
            <div className="space-y-6">
              <div className="flex items-center space-x-4 mb-4">
                <div className="w-12 h-12 bg-pink-500/20 rounded-xl flex items-center justify-center">
                  <ShoppingCart className="text-pink-500 w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-2xl font-bangers tracking-wider">Select Activity</h3>
                  <p className="text-gray-400 text-sm">Choose where you want to bounce first!</p>
                </div>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {GAMES.map(game => (
                  <button
                    key={game.id}
                    onClick={() => {
                      setSelectedGame(game);
                      nextStep();
                    }}
                    className={`p-4 rounded-2xl border transition-all flex items-center space-x-4 text-left ${
                      selectedGame?.id === game.id ? 'bg-pink-500 border-pink-500' : 'bg-white/5 border-white/10 hover:bg-white/10'
                    }`}
                  >
                    <img src={game.imageUrl} className="w-16 h-16 rounded-lg object-cover" alt="" />
                    <div>
                      <div className="font-bold text-lg">{game.name}</div>
                      <div className="text-xs text-white/60">₹{game.price} per head</div>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}

          {step === 'DATE_TIME' && (
            <div className="space-y-8">
              <div className="space-y-4">
                <label className="flex items-center space-x-2 text-sm font-bold uppercase tracking-widest text-gray-400">
                  <Calendar className="w-4 h-4" />
                  <span>Select Date</span>
                </label>
                <div className="flex space-x-3 overflow-x-auto pb-4 no-scrollbar">
                  {generateDates().map((date, idx) => (
                    <button
                      key={date}
                      onClick={() => setSelectedDate(date)}
                      className={`flex-shrink-0 px-6 py-4 rounded-2xl border transition-all flex flex-col items-center ${
                        selectedDate === date ? 'bg-pink-500 border-pink-500' : 'bg-white/5 border-white/10 hover:bg-white/10'
                      }`}
                    >
                      <span className="text-xs uppercase font-bold tracking-tighter opacity-70">{date.split(' ')[0]}</span>
                      <span className="text-lg font-bold">{date.split(' ')[1]} {date.split(' ')[2]}</span>
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-4">
                <label className="flex items-center space-x-2 text-sm font-bold uppercase tracking-widest text-gray-400">
                  <Clock className="w-4 h-4" />
                  <span>Available Time Slots</span>
                </label>
                <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-3">
                  {TIME_SLOTS.map((time, idx) => {
                    const isFull = idx % 5 === 0; // Mock full slots
                    const isLow = idx % 3 === 0; // Mock urgency
                    return (
                      <button
                        key={time}
                        disabled={isFull}
                        onClick={() => setSelectedTime(time)}
                        className={`px-3 py-3 rounded-xl border text-xs font-bold transition-all relative ${
                          selectedTime === time ? 'bg-purple-600 border-purple-500' : 
                          isFull ? 'bg-white/5 border-white/5 text-gray-600 cursor-not-allowed' : 
                          'bg-white/5 border-white/10 hover:border-pink-500'
                        }`}
                      >
                        {time}
                        {isLow && !isFull && <div className="absolute -top-1 -right-1 w-2 h-2 bg-red-500 rounded-full animate-ping"></div>}
                        {isFull && <div className="absolute inset-0 flex items-center justify-center opacity-30 text-[8px] uppercase">Full</div>}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          {step === 'PLAYERS' && (
            <div className="space-y-8 flex flex-col items-center justify-center py-10">
              <div className="text-center space-y-2">
                <Users className="w-16 h-16 text-pink-500 mx-auto mb-4" />
                <h3 className="text-3xl font-bangers tracking-wider">How many players?</h3>
                <p className="text-gray-400">Max 10 players per booking online.</p>
              </div>

              <div className="flex items-center space-x-8">
                <button 
                  onClick={() => setPlayerCount(Math.max(1, playerCount - 1))}
                  className="w-16 h-16 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-3xl hover:bg-white/10"
                >
                  -
                </button>
                <div className="text-6xl font-bangers text-pink-500 w-20 text-center">{playerCount}</div>
                <button 
                  onClick={() => setPlayerCount(Math.min(10, playerCount + 1))}
                  className="w-16 h-16 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-3xl hover:bg-white/10"
                >
                  +
                </button>
              </div>

              <div className="w-full max-w-xs bg-white/5 border border-white/10 p-6 rounded-2xl flex justify-between items-center">
                <div className="text-sm uppercase tracking-widest text-gray-400 font-bold">Total Bill</div>
                <div className="text-2xl font-bangers text-white">₹{selectedGame!.price * playerCount}</div>
              </div>
            </div>
          )}

          {step === 'CONFIRMATION' && (
            <div className="space-y-8">
              <div className="text-center space-y-2 mb-8">
                <div className="w-20 h-20 bg-green-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
                  <CheckCircle2 className="w-10 h-10 text-green-500" />
                </div>
                <h3 className="text-3xl font-bangers tracking-wider">Review Booking</h3>
                <p className="text-gray-400">Last step before checkout.</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="p-6 bg-white/5 rounded-2xl border border-white/10">
                  <div className="text-xs uppercase tracking-widest text-gray-500 mb-1 font-bold">Activity</div>
                  <div className="text-xl font-bold">{selectedGame?.name}</div>
                </div>
                <div className="p-6 bg-white/5 rounded-2xl border border-white/10">
                  <div className="text-xs uppercase tracking-widest text-gray-500 mb-1 font-bold">Schedule</div>
                  <div className="text-xl font-bold">{selectedDate || 'Today'}, {selectedTime}</div>
                </div>
                <div className="p-6 bg-white/5 rounded-2xl border border-white/10">
                  <div className="text-xs uppercase tracking-widest text-gray-500 mb-1 font-bold">Players</div>
                  <div className="text-xl font-bold">{playerCount} People</div>
                </div>
                <div className="p-6 bg-pink-500/10 rounded-2xl border border-pink-500/50">
                  <div className="text-xs uppercase tracking-widest text-pink-500 mb-1 font-bold">Total Amount</div>
                  <div className="text-2xl font-bangers text-white">₹{selectedGame!.price * playerCount}</div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Footer Actions */}
        <div className="p-8 bg-white/5 border-t border-white/10 flex items-center justify-between">
          <button
            onClick={prevStep}
            disabled={step === 'ACTIVITY'}
            className="flex items-center space-x-2 text-gray-400 hover:text-white disabled:opacity-0 transition-all font-bold uppercase tracking-widest"
          >
            <ArrowLeft className="w-5 h-5" />
            <span>Back</span>
          </button>
          
          <button
            onClick={step === 'CONFIRMATION' ? handleFinish : nextStep}
            disabled={(step === 'DATE_TIME' && !selectedTime) || !selectedGame}
            className="px-8 py-4 bg-pink-500 hover:bg-pink-600 rounded-xl flex items-center space-x-2 font-bold uppercase tracking-widest transition-all disabled:opacity-50"
          >
            <span>{step === 'CONFIRMATION' ? 'Confirm & Pay' : 'Continue'}</span>
            <ArrowRight className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default BookingFlow;
