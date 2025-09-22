import React from 'react';
import { Award, Heart, Users, Star, Clock, Shield } from 'lucide-react';

const AboutPage = () => {
  return (
    <div className="min-h-screen py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="section-title text-4xl font-bold mb-4">
            About Dr. Bijay Laxmi Agarwal
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            22 years of dedicated service in homeopathic medicine, specializing in 
            women and children's health with a holistic approach to healing.
          </p>
        </div>

        {/* Doctor Profile */}
        <div className="grid lg:grid-cols-2 gap-12 items-center mb-16">
          <div className="relative">
            <img
              src="https://images.unsplash.com/photo-1559839734-2b71ea197ec2?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80"
              alt="Dr. Bijay Laxmi Agarwal"
              className="w-full h-[400px] object-cover rounded-3xl shadow-2xl"
            />
            <div className="absolute -bottom-6 -right-6 w-24 h-24 bg-emerald-100 rounded-2xl z-0"></div>
            <div className="absolute -top-6 -left-6 w-32 h-32 bg-teal-100 rounded-2xl z-0"></div>
          </div>
          
          <div className="space-y-6">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-4">
                Dr. Bijay Laxmi Agarwal
              </h2>
              <p className="text-lg text-emerald-600 font-semibold mb-4">
                Homeopathic Physician & Women's Health Specialist
              </p>
              <p className="text-gray-700 leading-relaxed">
                With over two decades of clinical experience, Dr. Bijay Laxmi Agarwal has 
                established herself as a trusted homeopathic physician in Dhanbad. Her expertise 
                in treating women and children has made her the preferred choice for thousands 
                of families seeking natural, safe, and effective healthcare solutions.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-6">
              <div className="text-center p-4 bg-gradient-to-br from-teal-50 to-emerald-50 rounded-xl">
                <div className="text-3xl font-bold text-emerald-600">22+</div>
                <div className="text-sm text-gray-600">Years of Experience</div>
              </div>
              <div className="text-center p-4 bg-gradient-to-br from-teal-50 to-emerald-50 rounded-xl">
                <div className="text-3xl font-bold text-emerald-600">10,000+</div>
                <div className="text-sm text-gray-600">Patients Treated</div>
              </div>
            </div>
          </div>
        </div>

        {/* Specializations */}
        <div className="mb-16">
          <h2 className="section-title text-3xl font-bold text-center mb-12">
            Areas of Specialization
          </h2>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                icon: Heart,
                title: "Women's Health",
                description: "Pregnancy care, menstrual disorders, menopause management, fertility issues, and reproductive health."
              },
              {
                icon: Users,
                title: "Pediatric Care",
                description: "Children's health, growth disorders, behavioral issues, allergies, and developmental concerns."
              },
              {
                icon: Shield,
                title: "Chronic Conditions",
                description: "Diabetes, hypertension, arthritis, skin conditions, and long-term health management."
              },
              {
                icon: Star,
                title: "Acute Illnesses",
                description: "Fever, infections, digestive issues, respiratory problems, and emergency care."
              },
              {
                icon: Award,
                title: "Mental Health",
                description: "Stress, anxiety, depression, sleep disorders, and emotional well-being."
              },
              {
                icon: Clock,
                title: "Preventive Care",
                description: "Health maintenance, immunity building, lifestyle counseling, and wellness programs."
              }
            ].map((specialization, index) => (
              <div key={index} className="medical-card text-center">
                <div className="w-16 h-16 bg-gradient-to-br from-teal-500 to-emerald-600 rounded-2xl flex items-center justify-center mx-auto mb-6">
                  <specialization.icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">{specialization.title}</h3>
                <p className="text-gray-600 leading-relaxed">{specialization.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Philosophy */}
        <div className="mb-16">
          <div className="glass-card p-8 lg:p-12">
            <h2 className="section-title text-3xl font-bold text-center mb-8">
              Treatment Philosophy
            </h2>
            <div className="grid lg:grid-cols-2 gap-8 items-center">
              <div>
                <p className="text-lg text-gray-700 leading-relaxed mb-6">
                  "I believe in treating the person as a whole, not just the symptoms. 
                  Homeopathy's individualized approach allows me to address the root cause 
                  of illness while supporting the body's natural healing mechanisms."
                </p>
                <p className="text-lg text-gray-700 leading-relaxed">
                  My practice is built on the principles of gentle healing, where each 
                  patient receives personalized care based on their unique constitution, 
                  symptoms, and life circumstances. This holistic approach has proven 
                  highly effective, especially for women and children who need safe, 
                  non-toxic treatment options.
                </p>
              </div>
              <div className="space-y-4">
                <div className="flex items-start space-x-4">
                  <div className="w-3 h-3 bg-emerald-500 rounded-full mt-2 flex-shrink-0"></div>
                  <div>
                    <h4 className="font-semibold text-gray-900">Individualized Treatment</h4>
                    <p className="text-gray-600">Each patient gets a customized treatment plan</p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <div className="w-3 h-3 bg-emerald-500 rounded-full mt-2 flex-shrink-0"></div>
                  <div>
                    <h4 className="font-semibold text-gray-900">Holistic Approach</h4>
                    <p className="text-gray-600">Treating mind, body, and emotions together</p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <div className="w-3 h-3 bg-emerald-500 rounded-full mt-2 flex-shrink-0"></div>
                  <div>
                    <h4 className="font-semibold text-gray-900">Safe & Natural</h4>
                    <p className="text-gray-600">No side effects, gentle healing process</p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <div className="w-3 h-3 bg-emerald-500 rounded-full mt-2 flex-shrink-0"></div>
                  <div>
                    <h4 className="font-semibold text-gray-900">Long-term Wellness</h4>
                    <p className="text-gray-600">Building immunity and preventing recurrence</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Qualifications */}
        <div className="mb-16">
          <h2 className="section-title text-3xl font-bold text-center mb-12">
            Qualifications & Experience
          </h2>
          
          <div className="grid md:grid-cols-2 gap-8">
            <div className="medical-card">
              <h3 className="text-xl font-semibold text-gray-900 mb-6">Education</h3>
              <div className="space-y-4">
                <div className="flex items-start space-x-4">
                  <div className="w-2 h-2 bg-emerald-500 rounded-full mt-2 flex-shrink-0"></div>
                  <div>
                    <h4 className="font-semibold text-gray-900">Bachelor of Homeopathic Medicine & Surgery (BHMS)</h4>
                    <p className="text-gray-600">Graduated with distinction from recognized medical college</p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <div className="w-2 h-2 bg-emerald-500 rounded-full mt-2 flex-shrink-0"></div>
                  <div>
                    <h4 className="font-semibold text-gray-900">Advanced Certification in Women's Health</h4>
                    <p className="text-gray-600">Specialized training in gynecology and obstetrics</p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <div className="w-2 h-2 bg-emerald-500 rounded-full mt-2 flex-shrink-0"></div>
                  <div>
                    <h4 className="font-semibold text-gray-900">Pediatric Homeopathy Certification</h4>
                    <p className="text-gray-600">Expert training in children's health and development</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="medical-card">
              <h3 className="text-xl font-semibold text-gray-900 mb-6">Professional Experience</h3>
              <div className="space-y-4">
                <div className="flex items-start space-x-4">
                  <div className="w-2 h-2 bg-emerald-500 rounded-full mt-2 flex-shrink-0"></div>
                  <div>
                    <h4 className="font-semibold text-gray-900">Private Practice (2002 - Present)</h4>
                    <p className="text-gray-600">Dr Bijay Laxmi Homeopathic Clinic, Dhanbad</p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <div className="w-2 h-2 bg-emerald-500 rounded-full mt-2 flex-shrink-0"></div>
                  <div>
                    <h4 className="font-semibold text-gray-900">Community Health Programs</h4>
                    <p className="text-gray-600">Regular health camps and awareness programs</p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <div className="w-2 h-2 bg-emerald-500 rounded-full mt-2 flex-shrink-0"></div>
                  <div>
                    <h4 className="font-semibold text-gray-900">Research & Publications</h4>
                    <p className="text-gray-600">Active research in homeopathic treatments</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Mission */}
        <div className="text-center">
          <div className="medical-card max-w-4xl mx-auto">
            <h2 className="section-title text-3xl font-bold mb-6">Our Mission</h2>
            <p className="text-lg text-gray-700 leading-relaxed">
              To provide accessible, affordable, and effective homeopathic healthcare that 
              empowers families to achieve optimal health naturally. We are committed to 
              treating each patient with compassion, respect, and the highest standards of 
              medical care, while promoting the holistic principles of homeopathy for 
              long-term wellness and disease prevention.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AboutPage;