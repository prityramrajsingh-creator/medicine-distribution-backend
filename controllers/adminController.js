const User = require('../models/User');
const Medicine = require('../models/Medicine');
const Order = require('../models/Order');
const Message = require('../models/Message');

// Get all users
const getAllUsers = async (req, res) => {
  try {
    const users = await User.find({}).select('-password');
    res.json(users);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get single user
const getUserById = async (req, res) => {
  try {
    const user = await User.findById(req.params.id).select('-password');
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }
    res.json(user);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Update user role
const updateUserRole = async (req, res) => {
  try {
    const user = await User.findById(req.params.id);
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    user.role = req.body.role;
    const updatedUser = await user.save();

    res.json({
      _id: updatedUser._id,
      name: updatedUser.name,
      email: updatedUser.email,
      role: updatedUser.role
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Delete user
const deleteUser = async (req, res) => {
  try {
    const user = await User.findById(req.params.id);
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    await User.findByIdAndDelete(req.params.id);
    res.json({ message: 'User deleted' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get dashboard statistics
const getDashboardStats = async (req, res) => {
  try {
    const totalUsers = await User.countDocuments();
    const totalMedicines = await Medicine.countDocuments();
    const totalOrders = await Order.countDocuments();
    const totalMessages = await Message.countDocuments();

    const pendingOrders = await Order.countDocuments({
      status: 'pending'
    });

    const approvedOrders = await Order.countDocuments({
      status: 'approved'
    });

    const deliveredOrders = await Order.countDocuments({
      status: 'delivered'
    });

    const doctors = await User.countDocuments({ role: 'doctor' });
    const pharmacists = await User.countDocuments({ role: 'pharmacist' });
    const mrs = await User.countDocuments({ role: 'mr' });

    res.json({
      totalUsers,
      totalMedicines,
      totalOrders,
      totalMessages,
      orderStats: {
        pending: pendingOrders,
        approved: approvedOrders,
        delivered: deliveredOrders
      },
      userStats: {
        doctors,
        pharmacists,
        mrs
      }
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  getAllUsers,
  getUserById,
  updateUserRole,
  deleteUser,
  getDashboardStats
};