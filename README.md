# Flight Tracker - Node.js API Backend

A Node.js backend API with a real-time flight tracking frontend using OpenSky Network data.

## Features

### Backend
- Express.js server setup
- CORS enabled
- Security headers with Helmet
- Request logging with Morgan
- Environment variable configuration
- Error handling middleware
- Health check endpoint
- OpenSky Network API integration

### Frontend
- Real-time flight tracking map using Leaflet
- Interactive flight information panel
- Altitude filtering
- Auto-refresh capabilities
- Responsive design
- Flight statistics dashboard

## Getting Started

### Prerequisites

- Node.js (version 16 or higher)
- npm or yarn

### Installation

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```

3. Copy the environment example file:
   ```bash
   cp env.example .env
   ```

4. Update the `.env` file with your configuration

### Running the Application

#### Development Mode
```bash
npm run dev
```

#### Production Mode
```bash
npm start
```

The server will start on port 3000 (or the port specified in your `.env` file).

## API Endpoints

- `GET /api/health` - Health check endpoint
- `GET /api/` - API information and available endpoints
- `GET /api/flights` - Get all flights from OpenSky Network
- `GET /api/flights/bbox` - Get flights within a bounding box
- `GET /api/flights/:icao24` - Get specific aircraft by ICAO24 code

## Project Structure

```
├── src/
│   ├── app.js          # Main application file
│   └── routes/
│       └── index.js    # Route definitions
├── public/
│   └── index.html      # Flight tracker frontend
├── package.json        # Dependencies and scripts
├── env.example         # Environment variables template
└── README.md          # This file
```

## Environment Variables

See `env.example` for available environment variables. Key variables include:

- `NODE_ENV` - Environment (development/production)
- `PORT` - Server port (default: 3000)
- `CORS_ORIGIN` - CORS origin configuration

## Usage

### Flight Tracker Frontend

1. Start the server: `npm run dev`
2. Open your browser to `http://localhost:3000`
3. The map will automatically load and display real-time flight data
4. Use the controls to:
   - Adjust refresh intervals
   - Filter flights by minimum altitude
   - Pause/start auto-refresh
   - Click on flights for detailed information

### API Usage Examples

```bash
# Get all flights
curl http://localhost:3000/api/flights

# Get flights in a specific region (Europe)
curl "http://localhost:3000/api/flights/bbox?minLat=35&maxLat=70&minLon=-10&maxLon=40"

# Get specific aircraft
curl http://localhost:3000/api/flights/abc123
```

## Development

### Adding New Routes

1. Create new route files in `src/routes/`
2. Import and use them in `src/routes/index.js`
3. Follow the existing pattern for consistency

### Middleware

The application includes several useful middleware:

- **Helmet**: Security headers
- **CORS**: Cross-origin resource sharing
- **Morgan**: HTTP request logging
- **Express JSON/URL**: Body parsing
- **Static File Serving**: Serves the frontend from `/public`

## License

MIT
