require('dotenv').config();
const http = require('http');
const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');
const cookieParser = require('cookie-parser');

const connectDB = require('./Config/db');
const passport = require('./Config/passport');
const realtime = require('./Config/realtime');
const { guard } = require('./Middlewares/access');
const errorHandler = require('./Middlewares/errorHandler');
const { redactResponses } = require('./Middlewares/redact');
const { UPLOAD_DIR } = require('./Config/uploads');
const User = require('./Models/user');
const { CLIENT_URL } = require('./Config/mail');

const app = express();

// Password reset links carry a secret, so it is kept out of the access log.
morgan.token('safe-url', (req) => req.originalUrl.replace(/(Reset_Passwords_Mail\/[^/]+\/)[^/?]+/i, '$1***'));

app.use(helmet());
app.use(cors({ origin: CLIENT_URL, credentials: true }));
if (process.env.NODE_ENV !== 'test') app.use(morgan(':method :safe-url :status :response-time ms'));
app.use(cookieParser());
app.use(express.json({ limit: '1mb' }));
app.use(passport.initialize());

app.get('/health', (req, res) => res.json({ status: 'ok' }));
// Every route below is checked against the table in Middlewares/access.js.
app.use(guard);
app.use(redactResponses);

app.use('/auth', require('./Routes/auth'));
app.use('/user', require('./Routes/user'));
app.use('/dashboard', require('./Routes/dashboard'));
app.use('/stats', require('./Routes/statistiques'));
app.use('/job', require('./Routes/job'));
app.use('/intership', require('./Routes/intership'));
app.use('/application', require('./Routes/application'));
app.use('/notifications', require('./Routes/notification'));
app.use('/conversation', require('./Routes/Conversation'));
app.use('/message', require('./Routes/Message'));
app.use('/CRM', require('./Routes/CRM'));
app.use('/Scraping', require('./Routes/Scraping'));
app.use('/gptchatbot', require('./Routes/gptchatbot'));
app.use('/ProfileUpdater', require('./Routes/ProfileUpdater'));
app.use('/recommendation', require('./Routes/recommendation'));
app.use('/upload', require('./Routes/upload'));
// The web app runs on another origin and shows these images, hence the relaxed resource policy.
app.use('/files', helmet.crossOriginResourcePolicy({ policy: 'cross-origin' }), express.static(UPLOAD_DIR));
app.get('/', (req, res) => res.send('Hestia API'));

app.use(errorHandler);

if (require.main === module) {
    const missing = ['ACCESS_TOKEN_SECRET', 'REFRESH_TOKEN_SECRET'].filter((name) => !process.env[name]);
    if (missing.length) {
        console.error(`Set ${missing.join(' and ')} before starting. See .env.example.`);
        process.exit(1);
    }
    const server = http.createServer(app);
    realtime.attach(server, CLIENT_URL);
    const port = Number(process.env.PORT || 3001);
    connectDB()
        .then(() => {
            const sweep = () => User.reactivateExpired().catch((error) => console.error(error.message));
            setInterval(sweep, 60 * 1000).unref();
            server.listen(port, () => console.log(`Hestia API on port ${port}`));
        })
        .catch((error) => {
            console.error('Could not reach the database:', error.message);
            process.exit(1);
        });
}

module.exports = app;
