import React, { useState, useEffect } from 'react';
import { Plus, Edit, Trash2 } from 'lucide-react';
import { GlassCard } from '../../components/ui/GlassCard';
import { Button } from '../../components/ui/Button';
import { Input } from '../../components/ui/Input';
import { AdminLayout } from '../../components/admin/AdminLayout';

interface Article {
  _id: string;
  title: string;
  slug: string;
  excerpt?: string;
  status: string;
  createdAt: string;
  updatedAt: string;
}

export const AdminArticles: React.FC = () => {
  const [articles, setArticles] = useState<Article[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedArticle, setSelectedArticle] = useState<Article | null>(null);
  const [isEditing, setIsEditing] = useState(false);
  const [isAdding, setIsAdding] = useState(false);
  const [formData, setFormData] = useState({
    title: '',
    slug: '',
    content: '',
    excerpt: '',
    featured_image: '',
    tags: '',
    category: '',
    author: '',
    status: 'draft',
    meta_title: '',
    meta_description: ''
  });

  useEffect(() => {
    fetchArticles();
  }, []);

  const fetchArticles = async () => {
    try {
      const response = await fetch('/admin/api/articles', {
        credentials: 'include'
      });
      if (response.ok) {
        const data = await response.json();
        setArticles(data);
      } else {
        console.error('Failed to fetch articles');
      }
    } catch (error) {
      console.error('Error fetching articles:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleAddNew = () => {
    setIsAdding(true);
    setIsEditing(false);
    setSelectedArticle(null);
    setFormData({
      title: '',
      slug: '',
      content: '',
      excerpt: '',
      featured_image: '',
      tags: '',
      category: '',
      author: '',
      status: 'draft',
      meta_title: '',
      meta_description: ''
    });
  };

  const handleEdit = (article: Article) => {
    setIsEditing(true);
    setIsAdding(false);
    setSelectedArticle(article);
    // In a real implementation, you would fetch the full article data
    setFormData({
      title: article.title,
      slug: article.slug,
      content: '',
      excerpt: article.excerpt || '',
      featured_image: '',
      tags: '',
      category: '',
      author: '',
      status: article.status,
      meta_title: '',
      meta_description: ''
    });
  };

  const handleDelete = async (id: string) => {
    if (!window.confirm('Are you sure you want to delete this article?')) return;

    try {
      const response = await fetch(`/admin/api/articles/${id}`, {
        method: 'DELETE',
        credentials: 'include'
      });

      if (response.ok) {
        setArticles(prev => prev.filter(article => article._id !== id));
        if (selectedArticle && selectedArticle._id === id) {
          setSelectedArticle(null);
        }
      } else {
        console.error('Failed to delete article');
      }
    } catch (error) {
      console.error('Error deleting article:', error);
    }
  };

  const handleFormChange = (field: string) => (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setFormData(prev => ({ ...prev, [field]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      const url = isEditing && selectedArticle 
        ? `/admin/api/articles/${selectedArticle._id}` 
        : '/admin/api/articles';
      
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
        const savedArticle = await response.json();
        if (isEditing) {
          setArticles(prev => 
            prev.map(article => 
              article._id === selectedArticle?._id ? savedArticle : article
            )
          );
          setSelectedArticle(savedArticle);
        } else {
          setArticles(prev => [savedArticle, ...prev]);
          setSelectedArticle(savedArticle);
        }
        setIsAdding(false);
        setIsEditing(false);
      } else {
        console.error('Failed to save article');
      }
    } catch (error) {
      console.error('Error saving article:', error);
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
            <p className="text-white-glass">Loading articles...</p>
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
            <h1 className="text-3xl font-bold text-white">Articles</h1>
            <p className="text-white-glass">Manage blog posts and articles</p>
          </div>
          <Button icon={Plus} onClick={handleAddNew}>
            Create Article
          </Button>
        </div>

        {(isAdding || isEditing) && (
          <GlassCard className="p-6">
            <h2 className="text-xl font-semibold text-white mb-4">
              {isEditing ? 'Edit Article' : 'Create New Article'}
            </h2>
            <form onSubmit={handleSubmit} className="space-y-4">
              <Input
                label="Title"
                value={formData.title}
                onChange={handleFormChange('title')}
                placeholder="Article title"
                required
              />
              <Input
                label="Slug"
                value={formData.slug}
                onChange={handleFormChange('slug')}
                placeholder="article-slug"
                required
              />
              <div>
                <label className="block text-sm font-medium text-white-glass mb-2">Content</label>
                <textarea
                  value={formData.content}
                  onChange={handleFormChange('content')}
                  placeholder="Article content"
                  rows={6}
                  className="w-full px-4 py-3 bg-glass border border-glass-2 rounded-xl text-white placeholder-white-glass focus:outline-none focus:border-gold"
                  required
                />
              </div>
              <Input
                label="Excerpt"
                value={formData.excerpt}
                onChange={handleFormChange('excerpt')}
                placeholder="Brief description"
              />
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Input
                  label="Featured Image URL"
                  value={formData.featured_image}
                  onChange={handleFormChange('featured_image')}
                  placeholder="https://example.com/image.jpg"
                />
                <Input
                  label="Tags (comma separated)"
                  value={formData.tags}
                  onChange={handleFormChange('tags')}
                  placeholder="tag1, tag2, tag3"
                />
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Input
                  label="Category"
                  value={formData.category}
                  onChange={handleFormChange('category')}
                  placeholder="Technology"
                />
                <Input
                  label="Author"
                  value={formData.author}
                  onChange={handleFormChange('author')}
                  placeholder="Author name"
                />
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-white-glass mb-2">Status</label>
                  <select
                    value={formData.status}
                    onChange={handleFormChange('status')}
                    className="w-full px-4 py-3 bg-glass border border-glass-2 rounded-xl text-white focus:outline-none focus:border-gold"
                  >
                    <option value="draft">Draft</option>
                    <option value="published">Published</option>
                    <option value="archived">Archived</option>
                  </select>
                </div>
                <Input
                  label="Meta Title"
                  value={formData.meta_title}
                  onChange={handleFormChange('meta_title')}
                  placeholder="SEO title"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-white-glass mb-2">Meta Description</label>
                <textarea
                  value={formData.meta_description}
                  onChange={handleFormChange('meta_description')}
                  placeholder="SEO description"
                  rows={3}
                  className="w-full px-4 py-3 bg-glass border border-glass-2 rounded-xl text-white placeholder-white-glass focus:outline-none focus:border-gold"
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
                  {isEditing ? 'Update Article' : 'Create Article'}
                </Button>
              </div>
            </form>
          </GlassCard>
        )}

        <GlassCard className="p-6">
          <h2 className="text-xl font-semibold text-white mb-4">Articles ({articles.length})</h2>
          {articles.length === 0 ? (
            <div className="text-center py-8">
              <p className="text-white-glass">No articles found. Create your first article!</p>
            </div>
          ) : (
            <div className="space-y-4">
              {articles.map((article) => (
                <div 
                  key={article._id} 
                  className={`p-4 rounded-lg border ${
                    selectedArticle?._id === article._id
                      ? 'border-gold bg-glass-2'
                      : 'border-glass bg-glass hover:bg-glass-2'
                  }`}
                >
                  <div className="flex justify-between items-start">
                    <div>
                      <h3 className="font-medium text-white">{article.title}</h3>
                      <p className="text-sm text-white-glass mt-1">{article.excerpt}</p>
                    </div>
                    <div className="flex gap-2">
                      <span className={`px-2 py-1 rounded-full text-xs text-white ${getStatusColor(article.status)}`}>
                        {article.status}
                      </span>
                    </div>
                  </div>
                  <div className="flex justify-between items-center mt-3">
                    <span className="text-xs text-white-glass">
                      {new Date(article.createdAt).toLocaleDateString()}
                    </span>
                    <div className="flex gap-2">
                      <Button 
                        variant="secondary" 
                        size="sm" 
                        icon={Edit}
                        onClick={() => handleEdit(article)}
                      >
                        Edit
                      </Button>
                      <Button 
                        variant="secondary" 
                        size="sm" 
                        icon={Trash2}
                        className="bg-red-500 hover:bg-red-600 text-white"
                        onClick={() => handleDelete(article._id)}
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