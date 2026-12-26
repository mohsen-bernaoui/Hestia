# Hestia

[![CI](https://github.com/mohsen-bernaoui/Hestia/actions/workflows/ci.yml/badge.svg)](https://github.com/mohsen-bernaoui/Hestia/actions/workflows/ci.yml)

A career platform that connects students with the companies that hire them: job and internship offers, applications with a CV, interview scheduling, live chat, notifications and an administration area. In the app it appears as **Esprit Career**.

It was our first group project at university (ESPRIT, 2024), built by five students.

![Offers page](docs/screenshots/offers.png)

## Run it

You need Docker.

```bash
docker compose up --build
```

Then open **http://localhost:5173**. The database starts with made-up demo data.

| Account | Sees |
|---|---|
| `student@hestia.local` | offers, applications, calendar, chat |
| `recruiter@hestia.local` | posting offers, applicants, interview dates |
| `admin@hestia.local` | users, offers, applications, statistics |
| `teacher@hestia.local` | a second non-company account |

The password for all of them is `Demo-pass-2026`. It exists only in the local demo database.

Emails the app sends (password reset, application updates) are caught locally and shown at **http://localhost:8025**.

## What it does

- **Offers.** Companies publish jobs and internships. Students search and filter them and see recommendations.
- **Applications.** Students apply with a motivation letter and a PDF CV. The company accepts or rejects and proposes interview dates, which appear in a calendar.
- **Chat and notifications.** Delivered live over Socket.IO.
- **Profiles.** Education, experience, projects and skills, with a public or private setting.
- **Administration.** User management, account bans and timed deactivations, statistics, and Excel and PDF exports.
- **Account security.** Password reset by email, recovery address and security questions.

| | |
|---|---|
| ![Applicants and their CVs](docs/screenshots/applicants.png) | ![Chat](docs/screenshots/chat.png) |
| ![Admin dashboard](docs/screenshots/admin-dashboard.png) | ![Recommended offers](docs/screenshots/feed.png) |
| ![Job market analytics](docs/screenshots/market.png) | ![User administration](docs/screenshots/admin-users.png) |

## Built with

| Part | Technology |
|---|---|
| Web | React 18, TypeScript, Redux Toolkit, Tailwind CSS, Vite |
| API | Node.js 22, Express, Mongoose, Passport, JWT, Socket.IO |
| Data | MongoDB 7 |
| Running it | Docker Compose, nginx, Mailpit, GitHub Actions |

The interface started from the free [TailAdmin React](https://github.com/TailAdmin/free-react-tailwind-admin-dashboard) template (MIT, see `frontend/LICENSE.md`).

## Optional features

These need a key from the provider. Copy `.env.example` to `.env` and fill in what you want; without a key the feature stays hidden or says it is not configured.

- Career assistant and CV-to-profile analysis (Groq)
- Sign in with Google or GitHub
- Public holidays in the calendar, news and weather cards

The LinkedIn job-market scraper is off by default. It needs a local Chromium (`SCRAPER_ENABLED=true`, outside Docker), and LinkedIn can refuse it. The analytics pages read a made-up sample until something has been scraped.

## 2026 revision

The first version worked in a demo but was not safe to put online. It was revised before publishing:

- Every API route is now checked against one access table (`backend/Middlewares/access.js`). Anything not listed is refused.
- Identity comes from a signed token. Google sign-in is verified with Google on the server.
- Password reset needs a signed link that expires and works once.
- Password hashes and other people's applications are removed from responses.
- Uploads are stored by the app and checked by file content and size.
- Sign-in, registration and reset are rate limited.
- Secrets, personal photos and CVs were removed from the repository and its history.
- API tests, a Docker setup, demo data and continuous integration were added.

## Tests

```bash
cd backend
npm ci
npm test
```

The 18 tests cover sign-in and recovery, who may read or change what, uploads and job applications, against a real MongoDB that the test run downloads on first use.

## Running without Docker

Start a MongoDB, then:

```bash
cd backend && npm ci
ACCESS_TOKEN_SECRET=dev-access REFRESH_TOKEN_SECRET=dev-refresh npm run seed
ACCESS_TOKEN_SECRET=dev-access REFRESH_TOKEN_SECRET=dev-refresh npm start

cd ../frontend && npm ci --legacy-peer-deps && npm run dev
```

## Team

| | Role |
|---|---|
| [Mohsen Bernaoui](https://github.com/mohsen-bernaoui) | Team leader |
| [Baha Eddine Dridi](https://github.com/BahaEddinDridi) | Scrum master |
| [Sarra Touhami](https://github.com/sarraTouhami) | Product owner |
| [Farah Zekri](https://github.com/farahzekri) | Full-stack developer |
| [Oumaima Fersi](https://github.com/omaymaf) | Full-stack developer |

My own parts, as the history shows them: account security (password reset by email, recovery address, security questions, password change), profile editing, the CV-to-profile analysis, the final integration and deployment, and the 2026 revision.

## Known limits

- The interface is mostly English with some French strings.
- Screens were built for desktop and have not been tested on phones.
- The dependencies of the web app are from 2024 and have not been upgraded.
