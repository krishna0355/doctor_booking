import React from 'react';
import { Link } from 'react-router-dom';
import { Calendar, Video, Phone, User, Clock, CheckCircle, Heart, Shield } from 'lucide-react';

const ServicesPage = () => {
  const consultationServices = [
    {
      title: "Initial Consultation",
      duration: "60 minutes",
      price: "₹1,000",
      icon: User,
      description: "Comprehensive first consultation with detailed case history and treatment plan",
      features: [
        "Complete health assessment",
        "Detailed case taking (60+ minutes)",
        "Constitutional analysis",
        "Personalized remedy selection",
        "Lifestyle and dietary guidance",
        "Follow-up schedule planning"
      ],
      suitable: "New patients, chronic conditions, complex cases"
    },
    {
      title: "Follow-Up Consultation",
      duration: "30 minutes",
      price: "₹500",
      icon: Clock,
      description: "Progress review and treatment adjustment for existing patients",
      features: [
        "Progress evaluation",
        "Symptom review",
        "Remedy adjustment if needed",
        "Dosage modifications",
        "Additional guidance",
        "Next appointment planning"
      ],
      suitable: "Existing patients, progress monitoring"
    },
    {
      title: "Quick Check",
      duration: "15 minutes",
      price: "₹250",
      icon: CheckCircle,
      description: "Brief consultation for minor issues and quick queries",
      features: [
        "Specific symptom consultation",
        "Quick remedy suggestion",
        "Acute condition treatment",
        "Emergency guidance",
        "Medicine clarification",
        "Basic health advice"
      ],
      suitable: "Minor issues, emergency queries, medicine clarification"
    }
  ];

  const consultationModes = [
    {
      title: "In-Person Consultation",
      icon: User,
      description: "Visit our clinic for face-to-face consultation with complete physical examination",
      benefits: [
        "Physical examination possible",
        "Complete diagnostic assessment",
        "Personal interaction with doctor",
        "Immediate remedy dispensing",
        "Comprehensive case taking",
        "Direct observation of patient"
      ],
      ideal: "First-time patients, complex cases, physical examination required"
    },
    {
      title: "Video Consultation",
      icon: Video,
      description: "Convenient online consultation from your home via secure video call",
      benefits: [
        "Comfort of your home",
        "No travel required",
        "HD video interaction",
        "Digital prescription",
        "Screen sharing for reports",
        "Medicine home delivery"
      ],
      ideal: "Follow-ups, routine consultations, distant patients"
    },
    {
      title: "Phone Consultation",
      icon: Phone,
      description: "Quick phone-based consultation for urgent queries and follow-ups",
      benefits: [
        "Immediate accessibility",
        "Quick consultation",
        "Emergency support",
        "No internet required",
        "Audio-only interaction",
        "Instant guidance"
      ],
      ideal: "Emergency queries, quick follow-ups, elderly patients"
    }
  ];

  const specializedServices = [
    {
      title: "Women's Health Program",
      icon: Heart,
      price: "Consultation-based pricing",
      description: "Specialized care for women's health issues including pregnancy, menstrual disorders, and menopause",
      features: [
        "Pregnancy care and monitoring",
        "Menstrual disorder treatment",
        "Menopause management",
        "Fertility support",
        "PCOS/PCOD treatment",
        "Postpartum care"
      ]
    },
    {
      title: "Children's Health Program",
      icon: Shield,
      price: "Consultation-based pricing",
      description: "Gentle and safe homeopathic treatment specifically designed for children",
      features: [
        "Growth and development monitoring",
        "Vaccination support",
        "Behavioral issues",
        "Learning difficulties",
        "Allergies and skin conditions",
        "Digestive problems"
      ]
    }
  ];

  return (
    <div className="min-h-screen py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="section-title text-4xl font-bold mb-4">
            Our Services
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Comprehensive homeopathic healthcare services with flexible consultation 
            options to meet your needs and preferences.
          </p>
        </div>

        {/* Consultation Types */}
        <div className="mb-16">
          <h2 className="section-title text-3xl font-bold text-center mb-12">
            Consultation Services
          </h2>
          
          <div className="grid lg:grid-cols-3 gap-8">
            {consultationServices.map((service, index) => (
              <div key={index} className="medical-card relative">
                <div className="absolute top-6 right-6">
                  <div className="bg-gradient-to-br from-teal-500 to-emerald-600 text-white px-3 py-1 rounded-full text-sm font-semibold">
                    {service.duration}
                  </div>
                </div>
                
                <div className="flex items-center space-x-4 mb-6">
                  <div className="w-16 h-16 bg-gradient-to-br from-teal-500 to-emerald-600 rounded-2xl flex items-center justify-center">
                    <service.icon className="w-8 h-8 text-white" />
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold text-gray-900">{service.title}</h3>
                    <div className="text-3xl font-bold text-emerald-600">{service.price}</div>
                  </div>
                </div>

                <p className="text-gray-600 mb-6 leading-relaxed">{service.description}</p>

                <div className="mb-6">
                  <h4 className="font-semibold text-gray-900 mb-3">What's Included:</h4>
                  <ul className="space-y-2">
                    {service.features.map((feature, idx) => (
                      <li key={idx} className="flex items-center space-x-3">
                        <CheckCircle className="w-4 h-4 text-emerald-500 flex-shrink-0" />
                        <span className="text-gray-700 text-sm">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mb-6">
                  <h4 className="font-semibold text-gray-900 mb-2">Best For:</h4>
                  <p className="text-gray-600 text-sm">{service.suitable}</p>
                </div>

                <Link
                  to="/appointments"
                  className="btn-primary w-full text-center"
                >
                  Book {service.title}
                </Link>
              </div>
            ))}
          </div>
        </div>

        {/* Consultation Modes */}
        <div className="mb-16">
          <h2 className="section-title text-3xl font-bold text-center mb-12">
            Consultation Modes
          </h2>
          
          <div className="grid lg:grid-cols-3 gap-8">
            {consultationModes.map((mode, index) => (
              <div key={index} className="glass-card p-8">
                <div className="text-center mb-6">
                  <div className="w-16 h-16 bg-gradient-to-br from-teal-500 to-emerald-600 rounded-2xl flex items-center justify-center mx-auto mb-4">
                    <mode.icon className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900">{mode.title}</h3>
                </div>

                <p className="text-gray-600 mb-6 text-center leading-relaxed">{mode.description}</p>

                <div className="mb-6">
                  <h4 className="font-semibold text-gray-900 mb-3">Benefits:</h4>
                  <ul className="space-y-2">
                    {mode.benefits.map((benefit, idx) => (
                      <li key={idx} className="flex items-center space-x-3">
                        <div className="w-2 h-2 bg-emerald-500 rounded-full flex-shrink-0"></div>
                        <span className="text-gray-700 text-sm">{benefit}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="bg-gradient-to-r from-teal-50 to-emerald-50 p-4 rounded-lg">
                  <h4 className="font-semibold text-gray-900 mb-1 text-sm">Ideal For:</h4>
                  <p className="text-gray-700 text-sm">{mode.ideal}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Specialized Services */}
        <div className="mb-16">
          <h2 className="section-title text-3xl font-bold text-center mb-12">
            Specialized Programs
          </h2>
          
          <div className="grid lg:grid-cols-2 gap-8">
            {specializedServices.map((service, index) => (
              <div key={index} className="medical-card">
                <div className="flex items-center space-x-4 mb-6">
                  <div className="w-16 h-16 bg-gradient-to-br from-teal-500 to-emerald-600 rounded-2xl flex items-center justify-center">
                    <service.icon className="w-8 h-8 text-white" />
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold text-gray-900">{service.title}</h3>
                    <div className="text-emerald-600 font-semibold">{service.price}</div>
                  </div>
                </div>

                <p className="text-gray-600 mb-6 leading-relaxed">{service.description}</p>

                <div className="mb-6">
                  <h4 className="font-semibold text-gray-900 mb-3">Specialized Care Includes:</h4>
                  <div className="grid grid-cols-2 gap-3">
                    {service.features.map((feature, idx) => (
                      <div key={idx} className="flex items-center space-x-2">
                        <CheckCircle className="w-4 h-4 text-emerald-500 flex-shrink-0" />
                        <span className="text-gray-700 text-sm">{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <Link
                  to="/appointments"
                  className="btn-primary w-full text-center"
                >
                  Book Consultation
                </Link>
              </div>
            ))}
          </div>
        </div>

        {/* Pricing Information */}
        <div className="mb-16">
          <div className="medical-card max-w-4xl mx-auto">
            <h2 className="section-title text-3xl font-bold text-center mb-8">
              Pricing & Payment Information
            </h2>
            
            <div className="grid md:grid-cols-2 gap-8">
              <div>
                <h3 className="text-xl font-semibold text-gray-900 mb-4">Payment Options</h3>
                <ul className="space-y-3">
                  <li className="flex items-center space-x-3">
                    <CheckCircle className="w-5 h-5 text-emerald-500" />
                    <span className="text-gray-700">Cash payments accepted</span>
                  </li>
                  <li className="flex items-center space-x-3">
                    <CheckCircle className="w-5 h-5 text-emerald-500" />
                    <span className="text-gray-700">UPI and digital payments</span>
                  </li>
                  <li className="flex items-center space-x-3">
                    <CheckCircle className="w-5 h-5 text-emerald-500" />
                    <span className="text-gray-700">Credit/Debit cards accepted</span>
                  </li>
                  <li className="flex items-center space-x-3">
                    <CheckCircle className="w-5 h-5 text-emerald-500" />
                    <span className="text-gray-700">Online payment for consultations</span>
                  </li>
                </ul>
              </div>
              
              <div>
                <h3 className="text-xl font-semibold text-gray-900 mb-4">Additional Information</h3>
                <ul className="space-y-3">
                  <li className="flex items-center space-x-3">
                    <CheckCircle className="w-5 h-5 text-emerald-500" />
                    <span className="text-gray-700">No hidden charges</span>
                  </li>
                  <li className="flex items-center space-x-3">
                    <CheckCircle className="w-5 h-5 text-emerald-500" />
                    <span className="text-gray-700">Transparent pricing</span>
                  </li>
                  <li className="flex items-center space-x-3">
                    <CheckCircle className="w-5 h-5 text-emerald-500" />
                    <span className="text-gray-700">Affordable for all families</span>
                  </li>
                  <li className="flex items-center space-x-3">
                    <CheckCircle className="w-5 h-5 text-emerald-500" />
                    <span className="text-gray-700">Emergency consultation available</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>

        {/* Call to Action */}
        <div className="text-center">
          <div className="glass-card max-w-4xl mx-auto p-8">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Ready to Experience Natural Healing?
            </h2>
            <p className="text-xl text-gray-600 mb-6">
              Book your consultation with Dr. Bijay Laxmi and take the first step 
              towards holistic health and wellness.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/appointments"
                className="btn-primary flex items-center justify-center space-x-2"
              >
                <Calendar className="w-5 h-5" />
                <span>Book Appointment</span>
              </Link>
              <a
                href="tel:+91-9876543210"
                className="btn-secondary flex items-center justify-center space-x-2"
              >
                <Phone className="w-5 h-5" />
                <span>Call: +91-9876543210</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ServicesPage;