import React, { useState } from 'react';
import { Send, CheckCircle } from 'lucide-react';
import { GlassCard } from '../components/ui/GlassCard';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';

interface FormData {
  name: string;
  email: string;
  phone: string;
  company: string;
  country: string;
  jobTitle: string;
  jobDetails: string;
}

export const ContactPage: React.FC = () => {
  const [formData, setFormData] = useState<FormData>({
    name: '',
    email: '',
    phone: '',
    company: '',
    country: '',
    jobTitle: '',
    jobDetails: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [errors, setErrors] = useState<Partial<FormData>>({});

  const handleInputChange = (field: keyof FormData) => (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData(prev => ({ ...prev, [field]: e.target.value }));
    // Clear error when user starts typing
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: '' }));
    }
  };

  const validateForm = (): boolean => {
    const newErrors: Partial<FormData> = {};
    
    if (!formData.name.trim()) newErrors.name = 'Name is required';
    if (!formData.email.trim()) newErrors.email = 'Email is required';
    else if (!/\S+@\S+\.\S+/.test(formData.email)) newErrors.email = 'Invalid email format';
    if (!formData.phone.trim()) newErrors.phone = 'Phone is required';
    if (!formData.company.trim()) newErrors.company = 'Company is required';
    if (!formData.country.trim()) newErrors.country = 'Country is required';
    if (!formData.jobTitle.trim()) newErrors.jobTitle = 'Ai title is required';
    if (!formData.jobDetails.trim()) newErrors.jobDetails = 'Ai details are required';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) return;

    setIsSubmitting(true);
    
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        setIsSubmitted(true);
      } else {
        const errorData = await response.json();
        console.error('Submission error:', errorData);
        // Handle specific error cases
        if (response.status === 400 && errorData.errors) {
          // Handle validation errors from backend
          const backendErrors: Partial<FormData> = {};
          errorData.errors.forEach((error: any) => {
            if (error.param && error.msg) {
              backendErrors[error.param as keyof FormData] = error.msg;
            }
          });
          setErrors(backendErrors);
        } else {
          // Show generic error message
          alert('Failed to submit form. Please try again.');
        }
      }
    } catch (error) {
      console.error('Error submitting form:', error);
      alert('Network error. Please check your connection and try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isSubmitted) {
    return (
      <div className="pt-16 min-h-screen flex items-center justify-center px-4">
        <div className="max-w-2xl mx-auto text-center">
          <GlassCard className="p-12">
            <CheckCircle className="w-16 h-16 text-gold mx-auto mb-6" />
            <h2 className="text-3xl font-bold text-white mb-4">Request Submitted Successfully!</h2>
            <p className="text-white-glass text-lg mb-6">
              Thank you for your submission. Our AI is already working to find the perfect Ai Solution for you.
            </p>
            <p className="text-white-glass">
              You'll receive an email with your personalized Ai Solution within the next few hours.
            </p>
          </GlassCard>
        </div>
      </div>
    );
  }

  return (
    <div className="pt-16 min-h-screen py-12 px-4">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Start Your <span className="text-gold">Ai Solution</span>
          </h1>
          <p className="text-xl text-white-glass max-w-2xl mx-auto">
            Tell us about your ideal role, and our AI will continuously search for opportunities that match your preferences.
          </p>
        </div>

        <GlassCard className="p-8 md:p-12">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              <Input
                label="Full Name"
                value={formData.name}
                onChange={handleInputChange('name')}
                placeholder="John Doe"
                required
                error={errors.name}
              />
              <Input
                label="Email Address"
                type="email"
                value={formData.email}
                onChange={handleInputChange('email')}
                placeholder="john@example.com"
                required
                error={errors.email}
              />
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <Input
                label="Phone Number"
                type="tel"
                value={formData.phone}
                onChange={handleInputChange('phone')}
                placeholder="+1 (555) 123-4567"
                required
                error={errors.phone}
              />
              <Input
                label="Company Name"
                value={formData.company}
                onChange={handleInputChange('company')}
                placeholder="Current or Previous Company"
                required
                error={errors.company}
              />
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <Input
                label="Country"
                value={formData.country}
                onChange={handleInputChange('country')}
                placeholder="United States"
                required
                error={errors.country}
              />
              <Input
                label="Desired Job Title"
                value={formData.jobTitle}
                onChange={handleInputChange('jobTitle')}
                placeholder="Senior Software Engineer"
                required
                error={errors.jobTitle}
              />
            </div>

            <Input
              label="AI Details & Preferences"
              multiline
              rows={6}
              value={formData.jobDetails}
              onChange={handleInputChange('jobDetails')}
              placeholder="Describe your ideal role, required skills, experience level, preferred locations, salary expectations, and any other important preferences..."
              required
              error={errors.jobDetails}
            />

            <div className="flex justify-center pt-4">
              <Button
                type="submit"
                variant="primary"
                size="lg"
                icon={Send}
                disabled={isSubmitting}
                className="w-full md:w-auto"
              >
                {isSubmitting ? 'Processing...' : 'Start My Job Hunt'}
              </Button>
            </div>
          </form>
        </GlassCard>

        <div className="mt-12">
          <GlassCard className="p-6">
            <h3 className="text-xl font-semibold text-gold mb-4">What happens next?</h3>
            <div className="space-y-3 text-white-glass">
              <p>1. Our AI analyzes your preferences and creates a personalized search profile</p>
              <p>2. We continuously scan job boards and company websites for matching opportunities</p>
              <p>3. You receive curated job matches via email with detailed summaries and application links</p>
              <p>4. Our system learns from your feedback to improve future recommendations</p>
            </div>
          </GlassCard>
        </div>
      </div>
    </div>
  );
};