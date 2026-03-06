import React, { useState, useEffect } from 'react';
import api from '../../utils/api';
import toast from 'react-hot-toast';
import LoadingSpinner from '../../components/common/LoadingSpinner';
import { FiCheck, FiX, FiTrash2, FiClock, FiCalendar, FiUsers, FiPhone, FiMail } from 'react-icons/fi';

const STATUSES = ['All', 'pending', 'approved', 'rejected'];

const AdminReservations = () => {
  const [reservations, setReservations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeFilter, setActiveFilter] = useState('All');
  const [selected, setSelected] = useState(null);
  const [deleteConfirm, setDeleteConfirm] = useState(null);

  const fetchReservations = async () => {
    setLoading(true);
    try {
      const params = activeFilter !== 'All' ? { status: activeFilter } : {};
      const { data } = await api.get('/reservations', { params });
      setReservations(data.reservations);
    } catch {
      toast.error('Failed to load reservations');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchReservations(); }, [activeFilter]);

  const updateStatus = async (id, status) => {
    try {
      await api.put(`/reservations/${id}`, { status });
      toast.success(`Reservation ${status}`);
      fetchReservations();
      if (selected?._id === id) setSelected(prev => ({ ...prev, status }));
    } catch {
      toast.error('Failed to update reservation');
    }
  };

  const handleDelete = async (id) => {
    try {
      await api.delete(`/reservations/${id}`);
      toast.success('Reservation deleted');
      setDeleteConfirm(null);
      if (selected?._id === id) setSelected(null);
      fetchReservations();
    } catch {
      toast.error('Failed to delete');
    }
  };

  const statusConfig = {
    pending: { label: 'Pending', class: 'text-yellow-400 bg-yellow-400/10 border-yellow-400/20', icon: FiClock },
    approved: { label: 'Approved', class: 'text-emerald-400 bg-emerald-400/10 border-emerald-400/20', icon: FiCheck },
    rejected: { label: 'Rejected', class: 'text-red-400 bg-red-400/10 border-red-400/20', icon: FiX },
  };

  const counts = STATUSES.reduce((acc, s) => {
    acc[s] = s === 'All' ? reservations.length : reservations.filter(r => r.status === s).length;
    return acc;
  }, {});

  return (
    <div className="max-w-7xl mx-auto space-y-6">
      <div>
        <h2 className="font-display text-3xl text-cream">Reservations</h2>
        <p className="text-cream/40 font-body font-light text-sm mt-1">{reservations.length} total</p>
      </div>

      {/* Filters */}
      <div className="flex gap-2 flex-wrap">
        {STATUSES.map((s) => {
          const sc = s !== 'All' ? statusConfig[s] : null;
          return (
            <button
              key={s}
              onClick={() => setActiveFilter(s)}
              className={`px-4 py-2 font-body font-medium tracking-widest text-xs uppercase transition-all duration-300
                flex items-center gap-2 ${activeFilter === s
                  ? 'bg-gold text-dark-900'
                  : 'text-cream/50 hover:text-gold border border-dark-600'
                }`}
            >
              {sc && <sc.icon size={10} />}
              {s.charAt(0).toUpperCase() + s.slice(1)}
              <span className="ml-1 opacity-70">({counts[s] || 0})</span>
            </button>
          );
        })}
      </div>

      {loading ? (
        <LoadingSpinner />
      ) : reservations.length === 0 ? (
        <div className="admin-card text-center py-16">
          <FiCalendar size={32} className="text-cream/20 mx-auto mb-4" />
          <p className="text-cream/30 font-body font-light">No reservations found</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {reservations.map((r) => {
            const sc = statusConfig[r.status];
            const Icon = sc.icon;
            return (
              <div
                key={r._id}
                className={`admin-card cursor-pointer transition-all duration-300 hover:border-gold/30
                  ${selected?._id === r._id ? 'border-gold/50' : ''}`}
                onClick={() => setSelected(selected?._id === r._id ? null : r)}
              >
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h4 className="font-display text-xl text-cream">{r.name}</h4>
                    <p className="font-body font-light text-xs text-cream/40 mt-0.5">
                      {new Date(r.createdAt).toLocaleDateString()}
                    </p>
                  </div>
                  <span className={`flex items-center gap-1.5 px-3 py-1 text-xs font-body uppercase tracking-widest border ${sc.class}`}>
                    <Icon size={10} />
                    {sc.label}
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-3 mb-4">
                  <div className="flex items-center gap-2 text-cream/50">
                    <FiCalendar size={12} className="text-gold/60 shrink-0" />
                    <span className="font-body font-light text-xs">
                      {new Date(r.date).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })}
                    </span>
                  </div>
                  <div className="flex items-center gap-2 text-cream/50">
                    <FiClock size={12} className="text-gold/60 shrink-0" />
                    <span className="font-body font-light text-xs">{r.time}</span>
                  </div>
                  <div className="flex items-center gap-2 text-cream/50">
                    <FiUsers size={12} className="text-gold/60 shrink-0" />
                    <span className="font-body font-light text-xs">{r.guests} guests</span>
                  </div>
                  <div className="flex items-center gap-2 text-cream/50">
                    <FiPhone size={12} className="text-gold/60 shrink-0" />
                    <span className="font-body font-light text-xs">{r.phone}</span>
                  </div>
                </div>

                {selected?._id === r._id && (
                  <div className="border-t border-dark-700 pt-4 mt-4 space-y-3">
                    <div className="flex items-center gap-2 text-cream/50">
                      <FiMail size={12} className="text-gold/60 shrink-0" />
                      <span className="font-body font-light text-xs">{r.email}</span>
                    </div>
                    {r.specialRequest && (
                      <div className="bg-dark-900/60 border border-dark-700 p-3">
                        <p className="font-body font-light text-xs text-cream/30 uppercase tracking-widest mb-1">Special Request</p>
                        <p className="font-body font-light text-sm text-cream/60">{r.specialRequest}</p>
                      </div>
                    )}
                  </div>
                )}

                <div className="flex gap-2 mt-4 pt-4 border-t border-dark-700">
                  {r.status !== 'approved' && (
                    <button
                      onClick={(e) => { e.stopPropagation(); updateStatus(r._id, 'approved'); }}
                      className="flex-1 flex items-center justify-center gap-1.5 py-2 text-xs font-body uppercase tracking-widest
                        bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 hover:bg-emerald-500/20 transition-all"
                    >
                      <FiCheck size={12} /> Approve
                    </button>
                  )}
                  {r.status !== 'rejected' && (
                    <button
                      onClick={(e) => { e.stopPropagation(); updateStatus(r._id, 'rejected'); }}
                      className="flex-1 flex items-center justify-center gap-1.5 py-2 text-xs font-body uppercase tracking-widest
                        bg-red-500/10 border border-red-500/20 text-red-400 hover:bg-red-500/20 transition-all"
                    >
                      <FiX size={12} /> Reject
                    </button>
                  )}
                  <button
                    onClick={(e) => { e.stopPropagation(); setDeleteConfirm(r._id); }}
                    className="w-10 flex items-center justify-center py-2 bg-dark-700 border border-dark-600 text-cream/40 hover:text-red-400 hover:border-red-400/30 transition-all"
                  >
                    <FiTrash2 size={14} />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Delete Confirm */}
      {deleteConfirm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-dark-900/90 backdrop-blur-sm">
          <div className="bg-dark-800 border border-dark-600 p-8 max-w-sm w-full text-center">
            <h3 className="font-display text-xl text-cream mb-2">Delete Reservation?</h3>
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

export default AdminReservations;
