import React, { useState, useEffect } from 'react';
import { Calendar, MapPin, Clock, Users } from 'lucide-react';
import { GlassCard } from '../components/ui/GlassCard';
import { Button } from '../components/ui/Button';

interface Event {
  _id: string;
  title: string;
  description: string;
  event_date: string;
  location: string;
  image: string;
  status: string;
  createdAt: string;
  updatedAt: string;
}

export const EventsPage: React.FC = () => {
  const [events, setEvents] = useState<Event[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [filter, setFilter] = useState<'all' | 'upcoming' | 'past'>('all');

  useEffect(() => {
    const fetchEvents = async () => {
      try {
        const response = await fetch('/api/events');
        if (response.ok) {
          const data = await response.json();
          setEvents(data);
        } else {
          setError('Failed to load events');
        }
      } catch (err) {
        setError('Error loading events');
        // Fallback to mock data if API fails
        const mockData: Event[] = [
          {
            _id: '1',
            title: 'AI in Recruitment: The Future is Now',
            description: 'Join us for an exclusive webinar exploring how artificial intelligence is transforming the recruitment landscape. Learn about the latest AI tools, trends, and strategies that are revolutionizing how companies find talent.',
            event_date: '2024-07-15T14:00:00Z',
            location: 'Virtual Event',
            image: 'https://images.pexels.com/photos/3861972/pexels-photo-3861972.jpeg',
            status: 'published',
            createdAt: '2024-07-01T00:00:00.000Z',
            updatedAt: '2024-07-01T00:00:00.000Z',
          },
          {
            _id: '2',
            title: 'Tech Career Fair 2024',
            description: 'Connect with leading technology companies and discover exciting career opportunities. Network with hiring managers, attend technical workshops, and explore roles in software development, data science, and cybersecurity.',
            event_date: '2024-08-20T10:00:00Z',
            location: 'San Francisco Convention Center',
            image: 'https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg',
            status: 'published',
            createdAt: '2024-08-01T00:00:00.000Z',
            updatedAt: '2024-08-01T00:00:00.000Z',
          },
          {
            _id: '3',
            title: 'Remote Work Success Summit',
            description: 'A comprehensive summit focused on remote work best practices, tools, and career strategies. Perfect for professionals looking to excel in distributed teams and remote-first environments.',
            event_date: '2024-09-10T13:00:00Z',
            location: 'Virtual Event',
            image: 'https://images.pexels.com/photos/4050290/pexels-photo-4050290.jpeg',
            status: 'published',
            createdAt: '2024-09-01T00:00:00.000Z',
            updatedAt: '2024-09-01T00:00:00.000Z',
          }
        ];
        setEvents(mockData);
      } finally {
        setLoading(false);
      }
    };

    fetchEvents();
  }, []);

  const filteredEvents = events.filter(event => {
    if (filter === 'upcoming') {
      const eventDate = new Date(event.event_date);
      const now = new Date();
      return eventDate > now;
    }
    if (filter === 'past') {
      const eventDate = new Date(event.event_date);
      const now = new Date();
      return eventDate <= now;
    }
    return true;
  });

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  };

  const formatTime = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit',
      timeZoneName: 'short',
    });
  };

  const isUpcoming = (dateString: string) => {
    const eventDate = new Date(dateString);
    const now = new Date();
    return eventDate > now;
  };

  if (loading) {
    return (
      <div className="pt-16 min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-gold border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-white-glass">Loading events...</p>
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
            Career <span className="text-gold">Events</span>
          </h1>
          <p className="text-xl text-white-glass max-w-3xl mx-auto">
            Join our exclusive career events, workshops, and networking sessions designed to accelerate your professional growth and connect you with industry leaders.
          </p>
        </div>

        <div className="flex justify-center mb-12">
          <div className="flex bg-glass rounded-full p-1">
            <button
              onClick={() => setFilter('all')}
              className={`px-6 py-2 rounded-full text-sm font-medium transition-all ${
                filter === 'all' ? 'bg-gradient-gold text-dark' : 'text-white-glass hover:text-white'
              }`}
            >
              All Events
            </button>
            <button
              onClick={() => setFilter('upcoming')}
              className={`px-6 py-2 rounded-full text-sm font-medium transition-all ${
                filter === 'upcoming' ? 'bg-gradient-gold text-dark' : 'text-white-glass hover:text-white'
              }`}
            >
              Upcoming
            </button>
            <button
              onClick={() => setFilter('past')}
              className={`px-6 py-2 rounded-full text-sm font-medium transition-all ${
                filter === 'past' ? 'bg-gradient-gold text-dark' : 'text-white-glass hover:text-white'
              }`}
            >
              Past Events
            </button>
          </div>
        </div>

        <div className="space-y-8">
          {filteredEvents.map((event) => (
            <GlassCard key={event._id} className="overflow-hidden" hover>
              <div className="grid lg:grid-cols-3 gap-0">
                <div className="aspect-video lg:aspect-square bg-gray-900">
                  <img
                    src={event.image}
                    alt={event.title}
                    className="w-full h-full object-cover"
                  />
                </div>
                
                <div className="lg:col-span-2 p-6 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <h3 className="text-2xl font-bold text-white">{event.title}</h3>
                      <div className={`px-3 py-1 rounded-full text-xs font-medium ${
                        isUpcoming(event.event_date) 
                          ? 'bg-green-500/20 text-green-400 border border-green-500/30'
                          : 'bg-gray-500/20 text-gray-400 border border-gray-500/30'
                      }`}>
                        {isUpcoming(event.event_date) ? 'Upcoming' : 'Past Event'}
                      </div>
                    </div>
                    
                    <div className="grid sm:grid-cols-2 gap-4 mb-6 text-sm text-white-glass">
                      <div className="flex items-center">
                        <Calendar className="w-4 h-4 mr-2 text-gold" />
                        {formatDate(event.event_date)}
                      </div>
                      <div className="flex items-center">
                        <Clock className="w-4 h-4 mr-2 text-gold" />
                        {formatTime(event.event_date)}
                      </div>
                      <div className="flex items-center sm:col-span-2">
                        <MapPin className="w-4 h-4 mr-2 text-gold" />
                        {event.location}
                      </div>
                    </div>
                    
                    <p className="text-white-glass leading-relaxed mb-6">
                      {event.description}
                    </p>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    {isUpcoming(event.event_date) ? (
                      <Button variant="primary" icon={Users}>
                        Register Now
                      </Button>
                    ) : (
                      <Button variant="secondary">
                        View Highlights
                      </Button>
                    )}
                  </div>
                </div>
              </div>
            </GlassCard>
          ))}
        </div>

        {filteredEvents.length === 0 && (
          <div className="text-center py-12">
            <p className="text-white-glass text-lg">No events found for the selected filter.</p>
          </div>
        )}

        <div className="mt-16">
          <GlassCard className="p-12 text-center">
            <h2 className="text-3xl font-bold text-white mb-6">
              Never Miss an Event
            </h2>
            <p className="text-white-glass text-lg mb-8">
              Subscribe to our event notifications and stay updated on the latest career development opportunities.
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