import React, { useState } from 'react';
import { ChevronDown, ChevronUp, HelpCircle, Phone, Mail, MessageSquare, Clock } from 'lucide-react';

const FAQPage = () => {
  const [openFAQ, setOpenFAQ] = useState(null);

  const faqCategories = [
    {
      title: "General Information",
      icon: HelpCircle,
      questions: [
        {
          question: "What is homeopathy and how does it work?",
          answer: "Homeopathy is a natural system of medicine based on the principle of 'like cures like.' It uses highly diluted substances to stimulate the body's own healing mechanisms. Homeopathic remedies work by triggering the body's vital force to restore balance and health naturally."
        },
        {
          question: "Is homeopathy safe for children and pregnant women?",
          answer: "Yes, homeopathy is completely safe for children, pregnant women, and elderly patients. The remedies are non-toxic, have no side effects, and do not interact with other medications. This makes homeopathy an ideal choice for sensitive populations."
        },
        {
          question: "How long does homeopathic treatment take to show results?",
          answer: "Results vary depending on the condition and individual. Acute conditions may improve within hours or days, while chronic conditions typically show improvement within 2-6 weeks. Dr. Bijay Laxmi will discuss expected timelines during your consultation."
        },
        {
          question: "Can homeopathy be taken alongside conventional medicines?",
          answer: "Yes, homeopathic remedies can be safely taken with conventional medicines. They do not interfere with other medications. However, always inform Dr. Bijay Laxmi about all medications you're currently taking."
        }
      ]
    },
    {
      title: "Appointments & Consultations",
      icon: Phone,
      questions: [
        {
          question: "How do I book an appointment with Dr. Bijay Laxmi?",
          answer: "You can book an appointment online through our website, call us at +91-9876543210, or visit our clinic directly. We offer same-day appointments for urgent cases and online consultation options for your convenience."
        },
        {
          question: "What consultation options are available?",
          answer: "We offer three consultation types: In-person visits at our Dhanbad clinic, video consultations via secure online platform, and phone consultations for quick queries. All consultation types are priced at ₹1,000 for initial consultation."
        },
        {
          question: "Do you offer teleconsultations?",
          answer: "Yes, we provide both video and phone consultations. Video consultations include digital prescriptions and the option for medicine home delivery. This is especially convenient for follow-up appointments and patients from distant locations."
        },
        {
          question: "What should I bring for my first consultation?",
          answer: "Please bring all previous medical reports, current medication lists, and any relevant test results. For children, bring vaccination records. Also, prepare a detailed history of your symptoms and any triggers you've noticed."
        }
      ]
    },
    {
      title: "Treatment & Medicines",
      icon: MessageSquare,
      questions: [
        {
          question: "What conditions does Dr. Bijay Laxmi treat?",
          answer: "Dr. Bijay Laxmi treats a wide range of acute and chronic conditions including women's health issues, children's disorders, digestive problems, skin conditions, respiratory issues, mental health concerns, and chronic diseases like diabetes and arthritis."
        },
        {
          question: "Are homeopathic medicines effective for serious conditions?",
          answer: "Yes, homeopathy can be very effective for both acute and chronic serious conditions. Dr. Bijay Laxmi has successfully treated complex cases over 22 years. However, for life-threatening emergencies, conventional medical care should be sought immediately."
        },
        {
          question: "How are homeopathic medicines prepared and stored?",
          answer: "Our medicines are sourced from certified homeopathic pharmacies and prepared according to strict guidelines. They should be stored in a cool, dry place away from strong odors and direct sunlight. Specific storage instructions are provided with each medicine."
        },
        {
          question: "Can I stop my regular medicines after starting homeopathy?",
          answer: "Never stop prescribed conventional medicines without consulting both Dr. Bijay Laxmi and your regular physician. In many cases, conventional medicines can be gradually reduced as homeopathic treatment progresses, but this must be done under medical supervision."
        }
      ]
    },
    {
      title: "Online Medicine Store",
      icon: Mail,
      questions: [
        {
          question: "Can I order medicines without consultation?",
          answer: "Yes, you can order common homeopathic remedies without consultation. However, for best results and personalized treatment, we recommend consulting Dr. Bijay Laxmi first. Self-medication should only be done for well-known conditions and common remedies."
        },
        {
          question: "How long does delivery take?",
          answer: "Standard delivery takes 2-5 business days across India. Express delivery is available in select cities for faster delivery. We also offer same-day delivery in Dhanbad and surrounding areas for urgent orders."
        },
        {
          question: "Are the medicines authentic and safe?",
          answer: "Yes, all our medicines are sourced from certified homeopathic pharmacies with proper quality certifications. We ensure authenticity and maintain proper storage conditions. Each medicine comes with batch numbers and expiry dates for your safety."
        },
        {
          question: "What is your return and refund policy?",
          answer: "We offer easy returns within 15 days of purchase for unopened medicines in original packaging. Refunds are processed within 7-10 business days. For damaged or incorrect deliveries, we provide immediate replacement at no extra cost."
        },
        {
          question: "Do you offer cash on delivery?",
          answer: "Yes, cash on delivery is available for all orders across India. We also accept online payments through UPI, credit/debit cards, and net banking. Free delivery is available on orders above ₹500."
        }
      ]
    },
    {
      title: "Clinic & Services",
      icon: Clock,
      questions: [
        {
          question: "Where is the clinic located?",
          answer: "Dr Bijay Laxmi Homeopathic Clinic is located in Dhanbad, Jharkhand. We are easily accessible by public transport and have parking facilities available. You can find our exact location on Google Maps through our website."
        },
        {
          question: "What are the clinic timings?",
          answer: "We are open Monday to Saturday from 9:00 AM to 7:00 PM, and Sunday from 10:00 AM to 2:00 PM. Emergency consultations are available 24/7 - please call ahead for emergency appointments outside regular hours."
        },
        {
          question: "Do you accept insurance?",
          answer: "Currently, we do not directly accept insurance. However, you can claim reimbursement from your insurance provider by submitting our consultation receipts. We provide all necessary documentation for insurance claims."
        },
        {
          question: "Is the clinic wheelchair accessible?",
          answer: "Yes, our clinic is fully wheelchair accessible with ramps, wide doorways, and accessible restroom facilities. We also have designated parking spaces for differently-abled patients near the clinic entrance."
        }
      ]
    }
  ];

  const toggleFAQ = (categoryIndex, questionIndex) => {
    const faqId = `${categoryIndex}-${questionIndex}`;
    setOpenFAQ(openFAQ === faqId ? null : faqId);
  };

  return (
    <div className="min-h-screen py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="section-title text-4xl font-bold mb-4">
            Frequently Asked Questions
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Find answers to common questions about homeopathic treatment, 
            appointments, and our services.
          </p>
        </div>

        {/* FAQ Categories */}
        <div className="space-y-8">
          {faqCategories.map((category, categoryIndex) => (
            <div key={categoryIndex} className="medical-card">
              <div className="flex items-center space-x-3 mb-6">
                <div className="w-10 h-10 bg-gradient-to-br from-teal-500 to-emerald-600 rounded-xl flex items-center justify-center">
                  <category.icon className="w-5 h-5 text-white" />
                </div>
                <h2 className="text-2xl font-bold text-gray-900">{category.title}</h2>
              </div>

              <div className="space-y-4">
                {category.questions.map((faq, questionIndex) => {
                  const faqId = `${categoryIndex}-${questionIndex}`;
                  const isOpen = openFAQ === faqId;

                  return (
                    <div key={questionIndex} className="border border-gray-200 rounded-lg overflow-hidden">
                      <button
                        onClick={() => toggleFAQ(categoryIndex, questionIndex)}
                        className="w-full px-6 py-4 text-left bg-white hover:bg-gray-50 transition-colors focus:outline-none focus:ring-2 focus:ring-teal-500 focus:ring-inset"
                      >
                        <div className="flex items-center justify-between">
                          <h3 className="text-lg font-semibold text-gray-900 pr-4">
                            {faq.question}
                          </h3>
                          {isOpen ? (
                            <ChevronUp className="w-5 h-5 text-teal-600 flex-shrink-0" />
                          ) : (
                            <ChevronDown className="w-5 h-5 text-teal-600 flex-shrink-0" />
                          )}
                        </div>
                      </button>
                      
                      {isOpen && (
                        <div className="px-6 py-4 bg-gradient-to-r from-teal-50 to-emerald-50 border-t border-gray-200">
                          <p className="text-gray-700 leading-relaxed">
                            {faq.answer}
                          </p>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>

        {/* Contact Section */}
        <div className="mt-16">
          <div className="glass-card p-8 text-center">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Still Have Questions?
            </h2>
            <p className="text-xl text-gray-600 mb-8">
              Can't find what you're looking for? Our team is here to help you 
              with any questions about homeopathic treatment.
            </p>
            
            <div className="grid md:grid-cols-3 gap-6">
              <a
                href="tel:+91-9876543210"
                className="medical-card hover:shadow-lg transition-shadow text-center"
              >
                <div className="w-12 h-12 bg-gradient-to-br from-teal-500 to-emerald-600 rounded-xl flex items-center justify-center mx-auto mb-4">
                  <Phone className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">Call Us</h3>
                <p className="text-teal-600 font-semibold">+91-9876543210</p>
                <p className="text-sm text-gray-600 mt-1">Available 24/7 for emergencies</p>
              </a>

              <a
                href="mailto:info@drbijayclinic.com"
                className="medical-card hover:shadow-lg transition-shadow text-center"
              >
                <div className="w-12 h-12 bg-gradient-to-br from-teal-500 to-emerald-600 rounded-xl flex items-center justify-center mx-auto mb-4">
                  <Mail className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">Email Us</h3>
                <p className="text-teal-600 font-semibold">info@drbijayclinic.com</p>
                <p className="text-sm text-gray-600 mt-1">Response within 24 hours</p>
              </a>

              <a
                href="/appointments"
                className="medical-card hover:shadow-lg transition-shadow text-center"
              >
                <div className="w-12 h-12 bg-gradient-to-br from-teal-500 to-emerald-600 rounded-xl flex items-center justify-center mx-auto mb-4">
                  <MessageSquare className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">Book Consultation</h3>
                <p className="text-teal-600 font-semibold">Online Booking</p>
                <p className="text-sm text-gray-600 mt-1">Get personalized answers</p>
              </a>
            </div>
          </div>
        </div>

        {/* Quick Tips */}
        <div className="mt-12">
          <div className="medical-card">
            <h3 className="text-xl font-bold text-gray-900 mb-4">Quick Tips for Your Visit</h3>
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <h4 className="font-semibold text-gray-900 mb-3">Before Your Appointment:</h4>
                <ul className="space-y-2 text-gray-700">
                  <li className="flex items-start space-x-2">
                    <div className="w-2 h-2 bg-emerald-500 rounded-full mt-2 flex-shrink-0"></div>
                    <span>List all your symptoms and when they started</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <div className="w-2 h-2 bg-emerald-500 rounded-full mt-2 flex-shrink-0"></div>
                    <span>Bring all medical reports and current medications</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <div className="w-2 h-2 bg-emerald-500 rounded-full mt-2 flex-shrink-0"></div>
                    <span>Note any triggers or patterns you've observed</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <div className="w-2 h-2 bg-emerald-500 rounded-full mt-2 flex-shrink-0"></div>
                    <span>Arrive 10 minutes early for paperwork</span>
                  </li>
                </ul>
              </div>
              <div>
                <h4 className="font-semibold text-gray-900 mb-3">During Treatment:</h4>
                <ul className="space-y-2 text-gray-700">
                  <li className="flex items-start space-x-2">
                    <div className="w-2 h-2 bg-emerald-500 rounded-full mt-2 flex-shrink-0"></div>
                    <span>Take medicines as prescribed by Dr. Bijay Laxmi</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <div className="w-2 h-2 bg-emerald-500 rounded-full mt-2 flex-shrink-0"></div>
                    <span>Avoid strong flavors 30 minutes before/after medicine</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <div className="w-2 h-2 bg-emerald-500 rounded-full mt-2 flex-shrink-0"></div>
                    <span>Keep a symptoms diary to track progress</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <div className="w-2 h-2 bg-emerald-500 rounded-full mt-2 flex-shrink-0"></div>
                    <span>Don't hesitate to call for any concerns</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FAQPage;