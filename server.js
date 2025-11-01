/******************************************************
 * Request Header Parser Microservice (freeCodeCamp)
 ******************************************************/
'use strict';

const express = require('express');
const cors = require('cors');

const app = express();
app.use(cors({ optionsSuccessStatus: 200 }));

app.get('/', (req, res) => {
  res.type('text').send('Request Header Parser is running. Try /api/whoami');
});

// FCC-required endpoint
app.get('/api/whoami', (req, res) => {
  const ipaddress =
    (req.headers['x-forwarded-for'] && req.headers['x-forwarded-for'].split(',')[0].trim()) ||
    req.ip ||
    (req.connection && req.connection.remoteAddress) ||
    '';

  const language = req.headers['accept-language'] || '';
  const software = req.headers['user-agent'] || '';

  res.json({ ipaddress, language, software });
});

const port = process.env.PORT || 3000;
app.listen(port, () => {
  console.log('Your app is listening on port ' + port);
});
