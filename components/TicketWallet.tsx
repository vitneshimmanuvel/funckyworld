
import React from 'react';
import { Booking } from '../types';
import { QrCode, Calendar, MapPin, Trash2 } from 'lucide-react';

interface TicketWalletProps {
  bookings: Booking[];
  onRemove: (id: string) => void;
}

const TicketWallet: React.FC<TicketWalletProps> = ({ bookings, onRemove }) => {
  if (bookings.length === 0) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-24 text-center space-y-6">
        <div className="w-24 h-24 bg-white/5 rounded-full flex items-center justify-center mx-auto border border-white/10">
          <QrCode className="w-12 h-12 text-gray-600" />
        </div>
        <h2 className="text-4xl font-bangers tracking-wider">Empty Wallet</h2>
        <p className="text-gray-400 max-w-md mx-auto">
          No active tickets found. Book your next adventure and they'll appear right here.
        </p>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <h2 className="text-5xl font-bangers tracking-wider mb-12 text-center">
        YOUR <span className="text-pink-500">TICKETS.</span>
      </h2>
      
      <div className="space-y-8">
        {bookings.sort((a,b) => b.timestamp - a.timestamp).map((booking) => (
          <div key={booking.id} className="relative group">
            {/* The Ticket UI */}
            <div className="flex flex-col md:flex-row bg-[#111] border border-white/10 rounded-3xl overflow-hidden min-h-[280px]">
              {/* Left Side: Info */}
              <div className="flex-1 p-8 space-y-6 relative border-r border-dashed border-white/20">
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="text-3xl font-bangers tracking-wide text-white">{booking.gameName}</h3>
                    <p className="text-pink-500 text-sm font-bold uppercase tracking-widest">Entry Pass</p>
                  </div>
                  <div className="text-right">
                    <div className="text-xs uppercase tracking-widest text-gray-500 mb-1">Pass ID</div>
                    <div className="text-xs font-mono text-gray-300">{booking.id.toUpperCase().slice(0, 8)}</div>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-6">
                  <div className="space-y-1">
                    <div className="flex items-center space-x-2 text-xs uppercase tracking-widest text-gray-500">
                      <Calendar className="w-3 h-3" />
                      <span>Date & Time</span>
                    </div>
                    <div className="font-bold">{booking.date}, {booking.timeSlot}</div>
                  </div>
                  <div className="space-y-1">
                    <div className="flex items-center space-x-2 text-xs uppercase tracking-widest text-gray-500">
                      <MapPin className="w-3 h-3" />
                      <span>Location</span>
                    </div>
                    <div className="font-bold">Arena A - Erode Main</div>
                  </div>
                  <div className="space-y-1">
                    <div className="text-xs uppercase tracking-widest text-gray-500">Total Players</div>
                    <div className="font-bold">{booking.playerCount} People</div>
                  </div>
                  <div className="space-y-1">
                    <div className="text-xs uppercase tracking-widest text-gray-500">Gate Status</div>
                    <div className="text-green-500 font-bold uppercase text-xs flex items-center space-x-1">
                      <div className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse"></div>
                      <span>Active</span>
                    </div>
                  </div>
                </div>

                {/* Dashed edge circles */}
                <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/2 w-8 h-8 bg-black rounded-full border border-white/10"></div>
                <div className="absolute bottom-0 right-0 translate-y-1/2 translate-x-1/2 w-8 h-8 bg-black rounded-full border border-white/10"></div>
              </div>

              {/* Right Side: QR */}
              <div className="w-full md:w-64 bg-white p-8 flex flex-col items-center justify-center space-y-4">
                <div className="w-full aspect-square bg-white border-4 border-black p-2 rounded-lg">
                  <img 
                    src={`https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=${booking.id}`} 
                    alt="QR Code" 
                    className="w-full h-full"
                  />
                </div>
                <p className="text-[10px] text-black font-bold uppercase tracking-widest text-center">Scan at entry</p>
              </div>
            </div>

            <button 
              onClick={() => onRemove(booking.id)}
              className="absolute -top-4 -right-4 w-10 h-10 bg-red-500/10 border border-red-500/20 rounded-full flex items-center justify-center text-red-500 hover:bg-red-500 hover:text-white transition-all opacity-0 group-hover:opacity-100"
            >
              <Trash2 className="w-5 h-5" />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TicketWallet;
