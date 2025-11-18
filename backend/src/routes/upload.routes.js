const express = require('express');
const { uploadSingle, uploadMultiple, deleteImage } = require('../controllers/upload.controller');
const { protect } = require('../middleware/auth.middleware');
const { upload, handleMulterError } = require('../middleware/upload.middleware');

const router = express.Router();

// All routes are protected (require authentication)
router.use(protect);

/**
 * @route   POST /api/upload/single
 * @desc    Upload single image
 * @access  Private
 */
router.post('/single', upload.single('image'), handleMulterError, uploadSingle);

/**
 * @route   POST /api/upload/multiple
 * @desc    Upload multiple images (max 3)
 * @access  Private
 */
router.post('/multiple', upload.array('images', 3), handleMulterError, uploadMultiple);

/**
 * @route   DELETE /api/upload
 * @desc    Delete image from Cloudinary
 * @access  Private
 */
router.delete('/', deleteImage);

module.exports = router;
