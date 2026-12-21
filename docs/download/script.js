
const REPO = "hkplayer256/pat-an-uma";

async function loadDownloads() {
  const label = document.getElementById("download-label");
  const buttons = {
    "arm64-v8a": document.getElementById("download-apk-64bit"),
    "armeabi-v7a": document.getElementById("download-apk-32bit")
  };

  try {
    const res = await fetch(`https://api.github.com/repos/${REPO}/releases`);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);

    const releases = await res.json();
    
    //const latest = releases[0];

    //label.textContent = `Download ${latest.tag_name
    //.replace(/-/g, " ")
    //.replace(/\b\w/g, c => c.toUpperCase())}`;

    const assets = releases.flatMap(r => r.assets);

    for (const [abi, button] of Object.entries(buttons)) {
      const apk = assets.find(a => a.name.toLowerCase().includes(abi));

      if (!apk) throw new Error(`Missing ${abi} APK`);

      button.href = apk.browser_download_url;
      button.textContent = abi === "arm64-v8a"
        ? "Download APK - 64 Bit"
        : "Download APK - 32 Bit";
    }
  } catch (error) {
    console.error(error);

    label.textContent = "Download unavailable";

    Object.values(buttons).forEach(button => {
      button.textContent = "Download unavailable";
    });
  }
}

loadDownloads();
