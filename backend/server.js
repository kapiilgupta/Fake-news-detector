const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');

const app = express();
const port = 5000;

app.use(cors()); // Enable CORS for all origins
app.use(bodyParser.json());

app.post('/api/analyze-news', (req, res) => {
  const { text } = req.body;

  if (!text || text.trim() === '') {
    return res.status(400).json({ status: 'error', message: 'Text is required' });
  }

  const lowerText = text.toLowerCase();
  const isFake = lowerText.includes('fake') || lowerText.includes('misleading');

  const result = isFake
    ? 'This claim is likely false or misleading.'
    : 'This claim appears to be true.';

  const url = isFake ? 'https://example.com/fake-news-report' : null;

  res.json({
    status: 'success',
    claim: text,
    result,
    url,
  });
});

app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});
