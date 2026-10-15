const path = require('path');
const fs = require('fs');
const express = require('express');
const helmet = require('helmet');
const cors = require('cors');
const compression = require('compression');
const morgan = require('morgan');
const env = require('./config/env');
const sanitize = require('./middleware/sanitize');
const { apiLimiter } = require('./middleware/rateLimiters');
const { notFound, errorHandler } = require('./middleware/errorHandler');
const apiRoutes = require('./routes');

const app = express();

app.disable('x-powered-by');
if (env.isProduction) app.set('trust proxy', 1);

app.use(helmet());
app.use(
  cors({
    origin(origin, cb) {
      if (!origin || env.clientOrigins.includes(origin)) return cb(null, true);
      return cb(null, false);
    },
    methods: ['GET', 'POST'],
  })
);
app.use(compression());
app.use(express.json({ limit: '20kb' }));
app.use(sanitize);
if (!env.isProduction) app.use(morgan('dev'));

app.use('/api', apiLimiter, apiRoutes);
app.use('/api', notFound);

// In production, optionally serve the built React app from client/dist.
const clientDist = path.resolve(__dirname, '../../client/dist');
if (env.isProduction && fs.existsSync(clientDist)) {
  app.use(
    helmet.contentSecurityPolicy({
      directives: {
        ...helmet.contentSecurityPolicy.getDefaultDirectives(),
        'img-src': ["'self'", 'data:', 'https:'],
      },
    })
  );
  app.use(express.static(clientDist, { maxAge: '7d', index: false }));
  app.get(/^(?!\/api).*/, (_req, res) => res.sendFile(path.join(clientDist, 'index.html')));
}

app.use(notFound);
app.use(errorHandler);

module.exports = app;
