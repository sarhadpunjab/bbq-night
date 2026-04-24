import { MapPin, Clock, Car, TrainFront } from 'lucide-react';

export default function Location() {
  return (
    <section className="py-24 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          
          {/* Info Cards */}
          <div className="space-y-12">
            <div>
              <h2 className="font-display font-bold text-4xl text-dark-2 mb-6">Find the Fire</h2>
              <div className="inline-block bg-green-100 text-green-800 font-bold px-4 py-1.5 rounded-full text-sm mb-8 border border-green-200">
                100% Halal Certified
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
              <div className="flex gap-4">
                <MapPin className="w-6 h-6 text-brand shrink-0" />
                <div>
                  <h4 className="font-bold text-dark-2 mb-1">Address</h4>
                  <p className="text-gray-600 text-sm">Jalan Perak, Kuala Lumpur,<br/>50450 Kuala Lumpur,<br/>Wilayah Persekutuan Kuala Lumpur, Malaysia</p>
                </div>
              </div>

              <div className="flex gap-4">
                <Clock className="w-6 h-6 text-brand shrink-0" />
                <div>
                  <h4 className="font-bold text-dark-2 mb-1">Hours</h4>
                  <p className="text-gray-600 text-sm">Fri–Sun:<br/>6:00 PM – 11:30 PM</p>
                </div>
              </div>

              <div className="flex gap-4">
                <Car className="w-6 h-6 text-brand shrink-0" />
                <div>
                  <h4 className="font-bold text-dark-2 mb-1">Parking</h4>
                  <p className="text-gray-600 text-sm">Free parking for 80 cars<br/>+ Valet available</p>
                </div>
              </div>

              <div className="flex gap-4">
                <TrainFront className="w-6 h-6 text-brand shrink-0" />
                <div>
                  <h4 className="font-bold text-dark-2 mb-1">Nearest LRT</h4>
                  <p className="text-gray-600 text-sm">KLCC Station<br/>8 min walk</p>
                </div>
              </div>
            </div>

            <a href="https://maps.app.goo.gl/zDcaJ4RXkGSkh4e96" target="_blank" rel="noreferrer" className="inline-block px-8 py-3 bg-dark-2 hover:bg-black text-white font-medium rounded-lg transition-colors">
              Get Directions
            </a>
          </div>

          {/* Map Area */}
          <div className="w-full h-[400px] lg:h-[500px] rounded-2xl overflow-hidden bg-gray-100 shadow-lg relative order-first lg:order-last border border-gray-200">
             <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15935.155823126833!2d101.706173!3d3.158309!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x31cc37d2f97adcc3%3A0x6b490d1afebd359b!2sKuala%20Lumpur%20City%20Centre%2C%20Kuala%20Lumpur%2C%20Federal%20Territory%20of%20Kuala%20Lumpur%2C%20Malaysia!5e0!3m2!1sen!2sus!4v1714154421111!5m2!1sen!2sus" 
                width="100%" 
                height="100%" 
                style={{ border: 0 }} 
                allowFullScreen={false} 
                loading="lazy" 
                referrerPolicy="no-referrer-when-downgrade"
             ></iframe>
          </div>

        </div>
      </div>
    </section>
  );
}
