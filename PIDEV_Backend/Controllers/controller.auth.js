const passport = require("../Config/passport");
const jwt = require("jsonwebtoken");
const User = require("../Models/user");
const asyncHandler = require("../Config/asyncHandler");

const loginUser = async (req, res, next) => {
    passport.authenticate(['local', 'linkedin'], { session: false }, async (err, user, info) => {
        try {
            if (err || !user) {
                return res.status(401).json({ error: info ? info.message : 'Login failed' });
            }

            const isPasswordValid = await user.isValidPassword(req.body.password);

            if (!isPasswordValid) {
                return res.status(401).json({ error: 'Invalid email or password' });
            }

            req.login(user, { session: false }, async (error) => {
                if (error) {
                    return res.status(500).json({ error: 'Internal Server Error' });
                }

                const accessToken = generateAccessToken(user);
                const refreshToken = generateRefreshToken(user);
                res.cookie('jwt', refreshToken, {
                    httpOnly: true,
                    secure: true,
                    sameSite: 'none',
                    maxAge: 60 * 60 * 1000
                })
                return res.json({ accessToken, username: user.username, role: user.role});
            });
        } catch (error) {
            return res.status(500).json({ error: 'Internal Server Error' });
        }
    })(req, res, next);
};
const generateAccessToken = (user) => {
    const accessTokenPayload = { username: user.username, role: user.role };
    return jwt.sign(accessTokenPayload, process.env.ACCESS_TOKEN_SECRET, { expiresIn: '10s' });
};
const generateRefreshToken = (user) => {
    const accessTokenPayload = { username: user.username };
    return jwt.sign(accessTokenPayload, process.env.REFRESH_TOKEN_SECRET, { expiresIn: '60m' });
};

const refresh = (req, res) => {
    console.error('Refresh token expired 111');
    const cookies = req.cookies
    console.log('Cookies:', cookies);

    if (!cookies?.jwt) return res.status(401).json({ message: 'Unauthorized' })
    console.error('Refresh token expired 1');
    const refreshToken = cookies.jwt

    jwt.verify(
        refreshToken,
        process.env.REFRESH_TOKEN_SECRET,
        asyncHandler(async (err, decoded) => {
            if (err) {
                if (err.name === 'TokenExpiredError') {
                    console.error('Refresh token expired:', err);
                    return res.status(401).json({ message: 'Refresh token expired' });
                } else {
                    console.error('Invalid refresh token:', err);
                    return res.status(401).json({ message: 'Invalid refresh token' });
                }
            }
            const user = await User.findOne({ username: decoded.username }).exec()

            if (!user) return res.status(401).json({ message: 'Unauthorized' })
            console.error('Refresh token expired:2');

            const accessToken = generateAccessToken(user);

            res.json({ accessToken, username: user.username, role: user.role })
        })
    )
}

const logout = (req, res) => {
    const cookies = req.cookies
    if (!cookies?.jwt) return res.sendStatus(204)
    res.clearCookie('jwt', { httpOnly: true, sameSite: 'None', secure: false })
    res.json({ message: 'Cookie cleared' })
}

const protectedRoute = (req, res) => {
    res.json({ user: req.user });
};




const handleLinkedInCallback = async (req, res) => {
    try {
        const authorizationCode = req.body.code;

        const exchangeResponse = await axios.post('LinkedIn Token Endpoint', {
            code: authorizationCode,
            client_id: process.env.LINKEDIN_CLIENT_ID,
            client_secret: process.env.LINKEDIN_CLIENT_SECRET,
            redirect_uri: 'http://localhost:3001/auth/linkedin/callback',
            grant_type: 'authorization_code',
        });
        const accessToken = exchangeResponse.data.access_token;
        res.json({ accessToken });
    } catch (error) {
        console.error('Error exchanging code for access token:', error);
        res.status(500).json({ error: 'Internal Server Error' });
    }
};


module.exports = {
    loginUser,
    handleLinkedInCallback,
    protectedRoute,
    refresh,
    logout
};