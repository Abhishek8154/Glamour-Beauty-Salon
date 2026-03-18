import { motion } from 'motion/react';
import { Phone, MessageSquare } from 'lucide-react';

export default function Contact() {
  return (
    <section id="contact" className="py-20 bg-pink-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-sm font-bold tracking-widest text-pink-600 uppercase mb-3">Book Now</h2>
          <h3 className="text-3xl md:text-4xl font-serif text-gray-900 mb-4">
            Schedule Your Appointment
          </h3>
          <p className="text-gray-600 text-lg">
            Ready for a transformation? Book your appointment today and let our experts take care of you.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="lg:col-span-1 space-y-6"
          >
            <div className="bg-white p-8 rounded-2xl shadow-sm border border-pink-100 text-center">
              <div className="w-16 h-16 bg-pink-50 rounded-full flex items-center justify-center mx-auto mb-4">
                <Phone className="w-8 h-8 text-pink-600" />
              </div>
              <h4 className="font-bold text-gray-900 mb-2">Call Us</h4>
              <p className="text-gray-600 mb-4">Speak directly with our reception desk.</p>
              <a href="tel:+919920782368" className="text-xl font-serif text-pink-600 font-bold hover:text-pink-700">
                +91 9920782368
              </a>
            </div>

            <div className="bg-white p-8 rounded-2xl shadow-sm border border-pink-100 text-center">
              <div className="w-16 h-16 bg-[#25D366]/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <MessageSquare className="w-8 h-8 text-[#25D366]" />
              </div>
              <h4 className="font-bold text-gray-900 mb-2">WhatsApp Us</h4>
              <p className="text-gray-600 mb-4">Send us a message for quick inquiries.</p>
              <a 
                href="https://wa.me/919920782368" 
                target="_blank" 
                rel="noopener noreferrer"
                className="inline-block bg-[#25D366] hover:bg-[#20b858] text-white px-6 py-2 rounded-full font-medium transition-colors"
              >
                Chat on WhatsApp
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
            className="lg:col-span-2 bg-white p-8 md:p-10 rounded-2xl shadow-sm border border-pink-100"
          >
            <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">Full Name</label>
                  <input 
                    type="text" 
                    id="name" 
                    className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:ring-2 focus:ring-pink-500 focus:border-transparent outline-none transition-all"
                    placeholder="Jane Doe"
                  />
                </div>
                <div>
                  <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-2">Phone Number</label>
                  <input 
                    type="tel" 
                    id="phone" 
                    className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:ring-2 focus:ring-pink-500 focus:border-transparent outline-none transition-all"
                    placeholder="+91 98765 43210"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="service" className="block text-sm font-medium text-gray-700 mb-2">Select Service</label>
                  <select 
                    id="service" 
                    className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:ring-2 focus:ring-pink-500 focus:border-transparent outline-none transition-all bg-white"
                  >
                    <option value="">Choose a service...</option>
                    <option value="haircut">Haircut & Styling</option>
                    <option value="color">Hair Coloring</option>
                    <option value="facial">Facial Treatment</option>
                    <option value="bridal">Bridal Makeup</option>
                    <option value="nails">Manicure / Pedicure</option>
                    <option value="other">Other</option>
                  </select>
                </div>
                <div>
                  <label htmlFor="datetime" className="block text-sm font-medium text-gray-700 mb-2">Preferred Date & Time</label>
                  <input 
                    type="datetime-local" 
                    id="datetime" 
                    className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:ring-2 focus:ring-pink-500 focus:border-transparent outline-none transition-all"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-2">Additional Notes</label>
                <textarea 
                  id="message" 
                  rows={4}
                  className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:ring-2 focus:ring-pink-500 focus:border-transparent outline-none transition-all resize-none"
                  placeholder="Any special requests or details we should know?"
                ></textarea>
              </div>

              <button 
                type="submit"
                className="w-full bg-pink-600 hover:bg-pink-700 text-white font-medium py-4 rounded-lg transition-colors text-lg"
              >
                Confirm Appointment
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
