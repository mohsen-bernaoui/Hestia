const nodemailer = require('nodemailer');

// Any SMTP server. The Compose file points this at Mailpit, so every message can be read locally.
const transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST || 'localhost',
    port: Number(process.env.SMTP_PORT || 1025),
    auth: process.env.SMTP_USER ? { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS } : undefined,
});

const CLIENT_URL = process.env.CLIENT_URL || 'http://localhost:5173';
const FROM = process.env.MAIL_FROM || 'no-reply@hestia.local';

/** Sends a plain-text message. A mail server that is down must not fail the request that triggered it. */
function send(to, subject, paragraphs) {
    if (!to) return;
    transporter.sendMail({ from: FROM, to, subject, text: paragraphs.join('\n\n') },
        (error) => error && console.error(`Mail "${subject}" failed:`, error.message));
}

module.exports = { send, CLIENT_URL };
