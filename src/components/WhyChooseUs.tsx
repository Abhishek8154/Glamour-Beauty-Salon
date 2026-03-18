import { motion } from 'motion/react';
import { CheckCircle2 } from 'lucide-react';

const reasons = [
  "Experienced Beauty Professionals",
  "Premium Beauty Products",
  "Hygienic & Comfortable Environment",
  "Modern Beauty Equipment",
  "Affordable Pricing",
  "Friendly & Welcoming Staff"
];

export default function WhyChooseUs() {
  return (
    <section className="py-20 bg-pink-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="order-2 lg:order-1"
          >
            <h2 className="text-sm font-bold tracking-widest text-pink-600 uppercase mb-3">Why Choose Us</h2>
            <h3 className="text-3xl md:text-4xl font-serif text-gray-900 mb-6">
              The Glamour Difference
            </h3>
            <p className="text-gray-600 leading-relaxed mb-8 text-lg">
              We believe that every client deserves the royal treatment. Our commitment to quality, hygiene, and customer satisfaction sets us apart as the preferred beauty destination in Andheri East.
            </p>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {reasons.map((reason, index) => (
                <motion.div 
                  key={index}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="flex items-start gap-3"
                >
                  <CheckCircle2 className="w-6 h-6 text-pink-500 shrink-0" />
                  <span className="text-gray-800 font-medium">{reason}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="order-1 lg:order-2 relative"
          >
            <div className="grid grid-cols-2 gap-4">
              <img
                src="https://images.unsplash.com/photo-1516975080661-46bce0a4404b?q=80&w=1974&auto=format&fit=crop"
                alt="Premium Products"
                className="rounded-2xl shadow-md w-full h-64 object-cover mt-8"
                referrerPolicy="no-referrer"
              />
              <img
                src="https://images.unsplash.com/photo-1521590832167-7bcbfaa6381f?q=80&w=2070&auto=format&fit=crop"
                alt="Spa Treatment"
                className="rounded-2xl shadow-md w-full h-64 object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-white p-6 rounded-full shadow-xl">
              <div className="w-16 h-16 border-4 border-pink-100 rounded-full flex items-center justify-center">
                <span className="font-serif text-2xl text-pink-600 font-bold">G</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
