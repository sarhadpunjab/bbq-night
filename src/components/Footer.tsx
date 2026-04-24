import { Flame, Instagram, Facebook, Twitter } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-dark-2 text-white pt-20 pb-10 border-t-4 border-brand">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          
          {/* Logo & Tagline */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <span className="font-display font-extrabold text-[24px] tracking-[-1px] text-white uppercase flex items-center gap-2">
                <Flame className="w-6 h-6 text-brand" />
                BBQ<span className="text-brand">NIGHTS</span>
              </span>
            </div>
            <p className="text-gray-400 font-medium">Smoke. Fire. Malaysia.</p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-bold text-lg mb-4 text-gray-200">Quick Links</h4>
            <ul className="space-y-2">
              <li><a href="#menu" className="text-gray-400 hover:text-brand transition-colors text-sm">Our Menu</a></li>
              <li><a href="#about" className="text-gray-400 hover:text-brand transition-colors text-sm">The Story</a></li>
              <li><a href="#gallery" className="text-gray-400 hover:text-brand transition-colors text-sm">Gallery</a></li>
              <li><a href="#book" className="text-gray-400 hover:text-brand transition-colors text-sm">Reservations</a></li>
            </ul>
          </div>

          {/* Opening Hours */}
          <div>
            <h4 className="font-bold text-lg mb-4 text-gray-200">Opening Hours</h4>
            <ul className="space-y-2 text-sm text-gray-400 mb-6">
              <li>Friday: 6:00 PM – 11:30 PM</li>
              <li>Saturday: 6:00 PM – 11:30 PM</li>
              <li>Sunday: 6:00 PM – 11:30 PM</li>
              <li>Mon-Thu: Closed</li>
            </ul>

            <h4 className="font-bold text-lg mb-4 text-gray-200">Location</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li>Jalan Perak, Kuala Lumpur</li>
              <li>50450 Kuala Lumpur</li>
              <li>Wilayah Persekutuan Kuala Lumpur</li>
              <li>Malaysia</li>
            </ul>
          </div>

          {/* Follow Us */}
          <div>
            <h4 className="font-bold text-lg mb-4 text-gray-200">Follow Us</h4>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full bg-dark-card flex items-center justify-center hover:bg-brand hover:text-white transition-all text-gray-400">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-dark-card flex items-center justify-center hover:bg-brand hover:text-white transition-all text-gray-400">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-dark-card flex items-center justify-center hover:bg-brand hover:text-white transition-all text-gray-400">
                <Twitter className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Row */}
        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-gray-500">
          <p>&copy; {new Date().getFullYear()} BBQ Nights Malaysia. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <span className="font-semibold text-green-500">Halal Certified</span>
            <span>Made with fire in KL 🇲🇾</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
