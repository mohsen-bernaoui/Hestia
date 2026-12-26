const Groq = require('groq-sdk');

const MODEL = process.env.GROQ_MODEL || 'llama-3.3-70b-versatile';
let client = null;

/** One chat completion. Without an API key the assistant features answer 501 and the rest of the app works. */
async function complete(messages, options = {}) {
    if (!process.env.GROQ_API_KEY) {
        throw Object.assign(new Error('The assistant is not configured on this server.'), { status: 501, expose: true });
    }
    client ||= new Groq();
    const result = await client.chat.completions.create({
        messages, model: MODEL, temperature: 0.5, max_tokens: 1024, ...options,
    });
    return result.choices[0]?.message?.content || '';
}

module.exports = { complete };
