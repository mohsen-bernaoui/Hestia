const fs = require('fs/promises');
const path = require('path');
const ExcelJS = require('exceljs');
const PDFDocument = require('pdfkit');
const skillCatalogue = require('../skill/skills.json');

// Scraped results go to DATA_DIR. Until someone scrapes, the analytics read a made-up sample.
const DATA_DIR = process.env.DATA_DIR || path.join(__dirname, '..', 'Data');
const SEARCH_URL = 'https://www.linkedin.com/jobs/search?trk=guest_homepage-basic_guest_nav_menu_jobs&position=1&pageNum=0';
const FIELDS = ['jobTitle', 'company', 'location', 'salary', 'postedDate', 'link', 'img',
    'seniorityLevel', 'employmentType', 'jobFunction', 'industries', 'skills'];

async function readJson(file, fallback) {
    try {
        return JSON.parse(await fs.readFile(file, 'utf8'));
    } catch (error) {
        if (error.code === 'ENOENT') return fallback();
        throw error;
    }
}
const market = () => readJson(path.join(DATA_DIR, 'job_descriptions.json'),
    () => readJson(path.join(__dirname, '..', 'sample', 'job-market.json'), () => []));

const save = async (name, data) => {
    await fs.mkdir(DATA_DIR, { recursive: true });
    await fs.writeFile(path.join(DATA_DIR, name), JSON.stringify(data, null, 2));
};

/** Opens a browser for one job. Scraping is opt-in: it needs a local Chromium and LinkedIn may refuse it. */
async function withBrowser(job) {
    if (process.env.SCRAPER_ENABLED !== 'true') {
        throw Object.assign(new Error('Live scraping is switched off on this server.'), { status: 501, expose: true });
    }
    const puppeteer = require('puppeteer-extra');
    puppeteer.use(require('puppeteer-extra-plugin-stealth')());
    const browser = await puppeteer.launch({ headless: true, executablePath: require('puppeteer').executablePath() });
    try {
        return await job(await browser.newPage());
    } finally {
        await browser.close();
    }
}

const scrapLinkedin = async (req, res, next) => {
    const location = req.params.location.slice(0, 80);
    const keywords = req.params.keywords.slice(0, 80);
    try {
        const jobs = await withBrowser(async (page) => {
            await page.goto(SEARCH_URL, { waitUntil: 'networkidle2' });
            await page.waitForSelector('#job-search-bar-location', { timeout: 10000 });
            await page.$eval('#job-search-bar-location', (input) => { input.value = ''; });
            await page.type('#job-search-bar-location', location);
            await page.type('#job-search-bar-keywords', keywords);
            await Promise.all([page.waitForNavigation({ waitUntil: 'domcontentloaded' }), page.keyboard.press('Enter')]);
            return page.$$eval('.jobs-search__results-list li', (cards) => cards.map((card) => {
                const text = (selector) => card.querySelector(selector)?.innerText || '';
                return {
                    jobTitle: text('.base-search-card__title'),
                    company: text('.hidden-nested-link'),
                    location: text('.job-search-card__location'),
                    salary: text('.job-search-card__salary-info'),
                    postedDate: card.querySelector('.job-search-card__listdate')?.dateTime || '',
                    link: card.querySelector('.base-card__full-link')?.href || '',
                };
            }));
        });
        await save('jobs.json', jobs);
        return res.send(`Found ${jobs.length} jobs for ${keywords} in ${location}.`);
    } catch (error) {
        return next(error);
    }
};

const skillsIn = (description) => Object.values(skillCatalogue).flat()
    .filter((skill) => description.toLowerCase().includes(skill.toLowerCase()));

const extractSkillsFromJobs = async (req, res, next) => {
    try {
        const jobs = await readJson(path.join(DATA_DIR, 'jobs.json'), () => []);
        const detailed = await withBrowser(async (page) => {
            const results = [];
            for (const job of jobs.filter((entry) => entry.link)) {
                try {
                    await page.goto(job.link, { waitUntil: 'domcontentloaded' });
                    const detail = await page.evaluate(() => {
                        const text = (selector) => document.querySelector(selector)?.innerText || '';
                        const criterion = (n) => text(`.description__job-criteria-item:nth-child(${n}) .description__job-criteria-text`);
                        return {
                            description: text('.show-more-less-html__markup'),
                            seniorityLevel: criterion(1),
                            employmentType: criterion(2),
                            jobFunction: criterion(3),
                            industries: criterion(4),
                        };
                    });
                    const { description, ...criteria } = detail;
                    results.push({ ...job, ...criteria, img: '', skills: skillsIn(description) });
                } catch (error) {
                    console.error(`Skipped one job: ${error.message}`);
                }
            }
            return results;
        });
        await save('job_descriptions.json', detailed);
        return res.send(`Saved details for ${detailed.length} jobs.`);
    } catch (error) {
        return next(error);
    }
};

/** The ten most frequent values, as [value, count] pairs. */
function top(values) {
    const counts = new Map();
    for (const value of values) {
        if (value) counts.set(value, (counts.get(value) ?? 0) + 1);
    }
    return [...counts].sort((a, b) => b[1] - a[1]).slice(0, 10);
}
const ranking = (pick) => async (req, res, next) => {
    try {
        return res.json(top((await market()).flatMap(pick)));
    } catch (error) {
        return next(error);
    }
};

const cell = (job, field) => (field === 'skills' ? (job.skills ?? []).join(', ') : job[field] ?? '');

const exportPDF = async (req, res, next) => {
    try {
        const jobs = await market();
        const doc = new PDFDocument();
        res.attachment('Jobs.pdf');
        doc.pipe(res);
        doc.fontSize(20).text('Job market', { align: 'center' });
        for (const job of jobs) {
            doc.moveDown().fontSize(14).text(job.jobTitle, { underline: true });
            doc.fontSize(11).text(`${job.company}, ${job.location}`).text(`Skills: ${cell(job, 'skills')}`);
        }
        doc.end();
    } catch (error) {
        next(error);
    }
};

const exportExcel = async (req, res, next) => {
    try {
        const workbook = new ExcelJS.Workbook();
        const sheet = workbook.addWorksheet('Jobs');
        sheet.addRow(FIELDS);
        // Stored as text cells, so a scraped title starting with "=" is never run as a formula.
        for (const job of await market()) sheet.addRow(FIELDS.map((field) => String(cell(job, field))));
        res.attachment('Jobs.xlsx');
        await workbook.xlsx.write(res);
        res.end();
    } catch (error) {
        next(error);
    }
};

module.exports = {
    scrapLinkedin,
    extractSkillsFromJobs,
    topSkills: ranking((job) => job.skills ?? []),
    topLocations: ranking((job) => [job.location]),
    topCompanies: ranking((job) => [job.company]),
    topEmploymentType: ranking((job) => [job.employmentType]),
    topSeniorityLevel: ranking((job) => [job.seniorityLevel]),
    exportPDF,
    exportExcel,
    top,
};
