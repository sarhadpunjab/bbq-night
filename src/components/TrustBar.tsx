import { motion } from 'motion/react';

const stats = [
  { value: "4.9★", label: "Rating" },
  { value: "12,000+", label: "Guests Served" },
  { value: "2018", label: "Established Since" },
  { value: "Featured", label: "In TimeOut KL" },
  { value: "100%", label: "Halal Certified" }
];

export default function TrustBar() {
  return (
    <div className="bg-transparent border-t border-white/10 pt-5 pb-5 px-4 relative z-20 mx-auto mt-10">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-wrap justify-center gap-6 md:gap-[24px]">
          {stats.map((stat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "0px 0px -100px 0px" }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="flex flex-col items-center justify-center"
            >
              <div className="font-display font-extrabold text-[20px] text-brand leading-tight">
                {stat.value}
              </div>
              <div className="text-[11px] uppercase tracking-[1px] opacity-60 text-white text-center mt-1">
                {stat.label}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
