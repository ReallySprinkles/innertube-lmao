import { Innertube } from 'youtubei.js';

async function start() {
  try {
    const yt = await Innertube.create({
      fetch: async (input, init) => {
        // Safe URL detection
        const url = typeof input === 'string' ? input : input.url;
        
        // Your working Vercel proxy
        const finalUrl = "https://innertube-lmao.vercel.app" + encodeURIComponent(url);
        
        return fetch(finalUrl, init);
      }
    });

    console.log("✅ Proxy Connected! Fetching Rick Astley...");
    const video = await yt.getInfo('dQw4w9WgXcQ');
    
    console.log("-----------------------------------");
    console.log("📺 Title:", video.basic_info.title);
    console.log("🚀 IT WORKS!");
    console.log("-----------------------------------");

  } catch (err) {
    console.log("❌ Error:", err.message);
  }
}

start();
