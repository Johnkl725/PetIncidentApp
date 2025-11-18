const Incident = require('../models/Incident.model');

/**
 * Incident Controller
 * Pattern: Controller Pattern + Repository Pattern
 */

/**
 * @desc    Create new incident
 * @route   POST /api/incidents
 * @access  Private
 */
exports.createIncident = async (req, res) => {
  try {
    const {
      incidentType,
      petName,
      petType,
      breed,
      description,
      imageUrls,
      latitude,
      longitude,
      locationName,
      contactPhone,
      contactEmail
    } = req.body;

    // Create incident with userId from authenticated user
    const incident = await Incident.create({
      userId: req.user._id,
      incidentType,
      petName,
      petType,
      breed,
      description,
      imageUrls: imageUrls || [],
      location: {
        type: 'Point',
        coordinates: [longitude, latitude] // [lng, lat]
      },
      locationName,
      contactPhone,
      contactEmail
    });

    // Populate user data
    await incident.populate('user', 'fullName email photoURL');

    res.status(201).json({
      status: 'success',
      data: { incident }
    });
  } catch (error) {
    console.error('Create incident error:', error);
    res.status(500).json({
      status: 'error',
      message: error.message || 'Error creating incident'
    });
  }
};

/**
 * @desc    Get all incidents with filters
 * @route   GET /api/incidents
 * @access  Public
 */
exports.getAllIncidents = async (req, res) => {
  try {
    const { 
      type, 
      status = 'active', 
      petType, 
      page = 1, 
      limit = 20,
      sortBy = 'createdAt',
      order = 'desc'
    } = req.query;

    // Build query
    const query = {};
    
    if (type) query.incidentType = type;
    if (status) query.status = status;
    if (petType) query.petType = petType;

    // Calculate pagination
    const skip = (page - 1) * limit;
    const sortOrder = order === 'desc' ? -1 : 1;

    // Execute query
    const incidents = await Incident.find(query)
      .populate('user', 'fullName phone photoURL')
      .sort({ [sortBy]: sortOrder })
      .skip(skip)
      .limit(parseInt(limit));

    const total = await Incident.countDocuments(query);

    res.status(200).json({
      status: 'success',
      data: {
        incidents,
        pagination: {
          total,
          page: parseInt(page),
          pages: Math.ceil(total / limit),
          limit: parseInt(limit)
        }
      }
    });
  } catch (error) {
    console.error('Get incidents error:', error);
    res.status(500).json({
      status: 'error',
      message: error.message || 'Error fetching incidents'
    });
  }
};

/**
 * @desc    Get nearby incidents
 * @route   GET /api/incidents/nearby
 * @access  Public
 */
exports.getNearbyIncidents = async (req, res) => {
  try {
    const { latitude, longitude, radius = 10, type, status = 'active' } = req.query;

    if (!latitude || !longitude) {
      return res.status(400).json({
        status: 'error',
        message: 'Latitude and longitude are required'
      });
    }

    const lat = parseFloat(latitude);
    const lng = parseFloat(longitude);
    const radiusInMeters = parseFloat(radius) * 1000; // Convert km to meters

    // Build query
    const query = {
      location: {
        $near: {
          $geometry: {
            type: 'Point',
            coordinates: [lng, lat]
          },
          $maxDistance: radiusInMeters
        }
      },
      status
    };

    if (type) query.incidentType = type;

    const incidents = await Incident.find(query)
      .populate('user', 'fullName phone photoURL')
      .limit(50);

    // Calculate distance for each incident
    const incidentsWithDistance = incidents.map(incident => {
      const distance = incident.calculateDistance(lat, lng);
      return {
        ...incident.toObject(),
        distance: distance.toFixed(2) // Distance in km
      };
    });

    res.status(200).json({
      status: 'success',
      data: {
        incidents: incidentsWithDistance,
        count: incidentsWithDistance.length
      }
    });
  } catch (error) {
    console.error('Get nearby incidents error:', error);
    res.status(500).json({
      status: 'error',
      message: error.message || 'Error fetching nearby incidents'
    });
  }
};

/**
 * @desc    Get single incident
 * @route   GET /api/incidents/:id
 * @access  Public
 */
exports.getIncidentById = async (req, res) => {
  try {
    const incident = await Incident.findById(req.params.id)
      .populate('user', 'fullName phone email photoURL');

    if (!incident) {
      return res.status(404).json({
        status: 'error',
        message: 'Incident not found'
      });
    }

    res.status(200).json({
      status: 'success',
      data: { incident }
    });
  } catch (error) {
    console.error('Get incident error:', error);
    res.status(500).json({
      status: 'error',
      message: error.message || 'Error fetching incident'
    });
  }
};

