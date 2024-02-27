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

                return res.json({ accessToken, user});
            });
        } catch (error) {
            return res.status(500).json({ error: 'Internal Server Error' });
        }
    })(req, res, next);
};



const generateAccessToken = (user) => {
    const accessTokenPayload = { user, role: user.role };
    return jwt.sign(accessTokenPayload, process.env.ACCESS_TOKEN_SECRET, { expiresIn: '15m' });
};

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
    protectedRoute
};