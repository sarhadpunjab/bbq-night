import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';

const features = [
  {
    id: 1,
    title: "The Pit",
    desc: "Our wood-fire pits have been seasoned for 6 years. Every coal, every flame is intentional.",
    align: "left",
    image: "https://images.unsplash.com/photo-1505826759037-406b40feb4cd?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
  },
  {
    id: 2,
    title: "The Ambience",
    desc: "String lights, tropical breeze, live acoustic sets every Saturday.",
    align: "right",
    image: "https://images.unsplash.com/photo-1533777857889-4be7c70b33f7?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
  },
  {
    id: 3,
    title: "The Community",
    desc: "From family feasts to birthday blowouts — we host the moments that matter.",
    align: "left",
    image: "https://images.unsplash.com/photo-1544148103-0773bf10d330?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
  }
];

export default function Features() {
  return (
    <section id="about" className="py-24 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-24 md:space-y-32">
        
        {features.map((feature, i) => (
          <div 
            key={feature.id} 
            className={`flex flex-col md:flex-row gap-12 items-center ${feature.align === 'right' ? 'md:flex-row-reverse' : ''}`}
          >
            {/* Image Side */}
            <motion.div 
              initial={{ opacity: 0, x: feature.align === 'left' ? -50 : 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "0px 0px -200px 0px" }}
              transition={{ duration: 0.7 }}
              className="w-full md:w-1/2"
            >
              <div className="aspect-[4/3] rounded-3xl shadow-xl overflow-hidden relative">
                <img 
                  src={feature.image} 
                  alt={feature.title}
                  className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
                  referrerPolicy="no-referrer"
                />
              </div>
            </motion.div>

            {/* Text Side */}
            <motion.div 
              initial={{ opacity: 0, x: feature.align === 'left' ? 50 : -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "0px 0px -200px 0px" }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="w-full md:w-1/2 space-y-6"
            >
              <h2 className="font-display font-bold text-4xl md:text-5xl text-dark-2">
                {feature.title}
              </h2>
              <p className="text-lg text-gray-600 leading-relaxed max-w-lg">
                {feature.desc}
              </p>
              <a href="#" className="inline-flex items-center gap-2 font-semibold text-gray-400 hover:text-brand transition-colors group">
                Learn more 
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </a>
            </motion.div>
          </div>
        ))}

      </div>
    </section>
  );
}
