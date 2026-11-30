
'use strict';

// middleware/rateLimiter.js

const rateLimit = require('express-rate-limit');

const limiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 5,
  standardHeaders: true,
  legacyHeaders: false,
  skipSuccessfulRequests: true,
  handler: (req, res) => {
    res.setHeader('Retry-After', Math.ceil(15 * 60));
    res.status(429).json({
      message: 'Too many login attempts. Please try again later.'
    });
  }
});

// For multi-instance deployments, use rate-limit-redis with a shared Redis
// store. All server instances then share the same request counters.
// The default in-memory store is not sufficient because each instance
// maintains separate counters, allowing users to bypass the limit when
// requests are distributed across instances by a load balancer.

module.exports = limiter;
