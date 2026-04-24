import { Star } from 'lucide-react';

const testimonials = [
  {
    id: 1,
    name: "Ahmad F.",
    initials: "AF",
    location: "Petaling Jaya",
    quote: "Hands down the best lamb chops I've had in Malaysia. The smokiness is real — not artificial at all.",
    source: "Google"
  },
  {
    id: 2,
    name: "Sarah L.",
    initials: "SL",
    location: "Kuala Lumpur",
    quote: "We booked for 20 people and the team handled everything perfectly. Will be back for Raya.",
    source: "TripAdvisor"
  },
  {
    id: 3,
    name: "Kevin Wong",
    initials: "KW",
    location: "Damansara",
    quote: "The atmosphere at night with the string lights and live music is unbeatable. Perfect date night spot.",
    source: "OpenRice"
  },
  {
    id: 4,
    name: "Nurul A.",
    initials: "NA",
    location: "Shah Alam",
    quote: "Brisket was fall-apart tender. You can tell they actually smoke it for hours. Highly recommend giving this a try.",
    source: "Google"
  },
  {
    id: 5,
    name: "David T.",
    initials: "DT",
    location: "Ampang",
    quote: "Generous portions and fair prices for the quality of meat. Excellent service too.",
    source: "TripAdvisor"
  }
];

export default function Testimonials() {
  return (
    <section id="reviews" className="py-24 bg-dark-1 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-12">
        <h2 className="font-display font-bold text-4xl text-white text-center">What They Say</h2>
      </div>

      {/* Auto-scrolling Carousel Container */}
      <div className="relative w-full flex overflow-x-hidden group">
        {/* We need two duplicated sets for an infinite scroll effect */}
        <div className="flex animate-marquee group-hover:[animation-play-state:paused] gap-6 px-3">
          {[...testimonials, ...testimonials].map((t, idx) => (
            <div 
              key={`${t.id}-${idx}`} 
              className="w-[350px] shrink-0 bg-dark-card border-l-4 border-brand p-8 rounded-r-2xl"
            >
              <div className="flex gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                ))}
              </div>
              
              <p className="text-gray-300 mb-8 min-h-[80px]">"{t.quote}"</p>
              
              <div className="flex items-center justify-between mt-auto">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-brand text-white flex items-center justify-center font-bold text-sm">
                    {t.initials}
                  </div>
                  <div>
                    <div className="text-white font-medium text-sm">{t.name}</div>
                    <div className="text-gray-500 text-xs">{t.location}</div>
                  </div>
                </div>
                
                {/* Source Placeholder */}
                <div className="text-xs font-bold text-gray-500 uppercase flex items-center gap-1">
                  <span>{t.source}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
      
      <style dangerouslySetInnerHTML={{__html: `
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(calc(-350px * 5 - 1.5rem * 5)); }
        }
        .animate-marquee {
          animation: marquee 30s linear infinite;
        }
      `}} />
    </section>
  );
}
