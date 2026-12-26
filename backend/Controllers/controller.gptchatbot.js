const User = require('../Models/user');
const { complete } = require('../Config/groq');

// Each person has their own conversation, so nobody's questions reach anyone else's answers.
const histories = new Map();
const KEEP = 10;

const list = (title, items, line) => `${title}:\n${items?.length ? items.map(line).join('\n') : 'none recorded'}`;

const describe = (user) => [
    `You are Mr. Green, a friendly career assistant. You are talking to ${user.firstName}.`,
    list('Experience', user.experience, (e) => `- ${e.title} at ${e.company}: ${e.description ?? ''}`),
    list('Education', user.education, (e) => `- ${e.degree} at ${e.school}`),
    list('Projects', user.project, (p) => `- ${p.title}: ${p.description ?? ''}`),
    list('Skills', user.skills, (s) => `- ${s}`),
].join('\n\n');

const main = async (req, res, next) => {
    const { userID } = req.params;
    const message = String(req.body.message ?? '').trim().slice(0, 2000);
    if (!message) return res.status(400).json({ error: 'Type a message first.' });
    if (message.toLowerCase() === 'exit') {
        histories.delete(userID);
        return res.json({ response: 'Chat history cleared. Goodbye!' });
    }
    try {
        const user = await User.findById(userID);
        if (!user) return res.status(404).json({ error: 'User not found' });
        const history = histories.get(userID) ?? [];
        const question = { role: 'user', content: message };
        const response = await complete([{ role: 'system', content: describe(user) }, ...history, question]);
        histories.set(userID, [...history, question, { role: 'assistant', content: response }].slice(-KEEP));
        return res.json({ response });
    } catch (error) {
        return next(error);
    }
};

module.exports = { main };
