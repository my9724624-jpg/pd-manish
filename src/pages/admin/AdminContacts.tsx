import React, { useState, useEffect } from 'react';
import { GlassCard } from '../../components/ui/GlassCard';
import { Button } from '../../components/ui/Button';
import { Input } from '../../components/ui/Input';

interface Contact {
  _id: string;
  name: string;
  email: string;
  phone: string;
  company_name: string;
  country: string;
  job_title: string;
  job_details: string;
  preferred_contact_time: string;
  status: 'new' | 'processing' | 'completed' | 'cancelled';
  hunted_results_sent: boolean;
  hunted_results: {
    matches: Array<{
      title: string;
      company: string;
      location: string;
      url: string;
      summary: string;
      relevance_score: number;
      salary?: string;
      job_type?: string;
      remote_option?: boolean;
      posted_date?: string;
      application_deadline?: string;
    }>;
    solutions: Array<{
      solution_name: string;
      description: string;
      benefits: string[];
      implementation_steps: string[];
      estimated_timeframe: string;
      success_probability: number;
    }>;
  };
  priority: 'low' | 'medium' | 'high';
  assigned_to?: string;
  notes?: string;
  job_hunt_id?: string;
  createdAt: string;
  updatedAt: string;
}

export const AdminContacts: React.FC = () => {
  const [contactList, setContactList] = useState<Contact[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedContact, setSelectedContact] = useState<Contact | null>(null);
  const [isEditing, setIsEditing] = useState(false);
  const [editForm, setEditForm] = useState<Partial<Contact>>({});
  const [isAdding, setIsAdding] = useState(false);
  const [addForm, setAddForm] = useState({
    name: '',
    email: '',
    phone: '',
    company_name: '',
    country: '',
    job_title: '',
    job_details: '',
    preferred_contact_time: '',
    status: 'new' as 'new' | 'processing' | 'completed' | 'cancelled',
    priority: 'medium' as 'low' | 'medium' | 'high',
    assigned_to: '',
    notes: ''
  });

  useEffect(() => {
    fetchContacts();
  }, []);

  const fetchContacts = async () => {
    try {
      const response = await fetch('/admin/api/contacts', {
        credentials: 'include'
      });
      if (response.ok) {
        const data = await response.json();
        setContactList(data);
      } else {
        console.error('Failed to fetch contacts');
      }
    } catch (error) {
      console.error('Error fetching contacts:', error);
    } finally {
      setLoading(false);
    }
  };

  const updateContactStatus = async (id: string, status: Contact['status']) => {
    try {
      const response = await fetch(`/admin/api/contacts/${id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        credentials: 'include',
        body: JSON.stringify({ status }),
      });

      if (response.ok) {
        const updatedContact = await response.json();
        setContactList(prev => 
          prev.map(item => item._id === id ? updatedContact : item)
        );
        
        if (selectedContact && selectedContact._id === id) {
          setSelectedContact(updatedContact);
        }
      } else {
        console.error('Failed to update contact status');
      }
    } catch (error) {
      console.error('Error updating contact status:', error);
    }
  };

  const handleEdit = (contact: Contact) => {
    setIsEditing(true);
    setEditForm({ ...contact });
  };

  const handleEditChange = (field: string) => (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setEditForm(prev => ({ ...prev, [field]: e.target.value }));
  };

  const saveEdit = async () => {
    if (!selectedContact) return;

    try {
      const response = await fetch(`/admin/api/contacts/${selectedContact._id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        credentials: 'include',
        body: JSON.stringify(editForm),
      });

      if (response.ok) {
        const updatedContact = await response.json();
        setContactList(prev => 
          prev.map(item => item._id === selectedContact._id ? updatedContact : item)
        );
        setSelectedContact(updatedContact);
        setIsEditing(false);
        setEditForm({});
      } else {
        console.error('Failed to update contact');
      }
    } catch (error) {
      console.error('Error updating contact:', error);
    }
  };

  const handleAddChange = (field: string) => (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setAddForm(prev => ({ ...prev, [field]: e.target.value }));
  };

  const saveNewContact = async () => {
    try {
      const response = await fetch('/admin/api/contacts', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        credentials: 'include',
        body: JSON.stringify(addForm),
      });

      if (response.ok) {
        const newContact = await response.json();
        // Refresh the contact list
        fetchContacts();
        setIsAdding(false);
        // Reset form
        setAddForm({
          name: '',
          email: '',
          phone: '',
          company_name: '',
          country: '',
          job_title: '',
          job_details: '',
          preferred_contact_time: '',
          status: 'new',
          priority: 'medium',
          assigned_to: '',
          notes: ''
        });
      } else {
        console.error('Failed to add contact');
      }
    } catch (error) {
      console.error('Error adding contact:', error);
    }
  };

  const deleteContact = async (id: string) => {
    if (!window.confirm('Are you sure you want to delete this contact?')) return;

    try {
      const response = await fetch(`/admin/api/contacts/${id}`, {
        method: 'DELETE',
      });

      if (response.ok) {
        setContactList(prev => prev.filter(item => item._id !== id));
        if (selectedContact && selectedContact._id === id) {
          setSelectedContact(null);
        }
        // If we're editing the deleted item, exit edit mode
        if (isEditing) {
          setIsEditing(false);
        }
      } else {
        console.error('Failed to delete contact');
      }
    } catch (error) {
      console.error('Error deleting contact:', error);
    }
  };

  const runJobHunt = async (id: string) => {
    try {
      const response = await fetch(`/admin/api/contacts/${id}/run-hunt`, {
        method: 'POST',
      });

      if (response.ok) {
        const result = await response.json();
        alert('Job hunt initiated successfully!');
        // Refresh the contact list to show updated status
        fetchContacts();
      } else {
        const error = await response.json();
        alert(`Failed to initiate job hunt: ${error.error}`);
      }
    } catch (error) {
      console.error('Error initiating job hunt:', error);
      alert('Error initiating job hunt');
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'new': return 'bg-blue-500';
      case 'processing': return 'bg-yellow-500';
      case 'completed': return 'bg-green-500';
      case 'cancelled': return 'bg-gray-500';
      default: return 'bg-gray-500';
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high': return 'bg-red-500';
      case 'medium': return 'bg-yellow-500';
      case 'low': return 'bg-green-500';
      default: return 'bg-gray-500';
    }
  };

  if (loading) {
    return (
      <div className="p-6">
        <GlassCard className="p-8">
          <div className="text-center">Loading contacts...</div>
        </GlassCard>
      </div>
    );
  }

  return (
    <div className="p-6">
      <div className="mb-8">
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold text-white mb-2">Contact Management</h1>
            <p className="text-white-glass">Manage and process contact submissions</p>
          </div>
          <Button 
            variant="primary" 
            onClick={() => setIsAdding(true)}
          >
            Add New Contact
          </Button>
        </div>
      </div>

      {isAdding && (
        <GlassCard className="p-6 mb-6">
          <h2 className="text-xl font-semibold text-white mb-4">Add New Contact</h2>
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
              label="Phone"
              value={addForm.phone}
              onChange={handleAddChange('phone')}
              placeholder="+1 234 567 8900"
            />
            <Input
              label="Company Name"
              value={addForm.company_name}
              onChange={handleAddChange('company_name')}
              placeholder="Company Inc."
            />
            <Input
              label="Country"
              value={addForm.country}
              onChange={handleAddChange('country')}
              placeholder="United States"
            />
            <Input
              label="Job Title"
              value={addForm.job_title}
              onChange={handleAddChange('job_title')}
              placeholder="Software Engineer"
            />
            <Input
              label="Preferred Contact Time"
              value={addForm.preferred_contact_time}
              onChange={handleAddChange('preferred_contact_time')}
              placeholder="Morning, Afternoon, Evening"
            />
            <div>
              <label className="block text-sm font-medium text-white-glass mb-2">Priority</label>
              <select
                value={addForm.priority}
                onChange={(e) => setAddForm(prev => ({ ...prev, priority: e.target.value as any }))}
                className="w-full px-4 py-3 bg-glass border border-glass-2 rounded-xl text-white focus:outline-none focus:border-gold"
              >
                <option value="low">Low</option>
                <option value="medium">Medium</option>
                <option value="high">High</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-white-glass mb-2">Status</label>
              <select
                value={addForm.status}
                onChange={(e) => setAddForm(prev => ({ ...prev, status: e.target.value as any }))}
                className="w-full px-4 py-3 bg-glass border border-glass-2 rounded-xl text-white focus:outline-none focus:border-gold"
              >
                <option value="new">New</option>
                <option value="processing">Processing</option>
                <option value="completed">Completed</option>
                <option value="cancelled">Cancelled</option>
              </select>
            </div>
            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-white-glass mb-2">Job Details</label>
              <textarea
                value={addForm.job_details}
                onChange={handleAddChange('job_details')}
                placeholder="Describe the job requirements"
                rows={3}
                className="w-full px-4 py-3 bg-glass border border-glass-2 rounded-xl text-white placeholder-white-glass focus:outline-none focus:border-gold"
              />
            </div>
            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-white-glass mb-2">Notes</label>
              <textarea
                value={addForm.notes}
                onChange={handleAddChange('notes')}
                placeholder="Additional notes"
                rows={2}
                className="w-full px-4 py-3 bg-glass border border-glass-2 rounded-xl text-white placeholder-white-glass focus:outline-none focus:border-gold"
              />
            </div>
          </div>
          <div className="flex justify-end gap-2 mt-4">
            <Button variant="secondary" onClick={() => setIsAdding(false)}>
              Cancel
            </Button>
            <Button variant="primary" onClick={saveNewContact}>
              Save Contact
            </Button>
          </div>
        </GlassCard>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Contact List */}
        <div className="lg:col-span-1">
          <GlassCard className="p-6">
            <h2 className="text-xl font-semibold text-white mb-4">Contacts ({contactList.length})</h2>
            <div className="space-y-4 max-h-[600px] overflow-y-auto">
              {contactList.length === 0 ? (
                <p className="text-white-glass text-center py-4">No contacts yet</p>
              ) : (
                contactList.map((contact) => (
                  <div
                    key={contact._id}
                    className={`p-4 rounded-lg cursor-pointer transition-all ${
                      selectedContact?._id === contact._id
                        ? 'bg-glass-2 border border-gold'
                        : 'bg-glass hover:bg-glass-2'
                    }`}
                    onClick={() => {
                      setSelectedContact(contact);
                      setIsEditing(false);
                    }}
                  >
                    <div className="flex justify-between items-start">
                      <h3 className="font-medium text-white truncate">{contact.name}</h3>
                      <div className="flex gap-1">
                        <span className={`px-2 py-1 rounded-full text-xs text-white ${getStatusColor(contact.status)}`}>
                          {contact.status}
                        </span>
                        <span className={`px-2 py-1 rounded-full text-xs text-white ${getPriorityColor(contact.priority)}`}>
                          {contact.priority}
                        </span>
                      </div>
                    </div>
                    <p className="text-sm text-white-glass mt-2 truncate">{contact.job_title} at {contact.company_name}</p>
                    <div className="flex justify-between items-center mt-3">
                      <span className="text-xs text-white-glass">{contact.email}</span>
                      <span className="text-xs text-white-glass">
                        {new Date(contact.createdAt).toLocaleDateString()}
                      </span>
                    </div>
                  </div>
                ))
              )}
            </div>
          </GlassCard>
        </div>

        {/* Contact Details */}
        <div className="lg:col-span-2">
          {selectedContact ? (
            <GlassCard className="p-6">
              {isEditing ? (
                <div>
                  <h2 className="text-2xl font-bold text-white mb-6">Edit Contact</h2>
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
                      label="Phone"
                      value={editForm.phone || ''}
                      onChange={handleEditChange('phone')}
                    />
                    <Input
                      label="Company Name"
                      value={editForm.company_name || ''}
                      onChange={handleEditChange('company_name')}
                    />
                    <Input
                      label="Country"
                      value={editForm.country || ''}
                      onChange={handleEditChange('country')}
                    />
                    <Input
                      label="Job Title"
                      value={editForm.job_title || ''}
                      onChange={handleEditChange('job_title')}
                    />
                    <Input
                      label="Preferred Contact Time"
                      value={editForm.preferred_contact_time || ''}
                      onChange={handleEditChange('preferred_contact_time')}
                    />
                    <div>
                      <label className="block text-sm font-medium text-white-glass mb-2">Priority</label>
                      <select
                        value={editForm.priority || selectedContact.priority}
                        onChange={(e) => setEditForm(prev => ({ ...prev, priority: e.target.value as any }))}
                        className="w-full px-4 py-3 bg-glass border border-glass-2 rounded-xl text-white focus:outline-none focus:border-gold"
                      >
                        <option value="low">Low</option>
                        <option value="medium">Medium</option>
                        <option value="high">High</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-white-glass mb-2">Status</label>
                      <select
                        value={editForm.status || selectedContact.status}
                        onChange={(e) => setEditForm(prev => ({ ...prev, status: e.target.value as any }))}
                        className="w-full px-4 py-3 bg-glass border border-glass-2 rounded-xl text-white focus:outline-none focus:border-gold"
                      >
                        <option value="new">New</option>
                        <option value="processing">Processing</option>
                        <option value="completed">Completed</option>
                        <option value="cancelled">Cancelled</option>
                      </select>
                    </div>
                    <Input
                      label="Assigned To"
                      value={editForm.assigned_to || ''}
                      onChange={handleEditChange('assigned_to')}
                    />
                    <div>
                      <label className="block text-sm font-medium text-white-glass mb-2">Job Details</label>
                      <textarea
                        value={editForm.job_details || ''}
                        onChange={handleEditChange('job_details')}
                        rows={4}
                        className="w-full px-4 py-3 bg-glass border border-glass-2 rounded-xl text-white placeholder-white-glass focus:outline-none focus:border-gold"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-white-glass mb-2">Notes</label>
                      <textarea
                        value={editForm.notes || ''}
                        onChange={handleEditChange('notes')}
                        rows={3}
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
                      <h2 className="text-2xl font-bold text-white">{selectedContact.name}</h2>
                      <div className="flex items-center mt-2">
                        <span className="text-white-glass mr-4">{selectedContact.job_title} at {selectedContact.company_name}</span>
                        <span className="text-white-glass">{selectedContact.email}</span>
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <span className={`px-3 py-1 rounded-full text-sm text-white ${getStatusColor(selectedContact.status)}`}>
                        {selectedContact.status}
                      </span>
                      <span className={`px-3 py-1 rounded-full text-sm text-white ${getPriorityColor(selectedContact.priority)}`}>
                        {selectedContact.priority}
                      </span>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                    <div>
                      <h3 className="text-lg font-semibold text-white mb-3">Contact Information</h3>
                      <div className="space-y-2">
                        <p className="text-white-glass"><span className="font-medium">Phone:</span> {selectedContact.phone}</p>
                        <p className="text-white-glass"><span className="font-medium">Country:</span> {selectedContact.country}</p>
                        <p className="text-white-glass"><span className="font-medium">Preferred Contact Time:</span> {selectedContact.preferred_contact_time || 'Not specified'}</p>
                        {selectedContact.assigned_to && (
                          <p className="text-white-glass"><span className="font-medium">Assigned To:</span> {selectedContact.assigned_to}</p>
                        )}
                      </div>
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-white mb-3">Job Details</h3>
                      <div className="space-y-2">
                        <p className="text-white-glass whitespace-pre-wrap">{selectedContact.job_details}</p>
                      </div>
                    </div>
                  </div>

                  {selectedContact.notes && (
                    <div className="mb-6">
                      <h3 className="text-lg font-semibold text-white mb-3">Notes</h3>
                      <p className="text-white-glass whitespace-pre-wrap">{selectedContact.notes}</p>
                    </div>
                  )}

                  {/* AI Job Hunt Results */}
                  {selectedContact.hunted_results && (
                    <div className="mb-6">
                      <h3 className="text-lg font-semibold text-white mb-3">AI Job Hunt Results</h3>
                      
                      {/* Job Matches */}
                      {selectedContact.hunted_results.matches && selectedContact.hunted_results.matches.length > 0 && (
                        <div className="mb-6">
                          <h4 className="text-md font-semibold text-white mb-3">Top Job Matches</h4>
                          <div className="space-y-4">
                            {selectedContact.hunted_results.matches.map((match, index) => (
                              <div key={index} className="p-4 bg-glass-2 rounded-lg">
                                <div className="flex justify-between items-start">
                                  <div>
                                    <h5 className="font-medium text-white">{match.title}</h5>
                                    <p className="text-white-glass">{match.company} - {match.location}</p>
                                  </div>
                                  <span className="px-2 py-1 bg-gold text-dark rounded-full text-sm">
                                    {Math.round(match.relevance_score * 100)}% match
                                  </span>
                                </div>
                                <p className="text-white-glass text-sm mt-2">{match.summary}</p>
                                <div className="flex flex-wrap gap-2 mt-3">
                                  {match.salary && (
                                    <span className="px-2 py-1 bg-glass text-white-glass rounded text-xs">
                                      {match.salary}
                                    </span>
                                  )}
                                  {match.job_type && (
                                    <span className="px-2 py-1 bg-glass text-white-glass rounded text-xs">
                                      {match.job_type}
                                    </span>
                                  )}
                                  {match.remote_option && (
                                    <span className="px-2 py-1 bg-glass text-white-glass rounded text-xs">
                                      Remote
                                    </span>
                                  )}
                                </div>
                                <div className="flex justify-between items-center mt-3">
                                  <div className="text-xs text-white-glass">
                                    {match.posted_date && <span>Posted: {match.posted_date}</span>}
                                    {match.application_deadline && (
                                      <span className="ml-2">Deadline: {match.application_deadline}</span>
                                    )}
                                  </div>
                                  <a 
                                    href={match.url} 
                                    target="_blank" 
                                    rel="noopener noreferrer"
                                    className="text-gold hover:underline text-sm"
                                  >
                                    View Details
                                  </a>
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}

                      {/* AI Solutions */}
                      {selectedContact.hunted_results.solutions && selectedContact.hunted_results.solutions.length > 0 && (
                        <div>
                          <h4 className="text-md font-semibold text-white mb-3">AI-Powered Solutions</h4>
                          <div className="space-y-4">
                            {selectedContact.hunted_results.solutions.map((solution, index) => (
                              <div key={index} className="p-4 bg-glass-2 rounded-lg">
                                <div className="flex justify-between items-start">
                                  <h5 className="font-medium text-white">{solution.solution_name}</h5>
                                  <span className="px-2 py-1 bg-gold text-dark rounded-full text-sm">
                                    {Math.round(solution.success_probability * 100)}% success
                                  </span>
                                </div>
                                <p className="text-white-glass text-sm mt-2">{solution.description}</p>
                                
                                <div className="mt-3">
                                  <h6 className="text-xs font-medium text-white mb-1">Benefits:</h6>
                                  <ul className="text-xs text-white-glass list-disc list-inside space-y-1">
                                    {solution.benefits.map((benefit, i) => (
                                      <li key={i}>{benefit}</li>
                                    ))}
                                  </ul>
                                </div>
                                
                                <div className="mt-3">
                                  <h6 className="text-xs font-medium text-white mb-1">Implementation Steps:</h6>
                                  <ol className="text-xs text-white-glass list-decimal list-inside space-y-1">
                                    {solution.implementation_steps.map((step, i) => (
                                      <li key={i}>{step}</li>
                                    ))}
                                  </ol>
                                </div>
                                
                                <div className="flex justify-between items-center mt-3">
                                  <span className="text-xs text-white-glass">
                                    Estimated Timeframe: {solution.estimated_timeframe}
                                  </span>
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  )}

                  <div className="flex flex-wrap gap-2 mb-6">
                    <Button
                      variant={selectedContact.status === 'new' ? 'primary' : 'secondary'}
                      onClick={() => updateContactStatus(selectedContact._id, 'new')}
                      size="sm"
                    >
                      New
                    </Button>
                    <Button
                      variant={selectedContact.status === 'processing' ? 'primary' : 'secondary'}
                      onClick={() => updateContactStatus(selectedContact._id, 'processing')}
                      size="sm"
                    >
                      Processing
                    </Button>
                    <Button
                      variant={selectedContact.status === 'completed' ? 'primary' : 'secondary'}
                      onClick={() => updateContactStatus(selectedContact._id, 'completed')}
                      size="sm"
                    >
                      Completed
                    </Button>
                    <Button
                      variant={selectedContact.status === 'cancelled' ? 'primary' : 'secondary'}
                      onClick={() => updateContactStatus(selectedContact._id, 'cancelled')}
                      size="sm"
                    >
                      Cancelled
                    </Button>
                  </div>

                  <div className="flex justify-between items-center">
                    <div className="text-sm text-white-glass">
                      <p>Submitted: {new Date(selectedContact.createdAt).toLocaleString()}</p>
                      <p>Updated: {new Date(selectedContact.updatedAt).toLocaleString()}</p>
                    </div>
                    <div className="flex gap-2">
                      <Button variant="secondary" onClick={() => handleEdit(selectedContact)}>
                        Edit
                      </Button>
                      <Button 
                        variant="secondary" 
                        onClick={() => runJobHunt(selectedContact._id)}
                      >
                        Run Job Hunt
                      </Button>
                      <Button 
                        variant="secondary" 
                        onClick={() => deleteContact(selectedContact._id)}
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
              <p className="text-white-glass">Select a contact to view details</p>
            </GlassCard>
          )}
        </div>
      </div>
    </div>
  );
};