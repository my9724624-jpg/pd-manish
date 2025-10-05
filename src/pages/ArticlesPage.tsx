import React, { useState, useEffect } from 'react';
import { Calendar, User, ArrowRight } from 'lucide-react';
import { GlassCard } from '../components/ui/GlassCard';
import { Button } from '../components/ui/Button';

interface Article {
  _id: string;
  title: string;
  slug: string;
  excerpt: string;
  author: string;
  featured_image: string;
  published_at: string;
  status: string;
  createdAt: string;
  updatedAt: string;
}

export const ArticlesPage: React.FC = () => {
  const [articles, setArticles] = useState<Article[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchArticles = async () => {
      try {
        const response = await fetch('/api/articles');
        if (response.ok) {
          const data = await response.json();
          setArticles(data);
        } else {
          setError('Failed to load articles');
        }
      } catch (err) {
        setError('Error loading articles');
        // Fallback to mock data if API fails
        const mockData: Article[] = [
          {
            _id: '1',
            title: 'The Future of AI-Powered Job Hunting',
            slug: 'future-ai-job-hunting',
            excerpt: 'Discover how artificial intelligence is revolutionizing the way professionals find their dream jobs and how companies identify top talent.',
            author: 'Sarah Johnson',
            featured_image: 'https://images.pexels.com/photos/3861972/pexels-photo-3861972.jpeg',
            published_at: '2024-01-15T00:00:00.000Z',
            status: 'published',
            createdAt: '2024-01-15T00:00:00.000Z',
            updatedAt: '2024-01-15T00:00:00.000Z',
          },
          {
            _id: '2',
            title: '10 Tips for Optimizing Your Job Hunt Profile',
            slug: 'optimize-job-hunt-profile',
            excerpt: 'Learn how to craft the perfect job hunting profile that attracts the right opportunities and maximizes your chances of success.',
            author: 'Michael Chen',
            featured_image: 'https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg',
            published_at: '2024-02-10T00:00:00.000Z',
            status: 'published',
            createdAt: '2024-02-10T00:00:00.000Z',
            updatedAt: '2024-02-10T00:00:00.000Z',
          },
          {
            _id: '3',
            title: 'Remote Work Trends in 2024',
            slug: 'remote-work-trends-2024',
            excerpt: 'Explore the latest trends in remote work and how they\'re shaping the job market for professionals and employers alike.',
            author: 'Emily Rodriguez',
            featured_image: 'https://images.pexels.com/photos/4050290/pexels-photo-4050290.jpeg',
            published_at: '2024-03-05T00:00:00.000Z',
            status: 'published',
            createdAt: '2024-03-05T00:00:00.000Z',
            updatedAt: '2024-03-05T00:00:00.000Z',
          }
        ];
        setArticles(mockData);
      } finally {
        setLoading(false);
      }
    };

    fetchArticles();
  }, []);

  if (loading) {
    return (
      <div className="pt-16 min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-gold border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-white-glass">Loading articles...</p>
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
            Career <span className="text-gold">Articles</span>
          </h1>
          <p className="text-xl text-white-glass max-w-3xl mx-auto">
            Stay ahead in your career with expert insights, industry trends, and practical advice from our team of career professionals.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {articles.map((article, index) => (
            <GlassCard key={article._id} className={`overflow-hidden ${index === 0 ? 'lg:col-span-2' : ''}`} hover>
              <div className={`grid ${index === 0 ? 'lg:grid-cols-2' : ''} ${index === 0 ? 'gap-0' : ''}`}>
                <div className={`${index === 0 ? 'aspect-video lg:aspect-square' : 'aspect-video'} bg-gray-900`}>
                  <img
                    src={article.featured_image}
                    alt={article.title}
                    className="w-full h-full object-cover"
                  />
                </div>
                
                <div className="p-6 flex flex-col justify-between">
                  <div>
                    <h3 className={`font-bold text-white mb-3 ${index === 0 ? 'text-3xl' : 'text-xl'}`}>
                      {article.title}
                    </h3>
                    
                    <div className="flex items-center space-x-4 mb-4 text-sm text-white-glass">
                      <div className="flex items-center">
                        <User className="w-4 h-4 mr-1 text-gold" />
                        {article.author}
                      </div>
                      <div className="flex items-center">
                        <Calendar className="w-4 h-4 mr-1 text-gold" />
                        {new Date(article.published_at).toLocaleDateString()}
                      </div>
                    </div>
                    
                    <p className={`text-white-glass leading-relaxed ${index === 0 ? 'text-lg mb-6' : 'mb-4'}`}>
                      {article.excerpt}
                    </p>
                  </div>
                  
                  <Button
                    variant="ghost"
                    icon={ArrowRight}
                    className="self-start"
                  >
                    Read Article
                  </Button>
                </div>
              </div>
            </GlassCard>
          ))}
        </div>

        <div className="mt-16">
          <GlassCard className="p-12 text-center">
            <h2 className="text-3xl font-bold text-white mb-6">
              Stay Updated with Career Insights
            </h2>
            <p className="text-white-glass text-lg mb-8">
              Subscribe to our newsletter for the latest career advice, industry trends, and job market insights.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center max-w-md mx-auto">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-4 py-3 bg-glass border border-glass-2 rounded-xl text-white placeholder-white-glass focus:outline-none focus:border-gold"
              />
              <Button variant="primary">
                Subscribe
              </Button>
            </div>
          </GlassCard>
        </div>
      </div>
    </div>
  );
};