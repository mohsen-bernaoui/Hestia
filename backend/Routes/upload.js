const crypto = require('crypto');
const fs = require('fs/promises');
const path = require('path');
const express = require('express');
const multer = require('multer');
const { UPLOAD_DIR, PUBLIC_URL, detect } = require('../Config/uploads');

const router = express.Router();
const receive = multer({ storage: multer.memoryStorage(), limits: { fileSize: 5 * 1024 * 1024, files: 1 } }).single('file');

router.post('/', (req, res, next) => receive(req, res, async (error) => {
    if (error) return res.status(400).json({ error: 'Send one file of at most 5 MB.' });
    const extension = req.file && detect(req.file.buffer);
    if (!extension) return res.status(400).json({ error: 'Only PNG, JPEG, GIF, WebP and PDF files are accepted.' });
    try {
        const name = `${crypto.randomBytes(16).toString('hex')}.${extension}`;
        await fs.mkdir(UPLOAD_DIR, { recursive: true });
        await fs.writeFile(path.join(UPLOAD_DIR, name), req.file.buffer);
        const url = `${PUBLIC_URL}/files/${name}`;
        return res.status(201).json({ url, secure_url: url });
    } catch (failure) {
        return next(failure);
    }
}));

module.exports = router;
