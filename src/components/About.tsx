import { motion } from 'motion/react';

export default function About() {
  return (
    <section id="about" className="py-20 bg-[#fdf8f5]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <div className="relative">
              <img
                src="https://images.unsplash.com/photo-1522337660859-02fbefca4702?q=80&w=1974&auto=format&fit=crop"
                alt="Salon Interior"
                className="rounded-2xl shadow-xl w-full object-cover h-[500px]"
                referrerPolicy="no-referrer"
              />
              <div className="absolute -bottom-6 -right-6 w-48 h-48 bg-pink-100 rounded-full -z-10"></div>
              <div className="absolute -top-6 -left-6 w-32 h-32 bg-amber-100 rounded-full -z-10"></div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="lg:pl-8"
          >
            <h2 className="text-sm font-bold tracking-widest text-pink-600 uppercase mb-3">About Us</h2>
            <h3 className="text-3xl md:text-4xl font-serif text-gray-900 mb-6">
              Welcome to Glamour Beauty Salon
            </h3>
            <p className="text-gray-600 leading-relaxed mb-6 text-lg">
              Located in the heart of Andheri East, Mumbai, Glamour Beauty Salon is your premier destination for all things beauty. We are a trusted beauty parlour dedicated to offering high-quality hair styling, advanced skincare, and luxurious beauty treatments.
            </p>
            <p className="text-gray-600 leading-relaxed mb-8 text-lg">
              Our mission is to enhance your natural beauty in a hygienic, relaxing, and welcoming environment. Whether you're looking for a simple haircut, a rejuvenating facial, or complete bridal makeup, our team of experienced professionals is here to provide you with personalized care and exceptional results using only premium products.
            </p>
            
            <div className="grid grid-cols-2 gap-6">
              <div className="border-l-2 border-pink-300 pl-4">
                <p className="text-3xl font-serif text-gray-900 mb-1">10+</p>
                <p className="text-sm text-gray-500 uppercase tracking-wider">Years Experience</p>
              </div>
              <div className="border-l-2 border-pink-300 pl-4">
                <p className="text-3xl font-serif text-gray-900 mb-1">5k+</p>
                <p className="text-sm text-gray-500 uppercase tracking-wider">Happy Clients</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
