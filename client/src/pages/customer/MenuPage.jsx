import React, { useState, useEffect } from 'react';
import Navbar from '../../components/common/Navbar';
import Footer from '../../components/common/Footer';
import MenuCard from '../../components/customer/MenuCard';
import LoadingSpinner from '../../components/common/LoadingSpinner';
import api from '../../utils/api';
import { FiSearch, FiX } from 'react-icons/fi';

const CATEGORIES = ['All', 'Starter', 'Main Course', 'Dessert', 'Drinks'];

const MenuPage = () => {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeCategory, setActiveCategory] = useState('All');
  const [search, setSearch] = useState('');

  const fetchMenu = async () => {
    setLoading(true);
    try {
      const params = {};
      if (activeCategory !== 'All') params.category = activeCategory;
      if (search) params.search = search;
      const { data } = await api.get('/menu', { params });
      setItems(data.items);
    } catch {
      setItems([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMenu();
  }, [activeCategory]);

  const handleSearch = (e) => {
    e.preventDefault();
    fetchMenu();
  };

  const clearSearch = () => {
    setSearch('');
    setActiveCategory('All');
  };

  return (
    <div className="min-h-screen bg-dark-900">
      <Navbar />

      {/* Header */}
      <div className="relative pt-32 pb-16 px-6 bg-dark-800 border-b border-dark-700">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=1920&q=80"
            alt="Menu header"
            className="w-full h-full object-cover opacity-20"
          />
        </div>
        <div className="relative z-10 max-w-3xl mx-auto text-center">
          <p className="section-subtitle">Maison Élara</p>
          <h1 className="section-title">Our <em className="text-gold italic">Menu</em></h1>
          <div className="divider-gold mt-4 mb-8" />
          <p className="text-cream/50 font-body font-light leading-relaxed">
            Each dish is crafted with seasonal ingredients and served with the care and precision 
            that defines our kitchen.
          </p>
        </div>
      </div>

      {/* Filters */}
      <div className="sticky top-16 z-30 bg-dark-900/95 backdrop-blur-sm border-b border-dark-700">
        <div className="max-w-7xl mx-auto px-6 py-4 flex flex-col md:flex-row gap-4 items-center justify-between">
          {/* Category Tabs */}
          <div className="flex gap-1 flex-wrap">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-2 font-body font-medium tracking-widest text-xs uppercase transition-all duration-300
                  ${activeCategory === cat
                    ? 'bg-gold text-dark-900'
                    : 'text-cream/50 hover:text-gold border border-transparent hover:border-dark-600'
                  }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Search */}
          <form onSubmit={handleSearch} className="flex gap-2 w-full md:w-auto">
            <div className="relative flex-1 md:w-64">
              <FiSearch size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-cream/30" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search dishes..."
                className="input-field pl-9 text-sm py-2"
              />
              {search && (
                <button type="button" onClick={clearSearch} 
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-cream/30 hover:text-gold">
                  <FiX size={14} />
                </button>
              )}
            </div>
            <button type="submit" className="btn-primary py-2 px-4 text-xs">Search</button>
          </form>
        </div>
      </div>

      {/* Items Grid */}
      <div className="max-w-7xl mx-auto px-6 py-16">
        {loading ? (
          <LoadingSpinner />
        ) : items.length === 0 ? (
          <div className="text-center py-24">
            <div className="font-display text-6xl text-dark-600 mb-6">∅</div>
            <h3 className="font-display text-2xl text-cream/40 mb-4">No dishes found</h3>
            <p className="text-cream/30 font-body font-light mb-8">
              Try adjusting your search or category filter
            </p>
            <button onClick={clearSearch} className="btn-outline">Clear Filters</button>
          </div>
        ) : (
          <>
            <div className="flex justify-between items-center mb-8">
              <p className="text-cream/30 font-body font-light text-sm">
                {items.length} {items.length === 1 ? 'dish' : 'dishes'} 
                {activeCategory !== 'All' ? ` in ${activeCategory}` : ''}
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {items.map((item) => (
                <MenuCard key={item._id} item={item} />
              ))}
            </div>
          </>
        )}
      </div>

      <Footer />
    </div>
  );
};

export default MenuPage;
