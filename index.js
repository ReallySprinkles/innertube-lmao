import express from 'express';
import cors from 'cors';

const app = express();
app.use(cors());

// Home page test
app.get('/', (req, res) => {
  res.send('TubeRepair Proxy is ALIVE and Working!');
});

// Proxy route
app.get('/proxy', async (req, res) => {
  const targetUrl = req.query.url;
  if (!targetUrl) return res.status(400).send('No URL provided');
  
  try {
    const response = await fetch(targetUrl);
    const data = await response.arrayBuffer();
    res.send(Buffer.from(data));
  } catch (err) {
    res.status(500).send("Proxy Error: " + err.message);
  }
});

export default app;
