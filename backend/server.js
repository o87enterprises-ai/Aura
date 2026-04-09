const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const chartRoutes = require('./routes/chart');
const searchRoutes = require('./routes/search');

const app = express();
const port = process.env.PORT || 3001;

app.use(cors());
app.use(bodyParser.json());

// API Routes
app.use('/api/chart', chartRoutes);
app.use('/api/search', searchRoutes);

// Health Check Endpoint
app.get('/api/health', (req, res) => {
  res.json({
    status: 'healthy',
    timestamp: new Date().toISOString(),
    uptime: process.uptime(),
    services: {
      api: { status: 'healthy', message: 'API is running' },
      backend: { status: 'healthy', message: 'Backend server operational' }
    },
    environment: {
      nodeEnv: process.env.NODE_ENV || 'development',
      port: port
    }
  });
});

app.get('/', (req, res) => {
  res.send('Astrology API running');
});

app.listen(port, () => {
  console.log(`Server listening on port ${port}`);
});
