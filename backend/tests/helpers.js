const bcrypt = require('bcrypt');
const request = require('supertest');
const mongoose = require('mongoose');
const { MongoMemoryServer } = require('mongodb-memory-server');
const app = require('../app');
const User = require('../Models/user');
const { generateAccessToken } = require('../Config/tokens');

const PASSWORD = 'correct-horse-9';
let server;

async function startDatabase() {
    server = await MongoMemoryServer.create();
    await mongoose.connect(server.getUri());
    await User.init();
}

async function stopDatabase() {
    await mongoose.disconnect();
    await server.stop();
}

const emptyDatabase = () => Promise.all(Object.values(mongoose.connection.collections).map((c) => c.deleteMany({})));

/** A stored account and the header that signs requests as that account. */
async function account(username, role = 'jobSeeker', extra = {}) {
    const user = await User.create({
        username, role, firstName: username, email: `${username}@example.test`,
        password: await bcrypt.hash(PASSWORD, 4), active: true, accountVisibility: 'public', ...extra,
    });
    return { user, id: String(user._id), auth: `Bearer ${generateAccessToken(user)}` };
}

module.exports = { api: () => request(app), account, startDatabase, stopDatabase, emptyDatabase, PASSWORD };