/**
 * @desc    Update incident
 * @route   PUT /api/incidents/:id
 * @access  Private
 */
exports.updateIncident = async (req, res) => {
  try {
    let incident = await Incident.findById(req.params.id);

    if (!incident) {
      return res.status(404).json({
        status: 'error',
        message: 'Incident not found'
      });
    }

    // Check if user owns the incident
    if (incident.userId.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
      return res.status(403).json({
        status: 'error',
        message: 'Not authorized to update this incident'
      });
    }

    // Update location format if coordinates are provided
    if (req.body.latitude && req.body.longitude) {
      req.body.location = {
        type: 'Point',
        coordinates: [req.body.longitude, req.body.latitude]
      };
      delete req.body.latitude;
      delete req.body.longitude;
    }

    incident = await Incident.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    ).populate('user', 'fullName phone photoURL');

    res.status(200).json({
      status: 'success',
      data: { incident }
    });
  } catch (error) {
    console.error('Update incident error:', error);
    res.status(500).json({
      status: 'error',
      message: error.message || 'Error updating incident'
    });
  }
};

/**
 * @desc    Delete incident
 * @route   DELETE /api/incidents/:id
 * @access  Private
 */
exports.deleteIncident = async (req, res) => {
  try {
    const incident = await Incident.findById(req.params.id);

    if (!incident) {
      return res.status(404).json({
        status: 'error',
        message: 'Incident not found'
      });
    }

    // Check if user owns the incident
    if (incident.userId.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
      return res.status(403).json({
        status: 'error',
        message: 'Not authorized to delete this incident'
      });
    }

    await incident.deleteOne();

    res.status(200).json({
      status: 'success',
      message: 'Incident deleted successfully'
    });
  } catch (error) {
    console.error('Delete incident error:', error);
    res.status(500).json({
      status: 'error',
      message: error.message || 'Error deleting incident'
    });
  }
};

/**
 * @desc    Get user's incidents
 * @route   GET /api/incidents/my-incidents
 * @access  Private
 */
exports.getMyIncidents = async (req, res) => {
  try {
    const { status, page = 1, limit = 20 } = req.query;
    
    const query = { userId: req.user._id };
    if (status) query.status = status;

    const skip = (page - 1) * limit;

    const incidents = await Incident.find(query)
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(parseInt(limit));

    const total = await Incident.countDocuments(query);

    res.status(200).json({
      status: 'success',
      data: {
        incidents,
        pagination: {
          total,
          page: parseInt(page),
          pages: Math.ceil(total / limit),
          limit: parseInt(limit)
        }
      }
    });
  } catch (error) {
    console.error('Get my incidents error:', error);
    res.status(500).json({
      status: 'error',
      message: error.message || 'Error fetching incidents'
    });
  }
};

/**
 * @desc    Get lost pets (animales perdidos)
 * @route   GET /api/incidents/lost-pets
 * @access  Public
 */
exports.getLostPets = async (req, res) => {
  try {
    const { 
      petName, 
      petType, 
      breed,
      page = 1, 
      limit = 20,
      sortBy = 'createdAt',
      order = 'desc'
    } = req.query;

    // Build query - solo animales perdidos activos
    const query = {
      incidentType: 'lost',
      status: 'active'
    };

    // Filtro por nombre (case-insensitive, búsqueda parcial)
    if (petName) {
      query.petName = { $regex: petName, $options: 'i' };
    }

    if (petType) query.petType = petType;
    if (breed) query.breed = { $regex: breed, $options: 'i' };

    // Pagination
    const skip = (page - 1) * limit;
    const sortOrder = order === 'desc' ? -1 : 1;

    const lostPets = await Incident.find(query)
      .populate('user', 'fullName phone photoURL')
      .sort({ [sortBy]: sortOrder })
      .skip(skip)
      .limit(parseInt(limit));

    const total = await Incident.countDocuments(query);

    res.status(200).json({
      status: 'success',
      data: {
        lostPets,
        pagination: {
          total,
          page: parseInt(page),
          pages: Math.ceil(total / limit),
          limit: parseInt(limit)
        }
      }
    });
  } catch (error) {
    console.error('Get lost pets error:', error);
    res.status(500).json({
      status: 'error',
      message: error.message || 'Error fetching lost pets'
    });
  }
};

/**
 * @desc    Get lost pets nearby (animales perdidos cerca de mí)
 * @route   GET /api/incidents/lost-pets/nearby
 * @access  Public
 */
