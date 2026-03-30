import express from 'express';
import { Innertube } from 'youtubei.js';

const app = express();
app.get('/', (req, res) => res.send('Android v6.0.12 API is ONLINE!'));


// Helper to generate the Legacy XML YouTube v2 expects
const toLegacyXml = (videos) => {
  let xml = `<?xml version='1.0' encoding='UTF-8'?><feed xmlns='http://www.w3.org' xmlns:media='http://search.yahoo.com' xmlns:yt='http://gdata.youtube.com' xmlns:gd='http://schemas.google.com'>`;
  videos.forEach(v => {
    xml += `
    <entry>
      <id>tag:youtube.com,2008:video:${v.id}</id>
      <title>${v.title?.text || v.title || 'Video'}</title>
      <link rel='alternate' type='text/html' href='https://www.youtube.com{v.id}'/>
      <media:group>
        <media:thumbnail url='${v.thumbnails[0].url}' height='360' width='480'/>
        <yt:videoid>${v.id}</yt:videoid>
      </media:group>
    </entry>`;
  });
  xml += `</feed>`;
  return xml;
};

// 1. Android Home Feed (Most Popular)
app.get('/feeds/api/standardfeeds/most_popular', async (req, res) => {
  try {
    const yt = await Innertube.create();
    const home = await yt.getHomeFeed();
    res.set('Content-Type', 'text/xml');
    res.send(toLegacyXml(home.videos));
  } catch (e) { res.status(500).send(e.message); }
});

// 2. Android Search Feed
app.get('/feeds/api/videos', async (req, res) => {
  try {
    const query = req.query.q || 'trending';
    const yt = await Innertube.create();
    const results = await yt.search(query);
    res.set('Content-Type', 'text/xml');
    res.send(toLegacyXml(results.videos));
  } catch (e) { res.status(500).send(e.message); }
});

// 3. Keep your proxy for images/streaming
app.get('/proxy', async (req, res) => {
  const response = await fetch(req.query.url);
  const data = await response.arrayBuffer();
  res.send(Buffer.from(data));
});

export default app;
