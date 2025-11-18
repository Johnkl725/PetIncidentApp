const Comment = require('../models/Comment.model');
const Incident = require('../models/Incident.model');
const User = require('../models/User.model');
const { sendCommentNotificationEmail } = require('../services/email.service');

/**
 * Comment Controller
 * Handles all comment-related operations
 */

/**
 * @desc    Create new comment
 * @route   POST /api/incidents/:incidentId/comments
 * @access  Private
 */
exports.createComment = async (req, res) => {
  try {
    const { content, imageUrls } = req.body;
    const { incidentId } = req.params;

    // Check if incident exists
    const incident = await Incident.findById(incidentId).populate('userId', 'fullName email');
    if (!incident) {
      return res.status(404).json({
        status: 'error',
        message: 'Incident not found'
      });
    }

    // Create comment
    const comment = await Comment.create({
      incidentId,
      userId: req.user._id,
      content,
      imageUrls: imageUrls || []
    });

    // Populate user data
    await comment.populate('user', 'fullName email photoURL');

    // Send email notification to incident owner (if not commenting on own incident)
    if (incident.userId._id.toString() !== req.user._id.toString()) {
      try {
        await sendCommentNotificationEmail(
          incident.userId,
          req.user,
          incident.petName,
          content
        );
      } catch (emailError) {
        console.error('Error sending email notification:', emailError);
        // Don't fail the request if email fails
      }
    }

    res.status(201).json({
      status: 'success',
      data: { comment }
    });
  } catch (error) {
    console.error('Create comment error:', error);
    res.status(500).json({
      status: 'error',
      message: error.message || 'Error creating comment'
    });
  }
};

/**
 * @desc    Get all comments for an incident
 * @route   GET /api/incidents/:incidentId/comments
 * @access  Public
 */
exports.getCommentsByIncident = async (req, res) => {
  try {
    const { incidentId } = req.params;
    const { page = 1, limit = 20 } = req.query;

    // Check if incident exists
    const incident = await Incident.findById(incidentId);
    if (!incident) {
      return res.status(404).json({
        status: 'error',
        message: 'Incident not found'
      });
    }

    const skip = (page - 1) * limit;

    const comments = await Comment.find({ incidentId })
      .populate('user', 'fullName photoURL')
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(parseInt(limit));

    const total = await Comment.countDocuments({ incidentId });

    res.status(200).json({
      status: 'success',
      data: {
        comments,
        pagination: {
          total,
          page: parseInt(page),
          pages: Math.ceil(total / limit),
          limit: parseInt(limit)
        }
      }
    });
  } catch (error) {
    console.error('Get comments error:', error);
    res.status(500).json({
      status: 'error',
      message: error.message || 'Error fetching comments'
    });
  }
};

/**
 * @desc    Update comment
 * @route   PUT /api/comments/:id
 * @access  Private
 */
exports.updateComment = async (req, res) => {
  try {
    const { content, imageUrls } = req.body;
    const { id } = req.params;

    let comment = await Comment.findById(id);

    if (!comment) {
      return res.status(404).json({
        status: 'error',
        message: 'Comment not found'
      });
    }

    // Check if user owns the comment
    if (comment.userId.toString() !== req.user._id.toString()) {
      return res.status(403).json({
        status: 'error',
        message: 'Not authorized to update this comment'
      });
    }

    // Update comment
    comment.content = content || comment.content;
    comment.imageUrls = imageUrls !== undefined ? imageUrls : comment.imageUrls;
    comment.isEdited = true;

    await comment.save();
    await comment.populate('user', 'fullName photoURL');

    res.status(200).json({
      status: 'success',
      data: { comment }
    });
  } catch (error) {
    console.error('Update comment error:', error);
    res.status(500).json({
      status: 'error',
      message: error.message || 'Error updating comment'
    });
  }
};

/**
 * @desc    Delete comment
 * @route   DELETE /api/comments/:id
 * @access  Private
 */
exports.deleteComment = async (req, res) => {
  try {
    const { id } = req.params;

    const comment = await Comment.findById(id);

    if (!comment) {
      return res.status(404).json({
        status: 'error',
        message: 'Comment not found'
      });
    }

    // Check if user owns the comment or is admin
    if (comment.userId.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
      return res.status(403).json({
        status: 'error',
        message: 'Not authorized to delete this comment'
      });
    }

    await comment.deleteOne();

    res.status(200).json({
      status: 'success',
      message: 'Comment deleted successfully'
    });
  } catch (error) {
    console.error('Delete comment error:', error);
    res.status(500).json({
      status: 'error',
      message: error.message || 'Error deleting comment'
    });
  }
};

/**
 * @desc    Get user's comments
 * @route   GET /api/comments/my-comments
 * @access  Private
 */
exports.getMyComments = async (req, res) => {
  try {
    const { page = 1, limit = 20 } = req.query;
    const skip = (page - 1) * limit;

    const comments = await Comment.find({ userId: req.user._id })
      .populate('incidentId', 'petName incidentType')
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(parseInt(limit));

    const total = await Comment.countDocuments({ userId: req.user._id });

    res.status(200).json({
      status: 'success',
      data: {
        comments,
        pagination: {
          total,
          page: parseInt(page),
          pages: Math.ceil(total / limit),
          limit: parseInt(limit)
        }
      }
    });
  } catch (error) {
    console.error('Get my comments error:', error);
    res.status(500).json({
      status: 'error',
      message: error.message || 'Error fetching comments'
    });
  }
};
