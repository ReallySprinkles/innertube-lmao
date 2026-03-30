const express = require('express');
const cors = require('cors');
const app = express();

app.use(cors());

// Home page just to see if it's alive
app.get('/', (req, res) => res.send('TubeRepair Proxy is ALIVE!'));

app.get('/proxy', async (req, res) => {
  const targetUrl = req.query.url;
  if (!targetUrl) return res.status(400).send('No URL provided');
  
  try {
    // Vercel has fetch built-in, no need to 'require' it
    const response = await fetch(targetUrl);
    const data = await response.arrayBuffer();
    
    // Set headers so the browser doesn't block it
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.send(Buffer.from(data));
  } catch (err) {
    res.status(500).send("Proxy Error: " + err.message);
  }
});

module.exports = app;
