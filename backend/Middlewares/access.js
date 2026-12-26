// Who may call what. The first matching rule decides, and anything not listed here is refused.
const jwt = require('jsonwebtoken');
const User = require('../Models/user');
const Job = require('../Models/job');
const Internship = require('../Models/internship');
const Application = require('../Models/Application');
const Conversation = require('../Models/Conversation');

const open = () => true;
const signedIn = (user) => Boolean(user);
const admin = (user) => user?.role === 'admin';

/** The value must name the caller, by id or username. Administrators may act for others. */
const self = (pick) => (user, req) => {
    if (!user) return false;
    if (admin(user)) return true;
    const value = pick(req);
    return typeof value === 'string' && (value === user.id || value === user.username);
};

/** Database check that treats a malformed id as "not yours". */
const owns = (check) => async (user, req) => {
    if (!user) return false;
    if (admin(user)) return true;
    try {
        return Boolean(await check(user, req));
    } catch (error) {
        if (error.name === 'CastError') return false;
        throw error;
    }
};

const all = (...checks) => async (user, req) => {
    for (const check of checks) {
        if (!(await check(user, req))) return false;
    }
    return true;
};

const jobOwner = (pick) => owns((user, req) => Job.exists({ _id: pick(req), jobCompanyId: user.id }));
const internshipOwner = (pick) => owns((user, req) => Internship.exists({ _id: pick(req), interCompanyId: user.id }));
const member = (pick) => owns((user, req) => Conversation.exists({ _id: pick(req), members: user.id }));

/** The person who sent an application. */
const applicant = (pick) => owns((user, req) => Application.exists({ _id: pick(req), applicantUsername: user.username }));

/** The company that received an application, and optionally the person who sent it. */
const applicationParty = (pick, { applicantToo }) => owns(async (user, req) => {
    const application = await Application.findById(pick(req));
    if (!application) return false;
    if (applicantToo && application.applicantUsername === user.username) return true;
    return Boolean(
        (application.jobId && (await Job.exists({ _id: application.jobId, jobCompanyId: user.id }))) ||
        (application.internshipId && (await Internship.exists({ _id: application.internshipId, interCompanyId: user.id }))),
    );
});

const username = self((req) => req.params.username);
const userId = self((req) => req.params.userId);

