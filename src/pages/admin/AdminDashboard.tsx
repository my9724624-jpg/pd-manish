import React, { useState, useEffect } from 'react';
import { CheckCircle, Clock, Plus, TrendingUp, FileText, Star, Mail, Phone, Users } from 'lucide-react';
import { Link } from 'react-router-dom';
import { GlassCard } from '../../components/ui/GlassCard';
import { Button } from '../../components/ui/Button';
import { AdminLayout } from '../../components/admin/AdminLayout';

interface DashboardStats {
  pendingHunts: number;
  completedHunts: number;
  totalArticles: number;
  publishedArticles: number;
  totalTestimonials: number;
  approvedTestimonials: number;
  totalFeedback: number;
  totalContacts: number;
  totalUsers: number;
  recentActivity: {
    jobHunts: number;
    articles: number;
    feedback: number;
    contacts: number;
  };
}


export const AdminDashboard: React.FC = () => {
  const [stats, setStats] = useState<DashboardStats>({
    pendingHunts: 0,
    completedHunts: 0,
    totalArticles: 0,
    publishedArticles: 0,
    totalTestimonials: 0,
    approvedTestimonials: 0,
    totalFeedback: 0,
    totalContacts: 0,
    totalUsers: 0,
    recentActivity: {
      jobHunts: 0,
      articles: 0,
      feedback: 0,
      contacts: 0,
    },
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);



  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        setLoading(true);
        setError(null);
        
        // Fetch stats
        const statsResponse = await fetch('/admin/api/stats', {
          credentials: 'include',
        });
        
        if (statsResponse.ok) {
          const statsData = await statsResponse.json();
          setStats(statsData);
        } else {
          throw new Error('Failed to fetch stats');
        }
        
      } catch (err) {
        setError('Failed to load dashboard data');
        console.error('Dashboard error:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchDashboardData();
  }, []);


  if (loading) {
    return (
      <AdminLayout>
        <div className="flex items-center justify-center h-64">
          <div className="text-center">
            <div className="w-16 h-16 border-4 border-gold border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
            <p className="text-white-glass">Loading dashboard...</p>
          </div>
        </div>
      </AdminLayout>
    );
  }

  if (error) {
    return (
      <AdminLayout>
        <div className="text-center py-12">
          <p className="text-red-400 mb-4">{error}</p>
          <Button onClick={() => window.location.reload()}>
            Retry
          </Button>
        </div>
      </AdminLayout>
    );
  }

  return (
    <AdminLayout>
      <div className="space-y-8">
        <div>
          <h1 className="text-3xl font-bold text-white mb-2">Dashboard</h1>
          <p className="text-white-glass">Welcome back! Here's what's happening with your platform.</p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
          <GlassCard className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-white-glass text-sm font-medium">Pending Hunts</p>
                <p className="text-2xl font-bold text-white">{stats.pendingHunts}</p>
                <p className="text-xs text-yellow-400">In progress</p>
              </div>
              <Clock className="w-8 h-8 text-yellow-400" />
            </div>
          </GlassCard>

          <GlassCard className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-white-glass text-sm font-medium">Completed</p>
                <p className="text-2xl font-bold text-white">{stats.completedHunts}</p>
                <p className="text-xs text-green-400">Success rate</p>
              </div>
              <CheckCircle className="w-8 h-8 text-green-400" />
            </div>
          </GlassCard>

          <GlassCard className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-white-glass text-sm font-medium">Growth Rate</p>
                <p className="text-2xl font-bold text-white">+{stats.recentActivity.jobHunts}</p>
                <p className="text-xs text-green-400">This month</p>
              </div>
              <TrendingUp className="w-8 h-8 text-green-400" />
            </div>
          </GlassCard>

          <GlassCard className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-white-glass text-sm font-medium">Feedback</p>
                <p className="text-2xl font-bold text-white">{stats.totalFeedback}</p>
                <p className="text-xs text-blue-400">New messages</p>
              </div>
              <Mail className="w-8 h-8 text-blue-400" />
            </div>
          </GlassCard>

          <GlassCard className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-white-glass text-sm font-medium">Total Users</p>
                <p className="text-2xl font-bold text-white">{stats.totalUsers}</p>
                <p className="text-xs text-purple-400">Platform users</p>
              </div>
              <Users className="w-8 h-8 text-purple-400" />
            </div>
          </GlassCard>
        </div>

        {/* Additional Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <GlassCard className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-white-glass text-sm font-medium">Published Articles</p>
                <p className="text-2xl font-bold text-white">{stats.publishedArticles}</p>
                <p className="text-xs text-purple-400">Content library</p>
              </div>
              <FileText className="w-8 h-8 text-purple-400" />
            </div>
          </GlassCard>

          <GlassCard className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-white-glass text-sm font-medium">Approved Testimonials</p>
                <p className="text-2xl font-bold text-white">{stats.approvedTestimonials}</p>
                <p className="text-xs text-pink-400">Social proof</p>
              </div>
              <Star className="w-8 h-8 text-pink-400" />
            </div>
          </GlassCard>

          <GlassCard className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-white-glass text-sm font-medium">Recent Feedback</p>
                <p className="text-2xl font-bold text-white">+{stats.recentActivity.feedback}</p>
                <p className="text-xs text-blue-400">Last 30 days</p>
              </div>
              <Mail className="w-8 h-8 text-blue-400" />
            </div>
          </GlassCard>

          <GlassCard className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-white-glass text-sm font-medium">Total Contacts</p>
                <p className="text-2xl font-bold text-white">{stats.totalContacts}</p>
                <p className="text-xs text-green-400">Submissions</p>
              </div>
              <Phone className="w-8 h-8 text-green-400" />
            </div>
          </GlassCard>

          <GlassCard className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-white-glass text-sm font-medium">Recent Contacts</p>
                <p className="text-2xl font-bold text-white">+{stats.recentActivity.contacts}</p>
                <p className="text-xs text-green-400">Last 30 days</p>
              </div>
              <Phone className="w-8 h-8 text-green-400" />
            </div>
          </GlassCard>
        </div>

        {/* Quick Actions */}
        <GlassCard className="p-6">
          <h2 className="text-xl font-semibold text-white mb-6">Quick Actions</h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <Link to="/admin/services">
              <Button variant="secondary" className="w-full justify-start" icon={Plus}>
                Add Services
              </Button>
            </Link>
            <Link to="/admin/articles">
              <Button variant="secondary" className="w-full justify-start" icon={Plus}>
                Create Article
              </Button>
            </Link>
            <Link to="/admin/events">
              <Button variant="secondary" className="w-full justify-start" icon={Plus}>
                Add Event
              </Button>
            </Link>
            <Link to="/admin/feedback">
              <Button variant="secondary" className="w-full justify-start" icon={Mail}>
                View Feedback
              </Button>
            </Link>
          </div>
        </GlassCard>
      </div>
    </AdminLayout>
  );
};