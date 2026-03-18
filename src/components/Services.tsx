import { motion } from 'motion/react';
import { Scissors, Sparkles, Droplets, Smile, Crown, PartyPopper, Hand, Activity } from 'lucide-react';

const services = [
  {
    icon: <Scissors className="w-8 h-8 text-pink-500" />,
    title: "Haircut & Hair Styling",
    description: "Trendy haircuts and professional styling tailored to your face shape and lifestyle."
  },
  {
    icon: <Droplets className="w-8 h-8 text-pink-500" />,
    title: "Hair Spa & Treatments",
    description: "Deep conditioning, keratin, and scalp treatments to restore your hair's health and shine."
  },
  {
    icon: <Sparkles className="w-8 h-8 text-pink-500" />,
    title: "Hair Coloring & Highlights",
    description: "From subtle highlights to bold fashion colors, using premium ammonia-free products."
  },
  {
    icon: <Smile className="w-8 h-8 text-pink-500" />,
    title: "Facial & Skin Treatments",
    description: "Rejuvenating facials, cleanups, and advanced skin treatments for a glowing complexion."
  },
  {
    icon: <Crown className="w-8 h-8 text-pink-500" />,
    title: "Bridal Makeup",
    description: "Flawless, long-lasting bridal makeup to make you look stunning on your special day."
  },
  {
    icon: <PartyPopper className="w-8 h-8 text-pink-500" />,
    title: "Party Makeup",
    description: "Glamorous makeup looks for parties, receptions, and special events."
  },
  {
    icon: <Hand className="w-8 h-8 text-pink-500" />,
    title: "Manicure & Pedicure",
    description: "Relaxing hand and foot care services including nail art and spa treatments."
  },
  {
    icon: <Activity className="w-8 h-8 text-pink-500" />,
    title: "Waxing & Threading",
    description: "Gentle and hygienic hair removal services for smooth, flawless skin."
  }
];

export default function Services() {
  return (
    <section id="services" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-sm font-bold tracking-widest text-pink-600 uppercase mb-3">Our Services</h2>
          <h3 className="text-3xl md:text-4xl font-serif text-gray-900 mb-4">
            Beauty Treatments Tailored For You
          </h3>
          <p className="text-gray-600 text-lg">
            Experience our wide range of premium beauty services designed to make you look and feel your absolute best.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="bg-[#fdf8f5] rounded-2xl p-8 hover:shadow-lg transition-shadow border border-pink-50 group"
            >
              <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center mb-6 shadow-sm group-hover:scale-110 transition-transform">
                {service.icon}
              </div>
              <h4 className="text-xl font-serif text-gray-900 mb-3">{service.title}</h4>
              <p className="text-gray-600 leading-relaxed text-sm">
                {service.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
