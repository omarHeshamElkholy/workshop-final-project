// Express.js Application for DevOps Workshop Final Project
// File: app/src/index.js

const express = require('express');
const app = express();
const port = process.env.PORT || 3000;

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Simple request counter
let requestCount = 0;

// Health check endpoint (for Kubernetes liveness probe)
app.get('/health', (req, res) => {
  res.status(200).json({
    status: 'healthy',
    timestamp: new Date().toISOString(),
    uptime: process.uptime()
  });
});

// Readiness probe endpoint (for Kubernetes readiness probe)
app.get('/ready', (req, res) => {
  res.status(200).json({
    status: 'ready',
    timestamp: new Date().toISOString()
  });
});

// Root endpoint
app.get('/', (req, res) => {
  requestCount++;
  res.json({
    message: 'Welcome to the DevOps Workshop Final Project!',
    version: process.env.APP_VERSION || '1.0.0',
    environment: process.env.NODE_ENV || 'development',
    hostname: require('os').hostname(),
    timestamp: new Date().toISOString()
  });
});

// Info endpoint
app.get('/api/info', (req, res) => {
  requestCount++;
  res.json({
    application: 'DevOps Express App',
    version: process.env.APP_VERSION || '1.0.0',
    nodeVersion: process.version,
    platform: process.platform,
    architecture: process.arch,
    environment: process.env.NODE_ENV || 'development',
    memory: {
      rss: `${Math.round(process.memoryUsage().rss / 1024 / 1024)} MB`,
      heapTotal: `${Math.round(process.memoryUsage().heapTotal / 1024 / 1024)} MB`,
      heapUsed: `${Math.round(process.memoryUsage().heapUsed / 1024 / 1024)} MB`
    },
    uptime: `${Math.round(process.uptime())} seconds`,
    pid: process.pid
  });
});

// Metrics endpoint (basic metrics for monitoring)
app.get('/api/metrics', (req, res) => {
  res.json({
    totalRequests: requestCount,
    uptime: process.uptime(),
    memoryUsage: process.memoryUsage(),
    cpuUsage: process.cpuUsage()
  });
});

// Echo endpoint (POST)
app.post('/api/echo', (req, res) => {
  requestCount++;
  res.json({
    message: 'Echo endpoint',
    receivedData: req.body,
    timestamp: new Date().toISOString()
  });
});

// Status endpoint
app.get('/api/status', (req, res) => {
  requestCount++;
  res.json({
    status: 'running',
    requests: requestCount,
    uptime: process.uptime(),
    timestamp: new Date().toISOString()
  });
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({
    error: 'Not Found',
    message: `Cannot ${req.method} ${req.url}`,
    timestamp: new Date().toISOString()
  });
});

// Error handler
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({
    error: 'Internal Server Error',
    message: err.message,
    timestamp: new Date().toISOString()
  });
});

// Start server
app.listen(port, '0.0.0.0', () => {
  console.log(`🚀 DevOps Workshop App is running!`);
  console.log(`📡 Server listening on port ${port}`);
  console.log(`🌍 Environment: ${process.env.NODE_ENV || 'development'}`);
  console.log(`📝 Version: ${process.env.APP_VERSION || '1.0.0'}`);
  console.log(`\n Available endpoints:`);
  console.log(`   GET  /              - Welcome message`);
  console.log(`   GET  /health        - Health check`);
  console.log(`   GET  /ready         - Readiness check`);
  console.log(`   GET  /api/info      - Application info`);
  console.log(`   GET  /api/metrics   - Basic metrics`);
  console.log(`   GET  /api/status    - Status info`);
  console.log(`   POST /api/echo      - Echo endpoint\n`);
});

// Graceful shutdown
process.on('SIGTERM', () => {
  console.log('SIGTERM signal received: closing HTTP server');
  server.close(() => {
    console.log('HTTP server closed');
  });
});

module.exports = app;
