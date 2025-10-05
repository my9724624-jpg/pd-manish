import React, { useState, useEffect } from 'react';
import { GlassCard } from '../../components/ui/GlassCard';
import { Button } from '../../components/ui/Button';
import { Input } from '../../components/ui/Input';

interface Feedback {
  _id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  status: 'new' | 'reviewed' | 'resolved' | 'archived';
  priority: 'low' | 'medium' | 'high';
  createdAt: string;
  updatedAt: string;
}

export const AdminFeedback: React.FC = () => {
  const [feedbackList, setFeedbackList] = useState<Feedback[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedFeedback, setSelectedFeedback] = useState<Feedback | null>(null);
  const [isEditing, setIsEditing] = useState(false);
  const [editForm, setEditForm] = useState<Partial<Feedback>>({});
  const [isAdding, setIsAdding] = useState(false);
  const [addForm, setAddForm] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
    status: 'new' as 'new' | 'reviewed' | 'resolved' | 'archived',
    priority: 'medium' as 'low' | 'medium' | 'high'
  });

  useEffect(() => {
    fetchFeedback();
  }, []);

  const fetchFeedback = async () => {
    try {
      const response = await fetch('/admin/api/feedback', {
        credentials: 'include'
      });
      if (response.ok) {
        const data = await response.json();
        setFeedbackList(data);
      } else {
        console.error('Failed to fetch feedback');
      }
    } catch (error) {
      console.error('Error fetching feedback:', error);
    } finally {
      setLoading(false);
    }
  };

  const updateFeedbackStatus = async (id: string, status: Feedback['status']) => {
    try {
      const response = await fetch(`/admin/api/feedback/${id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        credentials: 'include',
        body: JSON.stringify({ status }),
      });

      if (response.ok) {
        const updatedFeedback = await response.json();
        setFeedbackList(prev => 
          prev.map(item => item._id === id ? updatedFeedback : item)
        );
        
        if (selectedFeedback && selectedFeedback._id === id) {
          setSelectedFeedback(updatedFeedback);
        }
      } else {
        console.error('Failed to update feedback status');
      }
    } catch (error) {
      console.error('Error updating feedback status:', error);
    }
  };

  const handleEdit = (feedback: Feedback) => {
    setIsEditing(true);
    setEditForm({ ...feedback });
  };

  const handleEditChange = (field: string) => (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setEditForm(prev => ({ ...prev, [field]: e.target.value }));
  };

  const saveEdit = async () => {
    if (!selectedFeedback) return;

    try {
      const response = await fetch(`/admin/api/feedback/${selectedFeedback._id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        credentials: 'include',
        body: JSON.stringify(editForm),
      });

      if (response.ok) {
        const updatedFeedback = await response.json();
        setFeedbackList(prev => 
          prev.map(item => item._id === selectedFeedback._id ? updatedFeedback : item)
        );
        setSelectedFeedback(updatedFeedback);
        setIsEditing(false);
        setEditForm({});
      } else {
        console.error('Failed to update feedback');
      }
    } catch (error) {
      console.error('Error updating feedback:', error);
    }
  };

  const handleAddChange = (field: string) => (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setAddForm(prev => ({ ...prev, [field]: e.target.value }));
  };

  const saveNewFeedback = async () => {
    try {
      const response = await fetch('/admin/api/feedback', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        credentials: 'include',
        body: JSON.stringify(addForm),
      });

      if (response.ok) {
        const newFeedback = await response.json();
        // Refresh the feedback list
        fetchFeedback();
        setIsAdding(false);
        // Reset form
        setAddForm({
          name: '',
          email: '',
          subject: '',
          message: '',
          status: 'new',
          priority: 'medium'
        });
      } else {
        console.error('Failed to add feedback');
      }
    } catch (error) {
      console.error('Error adding feedback:', error);
    }
  };

  const deleteFeedback = async (id: string) => {
    if (!window.confirm('Are you sure you want to delete this feedback?')) return;

    try {
      const response = await fetch(`/admin/api/feedback/${id}`, {
        method: 'DELETE',
        credentials: 'include'
      });

      if (response.ok) {
        setFeedbackList(prev => prev.filter(item => item._id !== id));
        if (selectedFeedback && selectedFeedback._id === id) {
          setSelectedFeedback(null);
        }
        // If we're editing the deleted item, exit edit mode
        if (isEditing) {
          setIsEditing(false);
        }
      } else {
        console.error('Failed to delete feedback');
      }
    } catch (error) {
      console.error('Error deleting feedback:', error);
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'new': return 'bg-blue-500';
      case 'reviewed': return 'bg-yellow-500';
      case 'resolved': return 'bg-green-500';
      case 'archived': return 'bg-gray-500';
      default: return 'bg-gray-500';
    }
  };

  if (loading) {
    return (
      <div className="p-6">
        <GlassCard className="p-8">
          <div className="text-center">Loading feedback...</div>
        </GlassCard>
      </div>
    );
  }

  return (
    <div className="p-6">
      <div className="mb-8">
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold text-white mb-2">Feedback Management</h1>
            <p className="text-white-glass">Manage and respond to user feedback</p>
          </div>
          <Button 
            variant="primary" 
            onClick={() => setIsAdding(true)}
          >
            Add New Feedback
          </Button>
        </div>
      </div>

      {isAdding && (
        <GlassCard className="p-6 mb-6">
          <h2 className="text-xl font-semibold text-white mb-4">Add New Feedback</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Input
              label="Name"
              value={addForm.name}
              onChange={handleAddChange('name')}
              placeholder="John Doe"
            />
            <Input
              label="Email"
              type="email"
              value={addForm.email}
              onChange={handleAddChange('email')}
              placeholder="john@example.com"
            />
            <Input
              label="Subject"
              value={addForm.subject}
              onChange={handleAddChange('subject')}
              placeholder="Feedback subject"
            />
            <div>
              <label className="block text-sm font-medium text-white-glass mb-2">Status</label>
              <select
                value={addForm.status}
                onChange={(e) => setAddForm(prev => ({ ...prev, status: e.target.value as any }))}
                className="w-full px-4 py-3 bg-glass border border-glass-2 rounded-xl text-white focus:outline-none focus:border-gold"
              >
                <option value="new">New</option>
                <option value="reviewed">Reviewed</option>
                <option value="resolved">Resolved</option>
                <option value="archived">Archived</option>
              </select>
            </div>
            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-white-glass mb-2">Message</label>
              <textarea
                value={addForm.message}
                onChange={handleAddChange('message')}
                placeholder="Feedback message"
                rows={4}
                className="w-full px-4 py-3 bg-glass border border-glass-2 rounded-xl text-white placeholder-white-glass focus:outline-none focus:border-gold"
              />
            </div>
          </div>
          <div className="flex justify-end gap-2 mt-4">
            <Button variant="secondary" onClick={() => setIsAdding(false)}>
              Cancel
            </Button>
            <Button variant="primary" onClick={saveNewFeedback}>
              Save Feedback
            </Button>
          </div>
        </GlassCard>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Feedback List */}
        <div className="lg:col-span-1">
          <GlassCard className="p-6">
            <h2 className="text-xl font-semibold text-white mb-4">Feedback Items ({feedbackList.length})</h2>
            <div className="space-y-4 max-h-[600px] overflow-y-auto">
              {feedbackList.length === 0 ? (
                <p className="text-white-glass text-center py-4">No feedback yet</p>
              ) : (
                feedbackList.map((feedback) => (
                  <div
                    key={feedback._id}
                    className={`p-4 rounded-lg cursor-pointer transition-all ${
                      selectedFeedback?._id === feedback._id
                        ? 'bg-glass-2 border border-gold'
                        : 'bg-glass hover:bg-glass-2'
                    }`}
                    onClick={() => {
                      setSelectedFeedback(feedback);
                      setIsEditing(false);
                    }}
                  >
                    <div className="flex justify-between items-start">
                      <h3 className="font-medium text-white truncate">{feedback.subject}</h3>
                      <span className={`px-2 py-1 rounded-full text-xs text-white ${getStatusColor(feedback.status)}`}>
                        {feedback.status}
                      </span>
                    </div>
                    <p className="text-sm text-white-glass mt-2 truncate">{feedback.message}</p>
                    <div className="flex justify-between items-center mt-3">
                      <span className="text-xs text-white-glass">{feedback.name}</span>
                      <span className="text-xs text-white-glass">
                        {new Date(feedback.createdAt).toLocaleDateString()}
                      </span>
                    </div>
                  </div>
                ))
              )}
            </div>
          </GlassCard>
        </div>

        {/* Feedback Details */}
        <div className="lg:col-span-2">
          {selectedFeedback ? (
            <GlassCard className="p-6">
              {isEditing ? (
                <div>
                  <h2 className="text-2xl font-bold text-white mb-6">Edit Feedback</h2>
                  <div className="space-y-4">
                    <Input
                      label="Name"
                      value={editForm.name || ''}
                      onChange={handleEditChange('name')}
                    />
                    <Input
                      label="Email"
                      type="email"
                      value={editForm.email || ''}
                      onChange={handleEditChange('email')}
                    />
                    <Input
                      label="Subject"
                      value={editForm.subject || ''}
                      onChange={handleEditChange('subject')}
                    />
                    <div>
                      <label className="block text-sm font-medium text-white-glass mb-2">Status</label>
                      <select
                        value={editForm.status || selectedFeedback.status}
                        onChange={(e) => setEditForm(prev => ({ ...prev, status: e.target.value as any }))}
                        className="w-full px-4 py-3 bg-glass border border-glass-2 rounded-xl text-white focus:outline-none focus:border-gold"
                      >
                        <option value="new">New</option>
                        <option value="reviewed">Reviewed</option>
                        <option value="resolved">Resolved</option>
                        <option value="archived">Archived</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-white-glass mb-2">Message</label>
                      <textarea
                        value={editForm.message || ''}
                        onChange={handleEditChange('message')}
                        rows={6}
                        className="w-full px-4 py-3 bg-glass border border-glass-2 rounded-xl text-white placeholder-white-glass focus:outline-none focus:border-gold"
                      />
                    </div>
                  </div>
                  <div className="flex justify-end gap-2 mt-6">
                    <Button variant="secondary" onClick={() => setIsEditing(false)}>
                      Cancel
                    </Button>
                    <Button variant="primary" onClick={saveEdit}>
                      Save Changes
                    </Button>
                  </div>
                </div>
              ) : (
                <div>
                  <div className="flex justify-between items-start mb-6">
                    <div>
                      <h2 className="text-2xl font-bold text-white">{selectedFeedback.subject}</h2>
                      <div className="flex items-center mt-2">
                        <span className="text-white-glass mr-4">{selectedFeedback.name}</span>
                        <span className="text-white-glass">{selectedFeedback.email}</span>
                      </div>
                    </div>
                    <span className={`px-3 py-1 rounded-full text-sm text-white ${getStatusColor(selectedFeedback.status)}`}>
                      {selectedFeedback.status}
                    </span>
                  </div>

                  <div className="mb-6">
                    <p className="text-white-glass whitespace-pre-wrap">{selectedFeedback.message}</p>
                  </div>

                  <div className="flex flex-wrap gap-2 mb-6">
                    <Button
                      variant={selectedFeedback.status === 'new' ? 'primary' : 'secondary'}
                      onClick={() => updateFeedbackStatus(selectedFeedback._id, 'new')}
                      size="sm"
                    >
                      New
                    </Button>
                    <Button
                      variant={selectedFeedback.status === 'reviewed' ? 'primary' : 'secondary'}
                      onClick={() => updateFeedbackStatus(selectedFeedback._id, 'reviewed')}
                      size="sm"
                    >
                      Reviewed
                    </Button>
                    <Button
                      variant={selectedFeedback.status === 'resolved' ? 'primary' : 'secondary'}
                      onClick={() => updateFeedbackStatus(selectedFeedback._id, 'resolved')}
                      size="sm"
                    >
                      Resolved
                    </Button>
                    <Button
                      variant={selectedFeedback.status === 'archived' ? 'primary' : 'secondary'}
                      onClick={() => updateFeedbackStatus(selectedFeedback._id, 'archived')}
                      size="sm"
                    >
                      Archived
                    </Button>
                  </div>

                  <div className="flex justify-between items-center">
                    <div className="text-sm text-white-glass">
                      <p>Submitted: {new Date(selectedFeedback.createdAt).toLocaleString()}</p>
                      <p>Updated: {new Date(selectedFeedback.updatedAt).toLocaleString()}</p>
                    </div>
                    <div className="flex gap-2">
                      <Button variant="secondary" onClick={() => handleEdit(selectedFeedback)}>
                        Edit
                      </Button>
                      <Button 
                        variant="secondary" 
                        onClick={() => deleteFeedback(selectedFeedback._id)}
                        className="bg-red-500 hover:bg-red-600 text-white"
                      >
                        Delete
                      </Button>
                    </div>
                  </div>
                </div>
              )}
            </GlassCard>
          ) : (
            <GlassCard className="p-12 text-center">
              <p className="text-white-glass">Select a feedback item to view details</p>
            </GlassCard>
          )}
        </div>
      </div>
    </div>
  );
};