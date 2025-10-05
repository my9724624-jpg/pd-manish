import React, { useState, useEffect } from 'react';
import { GlassCard } from '../components/ui/GlassCard';
import { Bot, Zap, Users, BarChart3, Mail, Globe, Clock, Shield } from 'lucide-react';
import { Button } from '../components/ui/Button';

// Map icon names to actual components
const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  'Bot': Bot,
  'Zap': Zap,
  'Users': Users,
  'BarChart3': BarChart3,
  'Mail': Mail,
  'Globe': Globe,
  'Clock': Clock,
  'Shield': Shield,
};

interface Service {
  _id: string;
  id: string;
  title: string;
  description: string;
  features: string[];
  icon: string;
  status: string;
  order: number;
  createdAt: string;
  updatedAt: string;
}

interface PricingPlan {
  id: string;
  name: string;
  price: string;
  period: string;
  features: string[];
  popular: boolean;
}

export const ServicesPage: React.FC = () => {
  const [services, setServices] = useState<Service[]>([]);
  const [loading, setLoading] = useState(true);

  // Hardcoded pricing plans (these could also be fetched from backend)
  const pricingPlans: PricingPlan[] = [
    {
      id: 'starter',
      name: 'Starter',
      price: '$29',
      period: 'per month',
      features: [
        'Up to 10 job applications per week',
        'Basic job matching',
        'Email support',
        'Application tracking'
      ],
      popular: false
    },
    {
      id: 'professional',
      name: 'Professional',
      price: '$59',
      period: 'per month',
      features: [
        'Unlimited job applications',
        'Advanced AI matching',
        'Priority support',
        'Cover letter generation',
        'Interview preparation',
        'Performance analytics'
      ],
      popular: true
    },
    {
      id: 'enterprise',
      name: 'Enterprise',
      price: '$99',
      period: 'per month',
      features: [
        'Everything in Professional',
        'Dedicated account manager',
        'Custom AI training',
        'Team collaboration tools',
        'Advanced reporting',
        'API access'
      ],
      popular: false
    }
  ];

  useEffect(() => {
    const fetchServices = async () => {
      try {
        const response = await fetch('/api/services');
        if (response.ok) {
          const data = await response.json();
          setServices(data);
        }
      } catch (error) {
        console.error('Error fetching services:', error);
        // Fallback to hardcoded services if API fails
        setServices([
          {
            _id: '1',
            id: 'ai-job-matching',
            title: 'AI-Powered Job Matching',
            description: 'Our intelligent algorithms analyze your profile and match you with the most relevant job opportunities based on your skills, experience, and career goals.',
            features: [
              'Personalized job recommendations',
              'Real-time market insights',
              'Skill gap analysis',
              'Career path suggestions'
            ],
            icon: 'Bot',
            status: 'published',
            order: 1,
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString()
          },
          {
            _id: '2',
            id: 'automated-applications',
            title: 'Automated Application Process',
            description: 'Save hours each week with our automated application system that fills out forms, tailors resumes, and submits applications on your behalf.',
            features: [
              'One-click application submissions',
              'Customized cover letters',
              'Resume optimization',
              'Application tracking dashboard'
            ],
            icon: 'Zap',
            status: 'published',
            order: 2,
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString()
          },
          {
            _id: '3',
            id: 'smart-follow-up',
            title: 'Smart Follow-Up System',
            description: 'Never miss an opportunity with our automated follow-up system that keeps you connected with recruiters and hiring managers.',
            features: [
              'Automated email sequences',
              'Interview scheduling',
              'Status updates',
              'Relationship management'
            ],
            icon: 'Mail',
            status: 'published',
            order: 3,
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString()
          },
          {
            _id: '4',
            id: 'performance-analytics',
            title: 'Performance Analytics',
            description: 'Track your job search progress with detailed analytics and insights to optimize your strategy and improve your success rate.',
            features: [
              'Application success metrics',
              'Response rate tracking',
              'Time-to-hire analysis',
              'Market trend reports'
            ],
            icon: 'BarChart3',
            status: 'published',
            order: 4,
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString()
          }
        ]);
      } finally {
        setLoading(false);
      }
    };

    fetchServices();
  }, []);

  if (loading) {
    return (
      <div className="pt-16 min-h-screen py-12 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center">
            <div className="w-16 h-16 border-4 border-gold border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
            <p className="text-white-glass">Loading services...</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="pt-16 min-h-screen py-12 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Hero Section */}
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Our <span className="text-gold">Services</span>
          </h1>
          <p className="text-xl text-white-glass max-w-3xl mx-auto">
            Comprehensive AI-powered solutions designed to transform your job hunting experience and accelerate your career growth.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid lg:grid-cols-2 gap-8 mb-16">
          {services.filter(service => service.status === 'published').map((service) => {
            const IconComponent = iconMap[service.icon] || Bot;
            return (
              <GlassCard key={service._id} className="p-8" hover>
                <div className="flex items-start mb-6">
                  <div className="mr-6 mt-1">
                    <IconComponent className="w-12 h-12 text-gold" />
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold text-white mb-3">{service.title}</h3>
                    <p className="text-white-glass mb-4">{service.description}</p>
                    <ul className="space-y-2">
                      {service.features.map((feature, featureIndex) => (
                        <li key={featureIndex} className="flex items-center text-white-glass">
                          <div className="w-2 h-2 bg-gold rounded-full mr-3"></div>
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </GlassCard>
            );
          })}
        </div>

        {/* Additional Features */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold text-white text-center mb-12">Additional Features</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <GlassCard className="p-6 text-center" hover>
              <Users className="w-12 h-12 text-gold mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-white mb-2">Community Access</h3>
              <p className="text-white-glass text-sm">Connect with other professionals and share insights</p>
            </GlassCard>
            <GlassCard className="p-6 text-center" hover>
              <Globe className="w-12 h-12 text-gold mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-white mb-2">Global Opportunities</h3>
              <p className="text-white-glass text-sm">Access to international job markets and remote opportunities</p>
            </GlassCard>
            <GlassCard className="p-6 text-center" hover>
              <Clock className="w-12 h-12 text-gold mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-white mb-2">24/7 Availability</h3>
              <p className="text-white-glass text-sm">Our AI works around the clock to find opportunities</p>
            </GlassCard>
            <GlassCard className="p-6 text-center" hover>
              <Shield className="w-12 h-12 text-gold mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-white mb-2">Data Security</h3>
              <p className="text-white-glass text-sm">Enterprise-grade security for your personal information</p>
            </GlassCard>
          </div>
        </div>

        {/* Pricing Section */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold text-white text-center mb-4">Simple, Transparent Pricing</h2>
          <p className="text-white-glass text-center mb-12 max-w-2xl mx-auto">
            Choose the plan that works best for your career goals. All plans include our core features with options to scale as you grow.
          </p>
          <div className="grid md:grid-cols-3 gap-8">
            {pricingPlans.map((plan) => (
              <GlassCard 
                key={plan.id}
                className={`p-8 relative ${plan.popular ? 'ring-2 ring-gold' : ''}`}
                hover
              >
                {plan.popular && (
                  <div className="absolute -top-3 left-1/2 transform -translate-x-1/2 bg-gold text-dark px-4 py-1 rounded-full text-sm font-semibold">
                    Most Popular
                  </div>
                )}
                <div className="text-center mb-6">
                  <h3 className="text-2xl font-bold text-white mb-2">{plan.name}</h3>
                  <div className="mb-4">
                    <span className="text-4xl font-bold text-gold">{plan.price}</span>
                    <span className="text-white-glass">/{plan.period}</span>
                  </div>
                </div>
                <ul className="space-y-3 mb-8">
                  {plan.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-center text-white-glass">
                      <div className="w-2 h-2 bg-gold rounded-full mr-3"></div>
                      {feature}
                    </li>
                  ))}
                </ul>
                <Button 
                  variant={plan.popular ? "primary" : "secondary"} 
                  className="w-full"
                >
                  Get Started
                </Button>
              </GlassCard>
            ))}
          </div>
        </div>

        {/* CTA Section */}
        <GlassCard className="p-12 text-center">
          <h2 className="text-3xl font-bold text-white mb-4">Ready to Transform Your Job Search?</h2>
          <p className="text-white-glass text-lg mb-8 max-w-2xl mx-auto">
            Join thousands of professionals who have accelerated their careers with our AI-powered platform.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button variant="primary" size="lg">
              Start Free Trial
            </Button>
            <Button variant="secondary" size="lg">
              Schedule Demo
            </Button>
          </div>
        </GlassCard>
      </div>
    </div>
  );
};