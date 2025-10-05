import React, { useState, useEffect } from 'react';
import { Star, Quote, Send, CheckCircle } from 'lucide-react';
import { GlassCard } from '../components/ui/GlassCard';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';

interface Testimonial {
  _id: string;
  name: string;
  position: string;
  company: string;
  rating: number;
  content: string;
  createdAt: string;
}

interface TestimonialFormData {
  name: string;
  company: string;
  position: string;
  rating: number;
  feedback: string;
}

export const TestimonialsPage: React.FC = () => {
  const [testimonials, setTestimonials] = useState<Testimonial[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState<TestimonialFormData>({
    name: '',
    company: '',
    position: '',
    rating: 5,
    feedback: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [errors, setErrors] = useState<Partial<TestimonialFormData>>({});

  useEffect(() => {
    fetchTestimonials();
  }, []);

  const fetchTestimonials = async () => {
    try {
      const response = await fetch('/api/testimonials');
      if (response.ok) {
        const data = await response.json();
        setTestimonials(data);
      } else {
        console.error('Failed to fetch testimonials');
      }
    } catch (error) {
      console.error('Error fetching testimonials:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (field: keyof TestimonialFormData) => (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setFormData(prev => ({ ...prev, [field]: e.target.value }));
    // Clear error when user starts typing
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: '' }));
    }
  };

  const handleRatingChange = (rating: number) => {
    setFormData(prev => ({ ...prev, rating }));
    if (errors.rating) {
      setErrors(prev => ({ ...prev, rating: undefined }));
    }
  };

  const validateForm = (): boolean => {
    const newErrors: Partial<TestimonialFormData> = {};
    
    if (!formData.name.trim()) newErrors.name = 'Name is required';
    if (!formData.feedback.trim()) newErrors.feedback = 'Feedback is required';
    else if (formData.feedback.length < 10) newErrors.feedback = 'Feedback must be at least 10 characters';
    else if (formData.feedback.length > 500) newErrors.feedback = 'Feedback must be less than 500 characters';
    if (formData.rating < 1) newErrors.rating = 'Rating is required' as any;

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) return;

    setIsSubmitting(true);
    
    try {
      const response = await fetch('/api/testimonials', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name: formData.name,
          company: formData.company,
          position: formData.position,
          rating: formData.rating,
          content: formData.feedback
        }),
      });

      if (response.ok) {
        setIsSubmitted(true);
        // Reset form
        setFormData({
          name: '',
          company: '',
          position: '',
          rating: 5,
          feedback: ''
        });
        // Refresh testimonials
        fetchTestimonials();
      } else {
        const errorData = await response.json();
        console.error('Submission error:', errorData);
        alert('Failed to submit testimonial. Please try again.');
      }
    } catch (error) {
      console.error('Error submitting testimonial:', error);
      alert('Network error. Please check your connection and try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, i) => (
      <Star
        key={i}
        className={`w-5 h-5 ${
          i < rating ? 'text-gold fill-current' : 'text-gray-600'
        }`}
      />
    ));
  };

  const renderRatingSelector = () => {
    return (
      <div className="flex space-x-1">
        {[1, 2, 3, 4, 5].map((star) => (
          <Star
            key={star}
            className={`w-8 h-8 cursor-pointer ${
              star <= formData.rating ? 'text-gold fill-current' : 'text-gray-600'
            }`}
            onClick={() => handleRatingChange(star)}
          />
        ))}
      </div>
    );
  };

  if (loading) {
    return (
      <div className="pt-16 min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-gold border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-white-glass">Loading testimonials...</p>
        </div>
      </div>
    );
  }

  if (isSubmitted) {
    return (
      <div className="pt-16 min-h-screen flex items-center justify-center px-4">
        <div className="max-w-2xl mx-auto text-center">
          <GlassCard className="p-12">
            <CheckCircle className="w-16 h-16 text-gold mx-auto mb-6" />
            <h2 className="text-3xl font-bold text-white mb-4">Thank You for Your Feedback!</h2>
            <p className="text-white-glass text-lg mb-6">
              Your testimonial has been submitted successfully. It will be reviewed and published shortly.
            </p>
            <Button onClick={() => setIsSubmitted(false)} variant="primary">
              Back to Testimonials
            </Button>
          </GlassCard>
        </div>
      </div>
    );
  }

  return (
    <div className="pt-16 min-h-screen py-12 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Client <span className="text-gold">Testimonials</span>
          </h1>
          <p className="text-xl text-white-glass max-w-3xl mx-auto">
            Hear from professionals who have transformed their careers with our automated job hunting platform.
            Their success stories speak to the power of AI-driven job matching.
          </p>
        </div>

        {!showForm ? (
          <div className="mb-8 text-center">
            <Button onClick={() => setShowForm(true)} variant="primary" size="lg">
              Share Your Experience
            </Button>
          </div>
        ) : (
          <GlassCard className="p-8 mb-12">
            <h2 className="text-2xl font-bold text-white mb-6">Share Your Testimonial</h2>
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
                  label="Position (Optional)"
                  value={formData.position}
                  onChange={handleInputChange('position')}
                  placeholder="Software Engineer"
                />
              </div>

              <Input
                label="Company (Optional)"
                value={formData.company}
                onChange={handleInputChange('company')}
                placeholder="Your Company"
              />

              <div>
                <label className="block text-white-glass text-sm font-medium mb-2">
                  Rating
                </label>
                <div className="flex items-center space-x-4">
                  {renderRatingSelector()}
                  <span className="text-white-glass ml-2">{formData.rating} Star{formData.rating !== 1 ? 's' : ''}</span>
                </div>
                {errors.rating && <p className="text-red-500 text-sm mt-1">{errors.rating}</p>}
              </div>

              <Input
                label="Your Feedback"
                multiline
                rows={5}
                value={formData.feedback}
                onChange={handleInputChange('feedback')}
                placeholder="Tell us about your experience with our service..."
                required
                error={errors.feedback}
              />

              <div className="flex space-x-4">
                <Button
                  type="submit"
                  variant="primary"
                  icon={Send}
                  disabled={isSubmitting}
                >
                  {isSubmitting ? 'Submitting...' : 'Submit Testimonial'}
                </Button>
                <Button
                  type="button"
                  variant="secondary"
                  onClick={() => setShowForm(false)}
                >
                  Cancel
                </Button>
              </div>
            </form>
          </GlassCard>
        )}

        <div className="grid lg:grid-cols-2 gap-8">
          {testimonials.length > 0 ? (
            testimonials.map((testimonial) => (
              <GlassCard key={testimonial._id} className="p-6" hover>
                <div className="flex items-start justify-between mb-4">
                  <Quote className="w-8 h-8 text-gold opacity-50" />
                  <div className="flex space-x-1">
                    {renderStars(testimonial.rating)}
                  </div>
                </div>
                
                <p className="text-white-glass text-lg leading-relaxed mb-6">
                  "{testimonial.content}"
                </p>
                
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="text-white font-semibold">{testimonial.name}</h4>
                    {testimonial.company && (
                      <p className="text-gold text-sm">{testimonial.company}</p>
                    )}
                    {testimonial.position && (
                      <p className="text-white-glass text-sm">{testimonial.position}</p>
                    )}
                  </div>
                  <p className="text-white-glass text-sm">
                    {new Date(testimonial.createdAt).toLocaleDateString()}
                  </p>
                </div>
              </GlassCard>
            ))
          ) : (
            <div className="col-span-2 text-center py-12">
              <p className="text-white-glass text-lg mb-4">No approved testimonials yet.</p>
              <p className="text-white-glass">Submitted testimonials are pending approval and will appear here once approved.</p>
            </div>
          )}
        </div>

        <div className="mt-16">
          <GlassCard className="p-12">
            <div className="text-center">
              <h2 className="text-3xl font-bold text-white mb-6">
                Join Our Success Stories
              </h2>
              <div className="grid md:grid-cols-3 gap-8 mb-8">
                <div>
                  <div className="text-4xl font-bold text-gold mb-2">95%</div>
                  <div className="text-white-glass">Client Satisfaction</div>
                </div>
                <div>
                  <div className="text-4xl font-bold text-gold mb-2">2.5k+</div>
                  <div className="text-white-glass">Successful Placements</div>
                </div>
                <div>
                  <div className="text-4xl font-bold text-gold mb-2">72h</div>
                  <div className="text-white-glass">Average Response Time</div>
                </div>
              </div>
              <p className="text-white-glass text-lg">
                Ready to write your own success story? Start your automated job hunt today.
              </p>
            </div>
          </GlassCard>
        </div>
      </div>
    </div>
  );
};