const express = require('express');
const { body } = require('express-validator');
const {
  createIncident,
  getAllIncidents,
  getNearbyIncidents,
  getIncidentById,
  updateIncident,
  deleteIncident,
  getMyIncidents
} = require('../controllers/incident.controller');
const { protect } = require('../middleware/auth.middleware');
const { validate } = require('../middleware/validation.middleware');

const router = express.Router();

// Validation rules
const incidentValidation = [
  body('incidentType').isIn(['lost', 'adoption']).withMessage('Invalid incident type'),
  body('petName').notEmpty().withMessage('Pet name is required'),
  body('petType').isIn(['dog', 'cat', 'other']).withMessage('Invalid pet type'),
  body('description').isLength({ min: 10 }).withMessage('Description must be at least 10 characters'),
  body('latitude').isFloat({ min: -90, max: 90 }).withMessage('Invalid latitude'),
  body('longitude').isFloat({ min: -180, max: 180 }).withMessage('Invalid longitude'),
  body('locationName').notEmpty().withMessage('Location name is required'),
  body('contactPhone').notEmpty().withMessage('Contact phone is required'),
  body('contactEmail').isEmail().withMessage('Valid contact email is required')
];

// Public routes
router.get('/', getAllIncidents);
router.get('/nearby', getNearbyIncidents);
router.get('/:id', getIncidentById);

// Protected routes
router.post('/', protect, incidentValidation, validate, createIncident);
router.get('/user/my-incidents', protect, getMyIncidents);
router.put('/:id', protect, updateIncident);
router.delete('/:id', protect, deleteIncident);

module.exports = router;
