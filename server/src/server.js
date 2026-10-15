const mongoose = require('mongoose');
const env = require('./config/env');
const connectDB = require('./config/db');
const app = require('./app');

const server = app.listen(env.port, () => {
  console.log(`API listening on http://localhost:${env.port} (${env.nodeEnv})`);
});

connectDB().catch((err) => {
  console.error(`MongoDB connection failed: ${err.message}`);
  console.error('The API will keep running and return 503 for data routes until MongoDB is reachable.');
});

mongoose.connection.on('disconnected', () => console.warn('MongoDB disconnected'));

function shutdown(signal) {
  console.log(`${signal} received, shutting down...`);
  server.close(() => mongoose.connection.close(false).finally(() => process.exit(0)));
}
process.on('SIGINT', () => shutdown('SIGINT'));
process.on('SIGTERM', () => shutdown('SIGTERM'));
