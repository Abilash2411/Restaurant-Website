const ContactMessage = require('../models/ContactMessage');

const createMessage = async (req, res) => {
  try {
    const { name, email, message } = req.body;

    if (!name || !email || !message) {
      return res.status(400).json({ message: 'All fields are required' });
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return res.status(400).json({ message: 'Invalid email format' });
    }

    const newMessage = await ContactMessage.create({ name, email, message });
    res.status(201).json({
      message: 'Your message has been sent successfully! We will get back to you soon.',
      contact: newMessage
    });
  } catch (error) {
    console.error('Create message error:', error);
    res.status(500).json({ message: 'Error sending message' });
  }
};

const getAllMessages = async (req, res) => {
  try {
    const messages = await ContactMessage.find().sort({ createdAt: -1 });
    res.json({ messages, total: messages.length });
  } catch (error) {
    res.status(500).json({ message: 'Error fetching messages' });
  }
};

const markAsRead = async (req, res) => {
  try {
    const msg = await ContactMessage.findByIdAndUpdate(
      req.params.id, { isRead: true }, { new: true }
    );
    if (!msg) return res.status(404).json({ message: 'Message not found' });
    res.json({ message: 'Marked as read', contact: msg });
  } catch (error) {
    res.status(500).json({ message: 'Error updating message' });
  }
};

const deleteMessage = async (req, res) => {
  try {
    const msg = await ContactMessage.findByIdAndDelete(req.params.id);
    if (!msg) return res.status(404).json({ message: 'Message not found' });
    res.json({ message: 'Message deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Error deleting message' });
  }
};

module.exports = { createMessage, getAllMessages, markAsRead, deleteMessage };
