const crypto = require('crypto');
const bcrypt = require('bcrypt');
const passport = require('passport');
const LocalStrategy = require('passport-local').Strategy;
const GitHubStrategy = require('passport-github').Strategy;
const User = require('../Models/user');

passport.use(new LocalStrategy({ usernameField: 'email' }, async (email, password, done) => {
    try {
        const user = await User.findOne({ email: String(email).trim().toLowerCase() });
        const matches = user ? await bcrypt.compare(password, user.password) : false;
        return done(null, matches ? user : false);
    } catch (error) {
        return done(error);
    }
}));

/** A free username, starting from the one asked for. */
async function freeUsername(wanted) {
    let username = wanted;
    while (await User.exists({ username })) username = `${wanted}${crypto.randomInt(1000, 9999)}`;
    return username;
}

if (process.env.GITHUB_CLIENT_ID && process.env.GITHUB_CLIENT_SECRET) {
    passport.use(new GitHubStrategy({
        clientID: process.env.GITHUB_CLIENT_ID,
        clientSecret: process.env.GITHUB_CLIENT_SECRET,
        callbackURL: process.env.GITHUB_CALLBACK_URL || 'http://localhost:3001/auth/github/callback',
    }, async (accessToken, refreshToken, profile, done) => {
        try {
            // Matched on the GitHub account id. A username proves nothing: anyone can pick any GitHub name.
            let user = await User.findOne({ githubId: profile.id });
            if (!user) {
                const [firstName, ...rest] = (profile.displayName || profile.username).split(' ');
                const email = profile.emails?.[0]?.value?.toLowerCase();
                if (email && (await User.exists({ email }))) return done(null, false);
                user = await User.create({
                    githubId: profile.id,
                    username: await freeUsername(profile.username),
                    firstName,
                    lastName: rest.join(' '),
                    email: email || `${profile.id}@users.noreply.github.com`,
                    location: profile._json.location || '',
                    image: profile.photos?.[0]?.value || '',
                    password: await bcrypt.hash(crypto.randomBytes(32).toString('hex'), 10),
                    role: 'jobSeeker',
                });
            }
            return done(null, user);
        } catch (error) {
            return done(error);
        }
    }));
}

module.exports = passport;
