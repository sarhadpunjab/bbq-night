import { Flame, MessageCircle } from 'lucide-react';

export default function Booking() {
  return (
    <section id="book" className="py-24 bg-dark-1 flex justify-center">
      <div className="bg-offwhite rounded-[24px] p-8 md:p-[32px] text-[#1a0a00] shadow-[0_20px_40px_rgba(0,0,0,0.4)] max-w-[380px] mx-auto w-full relative z-10">
        <h2 className="font-display font-bold text-[24px] mb-2 flex items-center gap-2 text-dark-2">Reserve Table <Flame className="w-6 h-6 text-brand" /></h2>
        <span className="text-[12px] text-brand font-semibold mb-5 block tracking-wide">Only 4 tables left this Saturday</span>
        <form>
          <div className="mb-3">
            <label className="block text-[11px] font-bold uppercase mb-1 opacity-60">Full Name</label>
            <input type="text" placeholder="Enter your name" className="w-full p-[10px] border border-black/10 rounded-lg font-sans text-[14px] bg-white outline-none focus:border-brand transition-colors" />
          </div>
          
          <div className="grid grid-cols-2 gap-3 mb-3">
            <div>
              <label className="block text-[11px] font-bold uppercase mb-1 opacity-60">Date</label>
              <input type="date" defaultValue="2024-11-22" className="w-full p-[10px] border border-black/10 rounded-lg font-sans text-[14px] bg-white outline-none focus:border-brand transition-colors" />
            </div>
            <div>
              <label className="block text-[11px] font-bold uppercase mb-1 opacity-60">Guests</label>
              <select className="w-full p-[10px] border border-black/10 rounded-lg font-sans text-[14px] bg-white outline-none focus:border-brand transition-colors">
                <option>2-4 People</option>
                <option>5-10 People</option>
                <option>11-20 People</option>
                <option>20+ People (Event)</option>
              </select>
            </div>
          </div>

          <div className="mb-3">
            <label className="block text-[11px] font-bold uppercase mb-1 opacity-60">Phone Number</label>
            <input type="tel" placeholder="+60 11-6070 2610" className="w-full p-[10px] border border-black/10 rounded-lg font-sans text-[14px] bg-white outline-none focus:border-brand transition-colors" />
          </div>
          
          <div className="mb-3">
            <label className="block text-[11px] font-bold uppercase mb-1 opacity-60">Special Requests</label>
            <textarea rows={2} placeholder="Birthdays, allergies..." className="w-full p-[10px] border border-black/10 rounded-lg font-sans text-[14px] bg-white outline-none focus:border-brand transition-colors resize-none"></textarea>
          </div>

          <button type="submit" className="w-full bg-brand hover:bg-brand-hover text-white py-[14px] rounded-lg font-bold mt-[10px] cursor-pointer transition-colors text-[14px]">
            Confirm My Reservation &rarr;
          </button>
        </form>
        <p className="text-[10px] text-center mt-3 opacity-50 font-medium">Free cancellation 24h before. No deposit required.</p>
        
        <div className="mt-6 flex flex-col items-center pt-5 border-t border-black/5">
          <a href="https://wa.me/601160702610" target="_blank" rel="noreferrer" className="flex items-center gap-2 text-green-600 font-bold hover:text-green-700 transition-colors text-sm">
            <MessageCircle className="w-4 h-4" />
            <span>Or WhatsApp us directly</span>
          </a>
        </div>
      </div>
    </section>
  );
}
