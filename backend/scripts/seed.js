// Demo data for a local run. It does nothing when the database already has users.
require('dotenv').config();
const fsp = require('fs/promises');
const { createWriteStream } = require('fs');
const path = require('path');
const PDFDocument = require('pdfkit');
const bcrypt = require('bcrypt');
const mongoose = require('mongoose');
const connectDB = require('../Config/db');
const User = require('../Models/user');
const Job = require('../Models/job');
const Internship = require('../Models/internship');
const Application = require('../Models/Application');
const Conversation = require('../Models/Conversation');
const Message = require('../Models/Message');
const Notification = require('../Models/Notification');
const CRM = require('../Models/CRM');
const { UPLOAD_DIR, PUBLIC_URL } = require('../Config/uploads');

const PASSWORD = 'Demo-pass-2026';
const inDays = (days) => new Date(Date.now() + days * 24 * 60 * 60 * 1000);

/** A one-page CV for the demo application, stored like any uploaded file. */
async function sampleCv() {
    const name = '0123456789abcdef0123456789abcdef.pdf';
    await fsp.mkdir(UPLOAD_DIR, { recursive: true });
    await new Promise((resolve, reject) => {
        const doc = new PDFDocument();
        const file = createWriteStream(path.join(UPLOAD_DIR, name)).on('finish', resolve).on('error', reject);
        doc.pipe(file);
        doc.fontSize(22).text('Sami Student').fontSize(12).moveDown()
            .text('Computer science student. Demo CV with made-up details.').moveDown()
            .text('Skills: Java, Angular, React');
        doc.end();
    });
    return `${PUBLIC_URL}/files/${name}`;
}

async function seed() {
    await connectDB();
    if (await User.exists({})) return console.log('Database already has users, nothing seeded.');

    const password = await bcrypt.hash(PASSWORD, 10);
    const account = (username, firstName, lastName, role, extra = {}) => User.create({
        username, firstName, lastName, role, password, email: `${username}@hestia.local`,
        location: 'Tunis', accountVisibility: 'public', active: true, ...extra,
    });

    const born = (year) => new Date(Date.UTC(year, 4, 12));
    const admin = await account('admin', 'Amira', 'Admin', 'admin', { gender: 'female', birthDate: born(1988) });
    const company = await account('recruiter', 'Rami', 'Recruiter', 'professional',
        { title: 'Talent lead at Northwind Labs', gender: 'male', birthDate: born(1991), phoneNumber: 21600000002 });
    const student = await account('student', 'Sami', 'Student', 'jobSeeker', {
        title: 'Computer science student', gender: 'male', birthDate: born(2003), phoneNumber: 21600000001,
        skills: ['Java', 'Angular', 'React'],
        education: [{ school: 'ESPRIT', degree: 'Engineering degree', startDate: inDays(-900), endDate: inDays(300) }],
        experience: [{ title: 'Summer intern', company: 'Atlas Software', startDate: inDays(-180), endDate: inDays(-120), description: 'Built internal dashboards.' }],
        project: [{ title: 'Club website', description: 'Event pages and sign-up form.', startDate: inDays(-400), endDate: inDays(-350) }],
    });
    await account('teacher', 'Tarek', 'Teacher', 'teacher', { title: 'Lecturer', gender: 'male', birthDate: born(1979) });
    const more = [['lina', 'Lina', 'Ben Salah', 'female', 2002], ['yasmine', 'Yasmine', 'Trabelsi', 'female', 2001], ['omar', 'Omar', 'Gharbi', 'male', 1998], ['nour', 'Nour', 'Haddad', 'female', 1995]];
    for (const [username, firstName, lastName, gender, year] of more) {
        await account(username, firstName, lastName, 'jobSeeker', { gender, birthDate: born(year), title: 'Student' });
    }

    const companyName = 'Northwind Labs';
    const job = (jobTitle, jobLocation, salary, skills, level) => ({
        jobCompanyId: company._id, jobCommpanyName: companyName, jobTitle, jobLocation, salary,
        jobAdress: 'Lac 2', jobfield: 'Computer Science', jobStartDate: inDays(40), jobApplicationDeadline: inDays(30),
        jobRequiredSkills: skills, jobRequiredEducation: 'Engineering degree', jobRequiredExperience: level,
        jobDescription: `${companyName} is looking for a ${jobTitle.toLowerCase()} to join a small product team.`,
    });
    const jobs = await Job.create([
        job('Backend Developer', 'Tunis', 2400, ['JavaScript'], 'Junior'),
        job('Frontend Developer', 'Ariana', 2200, ['React', 'TypeScript'], 'Junior'),
        job('Full Stack Developer', 'Sousse', 3100, ['Angular', 'TypeScript'], 'Experienced'),
        job('Web Designer', 'Sfax', 1900, ['HTML', 'CSS'], 'Junior'),
    ]);
    const internship = (interTitle, interType, skills) => ({
        interCompanyId: company._id, interCommpanyName: companyName, interTitle, interType,
        interLocation: 'Tunis', interfield: 'Computer Science', interStartDate: inDays(60),
        interApplicationDeadline: inDays(45), interRequiredSkills: skills, interRequiredEducation: 'Engineering degree 2nd year',
        interDescription: `${interTitle} with mentoring and code review.`,
    });
    const internships = await Internship.create([
        internship('Web development internship', 'Summer Internship', ['JavaScript', 'React']),
        internship('Final year project: hiring analytics', 'PFE Internship', ['Angular']),
    ]);
    company.job.push(...jobs);
    company.intership.push(...internships);

    const application = await Application.create({
        fullName: 'Sami Student', email: student.email, motivationLetter: 'I would like to learn from your backend team.',
        phoneNumber: '21600000001', resume: await sampleCv(), applicantUsername: student.username, companyName, jobTitle: jobs[0].jobTitle, jobId: jobs[0]._id, submitDate: inDays(-2),
    });
    jobs[0].jobApplications.push(application);
    student.applications.push(application);
    company.job[0].jobApplications.push(application);
    await Promise.all([jobs[0].save(), student.save(), company.save()]);

    const conversation = await Conversation.create({ members: [String(student._id), String(company._id)] });
    await Message.create([
        { ConversationId: String(conversation._id), sender: String(company._id), text: 'Thanks for applying. Are you free for a call this week?' },
        { ConversationId: String(conversation._id), sender: String(student._id), text: 'Yes, Thursday afternoon works.' },
    ]);
    await Notification.create([
        { recipientId: company._id, type: 'job_application', message: 'student has applied for the Backend Developer job offer', jobId: jobs[0]._id, applicantId: student._id },
        { recipientId: admin._id, type: 'New Compte', message: 'User Sami Student has created an account' },
    ]);
    await CRM.create({
        CompanyName: 'Hestia', Description: 'A place where students meet the companies that hire them.',
        Email: 'contact@hestia.local', Location: 'Tunis', PrivacyPolicy: 'Demo privacy policy.', TermsOfService: 'Demo terms of service.',
    });
    console.log(`Demo data ready. Sign in as admin, recruiter, student or teacher @hestia.local with ${PASSWORD}`);
}

seed()
    .catch((error) => {
        console.error(error.message);
        process.exitCode = 1;
    })
    .finally(() => mongoose.disconnect());
