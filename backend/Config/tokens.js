const jwt = require('jsonwebtoken');

const COOKIE = {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    maxAge: 60 * 60 * 1000,
};

const generateAccessToken = (user) =>
    jwt.sign({ id: String(user._id), username: user.username, role: user.role },
        process.env.ACCESS_TOKEN_SECRET, { expiresIn: '15m' });

const generateRefreshToken = (user) =>
    jwt.sign({ id: String(user._id) }, process.env.REFRESH_TOKEN_SECRET, { expiresIn: '1h' });

const startSession = (res, user) => res.cookie('jwt', generateRefreshToken(user), COOKIE);

// Signing with the current password hash makes a reset link stop working once it has been used.
const resetKey = (user) => process.env.ACCESS_TOKEN_SECRET + user.password;
const resetToken = (user) => jwt.sign({ id: String(user._id), use: 'reset' }, resetKey(user), { expiresIn: '15m' });
const validResetToken = (user, token) => {
    try {
        const claims = jwt.verify(token, resetKey(user));
        return claims.use === 'reset' && claims.id === String(user._id);
    } catch {
        return false;
    }
};

module.exports = { COOKIE, generateAccessToken, generateRefreshToken, startSession, resetToken, validResetToken };
