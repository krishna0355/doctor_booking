import React from 'react';
import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin, Clock, Heart } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-gradient-to-br from-emerald-900 to-teal-800 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Clinic Info */}
          <div className="space-y-4">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-white/20 rounded-lg flex items-center justify-center">
                <Heart className="w-6 h-6 text-white" />
              </div>
              <div>
                <h3 className="text-lg font-semibold">Dr. Bijay Laxmi</h3>
                <p className="text-emerald-200 text-sm">Homeopathic Clinic</p>
              </div>
            </div>
            <p className="text-emerald-100 text-sm leading-relaxed">
              22 years of trusted homeopathic care for women, children, and families. 
              Natural healing with proven results.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              {[
                { name: 'About Dr. Bijay', to: '/about' },
                { name: 'Our Services', to: '/services' },
                { name: 'Book Appointment', to: '/appointments' },
                { name: 'Medicine Store', to: '/medicine-store' },
                { name: 'Patient Reviews', to: '/testimonials' },
                { name: 'FAQ', to: '/faq' },
              ].map((link) => (
                <li key={link.name}>
                  <Link
                    to={link.to}
                    className="text-emerald-200 hover:text-white transition-colors text-sm"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Contact Us</h4>
            <div className="space-y-3">
              <div className="flex items-start space-x-3">
                <MapPin className="w-5 h-5 text-emerald-300 mt-0.5 flex-shrink-0" />
                <div>
                  <p className="text-emerald-100 text-sm">
                    Dr Bijay Laxmi Homeopathic Clinic<br />
                    Dhanbad, Jharkhand
                  </p>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <Phone className="w-5 h-5 text-emerald-300 flex-shrink-0" />
                <a
                  href="tel:+91-9876543210"
                  className="text-emerald-100 hover:text-white transition-colors text-sm"
                >
                  +91-9876543210
                </a>
              </div>
              <div className="flex items-center space-x-3">
                <Mail className="w-5 h-5 text-emerald-300 flex-shrink-0" />
                <a
                  href="mailto:info@drbijayclinic.com"
                  className="text-emerald-100 hover:text-white transition-colors text-sm"
                >
                  info@drbijayclinic.com
                </a>
              </div>
            </div>
          </div>

          {/* Opening Hours */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Opening Hours</h4>
            <div className="space-y-2">
              <div className="flex items-start space-x-3">
                <Clock className="w-5 h-5 text-emerald-300 mt-0.5 flex-shrink-0" />
                <div className="text-sm">
                  <div className="text-emerald-100">
                    <p className="font-medium">Monday - Saturday</p>
                    <p>9:00 AM - 7:00 PM</p>
                  </div>
                  <div className="text-emerald-200 mt-2">
                    <p className="font-medium">Sunday</p>
                    <p>10:00 AM - 2:00 PM</p>
                  </div>
                  <div className="text-emerald-300 mt-2 text-xs">
                    <p>Emergency consultations available</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="border-t border-emerald-700 mt-12 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <div className="text-emerald-200 text-sm">
              © 2024 Dr. Bijay Laxmi Homeopathic Clinic. All rights reserved.
            </div>
            <div className="flex items-center space-x-6 text-sm text-emerald-200">
              <span>Trusted by 10,000+ families</span>
              <span>•</span>
              <span>22 years of experience</span>
              <span>•</span>
              <span>Natural healing specialists</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;