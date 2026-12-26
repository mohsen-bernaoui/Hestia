const bcrypt = require('bcrypt');
const crypto = require('crypto');
const jwt = require('jsonwebtoken');
const { OAuth2Client } = require('google-auth-library');
const passport = require('../Config/passport');
const User = require('../Models/user');
const { send, CLIENT_URL } = require('../Config/mail');
const {
    COOKIE, generateAccessToken, generateRefreshToken, startSession, resetToken, validResetToken,
} = require('../Config/tokens');


const weakPassword = (password) => typeof password !== 'string' || password.length < 8;
const PASSWORD_RULE = 'Use a password of at least 8 characters.';
const normalise = (answer) => String(answer ?? '').trim().toLowerCase();

const byAnyEmail = (email) => {
    const value = String(email ?? '').trim().toLowerCase();
    return value ? User.findOne({ $or: [{ email: value }, { recoveryEmail: value }] }) : null;
};

const sendResetLink = (user, to) => send(to, 'Reset your Hestia password', [
    'Use this link within 15 minutes to choose a new password:',
    `${CLIENT_URL}/auth/reset-password/${user._id}/${resetToken(user)}`,
    'If you did not ask for it, you can ignore this message.',
]);

const loginUser = (req, res, next) => {
    passport.authenticate('local', { session: false }, (error, user) => {
        if (error) return next(error);
        if (!user) return res.status(401).json({ error: 'Invalid email or password' });
        const reason = user.blockedReason();
        if (reason) return res.status(403).json({ error: reason });
        startSession(res, user);
        return res.json({ accessToken: generateAccessToken(user), currentUser: user });
    })(req, res, next);
};

const loginUserWithGitHub = (req, res, next) => {
    if (!process.env.GITHUB_CLIENT_ID) return res.status(501).send('GitHub sign-in is not configured on this server.');
    return passport.authenticate('github', { session: false }, (error, user) => {
        if (error || !user || user.blockedReason()) return res.redirect(`${CLIENT_URL}/auth/signin`);
        startSession(res, user);
        // The app trades the cookie for an access token, so no token travels in the address bar.
        return res.redirect(`${CLIENT_URL}/Profile`);
    })(req, res, next);
};

const callBackFromGoogle = async (req, res, next) => {
    const clientId = process.env.GOOGLE_CLIENT_ID;
    if (!clientId) return res.status(501).json({ error: 'Google sign-in is not configured on this server.' });
    let profile;
    try {
        // Only Google can produce a credential that passes this check, so the email is really the caller's.
        const ticket = await new OAuth2Client(clientId).verifyIdToken({ idToken: req.body.credential, audience: clientId });
        profile = ticket.getPayload();
    } catch {
        return res.status(401).json({ error: 'Google could not confirm who you are.' });
    }
    if (!profile.email_verified) return res.status(401).json({ error: 'That Google email is not verified.' });
    try {
        let user = await User.findOne({ email: profile.email.toLowerCase() });
        if (!user) {
            user = await User.create({
                firstName: profile.given_name,
                lastName: profile.family_name,
                email: profile.email,
                image: profile.picture,
                role: ['professional', 'teacher'].includes(req.body.role) ? req.body.role : 'jobSeeker',
                password: await bcrypt.hash(crypto.randomBytes(32).toString('hex'), 10),
                username: `${profile.given_name ?? 'user'}${crypto.randomInt(1000, 9999)}`.replace(/\s+/g, ''),
            });
        }
        const reason = user.blockedReason();
        if (reason) return res.status(403).json({ error: reason });
        startSession(res, user);
        return res.json({ accessToken: generateAccessToken(user), currentUser: user });
    } catch (error) {
        return next(error);
    }
};

const refresh = async (req, res, next) => {
    const token = req.cookies?.jwt;
    if (!token) return res.status(401).json({ message: 'Unauthorized' });
    let claims;
    try {
        claims = jwt.verify(token, process.env.REFRESH_TOKEN_SECRET);
    } catch {
        return res.status(401).json({ message: 'Your session has ended. Sign in again.' });
    }
    try {
        const user = await User.findById(claims.id);
        if (!user || user.blockedReason()) return res.status(401).json({ message: 'Unauthorized' });
        return res.json({ accessToken: generateAccessToken(user), currentUser: user });
    } catch (error) {
        return next(error);
    }
};

const logout = (req, res) => {
    if (!req.cookies?.jwt) return res.sendStatus(204);
    res.clearCookie('jwt', COOKIE);
    return res.json({ message: 'Cookie cleared' });
};

const protectedRoute = (req, res) => res.json({ user: req.auth });

const updatePassword = async (req, res, next) => {
    const { userId, oldPassword, newPassword } = req.body;
    if (weakPassword(newPassword)) return res.status(400).json({ error: PASSWORD_RULE });
    try {
        const user = await User.findById(userId);
        if (!user || !(await bcrypt.compare(String(oldPassword ?? ''), user.password))) {
            return res.status(401).json({ error: 'Invalid old password' });
        }
        user.password = await bcrypt.hash(newPassword, 10);
        await user.save();
        send(user.email, 'Your password was changed', ['The password of your Hestia account was just changed.']);
        return res.json({ message: 'Password updated successfully' });
    } catch (error) {
        return next(error);
    }
};

