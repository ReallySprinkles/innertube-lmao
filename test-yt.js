import { Innertube } from 'youtubei.js';

async function start() {
  try {
    const yt = await Innertube.create({
      fetch: async (input, init) => {
        const url = typeof input === 'string' ? input : input.url;
        const proxyUrl = "https://innertube-lmao.vercel.app" + encodeURIComponent(url);
        return fetch(proxyUrl, init);
      }
    });

    console.log("✅ Proxy Connected!");
    const video = await yt.getInfo('dQw4w9WgXcQ');
    console.log("📺 Title:", video.basic_info.title);
    console.log("🚀 IT WORKS!");
  } catch (err) {
    console.log("❌ Error:", err.message);
  }
}

start();
