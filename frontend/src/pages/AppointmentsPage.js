import React, { useState } from 'react';
import { Calendar, Clock, User, Phone, Mail, MessageSquare, Video, Users } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { Textarea } from '../components/ui/textarea';
import { toast } from 'sonner';
import axios from 'axios';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const AppointmentsPage = () => {
  const [formData, setFormData] = useState({
    patient_name: '',
    phone: '',
    email: '',
    consultation_type: '',
    appointment_date: '',
    appointment_time: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const consultationTypes = [
    {
      type: 'in_person',
      title: 'In-Person Consultation',
      price: '₹1,000',
      duration: '60 minutes',
      icon: User,
      description: 'Visit our clinic for comprehensive examination and personalized treatment.',
      features: ['Complete physical examination', 'Detailed case history', 'Immediate remedy guidance']
    },
    {
      type: 'video',
      title: 'Video Consultation',
      price: '₹1,000',
      duration: '60 minutes',
      icon: Video,
      description: 'Convenient online consultation from the comfort of your home.',
      features: ['HD video call', 'Digital prescription', 'Medicine home delivery available']
    },
    {
      type: 'phone',
      title: 'Phone Consultation',
      price: '₹1,000',
      duration: '60 minutes',
      icon: Phone,
      description: 'Quick phone consultation for follow-ups and urgent queries.',
      features: ['Voice consultation', 'Remedy adjustments', 'Emergency support available']
    }
  ];

  const timeSlots = [
    '09:00', '09:30', '10:00', '10:30', '11:00', '11:30',
    '12:00', '12:30', '14:00', '14:30', '15:00', '15:30',
    '16:00', '16:30', '17:00', '17:30', '18:00', '18:30'
  ];

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleConsultationTypeSelect = (type) => {
    setFormData(prev => ({
      ...prev,
      consultation_type: type
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!formData.consultation_type) {
      toast.error('Please select a consultation type');
      return;
    }

    if (!formData.appointment_date || !formData.appointment_time) {
      toast.error('Please select appointment date and time');
      return;
    }

    setIsSubmitting(true);

    try {
      const response = await axios.post(`${API}/appointments`, formData);
      
      toast.success('Appointment booked successfully! You will receive a confirmation shortly.');
      
      // Reset form
      setFormData({
        patient_name: '',
        phone: '',
        email: '',
        consultation_type: '',
        appointment_date: '',
        appointment_time: '',
        message: ''
      });
    } catch (error) {
      console.error('Error booking appointment:', error);
      toast.error('Failed to book appointment. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  // Get tomorrow's date as minimum date
  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  const minDate = tomorrow.toISOString().split('T')[0];

  return (
    <div className="min-h-screen py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="section-title text-4xl font-bold mb-4">
            Book Your Appointment
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Schedule your consultation with Dr. Bijay Laxmi. Choose from in-person, 
            video, or phone consultation options.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-8">
          {/* Consultation Type Selection */}
          <div className="space-y-6">
            <h2 className="text-2xl font-semibold text-gray-900">Choose Consultation Type</h2>
            <div className="grid md:grid-cols-3 gap-6">
              {consultationTypes.map((consultation) => (
                <div
                  key={consultation.type}
                  className={`consultation-card ${
                    formData.consultation_type === consultation.type ? 'selected' : ''
                  }`}
                  onClick={() => handleConsultationTypeSelect(consultation.type)}
                >
                  <div className="flex items-center justify-between mb-4">
                    <consultation.icon className="w-8 h-8 text-teal-600" />
                    <div className="text-right">
                      <div className="text-2xl font-bold text-emerald-600">{consultation.price}</div>
                      <div className="text-sm text-gray-500">{consultation.duration}</div>
                    </div>
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">{consultation.title}</h3>
                  <p className="text-gray-600 mb-4">{consultation.description}</p>
                  <ul className="space-y-2">
                    {consultation.features.map((feature, index) => (
                      <li key={index} className="flex items-center space-x-2 text-sm text-gray-700">
                        <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full"></div>
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          {/* Patient Information */}
          <div className="medical-card">
            <h2 className="text-2xl font-semibold text-gray-900 mb-6">Patient Information</h2>
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <Label htmlFor="patient_name" className="form-label">
                  Full Name *
                </Label>
                <Input
                  id="patient_name"
                  name="patient_name"
                  type="text"
                  required
                  value={formData.patient_name}
                  onChange={handleInputChange}
                  className="form-input"
                  placeholder="Enter your full name"
                />
              </div>
              <div>
                <Label htmlFor="phone" className="form-label">
                  Phone Number *
                </Label>
                <Input
                  id="phone"
                  name="phone"
                  type="tel"
                  required
                  value={formData.phone}
                  onChange={handleInputChange}
                  className="form-input"
                  placeholder="+91-9876543210"
                />
              </div>
              <div className="md:col-span-2">
                <Label htmlFor="email" className="form-label">
                  Email Address *
                </Label>
                <Input
                  id="email"
                  name="email"
                  type="email"
                  required
                  value={formData.email}
                  onChange={handleInputChange}
                  className="form-input"
                  placeholder="your.email@example.com"
                />
              </div>
            </div>
          </div>

          {/* Date and Time Selection */}
          <div className="medical-card">
            <h2 className="text-2xl font-semibold text-gray-900 mb-6">Select Date & Time</h2>
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <Label htmlFor="appointment_date" className="form-label">
                  Preferred Date *
                </Label>
                <Input
                  id="appointment_date"
                  name="appointment_date"
                  type="date"
                  required
                  min={minDate}
                  value={formData.appointment_date}
                  onChange={handleInputChange}
                  className="form-input"
                />
              </div>
              <div>
                <Label htmlFor="appointment_time" className="form-label">
                  Preferred Time *
                </Label>
                <select
                  id="appointment_time"
                  name="appointment_time"
                  required
                  value={formData.appointment_time}
                  onChange={handleInputChange}
                  className="form-input"
                >
                  <option value="">Select time slot</option>
                  {timeSlots.map((time) => (
                    <option key={time} value={time}>
                      {time}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          {/* Additional Message */}
          <div className="medical-card">
            <h2 className="text-2xl font-semibold text-gray-900 mb-6">Additional Information</h2>
            <div>
              <Label htmlFor="message" className="form-label">
                Brief description of your health concern (Optional)
              </Label>
              <Textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleInputChange}
                className="form-textarea"
                placeholder="Please describe your symptoms or health concerns..."
                rows={4}
              />
            </div>
          </div>

          {/* Submit Button */}
          <div className="text-center">
            <Button
              type="submit"
              disabled={isSubmitting}
              className="btn-primary px-12 py-4 text-lg"
            >
              {isSubmitting ? (
                <>
                  <div className="spinner mr-2"></div>
                  Booking Appointment...
                </>
              ) : (
                <>
                  <Calendar className="w-5 h-5 mr-2" />
                  Book Appointment
                </>
              )}
            </Button>
          </div>
        </form>

        {/* Important Notes */}
        <div className="mt-12 medical-card">
          <h3 className="text-xl font-semibold text-gray-900 mb-4">Important Notes</h3>
          <ul className="space-y-2 text-gray-700">
            <li className="flex items-start space-x-3">
              <Clock className="w-5 h-5 text-teal-600 mt-0.5 flex-shrink-0" />
              <span>Please arrive 10 minutes early for in-person consultations</span>
            </li>
            <li className="flex items-start space-x-3">
              <MessageSquare className="w-5 h-5 text-teal-600 mt-0.5 flex-shrink-0" />
              <span>You will receive SMS and email confirmation once your appointment is confirmed</span>
            </li>
            <li className="flex items-start space-x-3">
              <Phone className="w-5 h-5 text-teal-600 mt-0.5 flex-shrink-0" />
              <span>For urgent queries, call us directly at +91-9876543210</span>
            </li>
            <li className="flex items-start space-x-3">
              <Users className="w-5 h-5 text-teal-600 mt-0.5 flex-shrink-0" />
              <span>Bring previous medical reports and current medications list</span>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default AppointmentsPage;