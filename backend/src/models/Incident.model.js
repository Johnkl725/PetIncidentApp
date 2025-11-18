const mongoose = require('mongoose');

/**
 * Incident Model Schema
 * Supports geospatial queries with 2dsphere index
 */
const incidentSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: [true, 'User ID is required']
  },
  incidentType: {
    type: String,
    enum: ['lost', 'adoption'],
    required: [true, 'Incident type is required']
  },
  petName: {
    type: String,
    required: [true, 'Pet name is required'],
    trim: true
  },
  petType: {
    type: String,
    enum: ['dog', 'cat', 'other'],
    required: [true, 'Pet type is required']
  },
  breed: {
    type: String,
    trim: true,
    default: null
  },
  description: {
    type: String,
    required: [true, 'Description is required'],
    minlength: [10, 'Description must be at least 10 characters']
  },
  imageUrls: {
    type: [String],
    validate: {
      validator: function(v) {
        return v.length <= 3;
      },
      message: 'Maximum 3 images allowed'
    },
    default: []
  },
  location: {
    type: {
      type: String,
      enum: ['Point'],
      default: 'Point'
    },
    coordinates: {
      type: [Number], // [longitude, latitude]
      required: [true, 'Coordinates are required'],
      validate: {
        validator: function(v) {
          return v.length === 2 && 
                 v[0] >= -180 && v[0] <= 180 && 
                 v[1] >= -90 && v[1] <= 90;
        },
        message: 'Invalid coordinates format'
      }
    }
  },
  locationName: {
    type: String,
    required: [true, 'Location name is required'],
    trim: true
  },
  contactPhone: {
    type: String,
    required: [true, 'Contact phone is required'],
    trim: true
  },
  contactEmail: {
    type: String,
    required: [true, 'Contact email is required'],
    lowercase: true,
    trim: true
  },
  status: {
    type: String,
    enum: ['active', 'resolved', 'closed'],
    default: 'active'
  }
}, {
  timestamps: true,
  toJSON: { virtuals: true },
  toObject: { virtuals: true }
});

// Create geospatial index for location queries
incidentSchema.index({ location: '2dsphere' });

// Compound indexes for common queries
incidentSchema.index({ incidentType: 1, status: 1, createdAt: -1 });
incidentSchema.index({ userId: 1, createdAt: -1 });
incidentSchema.index({ status: 1, createdAt: -1 });

// Virtual populate user data
incidentSchema.virtual('user', {
  ref: 'User',
  localField: 'userId',
  foreignField: '_id',
  justOne: true
});

// Instance method to calculate distance from a point
incidentSchema.methods.calculateDistance = function(lat, lng) {
  const R = 6371; // Earth radius in km
  const dLat = (lat - this.location.coordinates[1]) * Math.PI / 180;
  const dLon = (lng - this.location.coordinates[0]) * Math.PI / 180;
  const a = 
    Math.sin(dLat/2) * Math.sin(dLat/2) +
    Math.cos(this.location.coordinates[1] * Math.PI / 180) * 
    Math.cos(lat * Math.PI / 180) *
    Math.sin(dLon/2) * Math.sin(dLon/2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
  return R * c; // Distance in km
};

module.exports = mongoose.model('Incident', incidentSchema);