exports.getLostPetsNearby = async (req, res) => {
  try {
    const { 
      latitude, 
      longitude, 
      radius = 10, 
      petName,
      petType 
    } = req.query;

    if (!latitude || !longitude) {
      return res.status(400).json({
        status: 'error',
        message: 'Latitude and longitude are required'
      });
    }

    const lat = parseFloat(latitude);
    const lng = parseFloat(longitude);
    const radiusInMeters = parseFloat(radius) * 1000;

    // Query geoespacial
    const query = {
      incidentType: 'lost',
      status: 'active',
      location: {
        $near: {
          $geometry: {
            type: 'Point',
            coordinates: [lng, lat]
          },
          $maxDistance: radiusInMeters
        }
      }
    };

    // Filtros adicionales
    if (petName) query.petName = { $regex: petName, $options: 'i' };
    if (petType) query.petType = petType;

    const lostPets = await Incident.find(query)
      .populate('user', 'fullName phone photoURL')
      .limit(50);

    // Calcular distancia
    const lostPetsWithDistance = lostPets.map(pet => {
      const distance = pet.calculateDistance(lat, lng);
      return {
        ...pet.toObject(),
        distance: parseFloat(distance.toFixed(2)) // km
      };
    });

    res.status(200).json({
      status: 'success',
      data: {
        lostPets: lostPetsWithDistance,
        count: lostPetsWithDistance.length,
        searchRadius: parseFloat(radius)
      }
    });
  } catch (error) {
    console.error('Get lost pets nearby error:', error);
    res.status(500).json({
      status: 'error',
      message: error.message || 'Error fetching nearby lost pets'
    });
  }
};

/**
 * @desc    Get pets for adoption (animales en adopción)
 * @route   GET /api/incidents/adoption-pets
 * @access  Public
 */
exports.getAdoptionPets = async (req, res) => {
  try {
    const { 
      petName, 
      petType, 
      breed,
      page = 1, 
      limit = 20,
      sortBy = 'createdAt',
      order = 'desc'
    } = req.query;

    // Build query - solo animales en adopción activos
    const query = {
      incidentType: 'adoption',
      status: 'active'
    };

    // Filtro por nombre
    if (petName) {
      query.petName = { $regex: petName, $options: 'i' };
    }

    if (petType) query.petType = petType;
    if (breed) query.breed = { $regex: breed, $options: 'i' };

    // Pagination
    const skip = (page - 1) * limit;
    const sortOrder = order === 'desc' ? -1 : 1;

    const adoptionPets = await Incident.find(query)
      .populate('user', 'fullName phone photoURL')
      .sort({ [sortBy]: sortOrder })
      .skip(skip)
      .limit(parseInt(limit));

    const total = await Incident.countDocuments(query);

    res.status(200).json({
      status: 'success',
      data: {
        adoptionPets,
        pagination: {
          total,
          page: parseInt(page),
          pages: Math.ceil(total / limit),
          limit: parseInt(limit)
        }
      }
    });
  } catch (error) {
    console.error('Get adoption pets error:', error);
    res.status(500).json({
      status: 'error',
      message: error.message || 'Error fetching adoption pets'
    });
  }
};

/**
 * @desc    Get adoption pets nearby (animales en adopción cerca de mí)
 * @route   GET /api/incidents/adoption-pets/nearby
 * @access  Public
 */
exports.getAdoptionPetsNearby = async (req, res) => {
  try {
    const { 
      latitude, 
      longitude, 
      radius = 10, 
      petName,
      petType 
    } = req.query;

    if (!latitude || !longitude) {
      return res.status(400).json({
        status: 'error',
        message: 'Latitude and longitude are required'
      });
    }

    const lat = parseFloat(latitude);
    const lng = parseFloat(longitude);
    const radiusInMeters = parseFloat(radius) * 1000;

    // Query geoespacial
    const query = {
      incidentType: 'adoption',
      status: 'active',
      location: {
        $near: {
          $geometry: {
            type: 'Point',
            coordinates: [lng, lat]
          },
          $maxDistance: radiusInMeters
        }
      }
    };

    // Filtros adicionales
    if (petName) query.petName = { $regex: petName, $options: 'i' };
    if (petType) query.petType = petType;

    const adoptionPets = await Incident.find(query)
      .populate('user', 'fullName phone photoURL')
      .limit(50);

    // Calcular distancia
    const adoptionPetsWithDistance = adoptionPets.map(pet => {
      const distance = pet.calculateDistance(lat, lng);
      return {
        ...pet.toObject(),
        distance: parseFloat(distance.toFixed(2)) // km
      };
    });

    res.status(200).json({
      status: 'success',
      data: {
        adoptionPets: adoptionPetsWithDistance,
        count: adoptionPetsWithDistance.length,
        searchRadius: parseFloat(radius)
      }
    });
  } catch (error) {
    console.error('Get adoption pets nearby error:', error);
    res.status(500).json({
      status: 'error',
      message: error.message || 'Error fetching nearby adoption pets'
    });
  }
};
