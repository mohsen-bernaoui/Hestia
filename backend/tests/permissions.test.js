const User = require('../Models/user');
const { api, account, startDatabase, stopDatabase, emptyDatabase } = require('./helpers');

beforeAll(startDatabase);
afterAll(stopDatabase);
beforeEach(emptyDatabase);

test('the admin area needs an administrator', async () => {
    const student = await account('sara');
    const admin = await account('root', 'admin');
    expect((await api().get('/dashboard/users')).status).toBe(401);
    expect((await api().get('/dashboard/users').set('Authorization', student.auth)).status).toBe(403);
    const response = await api().get('/dashboard/users').set('Authorization', admin.auth);
    expect(response.status).toBe(200);
    expect(response.body[0].password).toBeUndefined();
});

test('one person cannot change another person profile', async () => {
    const owner = await account('owner');
    const intruder = await account('intruder');
    const response = await api().put('/user/profile/update/owner').set('Authorization', intruder.auth).send({ title: 'hacked' });
    expect(response.status).toBe(403);
    expect((await User.findById(owner.id)).title).toBeUndefined();
});

test('a profile update cannot change the role', async () => {
    const student = await account('sara');
    await api().put('/user/profile/update/sara').set('Authorization', student.auth).send({ role: 'admin', title: 'Dev' });
    const stored = await User.findById(student.id);
    expect(stored.role).toBe('jobSeeker');
    expect(stored.title).toBe('Dev');
});

test('a private profile hides contact details from other people only', async () => {
    const hidden = await account('hidden', 'jobSeeker', { accountVisibility: 'private', phoneNumber: 12345678 });
    const other = await account('other');
    const seen = await api().get('/user/profiles/hidden').set('Authorization', other.auth);
    expect(seen.body.email).toBeUndefined();
    expect(seen.body.phoneNumber).toBeUndefined();
    const own = await api().get('/user/profiles/hidden').set('Authorization', hidden.auth);
    expect(own.body.email).toBe('hidden@example.test');
});

test('a route that is not in the access table does not exist', async () => {
    const admin = await account('root', 'admin');
    expect((await api().get('/anything/else').set('Authorization', admin.auth)).status).toBe(404);
});

test('uploads accept images by content and refuse everything else', async () => {
    const student = await account('sara');
    const script = await api().post('/upload').set('Authorization', student.auth)
        .attach('file', Buffer.from('<script>alert(1)</script>'), 'photo.png');
    expect(script.status).toBe(400);
    const png = await api().post('/upload').set('Authorization', student.auth)
        .attach('file', Buffer.from([0x89, 0x50, 0x4e, 0x47, 0, 0]), 'photo.png');
    expect(png.status).toBe(201);
    expect(png.body.url).toMatch(/\/files\/[a-f0-9]{32}\.png$/);
    expect((await api().post('/upload')).status).toBe(401);
});
