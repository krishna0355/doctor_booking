import React from 'react';
import { Link } from 'react-router-dom';
import { Calendar, ShoppingCart, Heart, Star, Users, Award, Clock, Shield } from 'lucide-react';

const HomePage = () => {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative py-20 px-4 sm:px-6 lg:px-8 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-teal-50 via-emerald-50 to-green-50"></div>
        <div className="absolute top-10 left-10 w-20 h-20 bg-teal-200/30 rounded-full blur-xl floating"></div>
        <div className="absolute bottom-20 right-20 w-32 h-32 bg-emerald-200/20 rounded-full blur-2xl floating"></div>
        
        <div className="relative max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8 slide-in-up">
              <div>
                <h1 className="hero-title text-5xl sm:text-6xl lg:text-7xl font-bold leading-tight">
                  Gentle, Natural<br />
                  <span className="text-emerald-600">Healing</span> with<br />
                  Dr. Bijay Laxmi
                </h1>
                <p className="text-xl text-gray-600 mt-6 leading-relaxed">
                  22 years of trusted homeopathic care for women, children, and families. 
                  Experience safe, natural remedies that heal from within.
                </p>
              </div>
              
              <div className="flex flex-col sm:flex-row gap-4">
                <Link
                  to="/appointments"
                  className="btn-primary flex items-center justify-center space-x-3"
                >
                  <Calendar size={20} />
                  <span>Book Appointment</span>
                </Link>
                <Link
                  to="/medicine-store"
                  className="btn-secondary flex items-center justify-center space-x-3"
                >
                  <ShoppingCart size={20} />
                  <span>Order Medicine</span>
                </Link>
              </div>

              <div className="grid grid-cols-3 gap-8 pt-8">
                <div className="text-center">
                  <div className="text-3xl font-bold text-emerald-700">22+</div>
                  <div className="text-sm text-gray-600">Years Experience</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-emerald-700">10K+</div>
                  <div className="text-sm text-gray-600">Happy Patients</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-emerald-700">95%</div>
                  <div className="text-sm text-gray-600">Success Rate</div>
                </div>
              </div>
            </div>

            <div className="relative">
              <div className="relative z-10">
                <img
                  src="https://images.unsplash.com/photo-1676852148076-7a92002419f3?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDk1Nzh8MHwxfHNlYXJjaHw0fHxob21lb3BhdGhpYyUyMG1lZGljaW5lfGVufDB8fHx8MTc1ODU0NTc4Mnww&ixlib=rb-4.1.0&q=85"
                  alt="Natural homeopathic remedies"
                  className="w-full h-[500px] object-cover rounded-3xl shadow-2xl"
                />
              </div>
              <div className="absolute -bottom-6 -left-6 w-24 h-24 bg-emerald-100 rounded-2xl z-0"></div>
              <div className="absolute -top-6 -right-6 w-32 h-32 bg-teal-100 rounded-2xl z-0"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="section-title text-4xl font-bold mb-4">
              Why Choose Dr. Bijay Laxmi?
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Combining traditional homeopathic wisdom with modern healthcare practices 
              for comprehensive healing.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                icon: Heart,
                title: "Women & Children Specialist",
                description: "Expert care for pregnancy, pediatric health, and women's wellness issues."
              },
              {
                icon: Shield,
                title: "Safe & Natural",
                description: "No side effects. Gentle remedies that work with your body's healing process."
              },
              {
                icon: Award,
                title: "22+ Years Experience",
                description: "Trusted by thousands of families with proven track record of success."
              },
              {
                icon: Users,
                title: "Holistic Approach",
                description: "Treating the whole person, not just symptoms, for lasting health."
              }
            ].map((feature, index) => (
              <div key={index} className="medical-card text-center">
                <div className="w-16 h-16 bg-gradient-to-br from-teal-500 to-emerald-600 rounded-2xl flex items-center justify-center mx-auto mb-6">
                  <feature.icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">{feature.title}</h3>
                <p className="text-gray-600 leading-relaxed">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Preview */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-teal-50 to-emerald-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="section-title text-4xl font-bold mb-4">
              Our Services
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Comprehensive homeopathic care with flexible consultation options
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: "In-Person Consultation",
                price: "₹1,000",
                duration: "60 minutes",
                description: "Complete physical examination with personalized treatment plan",
                features: ["Detailed case taking", "Physical examination", "Remedy selection", "Follow-up guidance"]
              },
              {
                title: "Video Consultation",
                price: "₹1,000",
                duration: "60 minutes",
                description: "Convenient online consultation from your home",
                features: ["Video call session", "Digital prescription", "Medicine delivery", "Online follow-up"]
              },
              {
                title: "Phone Consultation",
                price: "₹1,000",
                duration: "60 minutes",
                description: "Quick consultation for follow-ups and urgent care",
                features: ["Phone consultation", "Quick assessment", "Remedy adjustment", "Emergency support"]
              }
            ].map((service, index) => (
              <div key={index} className="glass-card p-8">
                <div className="text-center mb-6">
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">{service.title}</h3>
                  <div className="text-3xl font-bold text-emerald-600 mb-1">{service.price}</div>
                  <div className="text-sm text-gray-500">{service.duration}</div>
                </div>
                <p className="text-gray-600 mb-6 text-center">{service.description}</p>
                <ul className="space-y-3 mb-8">
                  {service.features.map((feature, idx) => (
                    <li key={idx} className="flex items-center space-x-3">
                      <div className="w-2 h-2 bg-emerald-500 rounded-full"></div>
                      <span className="text-gray-700">{feature}</span>
                    </li>
                  ))}
                </ul>
                <Link
                  to="/appointments"
                  className="btn-primary w-full text-center"
                >
                  Book Now
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Medicine Store Preview */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="section-title text-4xl font-bold mb-4">
              Online Medicine Store
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Authentic homeopathic medicines delivered to your doorstep
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 mb-12">
            {[
              {
                name: "Arnica 30C",
                price: "₹120",
                image: "https://images.unsplash.com/photo-1564316911608-6b51e3a3cf3d?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDk1Nzh8MHwxfHNlYXJjaHwxfHxob21lb3BhdGhpYyUyMG1lZGljaW5lfGVufDB8fHx8MTc1ODU0NTc4Mnww&ixlib=rb-4.1.0&q=85",
                description: "For bruises, trauma, and muscle soreness"
              },
              {
                name: "Chamomilla 30C",
                price: "₹110",
                image: "https://images.unsplash.com/photo-1588464190748-fd4cf6ab1909?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDk1Nzh8MHwxfHNlYXJjaHwyfHxob21lb3BhdGhpYyUyMG1lZGljaW5lfGVufDB8fHx8MTc1ODU0NTc4Mnww&ixlib=rb-4.1.0&q=85",
                description: "For teething pain in children"
              },
              {
                name: "Nux Vomica 30C",
                price: "₹120",
                image: "https://images.unsplash.com/photo-1676852148076-7a92002419f3?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDk1Nzh8MHwxfHNlYXJjaHw0fHxob21lb3BhdGhpYyUyMG1lZGljaW5lfGVufDB8fHx8MTc1ODU0NTc4Mnww&ixlib=rb-4.1.0&q=85",
                description: "For digestive upset and nausea"
              }
            ].map((medicine, index) => (
              <div key={index} className="medicine-card">
                <img
                  src={medicine.image}
                  alt={medicine.name}
                  className="medicine-image"
                />
                <div className="p-6">
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">{medicine.name}</h3>
                  <p className="text-gray-600 mb-4">{medicine.description}</p>
                  <div className="flex justify-between items-center">
                    <span className="text-2xl font-bold text-emerald-600">{medicine.price}</span>
                    <button className="btn-primary px-4 py-2 text-sm">
                      Add to Cart
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center">
            <Link
              to="/medicine-store"
              className="btn-primary"
            >
              View All Medicines
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-emerald-700 to-teal-800 text-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-6">
            Ready to Start Your Natural Healing Journey?
          </h2>
          <p className="text-xl mb-8 text-emerald-100">
            Join thousands of families who trust Dr. Bijay Laxmi for safe, effective homeopathic care.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/appointments"
              className="bg-white text-emerald-700 px-8 py-4 rounded-xl font-semibold hover:bg-gray-50 transition-all transform hover:scale-105"
            >
              Book Your Consultation
            </Link>
            <a
              href="tel:+91-9876543210"
              className="border-2 border-white text-white px-8 py-4 rounded-xl font-semibold hover:bg-white hover:text-emerald-700 transition-all"
            >
              Call Now: +91-9876543210
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;