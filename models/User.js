const mongoose = require('mongoose');
const UserSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, unique: true, required: true },
  password: { type: String, required: true },
  role: { type: String, enum: ['Student', 'Organizer', 'Admin'], default: 'Student' },
  isApproved: { type: Boolean, default: false } // Admin must approve Organizers
});
module.exports = mongoose.model('User', UserSchema);