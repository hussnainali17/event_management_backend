const Event = require('../models/Event');

// Organizer: Create Proposal
exports.createProposal = async (req, res) => {
  try {
    const newEvent = new Event({ ...req.body, organizer: req.user.id });
    const savedEvent = await newEvent.save();
    res.json(savedEvent);
  } catch (err) {
    res.status(500).send("Server Error");
  }
};

// Admin: Approve Event
exports.approveEvent = async (req, res) => {
  try {
    const event = await Event.findByIdAndUpdate(req.params.id, { status: 'Approved' }, { new: true });
    res.json(event);
  } catch (err) {
    res.status(500).send("Server Error");
  }
};

// Student: Register
exports.registerEvent = async (req, res) => {
  try {
    const event = await Event.findById(req.params.id);
    if (event.attendees.length >= event.capacity) return res.status(400).json({ msg: "Event Full" });
    
    event.attendees.push(req.user.id);
    await event.save();
    res.json({ msg: "Registered successfully" });
  } catch (err) {
    res.status(500).send("Server Error");
  }
};

// Fetch All Events
exports.getAllEvents = async (req, res) => {
  try {
    const events = await Event.find();
    res.json(events);
  } catch (err) {
    res.status(500).send("Server Error");
  }
};

// Organizer: Mark Event as Completed
exports.completeEvent = async (req, res) => {
  try {
    const event = await Event.findByIdAndUpdate(req.params.id, { status: 'Completed' }, { new: true });
    res.json(event);
  } catch (err) {
    res.status(500).send("Server Error");
  }
};