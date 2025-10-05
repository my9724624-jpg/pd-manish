import React, { useState, useEffect } from 'react';
import { Plus, Edit, Trash2 } from 'lucide-react';
import { GlassCard } from '../../components/ui/GlassCard';
import { Button } from '../../components/ui/Button';
import { Input } from '../../components/ui/Input';
import { AdminLayout } from '../../components/admin/AdminLayout';

interface Event {
  _id: string;
  title: string;
  description: string;
  event_date: string;
  location: string;
  image?: string;
  registration_link?: string;
  capacity?: number;
  status: string;
  featured: boolean;
  tags?: string[];
  createdAt: string;
  updatedAt: string;
}

export const AdminEvents: React.FC = () => {
  const [events, setEvents] = useState<Event[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedEvent, setSelectedEvent] = useState<Event | null>(null);
  const [isEditing, setIsEditing] = useState(false);
  const [isAdding, setIsAdding] = useState(false);
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    event_date: '',
    location: '',
    image: '',
    registration_link: '',
    capacity: '',
    status: 'draft',
    featured: false,
    tags: ''
  });

  useEffect(() => {
    fetchEvents();
  }, []);

  const fetchEvents = async () => {
    try {
      const response = await fetch('/admin/api/events', {
        credentials: 'include'
      });
      if (response.ok) {
        const data = await response.json();
        setEvents(data);
      } else {
        console.error('Failed to fetch events');
      }
    } catch (error) {
      console.error('Error fetching events:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleAddNew = () => {
    setIsAdding(true);
    setIsEditing(false);
    setSelectedEvent(null);
    setFormData({
      title: '',
      description: '',
      event_date: '',
      location: '',
      image: '',
      registration_link: '',
      capacity: '',
      status: 'draft',
      featured: false,
      tags: ''
    });
  };

  const handleEdit = (event: Event) => {
    setIsEditing(true);
    setIsAdding(false);
    setSelectedEvent(event);
    setFormData({
      title: event.title,
      description: event.description,
      event_date: event.event_date ? new Date(event.event_date).toISOString().slice(0, 16) : '',
      location: event.location,
      image: event.image || '',
      registration_link: event.registration_link || '',
      capacity: event.capacity?.toString() || '',
      status: event.status,
      featured: event.featured || false,
      tags: event.tags?.join(', ') || ''
    });
  };

  const handleDelete = async (id: string) => {
    if (!window.confirm('Are you sure you want to delete this event?')) return;

    try {
      const response = await fetch(`/admin/api/events/${id}`, {
        method: 'DELETE',
        credentials: 'include'
      });

      if (response.ok) {
        setEvents(prev => prev.filter(event => event._id !== id));
        if (selectedEvent && selectedEvent._id === id) {
          setSelectedEvent(null);
        }
      } else {
        console.error('Failed to delete event');
      }
    } catch (error) {
      console.error('Error deleting event:', error);
    }
  };

  const handleFormChange = (field: string) => (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData(prev => ({ ...prev, [field]: e.target.value }));
  };

  const handleSelectChange = (field: string) => (
    e: React.ChangeEvent<HTMLSelectElement>
  ) => {
    setFormData(prev => ({ ...prev, [field]: e.target.value }));
  };

  const handleCheckboxChange = (field: string) => (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    setFormData(prev => ({ ...prev, [field]: e.target.checked }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      const url = isEditing && selectedEvent 
        ? `/admin/api/events/${selectedEvent._id}` 
        : '/admin/api/events';
      
      const method = isEditing ? 'PUT' : 'POST';

      const response = await fetch(url, {
        method,
        headers: {
          'Content-Type': 'application/json',
        },
        credentials: 'include',
        body: JSON.stringify({
          ...formData,
          capacity: formData.capacity ? parseInt(formData.capacity) : undefined,
          tags: formData.tags ? formData.tags.split(',').map(tag => tag.trim()) : []
        }),
      });

      if (response.ok) {
        const savedEvent = await response.json();
        if (isEditing) {
          setEvents(prev => 
            prev.map(event => 
              event._id === selectedEvent?._id ? savedEvent : event
            )
          );
          setSelectedEvent(savedEvent);
        } else {
          setEvents(prev => [savedEvent, ...prev]);
          setSelectedEvent(savedEvent);
        }
        setIsAdding(false);
        setIsEditing(false);
      } else {
        const errorData = await response.json();
        console.error('Failed to save event:', response.status, errorData);
        alert(`Failed to save event: ${response.status} - ${errorData.errors ? JSON.stringify(errorData.errors) : errorData.error || 'Unknown error'}`);
      }
    } catch (error: any) {
      console.error('Error saving event:', error);
      alert(`Error saving event: ${error.message}`);
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'published': return 'bg-green-500';
      case 'draft': return 'bg-yellow-500';
      case 'cancelled': return 'bg-red-500';
      default: return 'bg-gray-500';
    }
  };

  if (loading) {
    return (
      <AdminLayout>
        <div className="flex items-center justify-center h-64">
          <div className="text-center">
            <div className="w-16 h-16 border-4 border-gold border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
            <p className="text-white-glass">Loading events...</p>
          </div>
        </div>
      </AdminLayout>
    );
  }

  return (
    <AdminLayout>
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-3xl font-bold text-white">Events</h1>
            <p className="text-white-glass">Manage career events and workshops</p>
          </div>
          <Button icon={Plus} onClick={handleAddNew}>
            Add Event
          </Button>
        </div>

        {(isAdding || isEditing) && (
          <GlassCard className="p-6">
            <h2 className="text-xl font-semibold text-white mb-4">
              {isEditing ? 'Edit Event' : 'Add New Event'}
            </h2>
            <form onSubmit={handleSubmit} className="space-y-4">
              <Input
                label="Title"
                value={formData.title}
                onChange={handleFormChange('title')}
                placeholder="Event title"
                required
              />
              <div>
                <label className="block text-sm font-medium text-white-glass mb-2">Description</label>
                <textarea
                  value={formData.description}
                  onChange={handleFormChange('description')}
                  placeholder="Event description"
                  rows={4}
                  className="w-full px-4 py-3 bg-glass border border-glass-2 rounded-xl text-white placeholder-white-glass focus:outline-none focus:border-gold"
                  required
                />
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Input
                  label="Event Date"
                  type="datetime-local"
                  value={formData.event_date}
                  onChange={handleFormChange('event_date')}
                  required
                />
                <Input
                  label="Location"
                  value={formData.location}
                  onChange={handleFormChange('location')}
                  placeholder="Event location"
                  required
                />
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Input
                  label="Image URL"
                  value={formData.image}
                  onChange={handleFormChange('image')}
                  placeholder="https://example.com/image.jpg"
                />
                <Input
                  label="Registration Link"
                  value={formData.registration_link}
                  onChange={handleFormChange('registration_link')}
                  placeholder="https://example.com/register"
                />
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Input
                  label="Capacity"
                  type="number"
                  value={formData.capacity}
                  onChange={handleFormChange('capacity')}
                  placeholder="Number of attendees"
                />
                <div>
                  <label className="block text-sm font-medium text-white-glass mb-2">Status</label>
                  <select
                    value={formData.status}
                    onChange={handleSelectChange('status')}
                    className="w-full px-4 py-3 bg-glass border border-glass-2 rounded-xl text-white focus:outline-none focus:border-gold"
                  >
                    <option value="draft">Draft</option>
                    <option value="published">Published</option>
                    <option value="cancelled">Cancelled</option>
                  </select>
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="flex items-center">
                  <input
                    type="checkbox"
                    id="featured"
                    checked={formData.featured}
                    onChange={handleCheckboxChange('featured')}
                    className="w-4 h-4 text-gold bg-glass border-glass-2 rounded focus:ring-gold"
                  />
                  <label htmlFor="featured" className="ml-2 text-white-glass">
                    Featured Event
                  </label>
                </div>
                <Input
                  label="Tags (comma separated)"
                  value={formData.tags}
                  onChange={handleFormChange('tags')}
                  placeholder="workshop, networking, career"
                />
              </div>
              <div className="flex justify-end gap-2">
                <Button 
                  variant="secondary" 
                  onClick={() => {
                    setIsAdding(false);
                    setIsEditing(false);
                  }}
                >
                  Cancel
                </Button>
                <Button type="submit" variant="primary">
                  {isEditing ? 'Update Event' : 'Add Event'}
                </Button>
              </div>
            </form>
          </GlassCard>
        )}

        <GlassCard className="p-6">
          <h2 className="text-xl font-semibold text-white mb-4">Events ({events.length})</h2>
          {events.length === 0 ? (
            <div className="text-center py-8">
              <p className="text-white-glass">No events found. Add your first event!</p>
            </div>
          ) : (
            <div className="space-y-4">
              {events.map((event) => (
                <div 
                  key={event._id} 
                  className={`p-4 rounded-lg border ${
                    selectedEvent?._id === event._id
                      ? 'border-gold bg-glass-2'
                      : 'border-glass bg-glass hover:bg-glass-2'
                  }`}
                >
                  <div className="flex justify-between items-start">
                    <div>
                      <h3 className="font-medium text-white">{event.title}</h3>
                      <p className="text-sm text-white-glass mt-1">{event.description}</p>
                      <p className="text-sm text-white-glass mt-2">
                        {new Date(event.event_date).toLocaleString()} at {event.location}
                      </p>
                    </div>
                    <div className="flex gap-2">
                      <span className={`px-2 py-1 rounded-full text-xs text-white ${getStatusColor(event.status)}`}>
                        {event.status}
                      </span>
                      {event.featured && (
                        <span className="px-2 py-1 rounded-full text-xs text-white bg-blue-500">
                          Featured
                        </span>
                      )}
                    </div>
                  </div>
                  <div className="flex justify-between items-center mt-3">
                    <span className="text-xs text-white-glass">
                      {new Date(event.createdAt).toLocaleDateString()}
                    </span>
                    <div className="flex gap-2">
                      <Button 
                        variant="secondary" 
                        size="sm" 
                        icon={Edit}
                        onClick={() => handleEdit(event)}
                      >
                        Edit
                      </Button>
                      <Button 
                        variant="secondary" 
                        size="sm" 
                        icon={Trash2}
                        className="bg-red-500 hover:bg-red-600 text-white"
                        onClick={() => handleDelete(event._id)}
                      >
                        Delete
                      </Button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </GlassCard>
      </div>
    </AdminLayout>
  );
};