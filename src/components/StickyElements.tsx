import { MessageCircle } from 'lucide-react';

export default function StickyElements() {
  return (
    <>
      {/* Floating WhatsApp Button (Bottom Right) */}
      <a 
        href="https://wa.me/601160702610" 
        target="_blank" 
        rel="noreferrer"
        className="fixed bottom-6 right-6 md:bottom-8 md:right-8 z-50 group hidden md:flex"
      >
        <div className="absolute inset-0 bg-green-500 rounded-full animate-ping opacity-20 group-hover:opacity-40 transition-opacity"></div>
        <div className="relative bg-green-500 text-white p-4 rounded-full shadow-lg hover:-translate-y-1 transition-transform">
          <MessageCircle className="w-8 h-8" />
        </div>
      </a>

      {/* Mobile Bottom Bar */}
      <div className="fixed bottom-0 left-0 right-0 p-4 bg-white border-t border-gray-200 z-40 md:hidden pb-safe">
        <a 
          href="#book" 
          className="flex w-full items-center justify-center py-4 bg-brand text-white font-bold text-lg rounded-lg shadow-lg"
        >
          Book a Table
        </a>
      </div>
    </>
  );
}
