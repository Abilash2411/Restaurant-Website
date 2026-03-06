import React, { useState, useEffect, useRef } from 'react';
import api from '../../utils/api';
import toast from 'react-hot-toast';
import { FiPlus, FiEdit2, FiTrash2, FiX, FiImage, FiStar } from 'react-icons/fi';
import LoadingSpinner from '../../components/common/LoadingSpinner';

const CATEGORIES = ['Starter', 'Main Course', 'Dessert', 'Drinks'];
const EMPTY_FORM = { name: '', description: '', price: '', category: 'Starter', featured: false };
const API_BASE = process.env.REACT_APP_API_URL?.replace('/api', '') || 'http://localhost:5000';

const AdminMenu = () => {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editItem, setEditItem] = useState(null);
  const [form, setForm] = useState(EMPTY_FORM);
  const [imageFile, setImageFile] = useState(null);
  const [imagePreview, setImagePreview] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [deleteConfirm, setDeleteConfirm] = useState(null);
  const [activeFilter, setActiveFilter] = useState('All');
  const fileInputRef = useRef(null);

  const fetchItems = async () => {
    setLoading(true);
    try {
      const params = activeFilter !== 'All' ? { category: activeFilter } : {};
      const { data } = await api.get('/menu', { params });
      setItems(data.items);
    } catch {
      toast.error('Failed to load menu items');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchItems(); }, [activeFilter]);

  const openAdd = () => {
    setEditItem(null);
    setForm(EMPTY_FORM);
    setImageFile(null);
    setImagePreview('');
    setShowModal(true);
  };

  const openEdit = (item) => {
    setEditItem(item);
    setForm({
      name: item.name,
      description: item.description,
      price: item.price.toString(),
      category: item.category,
      featured: item.featured,
    });
    setImageFile(null);
    setImagePreview(item.image ? `${API_BASE}${item.image}` : '');
    setShowModal(true);
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    if (file.size > 5 * 1024 * 1024) {
      toast.error('Image must be under 5MB');
      return;
    }
    setImageFile(file);
    const reader = new FileReader();
    reader.onloadend = () => setImagePreview(reader.result);
    reader.readAsDataURL(file);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name || !form.description || !form.price || !form.category) {
      toast.error('Please fill all required fields');
      return;
    }
    setSubmitting(true);
    try {
      const formData = new FormData();
      Object.entries(form).forEach(([k, v]) => formData.append(k, v));
      if (imageFile) formData.append('image', imageFile);

      if (editItem) {
        await api.put(`/menu/${editItem._id}`, formData, {
          headers: { 'Content-Type': 'multipart/form-data' }
        });
        toast.success('Menu item updated');
      } else {
        await api.post('/menu', formData, {
          headers: { 'Content-Type': 'multipart/form-data' }
        });
        toast.success('Menu item added');
      }
      setShowModal(false);
      fetchItems();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Operation failed');
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (id) => {
    try {
      await api.delete(`/menu/${id}`);
      toast.success('Item deleted');
      setDeleteConfirm(null);
      fetchItems();
    } catch {
      toast.error('Failed to delete item');
    }
  };

  const categoryColors = {
    'Starter': 'text-emerald-400 bg-emerald-400/10',
    'Main Course': 'text-gold bg-gold/10',
    'Dessert': 'text-pink-400 bg-pink-400/10',
    'Drinks': 'text-blue-400 bg-blue-400/10',
  };

  return (
    <div className="max-w-7xl mx-auto space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="font-display text-3xl text-cream">Menu Management</h2>
          <p className="text-cream/40 font-body font-light text-sm mt-1">{items.length} items</p>
        </div>
        <button onClick={openAdd} className="btn-primary flex items-center gap-2">
          <FiPlus size={16} /> Add Item
        </button>
      </div>

      {/* Category Filter */}
      <div className="flex gap-1 flex-wrap">
        {['All', ...CATEGORIES].map((cat) => (
          <button
            key={cat}
            onClick={() => setActiveFilter(cat)}
            className={`px-3 py-1.5 font-body font-medium tracking-widest text-xs uppercase transition-all duration-300
              ${activeFilter === cat ? 'bg-gold text-dark-900' : 'text-cream/50 hover:text-gold border border-dark-600'}`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Table */}
      {loading ? (
        <LoadingSpinner />
      ) : items.length === 0 ? (
        <div className="admin-card text-center py-16">
          <p className="text-cream/30 font-body font-light mb-4">No menu items found</p>
          <button onClick={openAdd} className="btn-primary flex items-center gap-2 mx-auto">
            <FiPlus size={16} /> Add First Item
          </button>
        </div>
      ) : (
        <div className="admin-card overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-dark-600">
                {['Image', 'Name', 'Category', 'Price', 'Featured', 'Actions'].map((h) => (
                  <th key={h} className="text-left py-3 px-4 font-body font-medium text-xs tracking-widest uppercase text-cream/30">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {items.map((item) => (
                <tr key={item._id} className="border-b border-dark-700 hover:bg-dark-700/30 transition-colors">
                  <td className="py-3 px-4">
                    <div className="w-14 h-14 overflow-hidden bg-dark-700">
                      {item.image ? (
                        <img
                          src={`${API_BASE}${item.image}`}
                          alt={item.name}
                          className="w-full h-full object-cover"
                          onError={(e) => { e.target.style.display = 'none'; }}
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center">
                          <FiImage size={16} className="text-cream/20" />
                        </div>
                      )}
                    </div>
                  </td>
                  <td className="py-3 px-4">
                    <p className="font-body text-sm text-cream">{item.name}</p>
                    <p className="font-body font-light text-xs text-cream/40 line-clamp-1 max-w-xs">{item.description}</p>
                  </td>
                  <td className="py-3 px-4">
                    <span className={`px-2 py-0.5 font-body text-xs tracking-widest uppercase ${categoryColors[item.category] || 'text-cream/50 bg-dark-700'}`}>
                      {item.category}
                    </span>
                  </td>
                  <td className="py-3 px-4 font-display text-gold">${parseFloat(item.price).toFixed(2)}</td>
                  <td className="py-3 px-4">
                    {item.featured ? (
                      <FiStar size={14} className="text-gold fill-current" />
                    ) : (
                      <FiStar size={14} className="text-cream/20" />
                    )}
                  </td>
                  <td className="py-3 px-4">
                    <div className="flex gap-2">
                      <button
                        onClick={() => openEdit(item)}
                        className="w-8 h-8 border border-dark-600 flex items-center justify-center text-cream/50 hover:text-gold hover:border-gold transition-all"
                      >
                        <FiEdit2 size={12} />
                      </button>
                      <button
                        onClick={() => setDeleteConfirm(item._id)}
                        className="w-8 h-8 border border-dark-600 flex items-center justify-center text-cream/50 hover:text-red-400 hover:border-red-400/50 transition-all"
                      >
                        <FiTrash2 size={12} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Add/Edit Modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-dark-900/90 backdrop-blur-sm">
          <div className="bg-dark-800 border border-dark-600 w-full max-w-2xl max-h-[90vh] overflow-y-auto">
            <div className="flex justify-between items-center p-6 border-b border-dark-700">
              <h3 className="font-display text-2xl text-cream">{editItem ? 'Edit Item' : 'Add Menu Item'}</h3>
              <button onClick={() => setShowModal(false)} className="text-cream/40 hover:text-gold transition-colors">
                <FiX size={20} />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="p-6 space-y-5">
              {/* Image Upload */}
              <div>
                <label className="block font-body font-light text-xs tracking-widest uppercase text-cream/50 mb-2">
                  Item Image
                </label>
                <div
                  onClick={() => fileInputRef.current?.click()}
                  className="border border-dashed border-dark-500 hover:border-gold/50 transition-colors cursor-pointer p-4 flex items-center gap-4"
                >
                  {imagePreview ? (
                    <img src={imagePreview} alt="Preview" className="w-16 h-16 object-cover" />
                  ) : (
                    <div className="w-16 h-16 bg-dark-700 flex items-center justify-center">
                      <FiImage size={20} className="text-cream/20" />
                    </div>
                  )}
                  <div>
                    <p className="text-cream/50 font-body font-light text-sm">
                      {imageFile ? imageFile.name : 'Click to upload image'}
                    </p>
                    <p className="text-cream/30 font-body text-xs mt-1">JPEG, PNG, WebP up to 5MB</p>
                  </div>
                </div>
                <input ref={fileInputRef} type="file" accept="image/*" onChange={handleImageChange} className="hidden" />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block font-body font-light text-xs tracking-widest uppercase text-cream/50 mb-2">Name *</label>
                  <input
                    type="text" value={form.name}
                    onChange={(e) => setForm(p => ({ ...p, name: e.target.value }))}
                    placeholder="Dish name" className="input-field"
                  />
                </div>
                <div>
                  <label className="block font-body font-light text-xs tracking-widest uppercase text-cream/50 mb-2">Price (USD) *</label>
                  <input
                    type="number" step="0.01" min="0" value={form.price}
                    onChange={(e) => setForm(p => ({ ...p, price: e.target.value }))}
                    placeholder="0.00" className="input-field"
                  />
                </div>
              </div>

              <div>
                <label className="block font-body font-light text-xs tracking-widest uppercase text-cream/50 mb-2">Description *</label>
                <textarea
                  rows="3" value={form.description}
                  onChange={(e) => setForm(p => ({ ...p, description: e.target.value }))}
                  placeholder="Dish description" className="input-field resize-none"
                />
              </div>

              <div>
                <label className="block font-body font-light text-xs tracking-widest uppercase text-cream/50 mb-2">Category *</label>
                <select
                  value={form.category}
                  onChange={(e) => setForm(p => ({ ...p, category: e.target.value }))}
                  className="input-field bg-dark-700"
                >
                  {CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
                </select>
              </div>

              <label className="flex items-center gap-3 cursor-pointer">
                <div
                  onClick={() => setForm(p => ({ ...p, featured: !p.featured }))}
                  className={`w-5 h-5 border flex items-center justify-center transition-all ${
                    form.featured ? 'bg-gold border-gold' : 'border-dark-500'
                  }`}
                >
                  {form.featured && <FiStar size={10} className="text-dark-900" />}
                </div>
                <span className="font-body font-light text-sm text-cream/60">Feature this item on the home page</span>
              </label>

              <div className="flex gap-3 pt-2">
                <button
                  type="button" onClick={() => setShowModal(false)}
                  className="btn-outline flex-1"
                >
                  Cancel
                </button>
                <button type="submit" disabled={submitting} className="btn-primary flex-1 flex items-center justify-center gap-2">
                  {submitting ? (
                    <><div className="w-4 h-4 border-2 border-dark-900/30 border-t-dark-900 rounded-full animate-spin" /> Saving…</>
                  ) : editItem ? 'Update Item' : 'Add Item'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Delete Confirm */}
      {deleteConfirm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-dark-900/90 backdrop-blur-sm">
          <div className="bg-dark-800 border border-dark-600 p-8 max-w-sm w-full text-center">
            <div className="w-12 h-12 bg-red-500/10 border border-red-500/30 flex items-center justify-center mx-auto mb-4">
              <FiTrash2 size={20} className="text-red-400" />
            </div>
            <h3 className="font-display text-xl text-cream mb-2">Delete Item?</h3>
            <p className="text-cream/40 font-body font-light text-sm mb-6">This action cannot be undone.</p>
            <div className="flex gap-3">
              <button onClick={() => setDeleteConfirm(null)} className="btn-outline flex-1">Cancel</button>
              <button
                onClick={() => handleDelete(deleteConfirm)}
                className="flex-1 bg-red-500/20 border border-red-500/30 text-red-400 px-4 py-3 font-body font-medium tracking-widest text-xs uppercase hover:bg-red-500/30 transition-all"
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminMenu;
