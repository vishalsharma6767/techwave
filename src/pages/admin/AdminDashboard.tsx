import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Users, Calendar, Folder, Mail, TrendingUp } from 'lucide-react';
import AdminLayout from '@/components/layout/AdminLayout';
import { useAuth } from '@/lib/auth';
import { supabase } from '@/lib/supabase';

export default function AdminDashboard() {
  const { user, loading: authLoading } = useAuth();
  const navigate = useNavigate();
  const [stats, setStats] = useState({
    members: 0,
    events: 0,
    projects: 0,
    messages: 0,
  });

  useEffect(() => {
    if (!authLoading && !user) {
      navigate('/admin/login');
    }
  }, [user, authLoading, navigate]);

  useEffect(() => {
    if (user) loadStats();
  }, [user]);

  async function loadStats() {
    const [teamRes, eventsRes, projectsRes, messagesRes] = await Promise.all([
      supabase.from('team_members').select('id', { count: 'exact', head: true }),
      supabase.from('events').select('id', { count: 'exact', head: true }),
      supabase.from('projects').select('id', { count: 'exact', head: true }),
      supabase.from('contact_messages').select('id', { count: 'exact', head: true }).eq('status', 'unread'),
    ]);

    setStats({
      members: teamRes.count || 0,
      events: eventsRes.count || 0,
      projects: projectsRes.count || 0,
      messages: messagesRes.count || 0,
    });
  }

  if (authLoading) {
    return (
      <div className="min-h-screen bg-gray-950 flex items-center justify-center">
        <div className="text-white text-xl">Loading...</div>
      </div>
    );
  }

  if (!user) {
    return null;
  }

  return (
    <AdminLayout>
      <div className="p-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-white mb-2">Dashboard</h1>
          <p className="text-gray-400">Overview of your TechWave club</p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div className="bg-gray-900 border border-gray-800 rounded-xl p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 bg-blue-500/10 border border-blue-500/20 rounded-lg flex items-center justify-center">
                <Users className="h-6 w-6 text-blue-400" />
              </div>
              <TrendingUp className="h-5 w-5 text-green-400" />
            </div>
            <p className="text-gray-400 text-sm mb-1">Team Members</p>
            <p className="text-3xl font-bold text-white">{stats.members}</p>
          </div>

          <div className="bg-gray-900 border border-gray-800 rounded-xl p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 bg-purple-500/10 border border-purple-500/20 rounded-lg flex items-center justify-center">
                <Calendar className="h-6 w-6 text-purple-400" />
              </div>
              <TrendingUp className="h-5 w-5 text-green-400" />
            </div>
            <p className="text-gray-400 text-sm mb-1">Total Events</p>
            <p className="text-3xl font-bold text-white">{stats.events}</p>
          </div>

          <div className="bg-gray-900 border border-gray-800 rounded-xl p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 bg-pink-500/10 border border-pink-500/20 rounded-lg flex items-center justify-center">
                <Folder className="h-6 w-6 text-pink-400" />
              </div>
              <TrendingUp className="h-5 w-5 text-green-400" />
            </div>
            <p className="text-gray-400 text-sm mb-1">Projects</p>
            <p className="text-3xl font-bold text-white">{stats.projects}</p>
          </div>

          <div className="bg-gray-900 border border-gray-800 rounded-xl p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 bg-green-500/10 border border-green-500/20 rounded-lg flex items-center justify-center">
                <Mail className="h-6 w-6 text-green-400" />
              </div>
              {stats.messages > 0 && (
                <span className="px-2 py-1 bg-red-500 text-white text-xs font-bold rounded-full">
                  {stats.messages}
                </span>
              )}
            </div>
            <p className="text-gray-400 text-sm mb-1">Unread Messages</p>
            <p className="text-3xl font-bold text-white">{stats.messages}</p>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="bg-gray-900 border border-gray-800 rounded-xl p-6">
          <h2 className="text-xl font-bold text-white mb-4">Quick Actions</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <button
              onClick={() => navigate('/admin/homepage')}
              className="p-4 bg-blue-600 hover:bg-blue-700 rounded-lg text-white font-medium transition-colors text-left"
            >
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center">
                  <TrendingUp className="h-5 w-5" />
                </div>
                <span>Edit Homepage</span>
              </div>
            </button>

            <button
              onClick={() => navigate('/admin/events')}
              className="p-4 bg-purple-600 hover:bg-purple-700 rounded-lg text-white font-medium transition-colors text-left"
            >
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center">
                  <Calendar className="h-5 w-5" />
                </div>
                <span>Manage Events</span>
              </div>
            </button>

            <button
              onClick={() => navigate('/admin/messages')}
              className="p-4 bg-pink-600 hover:bg-pink-700 rounded-lg text-white font-medium transition-colors text-left"
            >
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center">
                  <Mail className="h-5 w-5" />
                </div>
                <span>View Messages</span>
              </div>
            </button>
          </div>
        </div>
      </div>
    </AdminLayout>
  );
}
