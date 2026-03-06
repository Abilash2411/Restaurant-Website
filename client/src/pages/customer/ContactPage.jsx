import React, { useState } from 'react';
import Navbar from '../../components/common/Navbar';
import Footer from '../../components/common/Footer';
import api from '../../utils/api';
import toast from 'react-hot-toast';
import { FiMapPin, FiPhone, FiMail, FiClock, FiCheck } from 'react-icons/fi';

const ContactPage = () => {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const validate = () => {
    const e = {};
    if (!form.name.trim()) e.name = 'Name is required';
    if (!form.email.trim()) e.email = 'Email is required';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = 'Invalid email';
    if (!form.message.trim()) e.message = 'Message is required';
    return e;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm(p => ({ ...p, [name]: value }));
    if (errors[name]) setErrors(p => ({ ...p, [name]: '' }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); return; }
    setLoading(true);
    try {
      await api.post('/contact', form);
      setSuccess(true);
      toast.success('Message sent successfully!');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to send message');
    } finally {
      setLoading(false);
    }
  };

  const info = [
    { icon: FiMapPin, label: 'Address', value: '24 Rue de la Paix\nParis, France 75002' },
    { icon: FiPhone, label: 'Phone', value: '+33 1 42 86 82 82' },
    { icon: FiMail, label: 'Email', value: 'hello@maisonelara.com' },
  ];

  const hours = [
    { day: 'Monday – Thursday', time: '12:00 PM – 10:00 PM' },
    { day: 'Friday – Saturday', time: '12:00 PM – 11:00 PM' },
    { day: 'Sunday', time: '12:00 PM – 9:00 PM' },
  ];

  return (
    <div className="min-h-screen bg-dark-900">
      <Navbar />

      {/* Header */}
      <div className="relative pt-32 pb-16 px-6 bg-dark-800 border-b border-dark-700">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1424847651672-bf20a4b0982b?w=1920&q=80"
            alt="Contact"
            className="w-full h-full object-cover opacity-10"
          />
        </div>
        <div className="relative z-10 max-w-2xl mx-auto text-center">
          <p className="section-subtitle">Get in Touch</p>
          <h1 className="section-title">We'd Love to <em className="text-gold italic">Hear</em> From You</h1>
          <div className="divider-gold mt-4" />
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Info */}
          <div>
            <h2 className="font-display text-3xl text-cream mb-8">Visit or Call Us</h2>

            <div className="space-y-8 mb-12">
              {info.map(({ icon: Icon, label, value }) => (
                <div key={label} className="flex items-start gap-4">
                  <div className="w-10 h-10 border border-dark-600 flex items-center justify-center shrink-0">
                    <Icon size={16} className="text-gold" />
                  </div>
                  <div>
                    <p className="font-body font-medium tracking-widest text-xs uppercase text-gold/70 mb-1">{label}</p>
                    <p className="text-cream/70 font-body font-light whitespace-pre-line">{value}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="bg-dark-800 border border-dark-700 p-6 mb-8">
              <div className="flex items-center gap-3 mb-4">
                <FiClock size={16} className="text-gold" />
                <h3 className="font-body font-medium tracking-widest text-xs uppercase text-gold/70">Opening Hours</h3>
              </div>
              <div className="space-y-3">
                {hours.map(({ day, time }) => (
                  <div key={day} className="flex justify-between items-center text-sm">
                    <span className="text-cream/50 font-body font-light">{day}</span>
                    <span className="text-cream font-body">{time}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Map placeholder */}
            <div className="bg-dark-800 border border-dark-700 aspect-[4/3] overflow-hidden">
              <iframe
                title="Restaurant Location"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2624.3506523754555!2d2.3302019!3d48.8701066!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x47e66e2e16fa47f1%3A0x7988bdb54de0a85f!2sRue%20de%20la%20Paix%2C%2075002%20Paris%2C%20France!5e0!3m2!1sen!2sus!4v1699999999999!5m2!1sen!2sus"
                width="100%"
                height="100%"
                style={{ border: 0, filter: 'invert(90%) hue-rotate(180deg)' }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>

          {/* Form */}
          <div>
            <h2 className="font-display text-3xl text-cream mb-8">Send a Message</h2>

            {success ? (
              <div className="text-center py-20">
                <div className="w-16 h-16 bg-gold/10 border border-gold/30 flex items-center justify-center mx-auto mb-6">
                  <FiCheck size={24} className="text-gold" />
                </div>
                <h3 className="font-display text-2xl text-cream mb-4">Message Sent</h3>
                <p className="text-cream/50 font-body font-light mb-8">
                  Thank you! We'll get back to you within 24 hours.
                </p>
                <button
                  onClick={() => { setSuccess(false); setForm({ name: '', email: '', message: '' }); }}
                  className="btn-outline"
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label className="block font-body font-light text-xs tracking-widest uppercase text-cream/50 mb-2">
                    Full Name *
                  </label>
                  <input
                    type="text" name="name" value={form.name} onChange={handleChange}
                    placeholder="Your name"
                    className={`input-field ${errors.name ? 'border-red-500/50' : ''}`}
                  />
                  {errors.name && <p className="text-red-400 text-xs mt-1 font-body">{errors.name}</p>}
                </div>

                <div>
                  <label className="block font-body font-light text-xs tracking-widest uppercase text-cream/50 mb-2">
                    Email Address *
                  </label>
                  <input
                    type="email" name="email" value={form.email} onChange={handleChange}
                    placeholder="you@email.com"
                    className={`input-field ${errors.email ? 'border-red-500/50' : ''}`}
                  />
                  {errors.email && <p className="text-red-400 text-xs mt-1 font-body">{errors.email}</p>}
                </div>

                <div>
                  <label className="block font-body font-light text-xs tracking-widest uppercase text-cream/50 mb-2">
                    Message *
                  </label>
                  <textarea
                    name="message" value={form.message} onChange={handleChange}
                    rows="6" placeholder="How can we help you?"
                    className={`input-field resize-none ${errors.message ? 'border-red-500/50' : ''}`}
                  />
                  {errors.message && <p className="text-red-400 text-xs mt-1 font-body">{errors.message}</p>}
                </div>

                <button
                  type="submit" disabled={loading}
                  className="btn-primary w-full flex items-center justify-center gap-3 disabled:opacity-50"
                >
                  {loading ? (
                    <>
                      <div className="w-4 h-4 border-2 border-dark-900/30 border-t-dark-900 rounded-full animate-spin" />
                      Sending…
                    </>
                  ) : 'Send Message'}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default ContactPage;
