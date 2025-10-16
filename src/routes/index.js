const express = require('express');
const router = express.Router();

// Health check route
router.get('/health', (req, res) => {
  res.status(200).json({
    status: 'OK',
    timestamp: new Date().toISOString(),
    uptime: process.uptime(),
    environment: process.env.NODE_ENV || 'development'
  });
});

// OpenSky Network API proxy
router.get('/flights', async (req, res) => {
  try {
    const openskyUrl = 'https://opensky-network.org/api/states/all';
    const response = await fetch(openskyUrl);
    
    if (!response.ok) {
      throw new Error(`OpenSky API responded with status: ${response.status}`);
    }
    
    const data = await response.json();
    
    // Add metadata
    const result = {
      ...data,
      metadata: {
        timestamp: new Date().toISOString(),
        source: 'OpenSky Network',
        totalAircraft: data.states ? data.states.length : 0,
        processedBy: 'Node.js Backend'
      }
    };
    
    res.json(result);
  } catch (error) {
    console.error('Error fetching OpenSky data:', error);
    res.status(500).json({
      error: 'Failed to fetch flight data',
      message: error.message,
      timestamp: new Date().toISOString()
    });
  }
});

// Get flights by bounding box
router.get('/flights/bbox', async (req, res) => {
  try {
    const { minLat, maxLat, minLon, maxLon } = req.query;
    
    if (!minLat || !maxLat || !minLon || !maxLon) {
      return res.status(400).json({
        error: 'Missing required parameters',
        required: ['minLat', 'maxLat', 'minLon', 'maxLon']
      });
    }
    
    const openskyUrl = `https://opensky-network.org/api/states/all?lamin=${minLat}&lomin=${minLon}&lamax=${maxLat}&lomax=${maxLon}`;
    const response = await fetch(openskyUrl);
    
    if (!response.ok) {
      throw new Error(`OpenSky API responded with status: ${response.status}`);
    }
    
    const data = await response.json();
    
    res.json({
      ...data,
      metadata: {
        timestamp: new Date().toISOString(),
        source: 'OpenSky Network',
        boundingBox: { minLat, maxLat, minLon, maxLon },
        totalAircraft: data.states ? data.states.length : 0
      }
    });
  } catch (error) {
    console.error('Error fetching OpenSky data by bbox:', error);
    res.status(500).json({
      error: 'Failed to fetch flight data',
      message: error.message
    });
  }
});

// Get specific aircraft by ICAO24
router.get('/flights/:icao24', async (req, res) => {
  try {
    const { icao24 } = req.params;
    const openskyUrl = `https://opensky-network.org/api/states/all?icao24=${icao24}`;
    const response = await fetch(openskyUrl);
    
    if (!response.ok) {
      throw new Error(`OpenSky API responded with status: ${response.status}`);
    }
    
    const data = await response.json();
    
    res.json({
      ...data,
      metadata: {
        timestamp: new Date().toISOString(),
        source: 'OpenSky Network',
        icao24,
        totalAircraft: data.states ? data.states.length : 0
      }
    });
  } catch (error) {
    console.error('Error fetching aircraft data:', error);
    res.status(500).json({
      error: 'Failed to fetch aircraft data',
      message: error.message
    });
  }
});

// Example API routes
router.get('/', (req, res) => {
  res.json({
    message: 'Welcome to the Flight Tracker API',
    version: '1.0.0',
    endpoints: {
      health: '/api/health',
      flights: '/api/flights',
      flightsByBbox: '/api/flights/bbox?minLat=...&maxLat=...&minLon=...&maxLon=...',
      aircraftById: '/api/flights/:icao24'
    }
  });
});

// Users routes (placeholder)
router.get('/users', (req, res) => {
  res.json({
    message: 'Users endpoint - implement your logic here',
    users: []
  });
});

// Posts routes (placeholder)
router.get('/posts', (req, res) => {
  res.json({
    message: 'Posts endpoint - implement your logic here',
    posts: []
  });
});

module.exports = router;
