const mongoose = require('mongoose');
const EventSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: String,
  organizer: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  status: { type: String, enum: ['Submitted', 'Approved', 'Published', 'Completed'], default: 'Submitted' },
  capacity: { type: Number, default: 50 },
  attendees: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }],
  attendanceList: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }], // Marked present
  date: Date
}, { timestamps: true });
module.exports = mongoose.model('Event', EventSchema);