import React, { useState } from 'react';
import Navbar from '../../components/common/Navbar';
import Footer from '../../components/common/Footer';
import api from '../../utils/api';
import toast from 'react-hot-toast';
import { FiCalendar, FiClock, FiUsers, FiUser, FiMail, FiPhone, FiCheck } from 'react-icons/fi';

const TIME_SLOTS = [
  '12:00 PM', '12:30 PM', '1:00 PM', '1:30 PM', '2:00 PM',
  '6:00 PM', '6:30 PM', '7:00 PM', '7:30 PM', '8:00 PM', '8:30 PM', '9:00 PM'
];

const ReservationPage = () => {
  const [form, setForm] = useState({
    name: '', email: '', phone: '', date: '', time: '', guests: '', specialRequest: ''
  });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const validate = () => {
    const newErrors = {};
    if (!form.name.trim()) newErrors.name = 'Name is required';
    if (!form.email.trim()) newErrors.email = 'Email is required';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) newErrors.email = 'Invalid email';
    if (!form.phone.trim()) newErrors.phone = 'Phone is required';
    if (!form.date) newErrors.date = 'Date is required';
    else if (new Date(form.date) < new Date().setHours(0, 0, 0, 0)) newErrors.date = 'Date must be in the future';
    if (!form.time) newErrors.time = 'Please select a time';
    if (!form.guests) newErrors.guests = 'Number of guests is required';
    else if (parseInt(form.guests) < 1 || parseInt(form.guests) > 20) newErrors.guests = 'Between 1-20 guests';
    return newErrors;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors(prev => ({ ...prev, [name]: '' }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    setLoading(true);
    try {
      await api.post('/reservations', form);
      setSuccess(true);
      toast.success('Reservation submitted successfully!');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to submit reservation');
    } finally {
      setLoading(false);
    }
  };

  const today = new Date().toISOString().split('T')[0];

  if (success) {
    return (
      <div className="min-h-screen bg-dark-900">
        <Navbar />
        <div className="flex items-center justify-center min-h-screen px-6">
          <div className="text-center max-w-md animate-fade-in-up opacity-0"
            style={{animationFillMode: 'forwards'}}>
            <div className="w-20 h-20 bg-gold/10 border border-gold/30 flex items-center justify-center mx-auto mb-8">
              <FiCheck size={32} className="text-gold" />
            </div>
            <h2 className="font-display text-4xl text-cream mb-4">
              Reservation <em className="text-gold italic">Received</em>
            </h2>
            <div className="divider-gold mb-8" />
            <p className="text-cream/60 font-body font-light leading-relaxed mb-8">
              Thank you, <strong className="text-cream">{form.name}</strong>. 
              Your reservation request has been received. We will confirm your booking 
              via email at <strong className="text-cream">{form.email}</strong> shortly.
            </p>
            <div className="bg-dark-800 border border-dark-600 p-6 text-left mb-8">
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <p className="text-cream/30 font-body uppercase tracking-widest text-xs mb-1">Date</p>
                  <p className="text-cream font-body">{new Date(form.date).toLocaleDateString('en-GB', {day: 'numeric', month: 'long', year: 'numeric'})}</p>
                </div>
                <div>
                  <p className="text-cream/30 font-body uppercase tracking-widest text-xs mb-1">Time</p>
                  <p className="text-cream font-body">{form.time}</p>
                </div>
                <div>
                  <p className="text-cream/30 font-body uppercase tracking-widest text-xs mb-1">Guests</p>
                  <p className="text-cream font-body">{form.guests} {parseInt(form.guests) === 1 ? 'person' : 'people'}</p>
                </div>
              </div>
            </div>
            <button
              onClick={() => { setSuccess(false); setForm({ name: '', email: '', phone: '', date: '', time: '', guests: '', specialRequest: '' }); }}
              className="btn-outline"
            >
              Make Another Reservation
            </button>
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-dark-900">
      <Navbar />

      {/* Header */}
      <div className="relative pt-32 pb-16 px-6 bg-dark-800 border-b border-dark-700 overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1533777857889-4be7c70b33f7?w=1920&q=80"
            alt="Restaurant table"
            className="w-full h-full object-cover opacity-15"
          />
        </div>
        <div className="relative z-10 max-w-2xl mx-auto text-center">
          <p className="section-subtitle">Join Us</p>
          <h1 className="section-title">Reserve Your <em className="text-gold italic">Table</em></h1>
          <div className="divider-gold mt-4 mb-6" />
          <p className="text-cream/50 font-body font-light">
            For parties larger than 12, please call us directly at +33 1 42 86 82 82
          </p>
        </div>
      </div>

      {/* Form */}
      <div className="max-w-3xl mx-auto px-6 py-20">
        <form onSubmit={handleSubmit} className="space-y-8">
          {/* Personal Info */}
          <div>
            <h3 className="font-body font-medium tracking-widest text-xs uppercase text-gold mb-6">
              Your Information
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block font-body font-light text-xs tracking-widest uppercase text-cream/50 mb-2">
                  Full Name *
                </label>
                <div className="relative">
                  <FiUser size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-cream/30" />
                  <input
                    type="text" name="name" value={form.name} onChange={handleChange}
                    placeholder="Your name"
                    className={`input-field pl-9 ${errors.name ? 'border-red-500/50' : ''}`}
                  />
                </div>
                {errors.name && <p className="text-red-400 text-xs mt-1 font-body">{errors.name}</p>}
              </div>

              <div>
                <label className="block font-body font-light text-xs tracking-widest uppercase text-cream/50 mb-2">
                  Email Address *
                </label>
                <div className="relative">
                  <FiMail size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-cream/30" />
                  <input
                    type="email" name="email" value={form.email} onChange={handleChange}
                    placeholder="you@email.com"
                    className={`input-field pl-9 ${errors.email ? 'border-red-500/50' : ''}`}
                  />
                </div>
                {errors.email && <p className="text-red-400 text-xs mt-1 font-body">{errors.email}</p>}
              </div>

              <div>
                <label className="block font-body font-light text-xs tracking-widest uppercase text-cream/50 mb-2">
                  Phone Number *
                </label>
                <div className="relative">
                  <FiPhone size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-cream/30" />
                  <input
                    type="tel" name="phone" value={form.phone} onChange={handleChange}
                    placeholder="+33 1 23 45 67 89"
                    className={`input-field pl-9 ${errors.phone ? 'border-red-500/50' : ''}`}
                  />
                </div>
                {errors.phone && <p className="text-red-400 text-xs mt-1 font-body">{errors.phone}</p>}
              </div>

              <div>
                <label className="block font-body font-light text-xs tracking-widest uppercase text-cream/50 mb-2">
                  Number of Guests *
                </label>
                <div className="relative">
                  <FiUsers size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-cream/30" />
                  <input
                    type="number" name="guests" value={form.guests} onChange={handleChange}
                    min="1" max="20" placeholder="2"
                    className={`input-field pl-9 ${errors.guests ? 'border-red-500/50' : ''}`}
                  />
                </div>
                {errors.guests && <p className="text-red-400 text-xs mt-1 font-body">{errors.guests}</p>}
              </div>
            </div>
          </div>

          {/* Date & Time */}
          <div>
            <h3 className="font-body font-medium tracking-widest text-xs uppercase text-gold mb-6">
              Date & Time
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block font-body font-light text-xs tracking-widest uppercase text-cream/50 mb-2">
                  Reservation Date *
                </label>
                <div className="relative">
                  <FiCalendar size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-cream/30" />
                  <input
                    type="date" name="date" value={form.date} onChange={handleChange}
                    min={today}
                    className={`input-field pl-9 ${errors.date ? 'border-red-500/50' : ''}`}
                  />
                </div>
                {errors.date && <p className="text-red-400 text-xs mt-1 font-body">{errors.date}</p>}
              </div>

              <div>
                <label className="block font-body font-light text-xs tracking-widest uppercase text-cream/50 mb-2">
                  Preferred Time *
                </label>
                <div className="relative">
                  <FiClock size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-cream/30" />
                  <select
                    name="time" value={form.time} onChange={handleChange}
                    className={`input-field pl-9 bg-dark-700 ${errors.time ? 'border-red-500/50' : ''}`}
                  >
                    <option value="">Select a time</option>
                    {TIME_SLOTS.map((t) => (
                      <option key={t} value={t}>{t}</option>
                    ))}
                  </select>
                </div>
                {errors.time && <p className="text-red-400 text-xs mt-1 font-body">{errors.time}</p>}
              </div>
            </div>
          </div>

          {/* Special Requests */}
          <div>
            <h3 className="font-body font-medium tracking-widest text-xs uppercase text-gold mb-6">
              Special Requests
            </h3>
            <div>
              <label className="block font-body font-light text-xs tracking-widest uppercase text-cream/50 mb-2">
                Dietary requirements, celebrations, allergies…
              </label>
              <textarea
                name="specialRequest" value={form.specialRequest} onChange={handleChange}
                rows="4" placeholder="Let us know how we can make your visit perfect…"
                className="input-field resize-none"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="btn-primary w-full flex items-center justify-center gap-3 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? (
              <>
                <div className="w-4 h-4 border-2 border-dark-900/30 border-t-dark-900 rounded-full animate-spin" />
                Submitting…
              </>
            ) : (
              <>
                Confirm Reservation
              </>
            )}
          </button>
        </form>
      </div>

      <Footer />
    </div>
  );
};

export default ReservationPage;
