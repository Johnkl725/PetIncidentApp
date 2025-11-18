const { uploadImage, deleteImage, getPublicIdFromUrl } = require('../config/cloudinary');

/**
 * Upload Controller
 * Handles image uploads to Cloudinary
 */

/**
 * @desc    Upload single image
 * @route   POST /api/upload/single
 * @access  Private
 */
exports.uploadSingle = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({
        status: 'error',
        message: 'No file uploaded'
      });
    }

    // Upload to Cloudinary
    const result = await uploadImage(req.file.buffer, 'pet-incidents');

    res.status(200).json({
      status: 'success',
      data: {
        url: result.secure_url,
        publicId: result.public_id,
        width: result.width,
        height: result.height,
        format: result.format,
        size: result.bytes
      }
    });
  } catch (error) {
    console.error('Upload error:', error);
    res.status(500).json({
      status: 'error',
      message: error.message || 'Error uploading image'
    });
  }
};

/**
 * @desc    Upload multiple images (max 3)
 * @route   POST /api/upload/multiple
 * @access  Private
 */
exports.uploadMultiple = async (req, res) => {
  try {
    if (!req.files || req.files.length === 0) {
      return res.status(400).json({
        status: 'error',
        message: 'No files uploaded'
      });
    }

    if (req.files.length > 3) {
      return res.status(400).json({
        status: 'error',
        message: 'Maximum 3 images allowed'
      });
    }

    // Upload all images to Cloudinary
    const uploadPromises = req.files.map(file => 
      uploadImage(file.buffer, 'pet-incidents')
    );

    const results = await Promise.all(uploadPromises);

    const images = results.map(result => ({
      url: result.secure_url,
      publicId: result.public_id,
      width: result.width,
      height: result.height,
      format: result.format,
      size: result.bytes
    }));

    res.status(200).json({
      status: 'success',
      data: {
        images,
        count: images.length
      }
    });
  } catch (error) {
    console.error('Upload multiple error:', error);
    res.status(500).json({
      status: 'error',
      message: error.message || 'Error uploading images'
    });
  }
};

/**
 * @desc    Delete image from Cloudinary
 * @route   DELETE /api/upload
 * @access  Private
 */
exports.deleteImage = async (req, res) => {
  try {
    const { url, publicId } = req.body;

    if (!url && !publicId) {
      return res.status(400).json({
        status: 'error',
        message: 'Please provide image URL or public ID'
      });
    }

    // Get public ID from URL if not provided
    const imagePublicId = publicId || getPublicIdFromUrl(url);

    if (!imagePublicId) {
      return res.status(400).json({
        status: 'error',
        message: 'Invalid image URL or public ID'
      });
    }

    // Delete from Cloudinary
    const result = await deleteImage(imagePublicId);

    if (result.result === 'ok' || result.result === 'not found') {
      res.status(200).json({
        status: 'success',
        message: 'Image deleted successfully'
      });
    } else {
      res.status(400).json({
        status: 'error',
        message: 'Failed to delete image'
      });
    }
  } catch (error) {
    console.error('Delete image error:', error);
    res.status(500).json({
      status: 'error',
      message: error.message || 'Error deleting image'
    });
  }
};
