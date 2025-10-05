import React from 'react';
import { GlassCard } from '../components/ui/GlassCard';
import { Users, Target, Award, Zap } from 'lucide-react';

export const AboutPage: React.FC = () => {
  const teamMembers = [
    {
      name: 'Manish Yadav',
      role: 'Founder & CEO',
      bio: 'Tech entrepreneur with 10+ years of experience in AI and automation.',
    },
    {
      name: 'Sarah Johnson',
      role: 'CTO',
      bio: 'Former Google engineer specializing in machine learning and automation.',
    },
    {
      name: 'Michael Chen',
      role: 'Head of Product',
      bio: 'Product strategist with a focus on user experience and job hunting solutions.',
    },
  ];

  const values = [
    {
      icon: <Target className="w-8 h-8 text-gold" />,
      title: 'Innovation',
      description: 'We constantly push boundaries to create cutting-edge AI solutions.',
    },
    {
      icon: <Users className="w-8 h-8 text-gold" />,
      title: 'Community',
      description: 'Building a supportive network for job seekers and professionals.',
    },
    {
      icon: <Zap className="w-8 h-8 text-gold" />,
      title: 'Efficiency',
      description: 'Automating repetitive tasks to save time and increase productivity.',
    },
    {
      icon: <Award className="w-8 h-8 text-gold" />,
      title: 'Excellence',
      description: 'Committed to delivering high-quality solutions that exceed expectations.',
    },
  ];

  return (
    <div className="pt-16 min-h-screen py-12 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Hero Section */}
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-6">
            About <span className="text-gold">AI Solution</span>
          </h1>
          <p className="text-xl text-white-glass max-w-3xl mx-auto">
            We're revolutionizing the job hunting experience through intelligent automation and AI-powered solutions.
          </p>
        </div>

        {/* Mission Section */}
        <GlassCard className="p-8 mb-12">
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div>
              <h2 className="text-3xl font-bold text-white mb-4">Our Mission</h2>
              <p className="text-white-glass mb-4">
                At AI Solution, we believe that finding the right job shouldn't be a full-time job itself. 
                Our mission is to empower professionals with intelligent tools that automate the tedious 
                aspects of job hunting, allowing them to focus on what truly matters: showcasing their 
                skills and connecting with opportunities that align with their career goals.
              </p>
              <p className="text-white-glass">
                Through advanced AI algorithms and automation technologies, we're creating a future where 
                job seekers can efficiently navigate the market, receive personalized recommendations, 
                and confidently pursue their dream careers.
              </p>
            </div>
            <div className="flex justify-center">
              <div className="w-64 h-64 bg-gradient-gold rounded-full flex items-center justify-center">
                <Target className="w-32 h-32 text-dark" />
              </div>
            </div>
          </div>
        </GlassCard>

        {/* Values Section */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold text-white text-center mb-12">Our Core Values</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, index) => (
              <GlassCard key={index} className="p-6 text-center" hover>
                <div className="flex justify-center mb-4">
                  {value.icon}
                </div>
                <h3 className="text-xl font-semibold text-white mb-2">{value.title}</h3>
                <p className="text-white-glass">{value.description}</p>
              </GlassCard>
            ))}
          </div>
        </div>

        {/* Team Section */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold text-white text-center mb-12">Meet Our Team</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {teamMembers.map((member, index) => (
              <GlassCard key={index} className="p-6 text-center" hover>
                <div className="w-24 h-24 bg-gradient-gold rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl font-bold text-dark">
                    {member.name.charAt(0)}
                  </span>
                </div>
                <h3 className="text-xl font-semibold text-white mb-1">{member.name}</h3>
                <p className="text-gold mb-3">{member.role}</p>
                <p className="text-white-glass">{member.bio}</p>
              </GlassCard>
            ))}
          </div>
        </div>

        {/* Stats Section */}
        <GlassCard className="p-8">
          <div className="text-center">
            <h2 className="text-3xl font-bold text-white mb-8">By The Numbers</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              <div>
                <div className="text-4xl font-bold text-gold mb-2">10K+</div>
                <div className="text-white-glass">Job Applications Automated</div>
              </div>
              <div>
                <div className="text-4xl font-bold text-gold mb-2">2.5K+</div>
                <div className="text-white-glass">Successful Placements</div>
              </div>
              <div>
                <div className="text-4xl font-bold text-gold mb-2">95%</div>
                <div className="text-white-glass">Client Satisfaction</div>
              </div>
              <div>
                <div className="text-4xl font-bold text-gold mb-2">72h</div>
                <div className="text-white-glass">Average Response Time</div>
              </div>
            </div>
          </div>
        </GlassCard>
      </div>
    </div>
  );
};