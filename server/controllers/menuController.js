const MenuItem = require('../models/MenuItem');
const fs = require('fs');
const path = require('path');

const getAllMenuItems = async (req, res) => {
  try {
    const { category, search } = req.query;
    let query = {};

    if (category && category !== 'All') {
      query.category = category;
    }

    if (search) {
      query.$or = [
        { name: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } }
      ];
    }

    const items = await MenuItem.find(query).sort({ createdAt: -1 });
    res.json({ items, total: items.length });
  } catch (error) {
    console.error('Get menu error:', error);
    res.status(500).json({ message: 'Error fetching menu items' });
  }
};

const getFeaturedItems = async (req, res) => {
  try {
    const items = await MenuItem.find({ featured: true }).limit(6);
    res.json({ items });
  } catch (error) {
    res.status(500).json({ message: 'Error fetching featured items' });
  }
};

const createMenuItem = async (req, res) => {
  try {
    const { name, description, price, category, featured } = req.body;

    if (!name || !description || !price || !category) {
      return res.status(400).json({ message: 'All fields are required' });
    }

    const imageUrl = req.file ? `/uploads/${req.file.filename}` : '';

    const newItem = await MenuItem.create({
      name,
      description,
      price: parseFloat(price),
      category,
      image: imageUrl,
      featured: featured === 'true' || featured === true
    });

    res.status(201).json({ message: 'Menu item created successfully', item: newItem });
  } catch (error) {
    console.error('Create menu item error:', error);
    res.status(500).json({ message: 'Error creating menu item' });
  }
};

const updateMenuItem = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, description, price, category, featured } = req.body;

    const item = await MenuItem.findById(id);
    if (!item) {
      return res.status(404).json({ message: 'Menu item not found' });
    }

    // Delete old image if new one is uploaded
    if (req.file && item.image) {
      const oldImagePath = path.join(__dirname, '..', item.image);
      if (fs.existsSync(oldImagePath)) {
        fs.unlinkSync(oldImagePath);
      }
    }

    const updateData = {
      name: name || item.name,
      description: description || item.description,
      price: price ? parseFloat(price) : item.price,
      category: category || item.category,
      featured: featured !== undefined ? (featured === 'true' || featured === true) : item.featured
    };

    if (req.file) {
      updateData.image = `/uploads/${req.file.filename}`;
    }

    const updatedItem = await MenuItem.findByIdAndUpdate(id, updateData, { new: true });
    res.json({ message: 'Menu item updated successfully', item: updatedItem });
  } catch (error) {
    console.error('Update menu item error:', error);
    res.status(500).json({ message: 'Error updating menu item' });
  }
};

const deleteMenuItem = async (req, res) => {
  try {
    const { id } = req.params;
    const item = await MenuItem.findById(id);

    if (!item) {
      return res.status(404).json({ message: 'Menu item not found' });
    }

    // Delete image file
    if (item.image) {
      const imagePath = path.join(__dirname, '..', item.image);
      if (fs.existsSync(imagePath)) {
        fs.unlinkSync(imagePath);
      }
    }

    await MenuItem.findByIdAndDelete(id);
    res.json({ message: 'Menu item deleted successfully' });
  } catch (error) {
    console.error('Delete menu item error:', error);
    res.status(500).json({ message: 'Error deleting menu item' });
  }
};

module.exports = { getAllMenuItems, getFeaturedItems, createMenuItem, updateMenuItem, deleteMenuItem };
