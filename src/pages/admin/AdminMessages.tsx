import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Mail, Trash2, Eye } from 'lucide-react';
import AdminLayout from '@/components/layout/AdminLayout';
import { useAuth } from '@/lib/auth';
import { supabase } from '@/lib/supabase';
import { ContactMessage } from '@/types';
import { formatDateTime } from '@/lib/utils';
import { toast } from 'sonner';

export default function AdminMessages() {
  const { user, loading: authLoading } = useAuth();
  const navigate = useNavigate();
  const [messages, setMessages] = useState<ContactMessage[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedMessage, setSelectedMessage] = useState<ContactMessage | null>(null);

  useEffect(() => {
    if (!authLoading && !user) {
      navigate('/admin/login');
    }
  }, [user, authLoading, navigate]);

  useEffect(() => {
    if (user) loadMessages();
  }, [user]);

  async function loadMessages() {
    const { data, error } = await supabase
      .from('contact_messages')
      .select('*')
      .order('created_at', { ascending: false });

    if (error) {
      console.error('Error loading messages:', error);
    } else if (data) {
      setMessages(data);
    }
    setLoading(false);
  }

  async function handleMarkAsRead(id: string) {
    const { error } = await supabase
      .from('contact_messages')
      .update({ status: 'read' })
      .eq('id', id);

    if (error) {
      console.error('Error marking message as read:', error);
      toast.error('Failed to update message status');
    } else {
      loadMessages();
    }
  }

  async function handleDelete(id: string) {
    if (!confirm('Are you sure you want to delete this message?')) return;

    const { error } = await supabase
      .from('contact_messages')
      .delete()
      .eq('id', id);

    if (error) {
      console.error('Error deleting message:', error);
      toast.error('Failed to delete message');
    } else {
      toast.success('Message deleted successfully!');
      setSelectedMessage(null);
      loadMessages();
    }
  }

  function viewMessage(message: ContactMessage) {
    setSelectedMessage(message);
    if (message.status === 'unread') {
      handleMarkAsRead(message.id);
    }
  }

  if (authLoading || loading) {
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
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-white mb-2">Contact Messages</h1>
          <p className="text-gray-400">View and manage messages from visitors</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Messages List */}
          <div className="lg:col-span-1">
            <div className="bg-gray-900 border border-gray-800 rounded-xl overflow-hidden">
              <div className="p-4 bg-gray-800 border-b border-gray-700">
                <div className="flex items-center justify-between">
                  <h2 className="text-white font-semibold">All Messages</h2>
                  <span className="px-2 py-1 bg-blue-500/10 text-blue-400 text-xs font-semibold rounded-full">
                    {messages.filter(m => m.status === 'unread').length} unread
                  </span>
                </div>
              </div>
              <div className="divide-y divide-gray-800 max-h-[600px] overflow-y-auto">
                {messages.map((message) => (
                  <div
                    key={message.id}
                    onClick={() => viewMessage(message)}
                    className={`p-4 cursor-pointer transition-colors ${
                      selectedMessage?.id === message.id
                        ? 'bg-blue-500/10'
                        : 'hover:bg-gray-800/50'
                    }`}
                  >
                    <div className="flex items-start justify-between mb-2">
                      <div className="flex-1">
                        <div className="flex items-center space-x-2">
                          <h3 className="text-white font-medium text-sm">{message.name}</h3>
                          {message.status === 'unread' && (
                            <span className="w-2 h-2 bg-blue-500 rounded-full"></span>
                          )}
                        </div>
                        <p className="text-gray-400 text-xs">{message.email}</p>
                      </div>
                    </div>
                    <p className="text-white text-sm font-medium mb-1 line-clamp-1">{message.subject}</p>
                    <p className="text-gray-400 text-xs line-clamp-2 mb-2">{message.message}</p>
                    <p className="text-gray-500 text-xs">{formatDateTime(message.created_at)}</p>
                  </div>
                ))}
                {messages.length === 0 && (
                  <div className="p-8 text-center">
                    <Mail className="h-12 w-12 text-gray-600 mx-auto mb-3" />
                    <p className="text-gray-400">No messages yet</p>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Message Detail */}
          <div className="lg:col-span-2">
            {selectedMessage ? (
              <div className="bg-gray-900 border border-gray-800 rounded-xl p-6">
                <div className="flex items-start justify-between mb-6">
                  <div>
                    <h2 className="text-2xl font-bold text-white mb-2">{selectedMessage.subject}</h2>
                    <div className="space-y-1">
                      <p className="text-gray-400 text-sm">
                        <span className="font-medium">From:</span> {selectedMessage.name}
                      </p>
                      <p className="text-gray-400 text-sm">
                        <span className="font-medium">Email:</span> {selectedMessage.email}
                      </p>
                      <p className="text-gray-400 text-sm">
                        <span className="font-medium">Received:</span> {formatDateTime(selectedMessage.created_at)}
                      </p>
                    </div>
                  </div>
                  <div className="flex space-x-2">
                    <span className={`px-3 py-1 text-xs font-semibold rounded-full ${
                      selectedMessage.status === 'unread'
                        ? 'bg-blue-500/10 text-blue-400'
                        : 'bg-gray-500/10 text-gray-400'
                    }`}>
                      {selectedMessage.status}
                    </span>
                    <button
                      onClick={() => handleDelete(selectedMessage.id)}
                      className="p-2 text-red-400 hover:bg-red-500/10 rounded-lg transition-colors"
                    >
                      <Trash2 className="h-5 w-5" />
                    </button>
                  </div>
                </div>

                <div className="border-t border-gray-800 pt-6">
                  <h3 className="text-white font-semibold mb-3">Message:</h3>
                  <div className="bg-gray-950 border border-gray-800 rounded-lg p-4">
                    <p className="text-gray-300 whitespace-pre-wrap leading-relaxed">
                      {selectedMessage.message}
                    </p>
                  </div>
                </div>

                <div className="mt-6 pt-6 border-t border-gray-800">
                  <a
                    href={`mailto:${selectedMessage.email}?subject=Re: ${selectedMessage.subject}`}
                    className="inline-flex items-center space-x-2 px-6 py-3 bg-blue-600 hover:bg-blue-700 rounded-lg text-white font-semibold transition-colors"
                  >
                    <Mail className="h-5 w-5" />
                    <span>Reply via Email</span>
                  </a>
                </div>
              </div>
            ) : (
              <div className="bg-gray-900 border border-gray-800 rounded-xl p-12 text-center">
                <Eye className="h-16 w-16 text-gray-600 mx-auto mb-4" />
                <p className="text-gray-400 text-lg">Select a message to view details</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </AdminLayout>
  );
}