/** Always answers the same way, so it cannot be used to find out who has an account. */
const emailVerif = async (req, res, next) => {
    try {
        const user = await byAnyEmail(req.body.email);
        if (user) sendResetLink(user, String(req.body.email).trim().toLowerCase());
        return res.json({ status: 'Success', message: 'If that address has an account, a reset link is on its way.' });
    } catch (error) {
        return next(error);
    }
};

const resetPassword = async (req, res, next) => {
    const { _id, token } = req.params;
    const { password } = req.body;
    if (weakPassword(password)) return res.status(400).json({ error: PASSWORD_RULE });
    try {
        const user = await User.findById(_id).catch(() => null);
        if (!user || !validResetToken(user, token)) {
            return res.status(400).json({ error: 'This reset link is invalid or has expired.' });
        }
        user.password = await bcrypt.hash(password, 10);
        await user.save();
        send(user.email, 'Your password was changed', ['The password of your Hestia account was just changed.']);
        return res.json({ Status: 'Success' });
    } catch (error) {
        return next(error);
    }
};

const addRecoveryMail = async (req, res, next) => {
    const { _id } = req.body;
    const recoveryEmail = String(req.body.recoveryEmail ?? '').trim().toLowerCase();
    if (!/^\S+@\S+\.\S+$/.test(recoveryEmail)) return res.status(400).json({ error: 'Enter a valid email address.' });
    try {
        const taken = await byAnyEmail(recoveryEmail);
        const user = await User.findById(_id);
        if (!user) return res.status(404).json({ error: 'User not found' });
        if (user.email === recoveryEmail) {
            return res.status(400).json({ error: 'Recovery email cannot be the same as the main email' });
        }
        if (taken && taken.id !== user.id) return res.status(400).json({ error: 'That address is already in use.' });
        user.recoveryEmail = recoveryEmail;
        await user.save();
        for (const to of [user.email, recoveryEmail]) {
            send(to, 'Recovery email added', [`${recoveryEmail} can now be used to recover your Hestia account.`]);
        }
        return res.json({ status: 'Success', message: 'Recovery email added successfully' });
    } catch (error) {
        return next(error);
    }
};

const SecurityQuestion = async (req, res, next) => {
    const { _id, securityAnswers } = req.body;
    const answers = Array.isArray(securityAnswers) ? securityAnswers.map((item) => normalise(item?.answer)) : [];
    if (answers.length !== 3 || answers.some((answer) => !answer)) {
        return res.status(400).json({ error: 'Please provide answers for all security questions' });
    }
    try {
        const user = await User.findById(_id);
        if (!user) return res.status(404).json({ error: 'User not found' });
        user.securityAnswers = await Promise.all(answers.map((answer) => bcrypt.hash(answer, 10)));
        await user.save();
        send(user.email, 'Security questions updated', ['The answers to your security questions were just changed.']);
        return res.json({ status: 'Success', message: 'Security answers added successfully' });
    } catch (error) {
        return next(error);
    }
};

const verifySecurityQuestion = async (req, res, next) => {
    const { email, securityAnswers } = req.body;
    try {
        const user = await byAnyEmail(email);
        const stored = user?.securityAnswers ?? [];
        // Exactly three: an empty list must never count as "all answers match".
        const complete = Array.isArray(securityAnswers) && securityAnswers.length === 3 && stored.length === 3;
        const matches = complete && (await Promise.all(
            securityAnswers.map((item, index) => bcrypt.compare(normalise(item?.answer), stored[index])),
        )).every(Boolean);
        if (!matches) return res.status(401).json({ error: 'Invalid security answers' });
        sendResetLink(user, String(email).trim().toLowerCase());
        return res.json({ status: 'Success', message: 'Reset password link sent successfully' });
    } catch (error) {
        return next(error);
    }
};

/** The contact form. It only ever writes to the site's own inbox, so it cannot be used to mail strangers. */
const receiveMail = (req, res) => {
    const name = String(req.body.name ?? '').slice(0, 100);
    const email = String(req.body.email ?? '').slice(0, 200);
    const content = String(req.body.content ?? '').slice(0, 5000);
    if (!name || !email || !content) return res.status(400).json({ error: 'Fill in your name, email and message.' });
    send(process.env.CONTACT_EMAIL || 'contact@hestia.local', `Message from ${name}`, [`Reply to: ${email}`, content]);
    return res.json({ status: 'Success', message: 'Email sent successfully' });
};

module.exports = {
    loginUser,
    loginUserWithGitHub,
    callBackFromGoogle,
    refresh,
    logout,
    protectedRoute,
    updatePassword,
    emailVerif,
    resetPassword,
    addRecoveryMail,
    SecurityQuestion,
    verifySecurityQuestion,
    receiveMail,
    generateRefreshToken,
};
