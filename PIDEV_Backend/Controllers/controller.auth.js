const passport = require("../Config/passport");
const jwt = require("jsonwebtoken");
const User = require("../Models/user");
const asyncHandler = require("../Config/asyncHandler");
const autoLogin = require("../Config/autoLogin");
const bcrypt = require("bcrypt");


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
                const refreshToken = generateRefreshToken(user, req.body.rememberMe);

                res.cookie('jwt', refreshToken, { httpOnly: true, secure: false, sameSite: 'none', maxAge: 7 * 24 * 60 * 60 * 1000 });


                return res.json({ accessToken, user });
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
const generateRefreshToken = (user, rememberMe) => {
    const accessTokenPayload = { sub: user._id, username: user.username, rememberMe };
    return jwt.sign(accessTokenPayload, process.env.REFRESH_TOKEN_SECRET, { expiresIn: '7d' });
};
const refreshToken = async (req, res) => {
    const cookies = req.cookies;

    if (!cookies?.jwt) {
        return res.status(401).json({ message: 'Unauthorized' });
    }

    const refreshToken = cookies.jwt;

    jwt.verify(
        refreshToken,
        process.env.REFRESH_TOKEN_SECRET,
        asyncHandler(async (err, decoded) => {
            console.log('Decoded:', decoded);

            if (err) {
                console.error('Error verifying token:', err);
                return res.status(401).json({ message: 'Forbidden' });
            }

            const foundUser = await User.findOne({ username: decoded.username });

            if (!foundUser) {
                console.log('User not found:', decoded.username); // Log the username for debugging
                return res.status(401).json({ message: 'Unauthorized' });
            }

            const accessToken = jwt.sign(
                {
                    UserInfo: {
                        username: foundUser.username,
                        role: foundUser.role
                    }
                },
                process.env.ACCESS_TOKEN_SECRET,
                { expiresIn: '15m' }
            );

            res.json({ accessToken });
        })
    );
};

const logout = (req, res) => {
    const cookies = req.cookies
    if (!cookies?.jwt) return res.sendStatus(204)
    res.clearCookie('jwt', { httpOnly: true, sameSite: 'None', secure: true })
    res.json({ message: 'cookie cleared' })
}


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
const updatePassword = async (req, res) => {
    const { userId, newPassword, oldPassword } = req.body;

    try {
        // Find the user by userId
        const user = await User.findById(userId);

        // Check if the old password matches
        const isMatch = await user.comparePassword(oldPassword);
        if (!isMatch) {
            return res.status(401).json({ error: 'Invalid old password' });
        } else {
            // Hash the new password
            const hashedPassword = await bcrypt.hash(newPassword, 10);

            user.password = hashedPassword;
            await user.save();

            res.json({ message: 'Password updated successfully' });
        }

    } catch (error) {
        console.error('Error updating password:', error);
        res.status(500).json({ error: 'Internal Server Error' });
    }
};




module.exports = {
    loginUser,
    refreshToken,
    logout,
    handleLinkedInCallback,
    updatePassword,
};