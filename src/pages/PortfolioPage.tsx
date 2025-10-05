import React, { useState, useEffect } from 'react';
import { ExternalLink, Calendar, Building } from 'lucide-react';
import { GlassCard } from '../components/ui/GlassCard';
import { Button } from '../components/ui/Button';

interface PortfolioItem {
  _id: string;
  title: string;
  description: string;
  client: string;
  category: string;
  image: string;
  project_url?: string;
  createdAt: string;
  updatedAt: string;
}

export const PortfolioPage: React.FC = () => {
  const [portfolioItems, setPortfolioItems] = useState<PortfolioItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchPortfolioItems = async () => {
      try {
        const response = await fetch('/api/portfolio');
        if (response.ok) {
          const data = await response.json();
          setPortfolioItems(data);
        } else {
          setError('Failed to load portfolio items');
        }
      } catch (err) {
        setError('Error loading portfolio items');
        // Fallback to mock data if API fails
        const mockData: PortfolioItem[] = [
          {
            _id: '1',
            title: 'Tech Startup Job Placement Campaign',
            description: 'Comprehensive job hunting solution for a fast-growing fintech startup, helping them find 50+ qualified engineers and product managers within 3 months.',
            client: 'TechFlow Inc.',
            category: 'Financial Technology',
            image: 'https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg',
            project_url: 'https://techflow.example.com',
            createdAt: '2024-01-15T00:00:00.000Z',
            updatedAt: '2024-01-15T00:00:00.000Z',
          },
          {
            _id: '2',
            title: 'Healthcare Professional Network',
            description: 'Built an automated recruitment system for healthcare facilities, matching specialized medical professionals with hospitals and clinics nationwide.',
            client: 'MedCare Solutions',
            category: 'Healthcare',
            image: 'https://images.pexels.com/photos/40568/medical-appointment-doctor-healthcare-40568.jpeg',
            createdAt: '2024-02-10T00:00:00.000Z',
            updatedAt: '2024-02-10T00:00:00.000Z',
          },
          {
            _id: '3',
            title: 'Remote Work Job Portal',
            description: 'Developed a specialized job hunting platform focusing on remote opportunities, serving over 10,000 job seekers and 500+ companies.',
            client: 'RemoteFirst Corp',
            category: 'Technology Services',
            image: 'https://images.pexels.com/photos/4050290/pexels-photo-4050290.jpeg',
            project_url: 'https://remotefirst.example.com',
            createdAt: '2024-03-05T00:00:00.000Z',
            updatedAt: '2024-03-05T00:00:00.000Z',
          }
        ];
        setPortfolioItems(mockData);
      } finally {
        setLoading(false);
      }
    };

    fetchPortfolioItems();
  }, []);

  if (loading) {
    return (
      <div className="pt-16 min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-gold border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-white-glass">Loading portfolio...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="pt-16 min-h-screen flex items-center justify-center">
        <div className="text-center">
          <p className="text-red-400 mb-4">{error}</p>
          <Button onClick={() => window.location.reload()}>Retry</Button>
        </div>
      </div>
    );
  }

  return (
    <div className="pt-16 min-h-screen py-12 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Our <span className="text-gold">Portfolio</span>
          </h1>
          <p className="text-xl text-white-glass max-w-3xl mx-auto">
            Discover our successful job hunting campaigns and recruitment solutions that have helped thousands 
            of professionals find their dream careers and companies build exceptional teams.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {portfolioItems.map((item) => (
            <GlassCard key={item._id} className="overflow-hidden" hover>
              <div className="aspect-video bg-gray-900">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover"
                />
              </div>
              
              <div className="p-6">
                <h3 className="text-2xl font-bold text-white mb-3">{item.title}</h3>
                
                <div className="flex items-center space-x-4 mb-4 text-sm text-white-glass">
                  <div className="flex items-center">
                    <Building className="w-4 h-4 mr-1 text-gold" />
                    {item.client}
                  </div>
                  <div className="flex items-center">
                    <Calendar className="w-4 h-4 mr-1 text-gold" />
                    {new Date(item.createdAt).toLocaleDateString()}
                  </div>
                </div>
                
                <div className="inline-block px-3 py-1 bg-glass-2 rounded-full text-xs text-gold font-medium mb-4">
                  {item.category}
                </div>
                
                <p className="text-white-glass mb-6 leading-relaxed">
                  {item.description}
                </p>
                
                {item.project_url && (
                  <Button
                    variant="secondary"
                    icon={ExternalLink}
                    onClick={() => window.open(item.project_url, '_blank')}
                  >
                    View Project
                  </Button>
                )}
              </div>
            </GlassCard>
          ))}
        </div>

        <div className="mt-20">
          <GlassCard className="p-12 text-center">
            <h2 className="text-3xl font-bold text-white mb-6">
              Ready to Add Your Success Story?
            </h2>
            <p className="text-white-glass text-lg mb-8">
              Join our portfolio of successful placements and career transformations.
            </p>
            <Button variant="primary" size="lg">
              Start Your Journey
            </Button>
          </GlassCard>
        </div>
      </div>
    </div>
  );
};