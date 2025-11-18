const cloudinary = require('cloudinary').v2;

/**
 * Cloudinary Configuration
 * Singleton pattern for image upload service
 */
cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET
});

/**
 * Upload image to Cloudinary
 * @param {String} fileBuffer - File buffer from multer
 * @param {String} folder - Folder name in Cloudinary
 * @returns {Promise<Object>} Cloudinary upload response
 */
const uploadImage = (fileBuffer, folder = 'pet-incidents') => {
  return new Promise((resolve, reject) => {
    const uploadStream = cloudinary.uploader.upload_stream(
      {
        folder: folder,
        transformation: [
          { width: 1200, height: 1200, crop: 'limit' }, // Max dimensions
          { quality: 'auto' }, // Automatic quality optimization
          { fetch_format: 'auto' } // Automatic format (WebP for supported browsers)
        ],
        resource_type: 'image'
      },
      (error, result) => {
        if (error) {
          reject(error);
        } else {
          resolve(result);
        }
      }
    );
    
    uploadStream.end(fileBuffer);
  });
};

/**
 * Delete image from Cloudinary
 * @param {String} publicId - Public ID of the image
 * @returns {Promise<Object>} Cloudinary delete response
 */
const deleteImage = async (publicId) => {
  try {
    const result = await cloudinary.uploader.destroy(publicId);
    return result;
  } catch (error) {
    throw new Error(`Error deleting image: ${error.message}`);
  }
};

/**
 * Extract public ID from Cloudinary URL
 * @param {String} url - Cloudinary image URL
 * @returns {String} Public ID
 */
const getPublicIdFromUrl = (url) => {
  if (!url || !url.includes('cloudinary.com')) return null;
  
  const parts = url.split('/');
  const uploadIndex = parts.indexOf('upload');
  
  if (uploadIndex === -1) return null;
  
  // Get everything after /upload/ and remove file extension
  const pathAfterUpload = parts.slice(uploadIndex + 1).join('/');
  const publicId = pathAfterUpload.substring(0, pathAfterUpload.lastIndexOf('.'));
  
  return publicId;
};

module.exports = {
  cloudinary,
  uploadImage,
  deleteImage,
  getPublicIdFromUrl
};
