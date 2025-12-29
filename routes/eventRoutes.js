const express = require('express');
const router = express.Router();
const { protect, authorize } = require('../middleware/auth');
const { createProposal, approveEvent, registerEvent, getAllEvents, completeEvent } = require('../controllers/eventController');

router.post('/propose', protect, authorize('Organizer'), createProposal);
router.put('/approve/:id', protect, authorize('Admin'), approveEvent);
router.post('/register/:id', protect, authorize('Student'), registerEvent);
router.get('/', getAllEvents); // New route to fetch all events
router.put('/complete/:id', protect, authorize('Organizer'), completeEvent); // New route for marking events as completed

module.exports = router;