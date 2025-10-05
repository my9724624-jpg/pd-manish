import React, { useState, useEffect } from 'react';
import { ArrowRight, Zap, Target, Mail, Users, MessageCircle, Star } from 'lucide-react';
import { Link } from 'react-router-dom';
import { GlassCard } from '../components/ui/GlassCard';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';

interface Feedback {
  _id: string;
  name: string;
  subject: string;
  message: string;
  createdAt: string;
}

export const HomePage: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [recentFeedback, setRecentFeedback] = useState<Feedback[]>([]);

  useEffect(() => {
    // Fetch recent feedback when component mounts
    fetchRecentFeedback();
  }, []);

  const fetchRecentFeedback = async () => {
    try {
      const response = await fetch('/api/feedback/');
      if (response.ok) {
        const data = await response.json();
        // Get only the 3 most recent feedback items
        const recent = data.slice(0, 3);
        setRecentFeedback(recent);
      }
    } catch (error) {
      console.error('Error fetching feedback:', error);
    }
  };

  const handleInputChange = (field: string) => (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData(prev => ({ ...prev, [field]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Client-side validation
    if (formData.name.length < 2 || formData.name.length > 100) {
      alert('Name must be between 2 and 100 characters');
      setIsSubmitting(false);
      return;
    }
    
    if (!formData.email.includes('@')) {
      alert('Please enter a valid email address');
      setIsSubmitting(false);
      return;
    }
    
    if (formData.subject.length < 2 || formData.subject.length > 100) {
      alert('Subject must be between 2 and 100 characters');
      setIsSubmitting(false);
      return;
    }
    
    if (formData.message.length < 10 || formData.message.length > 2000) {
      alert('Message must be between 10 and 2000 characters');
      setIsSubmitting(false);
      return;
    }
    
    console.log('Submitting feedback data:', formData);
    
    try {
      const response = await fetch('/api/feedback/', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      console.log('Response status:', response.status);
      
      if (response.ok) {
        setIsSubmitted(true);
        // Refresh recent feedback after successful submission
        fetchRecentFeedback();
        
        // Reset form after successful submission
        setFormData({
          name: '',
          email: '',
          subject: '',
          message: ''
        });
      } else {
        const errorData = await response.json();
        console.error('Submission error:', errorData);
        alert('Failed to submit feedback. Please check the form and try again.');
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
      <div className="pt-16">
        {/* Hero Section */}
        <section className="min-h-screen flex items-center justify-center px-4">
          <div className="max-w-4xl mx-auto text-center space-y-8">
            <div className="animate-fade-in">
              <h1 className="text-5xl md:text-7xl font-bold mb-6">
                <span className="text-white">Automated</span>{' '}
                <span className="text-gold animate-glow">Ai Solution</span>
                <br />
                <span className="text-white">Made Simple</span>
              </h1>
              <p className="text-xl md:text-2xl text-white-glass mb-8 max-w-3xl mx-auto leading-relaxed">
                Let AI find your perfect Ai Solution. Submit your preferences once, and we'll continuously search and deliver personalized opportunities directly to your inbox.
              </p>
            </div>
            
            <div className="animate-slide-up flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/contact">
                <Button variant="primary" size="lg" icon={ArrowRight}>
                  Start Your Ai Solution
                </Button>
              </Link>
              <Link to="/services">
                <Button variant="secondary" size="lg">
                  Learn More
                </Button>
              </Link>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className="py-20 px-4">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
                Why Choose <span className="text-gold">Ai Solution</span>?
              </h2>
              <p className="text-xl text-white-glass max-w-2xl mx-auto">
                Our AI-powered platform revolutionizes the Ai Solution search experience with cutting-edge automation and personalized matching.
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              <GlassCard className="p-8 text-center" hover>
                <div className="w-16 h-16 bg-gradient-gold rounded-full flex items-center justify-center mx-auto mb-6">
                  <Zap className="w-8 h-8 text-dark" />
                </div>
                <h3 className="text-2xl font-bold text-white mb-4">Lightning Fast</h3>
                <p className="text-white-glass">
                  Our AI scans thousands of Ai Solution in seconds, delivering matches faster than traditional job boards.
                </p>
              </GlassCard>

              <GlassCard className="p-8 text-center" hover>
                <div className="w-16 h-16 bg-gradient-gold rounded-full flex items-center justify-center mx-auto mb-6">
                  <Target className="w-8 h-8 text-dark" />
                </div>
                <h3 className="text-2xl font-bold text-white mb-4">Precision Matching</h3>
                <p className="text-white-glass">
                  Advanced algorithms analyze your skills, experience, and preferences to find the most relevant opportunities.
                </p>
              </GlassCard>

              <GlassCard className="p-8 text-center" hover>
                <div className="w-16 h-16 bg-gradient-gold rounded-full flex items-center justify-center mx-auto mb-6">
                  <Mail className="w-8 h-8 text-dark" />
                </div>
                <h3 className="text-2xl font-bold text-white mb-4">Email Delivery</h3>
                <p className="text-white-glass">
                  Receive curated Ai Solution directly in your inbox with detailed summaries and application links.
                </p>
              </GlassCard>
            </div>
          </div>
        </section>

        {/* Stats Section */}
        <section className="py-20 px-4">
          <div className="max-w-4xl mx-auto">
            <GlassCard className="p-12">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
                <div>
                  <div className="text-4xl md:text-5xl font-bold text-gold mb-2">10K+</div>
                  <div className="text-white-glass">Ai Solution</div>
                </div>
                <div>
                  <div className="text-4xl md:text-5xl font-bold text-gold mb-2">95%</div>
                  <div className="text-white-glass">Client Satisfaction</div>
                </div>
                <div>
                  <div className="text-4xl md:text-5xl font-bold text-gold mb-2">24/7</div>
                  <div className="text-white-glass">Continuous Search</div>
                </div>
              </div>
            </GlassCard>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 px-4">
          <div className="max-w-4xl mx-auto text-center">
            <GlassCard className="p-12">
              <Users className="w-16 h-16 text-gold mx-auto mb-6" />
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
                Ready to Transform Your Ai Solution Search?
              </h2>
              <p className="text-xl text-white-glass mb-8">
                Join thousands of professionals who have found their dream Ai Solution with our automated platform.
              </p>
              <Link to="/contact">
                <Button variant="primary" size="lg" icon={ArrowRight}>
                  Get Started Today
                </Button>
              </Link>
            </GlassCard>
          </div>
        </section>

        {/* Feedback Form Section */}
        <section className="py-20 px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
                We Value Your <span className="text-gold">Feedback</span>
              </h2>
              <p className="text-xl text-white-glass max-w-2xl mx-auto">
                Help us improve our AI solution by sharing your thoughts and suggestions.
              </p>
            </div>

            <GlassCard className="p-8 md:p-12">
              <div className="text-center py-8">
                <div className="w-16 h-16 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-6">
                  <MessageCircle className="w-8 h-8 text-white" />
                </div>
                <div className="text-green-500 text-2xl font-bold mb-4">Thank You!</div>
                <p className="text-white-glass mb-6 text-lg">
                  Your feedback has been submitted successfully. We appreciate you taking the time to help us improve.
                </p>
                <Button variant="primary" onClick={() => setIsSubmitted(false)}>
                  Submit Another Feedback
                </Button>
              </div>
            </GlassCard>
          </div>
        </section>
      </div>
    );
  }

  return (
    <div className="pt-16">
      {/* Hero Section */}
      <section className="min-h-screen flex items-center justify-center px-4">
        <div className="max-w-4xl mx-auto text-center space-y-8">
          <div className="animate-fade-in">
            <h1 className="text-5xl md:text-7xl font-bold mb-6">
              <span className="text-white">Automated</span>{' '}
              <span className="text-gold animate-glow">Ai Solution</span>
              <br />
              <span className="text-white">Made Simple</span>
            </h1>
            <p className="text-xl md:text-2xl text-white-glass mb-8 max-w-3xl mx-auto leading-relaxed">
              Let AI find your perfect Ai Solution. Submit your preferences once, and we'll continuously search and deliver personalized opportunities directly to your inbox.
            </p>
          </div>
          
          <div className="animate-slide-up flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/contact">
              <Button variant="primary" size="lg" icon={ArrowRight}>
                Start Your Ai Solution
              </Button>
            </Link>
            <Link to="/services">
              <Button variant="secondary" size="lg">
                Learn More
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
              Why Choose <span className="text-gold">Ai Solution</span>?
            </h2>
            <p className="text-xl text-white-glass max-w-2xl mx-auto">
              Our AI-powered platform revolutionizes the Ai Solution search experience with cutting-edge automation and personalized matching.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <GlassCard className="p-8 text-center" hover>
              <div className="w-16 h-16 bg-gradient-gold rounded-full flex items-center justify-center mx-auto mb-6">
                <Zap className="w-8 h-8 text-dark" />
              </div>
              <h3 className="text-2xl font-bold text-white mb-4">Lightning Fast</h3>
              <p className="text-white-glass">
                Our AI scans thousands of Ai Solution in seconds, delivering matches faster than traditional job boards.
              </p>
            </GlassCard>

            <GlassCard className="p-8 text-center" hover>
              <div className="w-16 h-16 bg-gradient-gold rounded-full flex items-center justify-center mx-auto mb-6">
                <Target className="w-8 h-8 text-dark" />
              </div>
              <h3 className="text-2xl font-bold text-white mb-4">Precision Matching</h3>
              <p className="text-white-glass">
                Advanced algorithms analyze your skills, experience, and preferences to find the most relevant opportunities.
              </p>
            </GlassCard>

            <GlassCard className="p-8 text-center" hover>
              <div className="w-16 h-16 bg-gradient-gold rounded-full flex items-center justify-center mx-auto mb-6">
                <Mail className="w-8 h-8 text-dark" />
              </div>
              <h3 className="text-2xl font-bold text-white mb-4">Email Delivery</h3>
              <p className="text-white-glass">
                Receive curated Ai Solution directly in your inbox with detailed summaries and application links.
              </p>
            </GlassCard>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 px-4">
        <div className="max-w-4xl mx-auto">
          <GlassCard className="p-12">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
              <div>
                <div className="text-4xl md:text-5xl font-bold text-gold mb-2">10K+</div>
                <div className="text-white-glass">Ai Solution</div>
              </div>
              <div>
                <div className="text-4xl md:text-5xl font-bold text-gold mb-2">95%</div>
                <div className="text-white-glass">Client Satisfaction</div>
              </div>
              <div>
                <div className="text-4xl md:text-5xl font-bold text-gold mb-2">24/7</div>
                <div className="text-white-glass">Continuous Search</div>
              </div>
            </div>
          </GlassCard>
        </div>
      </section>

      {/* Recent Feedback Section */}
      {recentFeedback.length > 0 && (
        <section className="py-20 px-4">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
                What Our <span className="text-gold">Users Say</span>
              </h2>
              <p className="text-xl text-white-glass max-w-2xl mx-auto">
                See what others are saying about our AI-powered job hunting solution
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-6">
              {recentFeedback.map((feedback) => (
                <GlassCard key={feedback._id} className="p-6" hover>
                  <div className="flex items-center mb-4">
                    <div className="flex text-gold">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="w-5 h-5 fill-current" />
                      ))}
                    </div>
                  </div>
                  <h3 className="text-xl font-bold text-white mb-3">{feedback.subject}</h3>
                  <p className="text-white-glass mb-4 line-clamp-3">{feedback.message}</p>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-white-glass">{feedback.name}</span>
                    <span className="text-xs text-white-glass">
                      {new Date(feedback.createdAt).toLocaleDateString()}
                    </span>
                  </div>
                </GlassCard>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* CTA Section */}
      <section className="py-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <GlassCard className="p-12">
            <Users className="w-16 h-16 text-gold mx-auto mb-6" />
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
              Ready to Transform Your Ai Solution Search?
            </h2>
            <p className="text-xl text-white-glass mb-8">
              Join thousands of professionals who have found their dream Ai Solution with our automated platform.
            </p>
            <Link to="/contact">
              <Button variant="primary" size="lg" icon={ArrowRight}>
                Get Started Today
              </Button>
            </Link>
          </GlassCard>
        </div>
      </section>

      {/* Feedback Form Section */}
      <section className="py-20 px-4 bg-gradient-to-b from-transparent to-glass-2" id="feedback">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              We Value Your <span className="text-gold">Feedback</span>
            </h2>
            <p className="text-xl text-white-glass max-w-2xl mx-auto">
              Help us improve our AI solution by sharing your thoughts and suggestions.
            </p>
          </div>

          <GlassCard className="p-8 md:p-12">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <Input
                  label="Name"
                  placeholder="Your name"
                  value={formData.name}
                  onChange={handleInputChange('name')}
                  required
                />
                <Input
                  label="Email"
                  type="email"
                  placeholder="your.email@example.com"
                  value={formData.email}
                  onChange={handleInputChange('email')}
                  required
                />
              </div>

              <Input
                label="Subject"
                placeholder="What is your feedback about?"
                value={formData.subject}
                onChange={handleInputChange('subject')}
                required
              />

              <Input
                label="Your Feedback"
                multiline
                rows={5}
                placeholder="Please share your thoughts, suggestions, or any issues you've experienced..."
                value={formData.message}
                onChange={handleInputChange('message')}
                required
              />

              <div className="flex justify-center pt-4">
                <Button 
                  variant="primary" 
                  size="lg" 
                  type="submit"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? 'Submitting...' : 'Submit Feedback'}
                </Button>
              </div>
            </form>
          </GlassCard>
        </div>
      </section>
    </div>
  );
};