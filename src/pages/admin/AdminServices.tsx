import React, { useState, useEffect } from 'react';
import { Plus, Edit, Trash2, Move } from 'lucide-react';
import { GlassCard } from '../../components/ui/GlassCard';
import { Button } from '../../components/ui/Button';
import { Input } from '../../components/ui/Input';
import { AdminLayout } from '../../components/admin/AdminLayout';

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

export const AdminServices: React.FC = () => {
  const [services, setServices] = useState<Service[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedService, setSelectedService] = useState<Service | null>(null);
  const [isEditing, setIsEditing] = useState(false);
  const [isAdding, setIsAdding] = useState(false);
  const [formData, setFormData] = useState({
    id: '',
    title: '',
    description: '',
    features: [''],
    icon: '',
    status: 'draft',
    order: '0'
  });
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetchServices();
  }, []);

  const fetchServices = async () => {
    try {
      const response = await fetch('/admin/api/services', {
        credentials: 'include'
      });
      if (response.ok) {
        const data = await response.json();
        setServices(data);
      } else {
        setError('Failed to fetch services');
      }
    } catch (error) {
      setError('Error fetching services');
      console.error('Error fetching services:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleAddNew = () => {
    setIsAdding(true);
    setIsEditing(false);
    setSelectedService(null);
    setFormData({
      id: '',
      title: '',
      description: '',
      features: [''],
      icon: '',
      status: 'draft',
      order: '0'
    });
  };

  const handleEdit = (service: Service) => {
    setIsEditing(true);
    setIsAdding(false);
    setSelectedService(service);
    setFormData({
      id: service.id,
      title: service.title,
      description: service.description,
      features: service.features.length > 0 ? service.features : [''],
      icon: service.icon || '',
      status: service.status,
      order: service.order.toString() || '0'
    });
  };

  const handleDelete = async (id: string) => {
    if (!window.confirm('Are you sure you want to delete this service?')) return;

    try {
      const response = await fetch(`/admin/api/services/${id}`, {
        method: 'DELETE',
        credentials: 'include'
      });

      if (response.ok) {
        setServices(prev => prev.filter(service => service._id !== id));
        if (selectedService && selectedService._id === id) {
          setSelectedService(null);
        }
      } else {
        setError('Failed to delete service');
      }
    } catch (error) {
      setError('Error deleting service');
      console.error('Error deleting service:', error);
    }
  };

  const handleFormChange = (field: string, value: string | string[]) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleFeatureChange = (index: number, value: string) => {
    const newFeatures = [...formData.features];
    newFeatures[index] = value;
    handleFormChange('features', newFeatures);
  };

  const addFeatureField = () => {
    setFormData(prev => ({
      ...prev,
      features: [...prev.features, '']
    }));
  };

  const removeFeatureField = (index: number) => {
    if (formData.features.length > 1) {
      const newFeatures = [...formData.features];
      newFeatures.splice(index, 1);
      handleFormChange('features', newFeatures);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      const url = isEditing && selectedService 
        ? `/admin/api/services/${selectedService._id}` 
        : '/admin/api/services';
      
      const method = isEditing ? 'PUT' : 'POST';

      // Filter out empty features
      const filteredFeatures = formData.features.filter(feature => feature.trim() !== '');

      const response = await fetch(url, {
        method,
        headers: {
          'Content-Type': 'application/json',
        },
        credentials: 'include',
        body: JSON.stringify({
          ...formData,
          order: parseInt(formData.order) || 0,
          features: filteredFeatures
        }),
      });

      if (response.ok) {
        const savedService = await response.json();
        if (isEditing) {
          setServices(prev => 
            prev.map(service => 
              service._id === selectedService?._id ? savedService : service
            )
          );
          setSelectedService(savedService);
        } else {
          setServices(prev => [savedService, ...prev]);
          setSelectedService(savedService);
        }
        setIsAdding(false);
        setIsEditing(false);
      } else {
        const errorData = await response.json();
        setError(errorData.error || `Failed to save service`);
      }
    } catch (error) {
      setError('Error saving service');
      console.error('Error saving service:', error);
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'published': return 'bg-green-500';
      case 'draft': return 'bg-yellow-500';
      case 'archived': return 'bg-gray-500';
      default: return 'bg-gray-500';
    }
  };

  if (loading) {
    return (
      <AdminLayout>
        <div className="flex items-center justify-center h-64">
          <div className="text-center">
            <div className="w-16 h-16 border-4 border-gold border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
            <p className="text-white-glass">Loading services...</p>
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
            <h1 className="text-3xl font-bold text-white">Services</h1>
            <p className="text-white-glass">Manage AI solution services</p>
          </div>
          <Button icon={Plus} onClick={handleAddNew}>
            Add Service
          </Button>
        </div>

        {error && (
          <GlassCard className="p-4 bg-red-500/20 border border-red-500/30">
            <p className="text-red-400">{error}</p>
          </GlassCard>
        )}

        {(isAdding || isEditing) && (
          <GlassCard className="p-6">
            <h2 className="text-xl font-semibold text-white mb-4">
              {isEditing ? 'Edit Service' : 'Add New Service'}
            </h2>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Input
                    label="ID"
                    value={formData.id}
                    onChange={(e) => handleFormChange('id', e.target.value)}
                    placeholder="service-id"
                    required
                  />
                  {isEditing && (
                    <p className="text-xs text-white-glass mt-1">ID cannot be changed after creation</p>
                  )}
                </div>
                <Input
                  label="Title"
                  value={formData.title}
                  onChange={(e) => handleFormChange('title', e.target.value)}
                  placeholder="Service title"
                  required
                />
              </div>
              
              <Input
                label="Description"
                value={formData.description}
                onChange={(e) => handleFormChange('description', e.target.value)}
                placeholder="Service description"
                required
                multiline
                rows={3}
              />
              
              <div>
                <label className="block text-sm font-medium text-white-glass mb-2">Features</label>
                {formData.features.map((feature, index) => (
                  <div key={index} className="flex gap-2 mb-2">
                    <input
                      type="text"
                      value={feature}
                      onChange={(e) => handleFeatureChange(index, e.target.value)}
                      placeholder="Feature description"
                      className="flex-1 px-4 py-2 bg-glass border border-glass-2 rounded-xl text-white placeholder-white-glass focus:outline-none focus:border-gold"
                    />
                    {formData.features.length > 1 && (
                      <Button
                        type="button"
                        variant="secondary"
                        onClick={() => removeFeatureField(index)}
                        className="px-3"
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    )}
                  </div>
                ))}
                <Button
                  type="button"
                  variant="secondary"
                  onClick={addFeatureField}
                  className="mt-2"
                >
                  Add Feature
                </Button>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Input
                  label="Icon"
                  value={formData.icon}
                  onChange={(e) => handleFormChange('icon', e.target.value)}
                  placeholder="Icon name (e.g., Bot, Zap)"
                />
                <Input
                  label="Order"
                  type="number"
                  value={formData.order}
                  onChange={(e) => handleFormChange('order', e.target.value)}
                  placeholder="0"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-white-glass mb-2">Status</label>
                <select
                  value={formData.status}
                  onChange={(e) => handleFormChange('status', e.target.value)}
                  className="w-full px-4 py-2 bg-glass border border-glass-2 rounded-xl text-white focus:outline-none focus:border-gold"
                >
                  <option value="draft">Draft</option>
                  <option value="published">Published</option>
                  <option value="archived">Archived</option>
                </select>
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
                  {isEditing ? 'Update Service' : 'Create Service'}
                </Button>
              </div>
            </form>
          </GlassCard>
        )}

        <GlassCard className="p-6">
          <h2 className="text-xl font-semibold text-white mb-4">Services ({services.length})</h2>
          {services.length === 0 ? (
            <div className="text-center py-8">
              <p className="text-white-glass">No services found. Create your first service!</p>
            </div>
          ) : (
            <div className="space-y-4">
              {services.map((service) => (
                <div 
                  key={service._id} 
                  className={`p-4 rounded-lg border ${
                    selectedService?._id === service._id
                      ? 'border-gold bg-glass-2'
                      : 'border-glass bg-glass hover:bg-glass-2'
                  }`}
                >
                  <div className="flex justify-between items-start">
                    <div className="flex items-start">
                      <Move className="w-5 h-5 text-white-glass mr-3 mt-1" />
                      <div>
                        <h3 className="font-medium text-white">{service.title}</h3>
                        <p className="text-sm text-white-glass mt-1">{service.description}</p>
                        {service.features.length > 0 && (
                          <ul className="text-xs text-white-glass mt-2">
                            {service.features.slice(0, 3).map((feature, index) => (
                              <li key={index} className="flex items-center">
                                <div className="w-1.5 h-1.5 bg-gold rounded-full mr-2"></div>
                                {feature}
                              </li>
                            ))}
                            {service.features.length > 3 && (
                              <li className="text-xs text-gold">+{service.features.length - 3} more features</li>
                            )}
                          </ul>
                        )}
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <span className={`px-2 py-1 rounded-full text-xs text-white ${getStatusColor(service.status)}`}>
                        {service.status}
                      </span>
                    </div>
                  </div>
                  <div className="flex justify-between items-center mt-3">
                    <span className="text-xs text-white-glass">
                      {new Date(service.createdAt).toLocaleDateString()}
                    </span>
                    <div className="flex gap-2">
                      <Button 
                        variant="secondary" 
                        size="sm" 
                        icon={Edit}
                        onClick={() => handleEdit(service)}
                      >
                        Edit
                      </Button>
                      <Button 
                        variant="secondary" 
                        size="sm" 
                        icon={Trash2}
                        className="bg-red-500 hover:bg-red-600 text-white"
                        onClick={() => handleDelete(service._id)}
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