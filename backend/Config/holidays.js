const axios = require('axios');

/** Public holidays for the calendars. Without a Calendarific key the calendars simply show none. */
async function holidays(year = new Date().getFullYear()) {
    const key = process.env.CALENDARIFIC_API_KEY;
    if (!key) return [];
    try {
        const response = await axios.get('https://calendarific.com/api/v2/holidays', {
            params: { api_key: key, country: process.env.HOLIDAY_COUNTRY || 'TN', year },
            timeout: 5000,
        });
        return response.data.response.holidays;
    } catch (error) {
        console.error('Could not load holidays:', error.message);
        return [];
    }
}

module.exports = holidays;
