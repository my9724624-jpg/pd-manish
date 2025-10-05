import React, { useState, useEffect } from 'react';
import { Plus, Edit, Trash2, Star } from 'lucide-react';
import { GlassCard } from '../../components/ui/GlassCard';
import { Button } from '../../components/ui/Button';
import { Input } from '../../components/ui/Input';
import { AdminLayout } from '../../components/admin/AdminLayout';

interface Testimonial {
  _id: string;
  name: string;
  position?: string;
  company?: string;
  content: string;
  rating: number;
  image?: string;
  status: string;
  featured: boolean;
  createdAt: string;
  updatedAt: string;
}

export const AdminTestimonials: React.FC = () => {
  const [testimonials, setTestimonials] = useState<Testimonial[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedTestimonial, setSelectedTestimonial] = useState<Testimonial | null>(null);
  const [isEditing, setIsEditing] = useState(false);
  const [isAdding, setIsAdding] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    position: '',
    company: '',
    content: '',
    rating: 5,
    image: '',
    status: 'pending',
    featured: false
  });

  useEffect(() => {
    fetchTestimonials();
  }, []);

  const fetchTestimonials = async () => {
    try {
      const response = await fetch('/admin/api/testimonials', {
        credentials: 'include'
      });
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

  const handleAddNew = () => {
    setIsAdding(true);
    setIsEditing(false);
    setSelectedTestimonial(null);
    setFormData({
      name: '',
      position: '',
      company: '',
      content: '',
      rating: 5,
      image: '',
      status: 'pending',
      featured: false
    });
  };

  const handleEdit = (testimonial: Testimonial) => {
    setIsEditing(true);
    setIsAdding(false);
    setSelectedTestimonial(testimonial);
    setFormData({
      name: testimonial.name,
      position: testimonial.position || '',
      company: testimonial.company || '',
      content: testimonial.content,
      rating: testimonial.rating || 5,
      image: testimonial.image || '',
      status: testimonial.status,
      featured: testimonial.featured || false
    });
  };

  const handleDelete = async (id: string) => {
    if (!window.confirm('Are you sure you want to delete this testimonial?')) return;

    try {
      const response = await fetch(`/admin/api/testimonials/${id}`, {
        method: 'DELETE',
        credentials: 'include'
      });

      if (response.ok) {
        setTestimonials(prev => prev.filter(testimonial => testimonial._id !== id));
        if (selectedTestimonial && selectedTestimonial._id === id) {
          setSelectedTestimonial(null);
        }
      } else {
        console.error('Failed to delete testimonial');
      }
    } catch (error) {
      console.error('Error deleting testimonial:', error);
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
      const url = isEditing && selectedTestimonial 
        ? `/admin/api/testimonials/${selectedTestimonial._id}` 
        : '/admin/api/testimonials';
      
      const method = isEditing ? 'PUT' : 'POST';

      const response = await fetch(url, {
        method,
        headers: {
          'Content-Type': 'application/json',
        },
        credentials: 'include',
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        const savedTestimonial = await response.json();
        if (isEditing) {
          setTestimonials(prev => 
            prev.map(testimonial => 
              testimonial._id === selectedTestimonial?._id ? savedTestimonial : testimonial
            )
          );
          setSelectedTestimonial(savedTestimonial);
        } else {
          setTestimonials(prev => [savedTestimonial, ...prev]);
          setSelectedTestimonial(savedTestimonial);
        }
        setIsAdding(false);
        setIsEditing(false);
      } else {
        console.error('Failed to save testimonial');
      }
    } catch (error) {
      console.error('Error saving testimonial:', error);
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'approved': return 'bg-green-500';
      case 'pending': return 'bg-yellow-500';
      case 'rejected': return 'bg-red-500';
      default: return 'bg-gray-500';
    }
  };

  const renderStars = (rating: number) => {
    return (
      <div className="flex">
        {[...Array(5)].map((_, i) => (
          <Star 
            key={i} 
            className={`w-4 h-4 ${i < rating ? 'text-yellow-400 fill-current' : 'text-gray-300'}`} 
          />
        ))}
      </div>
    );
  };

  if (loading) {
    return (
      <AdminLayout>
        <div className="flex items-center justify-center h-64">
          <div className="text-center">
            <div className="w-16 h-16 border-4 border-gold border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
            <p className="text-white-glass">Loading testimonials...</p>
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
            <h1 className="text-3xl font-bold text-white">Testimonials</h1>
            <p className="text-white-glass">Manage customer testimonials</p>
          </div>
          <Button icon={Plus} onClick={handleAddNew}>
            Add Testimonial
          </Button>
        </div>

        {(isAdding || isEditing) && (
          <GlassCard className="p-6">
            <h2 className="text-xl font-semibold text-white mb-4">
              {isEditing ? 'Edit Testimonial' : 'Add New Testimonial'}
            </h2>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Input
                  label="Name"
                  value={formData.name}
                  onChange={handleFormChange('name')}
                  placeholder="Customer name"
                  required
                />
                <Input
                  label="Position"
                  value={formData.position}
                  onChange={handleFormChange('position')}
                  placeholder="Job title"
                />
              </div>
              <Input
                label="Company"
                value={formData.company}
                onChange={handleFormChange('company')}
                placeholder="Company name"
              />
              <div>
                <label className="block text-sm font-medium text-white-glass mb-2">Content</label>
                <textarea
                  value={formData.content}
                  onChange={handleFormChange('content')}
                  placeholder="Testimonial content"
                  rows={4}
                  className="w-full px-4 py-3 bg-glass border border-glass-2 rounded-xl text-white placeholder-white-glass focus:outline-none focus:border-gold"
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
                <div>
                  <label className="block text-sm font-medium text-white-glass mb-2">Rating</label>
                  <select
                    value={formData.rating}
                    onChange={handleSelectChange('rating')}
                    className="w-full px-4 py-3 bg-glass border border-glass-2 rounded-xl text-white focus:outline-none focus:border-gold"
                  >
                    {[1, 2, 3, 4, 5].map(num => (
                      <option key={num} value={num}>{num} Star{num > 1 ? 's' : ''}</option>
                    ))}
                  </select>
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-white-glass mb-2">Status</label>
                  <select
                    value={formData.status}
                    onChange={handleSelectChange('status')}
                    className="w-full px-4 py-3 bg-glass border border-glass-2 rounded-xl text-white focus:outline-none focus:border-gold"
                  >
                    <option value="pending">Pending</option>
                    <option value="approved">Approved</option>
                    <option value="rejected">Rejected</option>
                  </select>
                </div>
                <div className="flex items-center">
                  <input
                    type="checkbox"
                    id="featured"
                    checked={formData.featured}
                    onChange={handleCheckboxChange('featured')}
                    className="w-4 h-4 text-gold bg-glass border-glass-2 rounded focus:ring-gold"
                  />
                  <label htmlFor="featured" className="ml-2 text-white-glass">
                    Featured Testimonial
                  </label>
                </div>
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
                  {isEditing ? 'Update Testimonial' : 'Add Testimonial'}
                </Button>
              </div>
            </form>
          </GlassCard>
        )}

        <GlassCard className="p-6">
          <h2 className="text-xl font-semibold text-white mb-4">Testimonials ({testimonials.length})</h2>
          {testimonials.length === 0 ? (
            <div className="text-center py-8">
              <p className="text-white-glass">No testimonials found. Add your first testimonial!</p>
            </div>
          ) : (
            <div className="space-y-4">
              {testimonials.map((testimonial) => (
                <div 
                  key={testimonial._id} 
                  className={`p-4 rounded-lg border ${
                    selectedTestimonial?._id === testimonial._id
                      ? 'border-gold bg-glass-2'
                      : 'border-glass bg-glass hover:bg-glass-2'
                  }`}
                >
                  <div className="flex justify-between items-start">
                    <div>
                      <h3 className="font-medium text-white">{testimonial.name}</h3>
                      <p className="text-sm text-white-glass">
                        {testimonial.position}{testimonial.company && `, ${testimonial.company}`}
                      </p>
                      <p className="text-white-glass mt-2">{testimonial.content}</p>
                      <div className="mt-2">
                        {renderStars(testimonial.rating || 0)}
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <span className={`px-2 py-1 rounded-full text-xs text-white ${getStatusColor(testimonial.status)}`}>
                        {testimonial.status}
                      </span>
                      {testimonial.featured && (
                        <span className="px-2 py-1 rounded-full text-xs text-white bg-blue-500">
                          Featured
                        </span>
                      )}
                    </div>
                  </div>
                  <div className="flex justify-between items-center mt-3">
                    <span className="text-xs text-white-glass">
                      {new Date(testimonial.createdAt).toLocaleDateString()}
                    </span>
                    <div className="flex gap-2">
                      <Button 
                        variant="secondary" 
                        size="sm" 
                        icon={Edit}
                        onClick={() => handleEdit(testimonial)}
                      >
                        Edit
                      </Button>
                      <Button 
                        variant="secondary" 
                        size="sm" 
                        icon={Trash2}
                        className="bg-red-500 hover:bg-red-600 text-white"
                        onClick={() => handleDelete(testimonial._id)}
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