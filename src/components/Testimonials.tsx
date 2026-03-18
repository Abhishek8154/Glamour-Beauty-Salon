import { motion } from 'motion/react';
import { Star, Quote } from 'lucide-react';

const testimonials = [
  {
    name: "Priya Sharma",
    service: "Bridal Makeup",
    text: "I booked Glamour Beauty Salon for my wedding, and they did an absolutely phenomenal job. The makeup was flawless and lasted all day. The staff was so patient and understanding of what I wanted.",
    rating: 5
  },
  {
    name: "Neha Desai",
    service: "Hair Spa & Cut",
    text: "This is my go-to salon in Andheri East. The hygiene standards are top-notch, and the hair spa treatment completely transformed my dry hair. Highly recommend their services!",
    rating: 5
  },
  {
    name: "Anjali Patel",
    service: "Facial Treatment",
    text: "Had a wonderful experience getting a facial here. The environment is so relaxing, and the products they use are genuinely premium. My skin has never felt better.",
    rating: 5
  }
];

export default function Testimonials() {
  return (
    <section className="py-20 bg-[#fdf8f5]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-sm font-bold tracking-widest text-pink-600 uppercase mb-3">Testimonials</h2>
          <h3 className="text-3xl md:text-4xl font-serif text-gray-900 mb-4">
            What Our Clients Say
          </h3>
          <p className="text-gray-600 text-lg">
            Don't just take our word for it. Read about the experiences of our happy clients.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="bg-white p-8 rounded-2xl shadow-sm border border-pink-50 relative"
            >
              <Quote className="absolute top-6 right-6 w-10 h-10 text-pink-100" />
              <div className="flex gap-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-amber-400 text-amber-400" />
                ))}
              </div>
              <p className="text-gray-600 italic mb-6 relative z-10 leading-relaxed">
                "{testimonial.text}"
              </p>
              <div>
                <p className="font-bold text-gray-900">{testimonial.name}</p>
                <p className="text-sm text-pink-600">{testimonial.service}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
