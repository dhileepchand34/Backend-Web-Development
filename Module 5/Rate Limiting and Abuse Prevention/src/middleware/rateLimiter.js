
'use strict';

const rateLimit = require('express-rate-limit');

const limiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 5,
  standardHeaders: true,
  legacyHeaders: false,
  skipSuccessfulRequests: true,
  handler: (req, res) => {
    res.setHeader('Retry-After', '900');
    res.status(429).json({
      message: 'Too many login attempts. Please try again later.'
    });
  }
});

// In multi-instance deployments, use rate-limit-redis with a shared Redis
// store so every server instance uses the same request counters.
// The default in-memory store keeps separate counters per instance and
// cannot enforce a shared rate limit behind a load balancer.

module.exports = limiter;
