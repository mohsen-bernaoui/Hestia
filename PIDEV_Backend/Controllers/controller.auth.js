const passport = require("../Config/passport");
const jwt = require("jsonwebtoken");
const User = require("../Models/user");
const asyncHandler = require("../Config/asyncHandler");
const autoLogin = require("../Config/autoLogin");
const nodemailer = require('nodemailer');
const bcrypt = require('bcrypt');

const transporter = nodemailer.createTransport({
    host: 'sandbox.smtp.mailtrap.io',
    port: 2525,
    auth: {
        user: process.env.MAILTRAP_Username,
        pass: process.env.MAILTRAP_Password,
    },
});const bcrypt = require("bcrypt");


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
const emailVerif = async (req, res) => {
    const { email } = req.body;
    try {
        const user = await User.findOne({ email });
        if (!user) {
            return res.status(404).json({ error: 'User not found' });
        }
        const token = jwt.sign({ id: user._id }, "jwt_secret_key", { expiresIn: "30m" });
        const mailOptions = {
            from: 'Hesita@esprit.com',
            to: email,
            subject: 'Reset Password Link',
            html: `
        <html>
        <head>
            <style>
                body {
                    font-family: Arial, sans-serif;
                    background-color: #f4f4f4;
                    margin: 0;
                    padding: 0;
                }
                .container {
                    max-width: 600px;
                    margin: 20px auto;
                    padding: 20px;
                    background-color: #ffffff;
                    border-radius: 8px;
                    box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
                }
                h1 {
                    color: #333333;
                }
                p {
                    color: #666666;
                    line-height: 1.6;
                }
                a {
                    color: #007bff;
                    text-decoration: none;
                }
                a:hover {
                    text-decoration: underline;
                }
                .footer {
                    margin-top: 20px;
                    text-align: center;
                    color: #999999;
                }
            </style>
        </head>
        <body>
            <div class="container">
                <h1>Reset Your Password</h1>
                <p>Dear user,</p>
                <p>Please click the following link to reset your password:</p>
                <p><a href="http://localhost:5173/auth/reset-password/${user._id}/${token}">Reset Password</a></p>
                <p>If you did not request a password reset, please ignore this email.</p>
                <p>Regards,<br>Your Application Team</p>
            </div>
            <div class="footer">
                This email was sent by Hesita@esprit.com. Please do not reply to this email.
            </div>
        </body>
        </html>
    `,
        };

        transporter.sendMail(mailOptions, function (error, info) {
            if (error) {
                console.error('Error sending email:', error);
                return res.status(500).json({ error: 'Internal Server Error' });
            } else {
                return res.json({ status: 'Success', message: 'Reset password link sent successfully' });
            }
        });
    } catch (error) {
        console.error('Error verifying user and sending email:', error);
        return res.status(500).json({ error: 'Internal Server Error' });
    }
};
const resetPassword = async (req, res) => {
    const { _id, token } = req.params;
    const { password } = req.body;

    try {
        if (!password) {
            return res.status(400).json({ error: 'Password is required' });
        }

        const hash = await bcrypt.hash(password, 10);

        const user = await User.findById(_id);
        if (!user) {
            return res.status(404).json({ error: 'User not found' });
        }

        user.password = hash;
        await user.save();

        console.log("Password reset successful");
        res.json({ Status: "Success" });
    } catch (error) {
        console.error("Error resetting password:", error);
        res.status(500).json({ Status: "An error occurred while resetting the password" });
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
    emailVerif,
    resetPassword,
};