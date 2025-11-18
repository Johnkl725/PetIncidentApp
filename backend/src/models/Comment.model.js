const mongoose = require('mongoose');

/**
 * Comment Model Schema
 * For user comments on incidents
 */
const commentSchema = new mongoose.Schema({
  incidentId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Incident',
    required: [true, 'Incident ID is required']
  },
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: [true, 'User ID is required']
  },
  content: {
    type: String,
    required: [true, 'Comment content is required'],
    minlength: [1, 'Comment must not be empty'],
    maxlength: [1000, 'Comment must be less than 1000 characters']
  },
  imageUrls: {
    type: [String],
    validate: {
      validator: function(v) {
        return v.length <= 2;
      },
      message: 'Maximum 2 images allowed per comment'
    },
    default: []
  },
  isEdited: {
    type: Boolean,
    default: false
  }
}, {
  timestamps: true,
  toJSON: { virtuals: true },
  toObject: { virtuals: true }
});

// Index for faster queries
commentSchema.index({ incidentId: 1, createdAt: -1 });
commentSchema.index({ userId: 1, createdAt: -1 });

// Virtual populate user data
commentSchema.virtual('user', {
  ref: 'User',
  localField: 'userId',
  foreignField: '_id',
  justOne: true
});

module.exports = mongoose.model('Comment', commentSchema);
