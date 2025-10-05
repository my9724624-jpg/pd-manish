import React, { useState, useEffect } from 'react';
import { Plus, Edit, Trash2 } from 'lucide-react';
import { GlassCard } from '../../components/ui/GlassCard';
import { Button } from '../../components/ui/Button';
import { Input } from '../../components/ui/Input';
import { AdminLayout } from '../../components/admin/AdminLayout';

interface PortfolioItem {
  _id: string;
  title: string;
  description: string;
  image?: string;
  category: string;
  tags?: string[];
  client?: string;
  project_date?: string;
  project_url?: string;
  status: string;
  featured: boolean;
  createdAt: string;
  updatedAt: string;
}

export const AdminPortfolio: React.FC = () => {
  const [portfolioItems, setPortfolioItems] = useState<PortfolioItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedItem, setSelectedItem] = useState<PortfolioItem | null>(null);
  const [isEditing, setIsEditing] = useState(false);
  const [isAdding, setIsAdding] = useState(false);
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    image: '',
    category: '',
    client: '',
    project_date: '',
    project_url: '',
    status: 'draft',
    featured: false,
    tags: ''
  });

  useEffect(() => {
    fetchPortfolioItems();
  }, []);

  const fetchPortfolioItems = async () => {
    try {
      const response = await fetch('/admin/api/portfolio', {
        credentials: 'include'
      });
      if (response.ok) {
        const data = await response.json();
        setPortfolioItems(data);
      } else {
        console.error('Failed to fetch portfolio items');
      }
    } catch (error) {
      console.error('Error fetching portfolio items:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleAddNew = () => {
    setIsAdding(true);
    setIsEditing(false);
    setSelectedItem(null);
    setFormData({
      title: '',
      description: '',
      image: '',
      category: '',
      client: '',
      project_date: '',
      project_url: '',
      status: 'draft',
      featured: false,
      tags: ''
    });
  };

  const handleEdit = (item: PortfolioItem) => {
    setIsEditing(true);
    setIsAdding(false);
    setSelectedItem(item);
    setFormData({
      title: item.title,
      description: item.description,
      image: item.image || '',
      category: item.category,
      client: item.client || '',
      project_date: item.project_date ? new Date(item.project_date).toISOString().slice(0, 10) : '',
      project_url: item.project_url || '',
      status: item.status,
      featured: item.featured || false,
      tags: item.tags?.join(', ') || ''
    });
  };

  const handleDelete = async (id: string) => {
    if (!window.confirm('Are you sure you want to delete this portfolio item?')) return;

    try {
      const response = await fetch(`/admin/api/portfolio/${id}`, {
        method: 'DELETE',
        credentials: 'include'
      });

      if (response.ok) {
        setPortfolioItems(prev => prev.filter(item => item._id !== id));
        if (selectedItem && selectedItem._id === id) {
          setSelectedItem(null);
        }
      } else {
        console.error('Failed to delete portfolio item');
      }
    } catch (error) {
      console.error('Error deleting portfolio item:', error);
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
      const url = isEditing && selectedItem 
        ? `/admin/api/portfolio/${selectedItem._id}` 
        : '/admin/api/portfolio';
      
      const method = isEditing ? 'PUT' : 'POST';

      const response = await fetch(url, {
        method,
        headers: {
          'Content-Type': 'application/json',
        },
        credentials: 'include',
        body: JSON.stringify({
          ...formData,
          tags: formData.tags ? formData.tags.split(',').map(tag => tag.trim()) : []
        }),
      });

      if (response.ok) {
        const savedItem = await response.json();
        if (isEditing) {
          setPortfolioItems(prev => 
            prev.map(item => 
              item._id === selectedItem?._id ? savedItem : item
            )
          );
          setSelectedItem(savedItem);
        } else {
          setPortfolioItems(prev => [savedItem, ...prev]);
          setSelectedItem(savedItem);
        }
        setIsAdding(false);
        setIsEditing(false);
      } else {
        console.error('Failed to save portfolio item');
      }
    } catch (error) {
      console.error('Error saving portfolio item:', error);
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
            <p className="text-white-glass">Loading portfolio items...</p>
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
            <h1 className="text-3xl font-bold text-white">Portfolio</h1>
            <p className="text-white-glass">Manage portfolio items</p>
          </div>
          <Button icon={Plus} onClick={handleAddNew}>
            Add Portfolio Item
          </Button>
        </div>

        {(isAdding || isEditing) && (
          <GlassCard className="p-6">
            <h2 className="text-xl font-semibold text-white mb-4">
              {isEditing ? 'Edit Portfolio Item' : 'Add New Portfolio Item'}
            </h2>
            <form onSubmit={handleSubmit} className="space-y-4">
              <Input
                label="Title"
                value={formData.title}
                onChange={handleFormChange('title')}
                placeholder="Project title"
                required
              />
              <div>
                <label className="block text-sm font-medium text-white-glass mb-2">Description</label>
                <textarea
                  value={formData.description}
                  onChange={handleFormChange('description')}
                  placeholder="Project description"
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
                <Input
                  label="Category"
                  value={formData.category}
                  onChange={handleFormChange('category')}
                  placeholder="Web Design, Mobile App, etc."
                  required
                />
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Input
                  label="Client"
                  value={formData.client}
                  onChange={handleFormChange('client')}
                  placeholder="Client name"
                />
                <Input
                  label="Project Date"
                  type="date"
                  value={formData.project_date}
                  onChange={handleFormChange('project_date')}
                />
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Input
                  label="Project URL"
                  value={formData.project_url}
                  onChange={handleFormChange('project_url')}
                  placeholder="https://example.com/project"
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
                    <option value="archived">Archived</option>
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
                    Featured Item
                  </label>
                </div>
                <Input
                  label="Tags (comma separated)"
                  value={formData.tags}
                  onChange={handleFormChange('tags')}
                  placeholder="react, nodejs, mongodb"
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
                  {isEditing ? 'Update Item' : 'Add Item'}
                </Button>
              </div>
            </form>
          </GlassCard>
        )}

        <GlassCard className="p-6">
          <h2 className="text-xl font-semibold text-white mb-4">Portfolio Items ({portfolioItems.length})</h2>
          {portfolioItems.length === 0 ? (
            <div className="text-center py-8">
              <p className="text-white-glass">No portfolio items found. Add your first item!</p>
            </div>
          ) : (
            <div className="space-y-4">
              {portfolioItems.map((item) => (
                <div 
                  key={item._id} 
                  className={`p-4 rounded-lg border ${
                    selectedItem?._id === item._id
                      ? 'border-gold bg-glass-2'
                      : 'border-glass bg-glass hover:bg-glass-2'
                  }`}
                >
                  <div className="flex justify-between items-start">
                    <div>
                      <h3 className="font-medium text-white">{item.title}</h3>
                      <p className="text-sm text-white-glass mt-1">{item.description}</p>
                      <p className="text-sm text-white-glass mt-2">
                        Category: {item.category}
                      </p>
                    </div>
                    <div className="flex gap-2">
                      <span className={`px-2 py-1 rounded-full text-xs text-white ${getStatusColor(item.status)}`}>
                        {item.status}
                      </span>
                      {item.featured && (
                        <span className="px-2 py-1 rounded-full text-xs text-white bg-blue-500">
                          Featured
                        </span>
                      )}
                    </div>
                  </div>
                  <div className="flex justify-between items-center mt-3">
                    <span className="text-xs text-white-glass">
                      {new Date(item.createdAt).toLocaleDateString()}
                    </span>
                    <div className="flex gap-2">
                      <Button 
                        variant="secondary" 
                        size="sm" 
                        icon={Edit}
                        onClick={() => handleEdit(item)}
                      >
                        Edit
                      </Button>
                      <Button 
                        variant="secondary" 
                        size="sm" 
                        icon={Trash2}
                        className="bg-red-500 hover:bg-red-600 text-white"
                        onClick={() => handleDelete(item._id)}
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