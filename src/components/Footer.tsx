import { Facebook, Instagram, Twitter, MapPin, Phone, Mail } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300 py-16 border-t border-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          <div className="lg:col-span-1">
            <h3 className="text-2xl font-serif text-white mb-6">Glamour</h3>
            <p className="text-gray-400 leading-relaxed mb-6">
              Your premier destination for professional hair styling, skincare, and beauty treatments in Mumbai.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center hover:bg-pink-600 transition-colors">
                <Facebook className="w-5 h-5 text-white" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center hover:bg-pink-600 transition-colors">
                <Instagram className="w-5 h-5 text-white" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center hover:bg-pink-600 transition-colors">
                <Twitter className="w-5 h-5 text-white" />
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-lg font-bold text-white mb-6">Quick Links</h4>
            <ul className="space-y-4">
              <li><a href="#home" className="hover:text-pink-500 transition-colors">Home</a></li>
              <li><a href="#about" className="hover:text-pink-500 transition-colors">About Us</a></li>
              <li><a href="#services" className="hover:text-pink-500 transition-colors">Services</a></li>
              <li><a href="#gallery" className="hover:text-pink-500 transition-colors">Gallery</a></li>
              <li><a href="#contact" className="hover:text-pink-500 transition-colors">Contact</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-bold text-white mb-6">Services</h4>
            <ul className="space-y-4">
              <li><a href="#services" className="hover:text-pink-500 transition-colors">Hair Styling</a></li>
              <li><a href="#services" className="hover:text-pink-500 transition-colors">Skin Care</a></li>
              <li><a href="#services" className="hover:text-pink-500 transition-colors">Bridal Makeup</a></li>
              <li><a href="#services" className="hover:text-pink-500 transition-colors">Nail Art</a></li>
              <li><a href="#services" className="hover:text-pink-500 transition-colors">Spa Treatments</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-bold text-white mb-6">Contact Info</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-pink-500 shrink-0 mt-1" />
                <span>D3, Ecopark CHS Ltd, Makwana Rd, Marol, Andheri East, Mumbai 400059</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-pink-500 shrink-0" />
                <a href="tel:+919920782368" className="hover:text-pink-500 transition-colors">+91 9920782368</a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-pink-500 shrink-0" />
                <a href="mailto:info@glamoursalon.com" className="hover:text-pink-500 transition-colors">info@glamoursalon.com</a>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-gray-800 text-center text-gray-500 text-sm">
          <p>&copy; {new Date().getFullYear()} Glamour Beauty Salon. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
