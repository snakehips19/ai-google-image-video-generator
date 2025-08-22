const express = require('express');
const multer = require('multer');
const cors = require('cors');
const app = express();
const upload = multer();

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.post('/api/generate', upload.any(), (req, res) => {
    const { apiKey, prompt, aspectRatio, outputCount, genType } = req.body;
    console.log("Received request:", { apiKey, prompt, genType });

    // Dummy response for test
    if (genType === 'image') {
        return res.json({
            type: 'image',
            results: [
                { url: 'https://via.placeholder.com/300x200.png?text=Image+1' },
                { url: 'https://via.placeholder.com/300x200.png?text=Image+2' }
            ]
        });
    } else {
        return res.json({
            type: 'video',
            url: 'https://samplelib.com/lib/preview/mp4/sample-5s.mp4'
        });
    }
});

module.exports = app;