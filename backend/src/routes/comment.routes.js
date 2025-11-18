const express = require('express');
const { body } = require('express-validator');
const {
  createComment,
  getCommentsByIncident,
  updateComment,
  deleteComment,
  getMyComments
} = require('../controllers/comment.controller');
const { protect } = require('../middleware/auth.middleware');
const { validate } = require('../middleware/validation.middleware');

const router = express.Router();

// Validation rules
const commentValidation = [
  body('content')
    .notEmpty().withMessage('Comment content is required')
    .isLength({ min: 1, max: 1000 }).withMessage('Comment must be between 1 and 1000 characters')
];

// Public routes
router.get('/incident/:incidentId', getCommentsByIncident);

// Protected routes
router.use(protect);

router.post('/incident/:incidentId', commentValidation, validate, createComment);
router.get('/my-comments', getMyComments);
router.put('/:id', commentValidation, validate, updateComment);
router.delete('/:id', deleteComment);

module.exports = router;
