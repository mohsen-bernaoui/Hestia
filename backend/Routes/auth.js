const express = require('express');
const auth = require('../Controllers/controller.auth');
const passport = require('../Config/passport');
const guessLimit = require('../Middlewares/guessLimit');

const router = express.Router();

router.post('/google/callback', guessLimit, auth.callBackFromGoogle);
router.post('/login', guessLimit, auth.loginUser);
router.get('/refresh', auth.refresh);
router.post('/logout', auth.logout);
router.get('/protected-route', auth.protectedRoute);
router.get('/github', (req, res, next) => (process.env.GITHUB_CLIENT_ID
    ? passport.authenticate('github', { session: false, scope: ['user:email'] })(req, res, next)
    : res.status(501).send('GitHub sign-in is not configured on this server.')));
router.get('/github/callback', auth.loginUserWithGitHub);
router.post('/updatePassword', guessLimit, auth.updatePassword);
router.post('/send-email', guessLimit, auth.emailVerif);
router.post('/Reset_Passwords_Mail/:_id/:token', guessLimit, auth.resetPassword);
router.post('/addRecoveryMail', auth.addRecoveryMail);
router.post('/SecurityQuestion', auth.SecurityQuestion);
router.post('/verifySecurityQuestion', guessLimit, auth.verifySecurityQuestion);
router.post('/receiveMail', guessLimit, auth.receiveMail);

module.exports = router;
