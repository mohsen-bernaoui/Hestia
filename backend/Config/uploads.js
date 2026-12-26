const fs = require('fs/promises');
const path = require('path');

const UPLOAD_DIR = process.env.UPLOAD_DIR || path.join(__dirname, '..', 'uploads');
const PUBLIC_URL = process.env.PUBLIC_URL || `http://localhost:${process.env.PORT || 3001}`;

/** The file type is read from the first bytes, because the name and MIME type come from the browser. */
const TYPES = [
    { extension: 'png', magic: [0x89, 0x50, 0x4e, 0x47] },
    { extension: 'jpg', magic: [0xff, 0xd8, 0xff] },
    { extension: 'gif', magic: [0x47, 0x49, 0x46, 0x38] },
    { extension: 'webp', magic: [0x52, 0x49, 0x46, 0x46] },
    { extension: 'pdf', magic: [0x25, 0x50, 0x44, 0x46] },
];
const detect = (buffer) => TYPES.find((type) => type.magic.every((byte, index) => buffer[index] === byte))?.extension;

/** Reads back a PDF that was uploaded here. Any other address is refused, so the server fetches nothing on request. */
async function readUploadedPdf(url) {
    const prefix = `${PUBLIC_URL}/files/`;
    const name = typeof url === 'string' && url.startsWith(prefix) ? url.slice(prefix.length) : '';
    if (!/^[a-f0-9]{32}\.pdf$/.test(name)) {
        throw Object.assign(new Error('Upload your CV as a PDF first.'), { status: 400 });
    }
    return fs.readFile(path.join(UPLOAD_DIR, name));
}

module.exports = { UPLOAD_DIR, PUBLIC_URL, detect, readUploadedPdf };
