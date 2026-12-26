const Job = require('../Models/job');
const Application = require('../Models/Application');
const { api, account, startDatabase, stopDatabase, emptyDatabase } = require('./helpers');

beforeAll(startDatabase);
afterAll(stopDatabase);

let student;
let company;
let stranger;
let job;

beforeEach(async () => {
    await emptyDatabase();
    student = await account('student');
    company = await account('company', 'professional');
    stranger = await account('stranger', 'professional');
    job = await Job.create({ jobCompanyId: company.id, jobCommpanyName: 'Acme', jobTitle: 'Developer' });
});

const apply = (as, overrides = {}) => api().post('/application/saveApplication').set('Authorization', as.auth).send({
    fullName: 'A Student', email: 'student@example.test', motivationLetter: 'Hello',
    applicantUsername: 'student', userId: student.id, jobId: String(job._id), ...overrides,
});

test('a student applies once and cannot apply in someone else name', async () => {
    expect((await apply(stranger)).status).toBe(403);
    expect((await apply(student)).status).toBe(201);
    expect((await apply(student)).status).toBe(400);
    expect(await Application.countDocuments()).toBe(1);
});

test('only the hiring company sees who applied', async () => {
    await apply(student);
    const owner = await api().get(`/job/getapp/${job._id}`).set('Authorization', company.auth);
    expect(owner.status).toBe(200);
    expect(owner.body[0].fullName).toBe('A Student');
    expect((await api().get(`/job/getapp/${job._id}`).set('Authorization', stranger.auth)).status).toBe(403);

    const listed = await api().get(`/job/getJobById/${job._id}`).set('Authorization', stranger.auth);
    expect(listed.status).toBe(200);
    expect(listed.body.jobApplications).toHaveLength(1);
    expect(listed.body.jobApplications[0].status).toBe('Pending');
    expect(JSON.stringify(listed.body)).not.toContain('student@example.test');
});

test('only the hiring company decides an application', async () => {
    await apply(student);
    const { _id } = await Application.findOne();
    const decide = (as) => api().put('/application/updatestatus').set('Authorization', as.auth)
        .send({ applicationId: String(_id), newStatus: 'Accepted', DateInterview: ['2027-01-12T10:00:00Z'] });
    expect((await decide(student)).status).toBe(403);
    expect((await decide(stranger)).status).toBe(403);
    expect((await decide(company)).status).toBe(200);
    expect((await Application.findById(_id)).status).toBe('Accepted');
});

test('a CV link cannot be a script', async () => {
    const response = await apply(student, { resume: 'javascript:alert(1)' });
    expect(response.status).toBe(500);
    expect(await Application.countDocuments()).toBe(0);
});
