import { motion } from 'motion/react';
import { MapPin, Clock } from 'lucide-react';

export default function Location() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-sm font-bold tracking-widest text-pink-600 uppercase mb-3">Find Us</h2>
            <h3 className="text-3xl md:text-4xl font-serif text-gray-900 mb-6">
              Visit Our Salon
            </h3>
            
            <div className="space-y-6 mb-8">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-pink-50 rounded-full flex items-center justify-center shrink-0">
                  <MapPin className="w-6 h-6 text-pink-600" />
                </div>
                <div>
                  <h4 className="font-bold text-gray-900 mb-1">Address</h4>
                  <p className="text-gray-600 leading-relaxed">
                    D3, Ecopark CHS Ltd, Makwana Rd,<br />
                    Marol, Andheri East, Andheri,<br />
                    Mumbai, Maharashtra 400059, India
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-pink-50 rounded-full flex items-center justify-center shrink-0">
                  <Clock className="w-6 h-6 text-pink-600" />
                </div>
                <div>
                  <h4 className="font-bold text-gray-900 mb-1">Opening Hours</h4>
                  <p className="text-gray-600">Monday - Sunday: 10:00 AM - 9:00 PM</p>
                </div>
              </div>
            </div>

            <a
              href="https://maps.app.goo.gl/hFbP5z6hvcaf6oNR7"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-gray-900 hover:bg-gray-800 text-white px-6 py-3 rounded-full font-medium transition-colors"
            >
              Get Directions
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="h-[400px] rounded-2xl overflow-hidden shadow-lg border border-gray-100"
          >
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3769.897262070104!2d72.8837389!3d19.1121519!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be7c81308a3498f%3A0x6b3b55d95b5e54d!2sEcopark%20CHS%20Ltd!5e0!3m2!1sen!2sin!4v1709643123456!5m2!1sen!2sin"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Glamour Beauty Salon Location"
            ></iframe>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