const table = [
    // Sign-in and account recovery
    ['POST /auth/login', open],
    ['POST /auth/google/callback', open],
    ['POST /auth/logout', open],
    ['GET /auth/refresh', open],
    ['GET /auth/github', open],
    ['GET /auth/github/callback', open],
    ['POST /auth/send-email', open],
    ['POST /auth/Reset_Passwords_Mail/:_id/:token', open],
    ['POST /auth/verifySecurityQuestion', open],
    ['POST /auth/receiveMail', open],
    ['GET /auth/protected-route', signedIn],
    ['POST /auth/updatePassword', self((req) => req.body.userId)],
    ['POST /auth/addRecoveryMail', self((req) => req.body._id)],
    ['POST /auth/SecurityQuestion', self((req) => req.body._id)],
    // Nobody can make themselves an administrator.
    ['POST /user/register', (user, req) => req.body.role !== 'admin'],

    // Administration
    ['* /dashboard/**', admin],
    ['GET /stats/**', admin],
    ['GET /Scraping/**', admin],
    ['GET /CRM/getCRM', open],
    ['* /CRM/**', admin],

    // Profiles
    ['GET /user/getUserById', signedIn],
    ['GET /user/users', signedIn],
    ['GET /user/getUsersByUserId/:userId', signedIn],
    ['GET /user/getOneUserById/:userId', signedIn],
    ['GET /user/profiles/:username', signedIn],
    ['GET /user/Otherprofiles/:username', signedIn],
    ['GET /user/Experiences/:username', signedIn],
    ['GET /user/educations/:username', signedIn],
    ['GET /user/projects/:username', signedIn],
    ['POST /user/image', signedIn],
    ['POST /user/upload-image', self((req) => req.body.username)],
    ['POST /user/upload-coverimage', self((req) => req.body.username)],
    ['POST /user/deactivateAccoun', self((req) => req.body.username)],
    ['PUT /user/profile/update/:username', username],
    ['POST /user/neweducation/:username', username],
    ['POST /user/newproject/:username', username],
    ['DELETE /user/deleteeducation/:username/:educationId', username],
    ['DELETE /user/deleteExperiences/:username/:experienceId', username],
    ['PUT /user/updateExperiences/:username/:experienceId', username],
    ['PUT /user/updateEducation/:username/:educationId', username],
    ['DELETE /user/deleteproject/:username/:projectId', username],
    ['PUT /user/updateproject/:username/:projectId', username],

    // Jobs and internships
    ['GET /job/getapp/:jobId', jobOwner((req) => req.params.jobId)],
    ['GET /job/GetAllJobs', signedIn],
    ['GET /job/searchJobs', signedIn],
    ['GET /job/getJobById/:jobId', signedIn],
    ['GET /job/getAllJobsOpportDeadlinefinalized', signedIn],
    ['GET /job/getAllJobsOpportFutureDeadline', signedIn],
    ['POST /job/AddJob/:username', all(username, self((req) => req.body.jobCompanyId))],
    ['POST /job/AddJob1/:username', username],
    ['PUT /job/UpdateJob/:username/:jobId', jobOwner((req) => req.params.jobId)],
    ['DELETE /job/deleteJob/:username/:id', all(username, jobOwner((req) => req.params.id))],
    ['GET /intership/getapp/:intershipid', internshipOwner((req) => req.params.intershipid)],
    ['GET /intership/getAllInternships', signedIn],
    ['GET /intership/getAllIntershipsOpportDeadlinefinalized', signedIn],
    ['GET /intership/getAllFuturIntershipsOpport', signedIn],
    ['GET /intership/getInternshipById/:internshipId', signedIn],
    ['POST /intership/AddIntership/:username', all(username, self((req) => req.body.interCompanyId))],
    ['PUT /intership/UpdateInternship/:interId', internshipOwner((req) => req.params.interId)],
    ['DELETE /intership/deleteIntership/:username/:id', all(username, internshipOwner((req) => req.params.id))],

    // Applications
    ['GET /application/getJobApplicationAvailable', admin],
    ['GET /application/getJobApplicationNotAvailable', admin],
    ['GET /application/getIntershipsApplicationAvailable', admin],
    ['GET /application/getIntershipsApplicationNotAvailable', admin],
    ['POST /application/saveApplication', all(self((req) => req.body.applicantUsername), self((req) => req.body.userId))],
    ['POST /application/saveInternshipApplication', all(self((req) => req.body.applicantUsername), self((req) => req.body.userId))],
    ['PUT /application/updateApplication/:applicationId', applicant((req) => req.params.applicationId)],
    ['PUT /application/updateInternshipApplication/:applicationId', applicant((req) => req.params.applicationId)],
    ['DELETE /application/deleteApplication/:applicationId', applicationParty((req) => req.params.applicationId, { applicantToo: true })],
    ['GET /application/getApplicationsByUsername/:username', username],
    ['PUT /application/updatestatus', applicationParty((req) => req.body.applicationId, { applicantToo: false })],
    ['PUT /application/updatestatusinter', applicationParty((req) => req.body.applicationId, { applicantToo: false })],
    ['GET /application/calendrie/event', self((req) => req.query.username)],
    ['PUT /application/selecteddate', self((req) => req.body.applicantUsername)],

    // Notifications and chat
    ['GET /notifications/getNotificationsByUser/:userId', userId],
    ['POST /notifications/markNotificationsAsRead', signedIn],
    ['GET /notifications/NotificationsByDate/:userId', userId],
    ['GET /notifications/NotificationsByDateAndRecepientId/:date/:recipientId', self((req) => req.params.recipientId)],
    ['GET /notifications/getNotificationsCountStat/:userId', userId],
    ['POST /conversation', async (user, req) =>
        (await self((r) => r.body.senderId)(user, req)) || self((r) => r.body.receiverId)(user, req)],
    ['GET /conversation/:userId', userId],
    ['GET /conversation/find/:firstUserId/:secondUserId', async (user, req) =>
        (await self((r) => r.params.firstUserId)(user, req)) || self((r) => r.params.secondUserId)(user, req)],
    ['POST /message', all(self((req) => req.body.sender), member((req) => req.body.ConversationId))],
    ['GET /message/:conversationId', member((req) => req.params.conversationId)],
    ['GET /message/lastMessage/:conversationId', member((req) => req.params.conversationId)],

    // Assistant features act on one user's own data
    ['POST /gptchatbot/AddGptchatbot/:userID', self((req) => req.params.userID)],
    ['POST /ProfileUpdater/CompareUserCv/:id', self((req) => req.params.id)],
    ['GET /recommendation/recommendUser/:userId', userId],
    ['POST /upload', signedIn],
    ['GET /files/:name', open],
    ['GET /', open],
];

const compile = (path) => new RegExp(
    `^${path.replace(/\/\*\*$/, '(?:/.*)?').replace(/:(\w+)/g, '(?<$1>[^/]+)')}/?$`,
    'i',
);
const rules = table.map(([route, allow]) => {
    const [method, path] = route.split(' ');
    return { method, path, pattern: compile(path), allow };
});

/** Query operators such as {"$ne": null} must never reach the database from a request. */
function hasOperator(value) {
    if (!value || typeof value !== 'object') return false;
    return Object.entries(value).some(([key, inner]) => key.startsWith('$') || hasOperator(inner));
}

async function userFromToken(header) {
    if (!header?.startsWith('Bearer ')) return null;
    try {
        const { id } = jwt.verify(header.slice(7), process.env.ACCESS_TOKEN_SECRET);
        // Read the role from the database, so a demoted or deleted account loses access at once.
        const user = await User.findById(id).select('username role ProfileStatus active deactivationEndTime deactivationExpiresAt');
        return user && !user.blockedReason()
            ? { id: String(user._id), username: user.username, role: user.role }
            : null;
    } catch {
        return null;
    }
}

function findRule(method, path) {
    return rules.find((rule) => (rule.method === '*' || rule.method === method) && rule.pattern.test(path));
}

async function guard(req, res, next) {
    try {
        if (hasOperator(req.body) || hasOperator(req.query)) {
            return res.status(400).json({ error: 'Invalid request' });
        }
        const rule = findRule(req.method === 'HEAD' ? 'GET' : req.method, req.path);
        if (!rule) return res.status(404).json({ error: 'Not found' });

        const params = {};
        for (const [key, value] of Object.entries(rule.pattern.exec(req.path).groups ?? {})) {
            params[key] = decodeURIComponent(value);
        }
        const user = await userFromToken(req.headers.authorization);
        const view = { params, body: req.body ?? {}, query: req.query ?? {} };
        if (await rule.allow(user, view)) {
            req.auth = user;
            return next();
        }
        return user
            ? res.status(403).json({ error: 'You do not have access to this.' })
            : res.status(401).json({ error: 'Sign in first.' });
    } catch (error) {
        return next(error);
    }
}

module.exports = { guard, findRule, userFromToken };
