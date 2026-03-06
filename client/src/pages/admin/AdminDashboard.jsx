import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../../utils/api';
import { FiList, FiCalendar, FiMessageSquare, FiClock, FiCheck, FiX, FiArrowRight } from 'react-icons/fi';

const StatCard = ({ icon: Icon, value, label, color, to }) => (
  <Link to={to} className="admin-card hover:border-gold/30 transition-all duration-300 group flex items-center gap-4">
    <div className={`w-12 h-12 flex items-center justify-center ${color}`}>
      <Icon size={20} />
    </div>
    <div className="flex-1">
      <div className="font-display text-3xl text-cream">{value}</div>
      <div className="font-body font-light text-xs tracking-widest uppercase text-cream/40">{label}</div>
    </div>
    <FiArrowRight size={14} className="text-cream/20 group-hover:text-gold transition-colors" />
  </Link>
);

const AdminDashboard = () => {
  const [stats, setStats] = useState({ menu: 0, pendingRes: 0, totalRes: 0, messages: 0 });
  const [recentReservations, setRecentReservations] = useState([]);
  const [recentMessages, setRecentMessages] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [menuRes, reservRes, msgRes] = await Promise.all([
          api.get('/menu'),
          api.get('/reservations'),
          api.get('/contact'),
        ]);

        const pending = reservRes.data.reservations.filter(r => r.status === 'pending').length;
        setStats({
          menu: menuRes.data.total,
          pendingRes: pending,
          totalRes: reservRes.data.total,
          messages: msgRes.data.total,
        });

        setRecentReservations(reservRes.data.reservations.slice(0, 5));
        setRecentMessages(msgRes.data.messages.slice(0, 4));
      } catch (err) {
        console.error('Dashboard data fetch error:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const statusConfig = {
    pending: { label: 'Pending', class: 'text-yellow-400 bg-yellow-400/10', icon: FiClock },
    approved: { label: 'Approved', class: 'text-emerald-400 bg-emerald-400/10', icon: FiCheck },
    rejected: { label: 'Rejected', class: 'text-red-400 bg-red-400/10', icon: FiX },
  };

  return (
    <div className="max-w-7xl mx-auto space-y-8">
      <div>
        <h2 className="font-display text-3xl text-cream">Dashboard</h2>
        <p className="text-cream/40 font-body font-light text-sm mt-1">
          {new Date().toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })}
        </p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard icon={FiList} value={stats.menu} label="Menu Items" color="bg-gold/10 text-gold" to="/admin/menu" />
        <StatCard icon={FiCalendar} value={stats.pendingRes} label="Pending Reservations" color="bg-yellow-500/10 text-yellow-400" to="/admin/reservations" />
        <StatCard icon={FiCalendar} value={stats.totalRes} label="Total Reservations" color="bg-emerald-500/10 text-emerald-400" to="/admin/reservations" />
        <StatCard icon={FiMessageSquare} value={stats.messages} label="Messages" color="bg-blue-500/10 text-blue-400" to="/admin/messages" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Reservations */}
        <div className="admin-card">
          <div className="flex justify-between items-center mb-6">
            <h3 className="font-display text-xl text-cream">Recent Reservations</h3>
            <Link to="/admin/reservations" className="font-body font-light text-xs tracking-widest uppercase text-gold/70 hover:text-gold transition-colors flex items-center gap-1">
              View All <FiArrowRight size={12} />
            </Link>
          </div>
          {loading ? (
            <div className="space-y-3">
              {[...Array(4)].map((_, i) => <div key={i} className="skeleton h-12 bg-dark-700" />)}
            </div>
          ) : recentReservations.length === 0 ? (
            <p className="text-cream/30 font-body font-light text-sm py-8 text-center">No reservations yet</p>
          ) : (
            <div className="space-y-3">
              {recentReservations.map((r) => {
                const sc = statusConfig[r.status];
                const Icon = sc.icon;
                return (
                  <div key={r._id} className="flex items-center justify-between py-3 border-b border-dark-700 last:border-0">
                    <div>
                      <p className="font-body font-medium text-sm text-cream">{r.name}</p>
                      <p className="font-body font-light text-xs text-cream/40">
                        {new Date(r.date).toLocaleDateString()} · {r.time} · {r.guests} guests
                      </p>
                    </div>
                    <span className={`flex items-center gap-1 px-2 py-1 text-xs font-body uppercase tracking-widest ${sc.class}`}>
                      <Icon size={10} />
                      {sc.label}
                    </span>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Recent Messages */}
        <div className="admin-card">
          <div className="flex justify-between items-center mb-6">
            <h3 className="font-display text-xl text-cream">Recent Messages</h3>
            <Link to="/admin/messages" className="font-body font-light text-xs tracking-widest uppercase text-gold/70 hover:text-gold transition-colors flex items-center gap-1">
              View All <FiArrowRight size={12} />
            </Link>
          </div>
          {loading ? (
            <div className="space-y-3">
              {[...Array(4)].map((_, i) => <div key={i} className="skeleton h-16 bg-dark-700" />)}
            </div>
          ) : recentMessages.length === 0 ? (
            <p className="text-cream/30 font-body font-light text-sm py-8 text-center">No messages yet</p>
          ) : (
            <div className="space-y-3">
              {recentMessages.map((m) => (
                <div key={m._id} className={`p-4 border transition-colors ${m.isRead ? 'border-dark-700 bg-dark-900/30' : 'border-gold/20 bg-gold/5'}`}>
                  <div className="flex justify-between items-start mb-1">
                    <p className="font-body font-medium text-sm text-cream">{m.name}</p>
                    {!m.isRead && <span className="w-2 h-2 bg-gold rounded-full shrink-0 mt-1" />}
                  </div>
                  <p className="font-body font-light text-xs text-cream/40 mb-1">{m.email}</p>
                  <p className="font-body font-light text-xs text-cream/50 line-clamp-2">{m.message}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
