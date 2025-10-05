import React, { useState, useEffect } from 'react';
import { Send, CheckCircle } from 'lucide-react';
import { GlassCard } from '../components/ui/GlassCard';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';

interface FormData {
  name: string;
  email: string;
  subject: string;
  message: string;
}

interface Feedback {
  _id: string;
  name: string;
  subject: string;
  message: string;
  createdAt: string;
}

export const FeedbackPage: React.FC = () => {
  const [formData, setFormData] = useState<FormData>({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [errors, setErrors] = useState<Partial<FormData>>({});
  const [feedbackList, setFeedbackList] = useState<Feedback[]>([]);

  useEffect(() => {
    fetchFeedback();
  }, []);

  const fetchFeedback = async () => {
    try {
      const response = await fetch('/api/feedback');
      if (response.ok) {
        const data = await response.json();
        setFeedbackList(data);
      }
    } catch (error) {
      console.error('Error fetching feedback:', error);
    }
  };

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
    if (!formData.subject.trim()) newErrors.subject = 'Subject is required';
    if (!formData.message.trim()) newErrors.message = 'Message is required';
    else if (formData.message.length < 10) newErrors.message = 'Message must be at least 10 characters';
    else if (formData.message.length > 2000) newErrors.message = 'Message must be less than 2000 characters';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) return;

    setIsSubmitting(true);
    
    try {
      const response = await fetch('/api/feedback', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        setIsSubmitted(true);
        // Reset form
        setFormData({
          name: '',
          email: '',
          subject: '',
          message: '',
        });
        // Refresh feedback list
        fetchFeedback();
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
          alert('Failed to submit feedback. Please try again.');
        }
      }
    } catch (error) {
      console.error('Error submitting feedback:', error);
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
            <h2 className="text-3xl font-bold text-white mb-4">Thank You for Your Feedback!</h2>
            <p className="text-white-glass text-lg mb-6">
              We appreciate you taking the time to share your thoughts with us.
            </p>
            <p className="text-white-glass">
              Your feedback helps us improve our services and better serve our community.
            </p>
            <Button 
              onClick={() => setIsSubmitted(false)} 
              variant="primary" 
              className="mt-8"
            >
              Submit Another Feedback
            </Button>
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
            Share Your <span className="text-gold">Feedback</span>
          </h1>
          <p className="text-xl text-white-glass max-w-2xl mx-auto">
            We value your opinion and would love to hear your thoughts, suggestions, or concerns.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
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

                <Input
                  label="Subject"
                  value={formData.subject}
                  onChange={handleInputChange('subject')}
                  placeholder="Brief summary of your feedback"
                  required
                  error={errors.subject}
                />

                <Input
                  label="Your Message"
                  multiline
                  rows={8}
                  value={formData.message}
                  onChange={handleInputChange('message')}
                  placeholder="Please share your detailed feedback, suggestions, or concerns..."
                  required
                  error={errors.message}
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
                    {isSubmitting ? 'Submitting...' : 'Submit Feedback'}
                  </Button>
                </div>
              </form>
            </GlassCard>

            <div className="mt-8">
              <GlassCard className="p-6">
                <h3 className="text-xl font-semibold text-gold mb-4">Why Your Feedback Matters</h3>
                <div className="space-y-3 text-white-glass">
                  <p>• Help us identify areas for improvement in our services</p>
                  <p>• Share ideas for new features or enhancements</p>
                  <p>• Report any issues or bugs you've encountered</p>
                  <p>• Let us know what you love about our platform</p>
                  <p>• Suggest ways we can better serve your needs</p>
                </div>
              </GlassCard>
            </div>
          </div>

          <div className="lg:col-span-1">
            <GlassCard className="p-6">
              <h2 className="text-2xl font-bold text-white mb-6">Recent Feedback</h2>
              {feedbackList.length === 0 ? (
                <p className="text-white-glass">No feedback yet. Be the first to share your thoughts!</p>
              ) : (
                <div className="space-y-6">
                  {feedbackList.map((feedback) => (
                    <div key={feedback._id} className="border-b border-glass-2 pb-4 last:border-0 last:pb-0">
                      <h3 className="font-semibold text-white">{feedback.subject}</h3>
                      <p className="text-white-glass text-sm mt-1">by {feedback.name}</p>
                      <p className="text-white-glass mt-2 line-clamp-3">{feedback.message}</p>
                      <p className="text-xs text-white-glass mt-2">
                        {new Date(feedback.createdAt).toLocaleDateString()}
                      </p>
                    </div>
                  ))}
                </div>
              )}
            </GlassCard>
          </div>
        </div>
      </div>
    </div>
  );
};