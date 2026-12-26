const rateLimit = require('express-rate-limit');

/** Slows down password guessing and mass sign-ups from one address. */
module.exports = rateLimit({
    windowMs: 60 * 1000,
    limit: Number(process.env.SIGN_IN_LIMIT || 10),
    standardHeaders: true,
    legacyHeaders: false,
    message: { error: 'Too many attempts. Wait a minute and try again.' },
});
