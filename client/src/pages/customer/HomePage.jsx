import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../../components/common/Navbar';
import Footer from '../../components/common/Footer';
import MenuCard from '../../components/customer/MenuCard';
import api from '../../utils/api';
import { FiStar, FiArrowRight, FiAward, FiClock, FiUsers } from 'react-icons/fi';

const HomePage = () => {
  const [featuredItems, setFeaturedItems] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchFeatured = async () => {
      try {
        const { data } = await api.get('/menu/featured');
        setFeaturedItems(data.items);
      } catch {
        // Use static fallback if API unavailable
        setFeaturedItems([]);
      } finally {
        setLoading(false);
      }
    };
    fetchFeatured();
  }, []);

  const testimonials = [
    {
      name: 'Sophie Laurent',
      role: 'Food Critic, Le Monde',
      text: 'An extraordinary dining experience. Each dish is a masterpiece of flavor and presentation. Maison Élara has redefined fine dining in the city.',
      rating: 5,
    },
    {
      name: 'Marcus Chen',
      role: 'Regular Guest',
      text: 'We celebrated our anniversary here and it was absolutely perfect. The ambiance, the service, the food — everything exceeded our expectations.',
      rating: 5,
    },
    {
      name: 'Isabella Romano',
      role: 'Travel Blogger',
      text: 'Of all the restaurants I have visited across Europe, Maison Élara stands in its own category. A must-visit for anyone who appreciates great food.',
      rating: 5,
    },
  ];

  const stats = [
    { icon: FiAward, value: '15+', label: 'Years of Excellence' },
    { icon: FiUsers, value: '50K+', label: 'Happy Guests' },
    { icon: FiClock, value: '7', label: 'Days a Week' },
  ];

  return (
    <div className="min-h-screen bg-dark-900">
      <Navbar />

      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1920&q=80"
            alt="Restaurant interior"
            className="w-full h-full object-cover"
          />
          <div className="hero-overlay absolute inset-0" />
          <div className="absolute inset-0 bg-noise" />
        </div>

        <div className="relative z-10 text-center px-6 max-w-5xl mx-auto">
          <p className="section-subtitle animate-fade-in-up opacity-0" style={{animationDelay: '0.2s', animationFillMode: 'forwards'}}>
            Welcome to Maison Élara
          </p>
          <h1 className="font-display text-6xl md:text-8xl lg:text-9xl text-cream leading-none mb-6 
            text-shadow-glow animate-fade-in-up opacity-0" style={{animationDelay: '0.4s', animationFillMode: 'forwards'}}>
            Where Every<br />
            <em className="text-gold italic">Meal</em> Tells<br />
            a Story
          </h1>
          <div className="divider-gold mb-8 animate-fade-in-up opacity-0" style={{animationDelay: '0.6s', animationFillMode: 'forwards'}} />
          <p className="text-cream/60 font-body font-light text-lg max-w-xl mx-auto mb-10 leading-relaxed
            animate-fade-in-up opacity-0" style={{animationDelay: '0.7s', animationFillMode: 'forwards'}}>
            Experience the art of French-inspired cuisine, crafted from the finest seasonal ingredients 
            and served with unmatched elegance.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-in-up opacity-0"
            style={{animationDelay: '0.9s', animationFillMode: 'forwards'}}>
            <Link to="/reservation" className="btn-primary inline-flex items-center gap-3">
              Reserve Your Table <FiArrowRight />
            </Link>
            <Link to="/menu" className="btn-outline inline-flex items-center gap-3">
              Explore Menu <FiArrowRight />
            </Link>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-bounce">
          <div className="w-px h-12 bg-gradient-to-b from-gold/50 to-transparent" />
          <span className="font-body text-xs tracking-widest uppercase text-cream/30">Scroll</span>
        </div>
      </section>

      {/* Stats Bar */}
      <div className="bg-dark-800 border-y border-dark-700">
        <div className="max-w-7xl mx-auto px-6 py-8">
          <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-dark-600">
            {stats.map(({ icon: Icon, value, label }) => (
              <div key={label} className="flex items-center justify-center gap-4 py-6 md:py-4">
                <Icon size={20} className="text-gold" />
                <div>
                  <div className="font-display text-3xl text-gold">{value}</div>
                  <div className="font-body font-light text-xs tracking-widest uppercase text-cream/40">{label}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Featured Menu */}
      <section className="py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <p className="section-subtitle">Culinary Highlights</p>
            <h2 className="section-title">Featured <em className="text-gold italic">Dishes</em></h2>
            <div className="divider-gold mt-4" />
          </div>

          {loading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[...Array(6)].map((_, i) => (
                <div key={i} className="skeleton aspect-[4/3] bg-dark-700" />
              ))}
            </div>
          ) : featuredItems.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {featuredItems.map((item) => (
                <MenuCard key={item._id} item={item} />
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[
                { _id: '1', name: 'Duck Confit', description: 'Slow-cooked duck leg with cherry reduction, roasted root vegetables and herbs.', price: 38, category: 'Main Course', featured: true },
                { _id: '2', name: 'Burrata Caprese', description: 'Fresh burrata with heirloom tomatoes, aged balsamic, microgreens and olive oil.', price: 22, category: 'Starter', featured: true },
                { _id: '3', name: 'Crème Brûlée', description: 'Classic vanilla custard with a perfectly caramelized sugar crust.', price: 16, category: 'Dessert', featured: true },
                { _id: '4', name: 'Wagyu Tenderloin', description: 'A4 Wagyu beef, truffle butter, pommes dauphine and seasonal greens.', price: 72, category: 'Main Course', featured: true },
                { _id: '5', name: 'French Onion Soup', description: 'Caramelized onion broth, gruyère crouton, aged comté.', price: 18, category: 'Starter', featured: true },
                { _id: '6', name: 'Elderflower Spritz', description: 'Housemade elderflower cordial, prosecco, cucumber and fresh mint.', price: 14, category: 'Drinks', featured: true },
              ].map((item) => (
                <MenuCard key={item._id} item={item} />
              ))}
            </div>
          )}

          <div className="text-center mt-12">
            <Link to="/menu" className="btn-outline inline-flex items-center gap-3">
              View Full Menu <FiArrowRight />
            </Link>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-24 px-6 bg-dark-800">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="relative">
            <img
              src="https://images.unsplash.com/photo-1559339352-11d035aa65de?w=800&q=80"
              alt="Chef at work"
              className="w-full aspect-[3/4] object-cover"
            />
            <div className="absolute -bottom-6 -right-6 w-48 h-48 bg-dark-900 border border-gold/30 
              flex items-center justify-center p-6 hidden lg:flex">
              <div className="text-center">
                <div className="font-display text-5xl text-gold">15</div>
                <div className="font-body font-light text-xs tracking-widest uppercase text-cream/50 mt-1">
                  Years of<br />Passion
                </div>
              </div>
            </div>
          </div>

          <div>
            <p className="section-subtitle">Our Story</p>
            <h2 className="font-display text-5xl md:text-6xl text-cream mb-6 leading-tight">
              A Passion for<br />
              <em className="text-gold italic">Exceptional</em> Food
            </h2>
            <div className="w-16 h-px bg-gold mb-8" />
            <p className="text-cream/60 font-body font-light leading-relaxed mb-6">
              Founded in 2009 by Chef Antoine Beaumont, Maison Élara was born from a dream — to create 
              a space where French culinary traditions meet modern sensibility, where every guest feels 
              both special and at home.
            </p>
            <p className="text-cream/60 font-body font-light leading-relaxed mb-10">
              Our kitchen sources only the finest seasonal ingredients from local farms and trusted 
              producers, crafting menus that evolve with the rhythms of nature and celebrate 
              the extraordinary in every bite.
            </p>
            <Link to="/about" className="btn-primary inline-flex items-center gap-3">
              Our Full Story <FiArrowRight />
            </Link>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <p className="section-subtitle">Guest Voices</p>
            <h2 className="section-title">What They <em className="text-gold italic">Say</em></h2>
            <div className="divider-gold mt-4" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map((t, i) => (
              <div key={i} className="bg-dark-800 border border-dark-600 hover:border-gold/30 
                transition-all duration-500 p-8 group">
                <div className="flex gap-1 mb-6">
                  {[...Array(t.rating)].map((_, j) => (
                    <FiStar key={j} size={14} className="text-gold fill-current" />
                  ))}
                </div>
                <p className="text-cream/60 font-body font-light leading-relaxed mb-8 italic">
                  "{t.text}"
                </p>
                <div className="border-t border-dark-600 pt-6">
                  <div className="font-display text-lg text-cream">{t.name}</div>
                  <div className="font-body font-light text-xs tracking-widest uppercase text-gold/70 mt-1">
                    {t.role}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative py-32 px-6 overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1424847651672-bf20a4b0982b?w=1920&q=80"
            alt="Restaurant ambiance"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-dark-900/85" />
        </div>
        <div className="relative z-10 text-center max-w-2xl mx-auto">
          <p className="section-subtitle">Join Us Tonight</p>
          <h2 className="font-display text-5xl md:text-7xl text-cream mb-6 leading-tight">
            Reserve Your<br />
            <em className="text-gold italic">Perfect</em> Evening
          </h2>
          <div className="divider-gold mb-8" />
          <p className="text-cream/60 font-body font-light leading-relaxed mb-10">
            Whether celebrating a special occasion or simply seeking an extraordinary dinner, 
            we would be honoured to host you.
          </p>
          <Link to="/reservation" className="btn-primary inline-flex items-center gap-3">
            Make a Reservation <FiArrowRight />
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default HomePage;
