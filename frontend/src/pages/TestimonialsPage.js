import React, { useState, useEffect } from 'react';
import { Star, Quote, User, Calendar, Heart, Shield, Baby, Smile } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { Textarea } from '../components/ui/textarea';
import { toast } from 'sonner';
import axios from 'axios';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const TestimonialsPage = () => {
  const [testimonials, setTestimonials] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    patient_name: '',
    rating: 5,
    review: '',
    treatment_type: ''
  });

  // Sample testimonials for immediate display
  const sampleTestimonials = [
    {
      id: 'sample-1',
      patient_name: 'Priya Sharma',
      rating: 5,
      review: 'Dr. Bijay Laxmi helped me through my entire pregnancy journey. Her gentle approach and effective remedies made my pregnancy comfortable and stress-free. My baby was born healthy and strong. I highly recommend her for all women\'s health issues.',
      treatment_type: 'Pregnancy Care',
      created_at: '2024-01-15T10:30:00Z'
    },
    {
      id: 'sample-2',
      patient_name: 'Rajesh Kumar',
      rating: 5,
      review: 'My 5-year-old son was suffering from recurring fevers and digestive issues. After conventional treatments failed, we consulted Dr. Bijay Laxmi. Within just 2 months, my son\'s health improved dramatically. No more frequent illnesses!',
      treatment_type: 'Pediatric Care',
      created_at: '2024-01-10T14:20:00Z'
    },
    {
      id: 'sample-3',
      patient_name: 'Meera Devi',
      rating: 5,
      review: 'I was struggling with severe menstrual problems for years. Dr. Bijay Laxmi\'s treatment not only resolved my issues but also improved my overall energy levels. Her caring nature and expertise are truly remarkable.',
      treatment_type: 'Women\'s Health',
      created_at: '2024-01-05T09:15:00Z'
    },
    {
      id: 'sample-4',
      patient_name: 'Amit Singh',
      rating: 5,
      review: 'My chronic arthritis pain was limiting my daily activities. Dr. Bijay Laxmi\'s homeopathic treatment gradually reduced my pain and stiffness. Now I can work and move freely without depending on painkillers.',
      treatment_type: 'Chronic Pain Management',
      created_at: '2024-01-01T16:45:00Z'
    },
    {
      id: 'sample-5',
      patient_name: 'Sunita Gupta',
      rating: 5,
      review: 'Dr. Bijay Laxmi treated my daughter\'s behavioral issues and hyperactivity with such patience and care. The improvement has been amazing - she\'s now calmer, more focused, and happier. Thank you doctor!',
      treatment_type: 'Child Behavioral Issues',
      created_at: '2023-12-25T11:30:00Z'
    },
    {
      id: 'sample-6',
      patient_name: 'Vikash Prasad',
      rating: 5,
      review: 'I consulted Dr. Bijay Laxmi for my digestive problems and stress-related issues. Her holistic approach addressed both physical and mental aspects. I feel much healthier and more balanced now.',
      treatment_type: 'Digestive & Stress Management',
      created_at: '2023-12-20T13:25:00Z'
    }
  ];

  useEffect(() => {
    fetchTestimonials();
  }, []);

  const fetchTestimonials = async () => {
    try {
      const response = await axios.get(`${API}/testimonials`);
      // Combine API testimonials with sample testimonials
      setTestimonials([...response.data, ...sampleTestimonials]);
    } catch (error) {
      console.error('Error fetching testimonials:', error);
      // Use sample testimonials if API fails
      setTestimonials(sampleTestimonials);
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const response = await axios.post(`${API}/testimonials`, formData);
      toast.success('Thank you for your review! It will be published after approval.');
      
      // Reset form
      setFormData({
        patient_name: '',
        rating: 5,
        review: '',
        treatment_type: ''
      });
      setShowForm(false);
      
      // Refresh testimonials
      fetchTestimonials();
    } catch (error) {
      console.error('Error submitting testimonial:', error);
      toast.error('Failed to submit review. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const renderStars = (rating) => {
    return [...Array(5)].map((_, index) => (
      <Star
        key={index}
        className={`w-5 h-5 ${
          index < rating ? 'text-yellow-400 fill-current' : 'text-gray-300'
        }`}
      />
    ));
  };

  const getIconForTreatment = (treatmentType) => {
    const type = treatmentType.toLowerCase();
    if (type.includes('pregnancy') || type.includes('women')) return Heart;
    if (type.includes('child') || type.includes('pediatric') || type.includes('baby')) return Baby;
    if (type.includes('chronic') || type.includes('pain')) return Shield;
    return Smile;
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="spinner mb-4"></div>
          <p className="text-gray-600">Loading testimonials...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="section-title text-4xl font-bold mb-4">
            Patient Testimonials
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Read what our patients say about their healing journey with 
            Dr. Bijay Laxmi's homeopathic treatment.
          </p>
        </div>

        {/* Statistics */}
        <div className="grid md:grid-cols-4 gap-6 mb-16">
          <div className="medical-card text-center">
            <div className="text-3xl font-bold text-emerald-600 mb-2">10,000+</div>
            <div className="text-gray-600">Happy Patients</div>
          </div>
          <div className="medical-card text-center">
            <div className="text-3xl font-bold text-emerald-600 mb-2">95%</div>
            <div className="text-gray-600">Success Rate</div>
          </div>
          <div className="medical-card text-center">
            <div className="text-3xl font-bold text-emerald-600 mb-2">22+</div>
            <div className="text-gray-600">Years Experience</div>
          </div>
          <div className="medical-card text-center">
            <div className="text-3xl font-bold text-emerald-600 mb-2">4.9★</div>
            <div className="text-gray-600">Average Rating</div>
          </div>
        </div>

        {/* Add Review Button */}
        <div className="text-center mb-12">
          <Button
            onClick={() => setShowForm(!showForm)}
            className="btn-primary"
          >
            {showForm ? 'Cancel' : 'Share Your Experience'}
          </Button>
        </div>

        {/* Review Form */}
        {showForm && (
          <div className="medical-card max-w-2xl mx-auto mb-16">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Share Your Experience</h2>
            
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <Label htmlFor="patient_name" className="form-label">Your Name *</Label>
                  <Input
                    id="patient_name"
                    name="patient_name"
                    type="text"
                    required
                    value={formData.patient_name}
                    onChange={handleInputChange}
                    className="form-input"
                    placeholder="Enter your name"
                  />
                </div>
                <div>
                  <Label htmlFor="treatment_type" className="form-label">Treatment Type *</Label>
                  <Input
                    id="treatment_type"
                    name="treatment_type"
                    type="text"
                    required
                    value={formData.treatment_type}
                    onChange={handleInputChange}
                    className="form-input"
                    placeholder="e.g., Women's Health, Child Care"
                  />
                </div>
              </div>

              <div>
                <Label htmlFor="rating" className="form-label">Rating *</Label>
                <select
                  id="rating"
                  name="rating"
                  required
                  value={formData.rating}
                  onChange={handleInputChange}
                  className="form-input"
                >
                  <option value={5}>5 Stars - Excellent</option>
                  <option value={4}>4 Stars - Very Good</option>
                  <option value={3}>3 Stars - Good</option>
                  <option value={2}>2 Stars - Fair</option>
                  <option value={1}>1 Star - Poor</option>
                </select>
              </div>

              <div>
                <Label htmlFor="review" className="form-label">Your Review *</Label>
                <Textarea
                  id="review"
                  name="review"
                  required
                  value={formData.review}
                  onChange={handleInputChange}
                  className="form-textarea"
                  placeholder="Share your experience with Dr. Bijay Laxmi's treatment..."
                  rows={5}
                />
              </div>

              <div className="text-center">
                <Button
                  type="submit"
                  disabled={isSubmitting}
                  className="btn-primary"
                >
                  {isSubmitting ? (
                    <>
                      <div className="spinner mr-2"></div>
                      Submitting...
                    </>
                  ) : (
                    'Submit Review'
                  )}
                </Button>
              </div>
            </form>
          </div>
        )}

        {/* Testimonials Grid */}
        <div className="grid lg:grid-cols-2 gap-8">
          {testimonials.map((testimonial) => {
            const TreatmentIcon = getIconForTreatment(testimonial.treatment_type);
            return (
              <div key={testimonial.id} className="medical-card relative">
                <div className="absolute top-6 right-6">
                  <Quote className="w-8 h-8 text-teal-200" />
                </div>
                
                <div className="flex items-start space-x-4 mb-6">
                  <div className="w-12 h-12 bg-gradient-to-br from-teal-500 to-emerald-600 rounded-xl flex items-center justify-center flex-shrink-0">
                    <TreatmentIcon className="w-6 h-6 text-white" />
                  </div>
                  <div className="flex-grow">
                    <h3 className="text-lg font-semibold text-gray-900">{testimonial.patient_name}</h3>
                    <div className="flex items-center space-x-2 mb-2">
                      <div className="flex space-x-1">
                        {renderStars(testimonial.rating)}
                      </div>
                      <span className="text-sm text-gray-500">
                        ({testimonial.rating}/5)
                      </span>
                    </div>
                    <div className="text-sm text-emerald-600 font-medium">
                      {testimonial.treatment_type}
                    </div>
                  </div>
                </div>

                <p className="text-gray-700 leading-relaxed mb-6 italic">
                  "{testimonial.review}"
                </p>

                <div className="flex items-center space-x-2 text-sm text-gray-500">
                  <Calendar className="w-4 h-4" />
                  <span>
                    {new Date(testimonial.created_at).toLocaleDateString('en-IN', {
                      year: 'numeric',
                      month: 'long',
                      day: 'numeric'
                    })}
                  </span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Call to Action */}
        <div className="mt-16 text-center">
          <div className="glass-card max-w-4xl mx-auto p-8">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Join Our Success Stories
            </h2>
            <p className="text-xl text-gray-600 mb-6">
              Experience the healing power of homeopathy with Dr. Bijay Laxmi. 
              Book your consultation today and start your journey to better health.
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

export default TestimonialsPage;