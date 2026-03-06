import React, { useState, useEffect } from 'react';
import api from '../../utils/api';
import toast from 'react-hot-toast';
import LoadingSpinner from '../../components/common/LoadingSpinner';
import { FiMessageSquare, FiTrash2, FiMail, FiEye } from 'react-icons/fi';

const AdminMessages = () => {
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selected, setSelected] = useState(null);
  const [deleteConfirm, setDeleteConfirm] = useState(null);

  const fetchMessages = async () => {
    setLoading(true);
    try {
      const { data } = await api.get('/contact');
      setMessages(data.messages);
    } catch {
      toast.error('Failed to load messages');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchMessages(); }, []);

  const markRead = async (id) => {
    try {
      await api.put(`/contact/${id}/read`);
      setMessages(prev => prev.map(m => m._id === id ? { ...m, isRead: true } : m));
    } catch {}
  };

  const openMessage = (msg) => {
    setSelected(msg);
    if (!msg.isRead) markRead(msg._id);
  };

  const handleDelete = async (id) => {
    try {
      await api.delete(`/contact/${id}`);
      toast.success('Message deleted');
      setDeleteConfirm(null);
      if (selected?._id === id) setSelected(null);
      fetchMessages();
    } catch {
      toast.error('Failed to delete');
    }
  };

  const unreadCount = messages.filter(m => !m.isRead).length;

  return (
    <div className="max-w-7xl mx-auto space-y-6">
      <div>
        <h2 className="font-display text-3xl text-cream">
          Messages
          {unreadCount > 0 && (
            <span className="ml-3 px-2 py-0.5 bg-gold/20 text-gold font-body font-medium text-sm tracking-widest">
              {unreadCount} new
            </span>
          )}
        </h2>
        <p className="text-cream/40 font-body font-light text-sm mt-1">{messages.length} total messages</p>
      </div>

      {loading ? (
        <LoadingSpinner />
      ) : messages.length === 0 ? (
        <div className="admin-card text-center py-16">
          <FiMessageSquare size={32} className="text-cream/20 mx-auto mb-4" />
          <p className="text-cream/30 font-body font-light">No messages yet</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Messages List */}
          <div className="space-y-3">
            {messages.map((m) => (
              <div
                key={m._id}
                onClick={() => openMessage(m)}
                className={`p-5 border cursor-pointer transition-all duration-300 hover:border-gold/30
                  ${selected?._id === m._id ? 'border-gold/50 bg-gold/5' : ''}
                  ${!m.isRead ? 'border-gold/20 bg-gold/3' : 'border-dark-600 bg-dark-800'}
                `}
              >
                <div className="flex justify-between items-start mb-2">
                  <div className="flex items-center gap-2">
                    {!m.isRead && <div className="w-2 h-2 bg-gold rounded-full shrink-0" />}
                    <p className="font-body font-medium text-sm text-cream">{m.name}</p>
                  </div>
                  <p className="font-body font-light text-xs text-cream/30">
                    {new Date(m.createdAt).toLocaleDateString('en-GB', { day: 'numeric', month: 'short' })}
                  </p>
                </div>
                <div className="flex items-center gap-1 mb-2">
                  <FiMail size={10} className="text-gold/50" />
                  <p className="font-body font-light text-xs text-cream/40">{m.email}</p>
                </div>
                <p className="font-body font-light text-sm text-cream/50 line-clamp-2">{m.message}</p>
              </div>
            ))}
          </div>

          {/* Message Detail */}
          <div className="hidden lg:block">
            {selected ? (
              <div className="admin-card sticky top-24">
                <div className="flex justify-between items-start mb-6">
                  <div>
                    <h3 className="font-display text-2xl text-cream">{selected.name}</h3>
                    <div className="flex items-center gap-2 mt-1">
                      <FiMail size={12} className="text-gold/60" />
                      <a href={`mailto:${selected.email}`} className="font-body font-light text-sm text-gold/70 hover:text-gold transition-colors">
                        {selected.email}
                      </a>
                    </div>
                    <p className="font-body font-light text-xs text-cream/30 mt-1">
                      {new Date(selected.createdAt).toLocaleDateString('en-GB', { 
                        weekday: 'long', day: 'numeric', month: 'long', year: 'numeric',
                        hour: '2-digit', minute: '2-digit'
                      })}
                    </p>
                  </div>
                  <button
                    onClick={() => setDeleteConfirm(selected._id)}
                    className="w-9 h-9 border border-dark-600 flex items-center justify-center text-cream/30 hover:text-red-400 hover:border-red-400/30 transition-all"
                  >
                    <FiTrash2 size={14} />
                  </button>
                </div>

                <div className="border-t border-dark-700 pt-6">
                  <p className="font-body font-light text-xs tracking-widest uppercase text-cream/30 mb-4">Message</p>
                  <p className="font-body font-light text-cream/70 leading-relaxed whitespace-pre-wrap">
                    {selected.message}
                  </p>
                </div>

                <div className="mt-6 pt-6 border-t border-dark-700">
                  <a
                    href={`mailto:${selected.email}?subject=Re: Your enquiry at Maison Élara`}
                    className="btn-primary flex items-center gap-2 w-full justify-center"
                  >
                    <FiMail size={14} /> Reply via Email
                  </a>
                </div>
              </div>
            ) : (
              <div className="admin-card flex flex-col items-center justify-center py-20 text-center">
                <FiEye size={32} className="text-cream/20 mb-4" />
                <p className="text-cream/30 font-body font-light">Select a message to view</p>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Mobile Message Modal */}
      {selected && (
        <div className="fixed inset-0 z-50 lg:hidden flex items-end bg-dark-900/90 backdrop-blur-sm">
          <div className="bg-dark-800 border-t border-dark-600 w-full max-h-[80vh] overflow-y-auto p-6">
            <div className="flex justify-between items-start mb-6">
              <div>
                <h3 className="font-display text-2xl text-cream">{selected.name}</h3>
                <p className="font-body font-light text-sm text-gold/70 mt-1">{selected.email}</p>
              </div>
              <button onClick={() => setSelected(null)} className="text-cream/40 hover:text-gold transition-colors text-xl">✕</button>
            </div>
            <p className="font-body font-light text-cream/70 leading-relaxed">{selected.message}</p>
            <div className="flex gap-3 mt-6">
              <a href={`mailto:${selected.email}`} className="btn-primary flex-1 text-center text-sm">Reply</a>
              <button
                onClick={() => setDeleteConfirm(selected._id)}
                className="px-4 py-3 border border-red-500/30 text-red-400 text-xs uppercase tracking-widest font-body hover:bg-red-500/20 transition-all"
              >
                <FiTrash2 size={14} />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Delete Confirm */}
      {deleteConfirm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-dark-900/90 backdrop-blur-sm">
          <div className="bg-dark-800 border border-dark-600 p-8 max-w-sm w-full text-center">
            <h3 className="font-display text-xl text-cream mb-2">Delete Message?</h3>
            <p className="text-cream/40 font-body font-light text-sm mb-6">This cannot be undone.</p>
            <div className="flex gap-3">
              <button onClick={() => setDeleteConfirm(null)} className="btn-outline flex-1">Cancel</button>
              <button
                onClick={() => handleDelete(deleteConfirm)}
                className="flex-1 bg-red-500/20 border border-red-500/30 text-red-400 px-4 py-3 font-body font-medium tracking-widest text-xs uppercase hover:bg-red-500/30 transition-all"
              >Delete</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminMessages;
