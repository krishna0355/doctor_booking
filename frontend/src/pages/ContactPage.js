import React from 'react';
import { MapPin, Phone, Mail, Clock, Navigation } from 'lucide-react';

const ContactPage = () => {
  const handleGetDirections = () => {
    const query = encodeURIComponent('Dr Bijay Laxmi Homeopathic Clinic Dhanbad');
    window.open(`https://www.google.com/maps/search/${query}`, '_blank');
  };

  return (
    <div className="min-h-screen py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="section-title text-4xl font-bold mb-4">
            Contact Us
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Get in touch with Dr. Bijay Laxmi for consultations, appointments, 
            or any queries about homeopathic treatment.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact Information */}
          <div className="space-y-8">
            <div className="medical-card">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Get in Touch</h2>
              
              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-teal-500 to-emerald-600 rounded-xl flex items-center justify-center flex-shrink-0">
                    <MapPin className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-1">Clinic Address</h3>
                    <p className="text-gray-700 leading-relaxed">
                      Dr Bijay Laxmi Homeopathic Clinic<br />
                      Dhanbad, Jharkhand<br />
                      India
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-teal-500 to-emerald-600 rounded-xl flex items-center justify-center flex-shrink-0">
                    <Phone className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-1">Phone Number</h3>
                    <div className="space-y-1">
                      <a
                        href="tel:+91-9876543210"
                        className="text-emerald-600 hover:text-emerald-700 transition-colors text-lg"
                      >
                        +91-9876543210
                      </a>
                      <p className="text-gray-600 text-sm">Available for emergencies 24/7</p>
                    </div>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-teal-500 to-emerald-600 rounded-xl flex items-center justify-center flex-shrink-0">
                    <Mail className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-1">Email Address</h3>
                    <div className="space-y-1">
                      <a
                        href="mailto:info@drbijayclinic.com"
                        className="text-emerald-600 hover:text-emerald-700 transition-colors"
                      >
                        info@drbijayclinic.com
                      </a>
                      <p className="text-gray-600 text-sm">We'll respond within 24 hours</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Opening Hours */}
            <div className="medical-card">
              <div className="flex items-center space-x-3 mb-6">
                <div className="w-12 h-12 bg-gradient-to-br from-teal-500 to-emerald-600 rounded-xl flex items-center justify-center">
                  <Clock className="w-6 h-6 text-white" />
                </div>
                <h2 className="text-2xl font-bold text-gray-900">Opening Hours</h2>
              </div>
              
              <div className="space-y-4">
                <div className="flex justify-between items-center py-3 border-b border-gray-100">
                  <div>
                    <div className="font-semibold text-gray-900">Monday - Saturday</div>
                    <div className="text-sm text-gray-600">Regular consultation hours</div>
                  </div>
                  <div className="text-right">
                    <div className="font-semibold text-emerald-600">9:00 AM - 7:00 PM</div>
                  </div>
                </div>
                
                <div className="flex justify-between items-center py-3 border-b border-gray-100">
                  <div>
                    <div className="font-semibold text-gray-900">Sunday</div>
                    <div className="text-sm text-gray-600">Limited hours</div>
                  </div>
                  <div className="text-right">
                    <div className="font-semibold text-emerald-600">10:00 AM - 2:00 PM</div>
                  </div>
                </div>
                
                <div className="bg-gradient-to-r from-teal-50 to-emerald-50 p-4 rounded-lg">
                  <p className="text-sm text-teal-800">
                    <strong>Emergency Consultations:</strong> Available 24/7 for urgent cases. 
                    Please call ahead for emergency appointments.
                  </p>
                </div>
              </div>
            </div>

            {/* Directions Button */}
            <div className="text-center">
              <button
                onClick={handleGetDirections}
                className="btn-primary flex items-center space-x-2 mx-auto"
              >
                <Navigation className="w-5 h-5" />
                <span>Get Directions on Google Maps</span>
              </button>
            </div>
          </div>

          {/* Map Section */}
          <div className="space-y-6">
            <div className="medical-card p-0 overflow-hidden">
              <div className="bg-gradient-to-r from-teal-600 to-emerald-600 p-6 text-white">
                <h2 className="text-2xl font-bold mb-2">Find Our Clinic</h2>
                <p className="text-teal-100">
                  Located in the heart of Dhanbad for easy accessibility
                </p>
              </div>
              
              {/* Embedded Google Maps */}
              <div className="relative h-96">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d14634.834492093218!2d86.4420!3d23.7957!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39f6bc9e4c7e52e7%3A0x7a5c7b8d6e8a5c8!2sDhanbad%2C%20Jharkhand!5e0!3m2!1sen!2sin!4v1643723456789!5m2!1sen!2sin"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen=""
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Dr Bijay Laxmi Homeopathic Clinic Location"
                ></iframe>
              </div>
            </div>

            {/* Quick Contact */}
            <div className="medical-card">
              <h3 className="text-xl font-bold text-gray-900 mb-4">Quick Contact</h3>
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <a
                    href="tel:+91-9876543210"
                    className="btn-primary text-center"
                  >
                    <Phone className="w-5 h-5 mx-auto mb-1" />
                    Call Now
                  </a>
                  <a
                    href="mailto:info@drbijayclinic.com"
                    className="btn-secondary text-center"
                  >
                    <Mail className="w-5 h-5 mx-auto mb-1" />
                    Email Us
                  </a>
                </div>
                
                <div className="text-center">
                  <a
                    href="/appointments"
                    className="btn-primary w-full text-center block"
                  >
                    Book Appointment Online
                  </a>
                </div>
              </div>
            </div>

            {/* Additional Information */}
            <div className="medical-card">
              <h3 className="text-xl font-bold text-gray-900 mb-4">Visit Information</h3>
              <ul className="space-y-3 text-gray-700">
                <li className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-emerald-500 rounded-full mt-2 flex-shrink-0"></div>
                  <span>Parking available on premises</span>
                </li>
                <li className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-emerald-500 rounded-full mt-2 flex-shrink-0"></div>
                  <span>Wheelchair accessible facility</span>
                </li>
                <li className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-emerald-500 rounded-full mt-2 flex-shrink-0"></div>
                  <span>Air-conditioned waiting area</span>
                </li>
                <li className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-emerald-500 rounded-full mt-2 flex-shrink-0"></div>
                  <span>Sanitized and safe environment</span>
                </li>
                <li className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-emerald-500 rounded-full mt-2 flex-shrink-0"></div>
                  <span>Children's play area available</span>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Call to Action */}
        <div className="mt-16 text-center">
          <div className="glass-card max-w-4xl mx-auto p-8">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Ready to Start Your Healing Journey?
            </h2>
            <p className="text-xl text-gray-600 mb-6">
              Contact Dr. Bijay Laxmi today for personalized homeopathic care that treats you as a whole person.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="/appointments"
                className="btn-primary"
              >
                Book Your Consultation
              </a>
              <a
                href="tel:+91-9876543210"
                className="btn-secondary"
              >
                Call: +91-9876543210
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactPage;