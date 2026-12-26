// Records embed other people's applications. This removes them from every response, whichever route built it.
const OFFERS = { jobApplications: 'jobCompanyId', internshipApplications: 'interCompanyId' };

function redact(value, viewer) {
    if (Array.isArray(value)) return value.map((item) => redact(item, viewer));
    if (!value || typeof value !== 'object') return value;
    const out = Object.fromEntries(Object.entries(value).map(([key, inner]) => [key, redact(inner, viewer)]));

    // Only the company that posted an offer sees who applied. Others get the count and each status.
    for (const [list, owner] of Object.entries(OFFERS)) {
        if (Array.isArray(out[list]) && String(out[owner]) !== viewer.id) {
            out[list] = out[list].map((application) => (application?.applicantUsername === viewer.username
                ? application
                : { _id: application?._id ?? application, status: application?.status }));
        }
    }
    if (out.username && out.role && String(out._id) !== viewer.id) {
        delete out.applications;
        delete out.recoveryEmail;
        delete out.githubId;
    }
    return out;
}

/** Sign-in routes return the caller's own record and have no viewer yet, so they pass through. */
function redactResponses(req, res, next) {
    const json = res.json.bind(res);
    res.json = (body) => {
        const viewer = req.auth;
        if (!viewer || viewer.role === 'admin' || body === undefined) return json(body);
        return json(redact(JSON.parse(JSON.stringify(body)), viewer));
    };
    next();
}

module.exports = { redactResponses, redact };
