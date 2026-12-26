const bcrypt = require('bcrypt');
const User = require('../Models/user');
const { resetToken } = require('../Config/tokens');
const { api, account, startDatabase, stopDatabase, emptyDatabase, PASSWORD } = require('./helpers');

beforeAll(startDatabase);
afterAll(stopDatabase);
beforeEach(emptyDatabase);

const newUser = { firstName: 'Nour', username: 'nour', email: 'nour@example.test', password: 'long-enough-1' };

test('nobody can register as an administrator', async () => {
    const response = await api().post('/user/register').send({ ...newUser, role: 'admin' });
    expect(response.status).toBe(401);
    expect(await User.countDocuments()).toBe(0);
});

test('registering stores a hashed password and refuses a second account on the same email', async () => {
    expect((await api().post('/user/register').send(newUser)).status).toBe(201);
    const stored = await User.findOne({ username: 'nour' });
    expect(stored.password).not.toBe(newUser.password);
    expect(stored.role).toBe('jobSeeker');
    expect((await api().post('/user/register').send({ ...newUser, username: 'other' })).status).toBe(409);
});

test('signing in returns a token and never the password hash', async () => {
    await account('lina');
    const wrong = await api().post('/auth/login').send({ email: 'lina@example.test', password: 'nope-nope' });
    expect(wrong.status).toBe(401);

    const response = await api().post('/auth/login').send({ email: 'lina@example.test', password: PASSWORD });
    expect(response.status).toBe(200);
    expect(response.body.accessToken).toBeTruthy();
    expect(response.body.currentUser.password).toBeUndefined();
    expect(response.headers['set-cookie'][0]).toContain('HttpOnly');
});

test('a banned account cannot sign in, and its token stops working', async () => {
    const { auth, user } = await account('rim');
    await User.updateOne({ _id: user._id }, { ProfileStatus: 'banned' });
    expect((await api().post('/auth/login').send({ email: 'rim@example.test', password: PASSWORD })).status).toBe(403);
    expect((await api().get('/user/users').set('Authorization', auth)).status).toBe(401);
});

test('a timed deactivation ends by itself', async () => {
    await account('yosr', 'jobSeeker', { active: false, deactivationEndTime: new Date(Date.now() - 1000) });
    expect((await api().post('/auth/login').send({ email: 'yosr@example.test', password: PASSWORD })).status).toBe(200);
});

test('a password can only be reset with the emailed link, and only once', async () => {
    const { user, id } = await account('adam');
    const guess = await api().post(`/auth/Reset_Passwords_Mail/${id}/not-a-token`).send({ password: 'attacker-pass' });
    expect(guess.status).toBe(400);
    expect((await api().post(`/auth/Reset_Passwords_Mail/${id}`).send({ password: 'attacker-pass' })).status).toBe(404);

    const link = `/auth/Reset_Passwords_Mail/${id}/${resetToken(user)}`;
    expect((await api().post(link).send({ password: 'brand-new-pass' })).status).toBe(200);
    expect(await bcrypt.compare('brand-new-pass', (await User.findById(id)).password)).toBe(true);
    expect((await api().post(link).send({ password: 'second-try-pass' })).status).toBe(400);
});

test('query operators in a request body are refused', async () => {
    const response = await api().post('/auth/login').send({ email: { $ne: null }, password: 'x' });
    expect(response.status).toBe(400);
});

test('Google sign-in ignores a profile the browser simply claims', async () => {
    await account('boss', 'admin');
    const response = await api().post('/auth/google/callback').send({ email: 'boss@example.test', role: 'admin' });
    expect([400, 401, 501]).toContain(response.status);
    expect(response.body.accessToken).toBeUndefined();
});
