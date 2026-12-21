
const REPO = "hkplayer256/pat-an-uma";

async function loadDownloads() {
    const label = document.getElementById("download-label");

    const buttons = {
        "arm64-v8a": document.getElementById("download-apk-64bit"),
        "armeabi-v7a": document.getElementById("download-apk-32bit")
    };

    try {
        const res = await fetch(
            `https://api.github.com/repos/${REPO}/releases/latest`
        );

        if (!res.ok) throw new Error(`HTTP ${res.status}`);

        const release = await res.json();

        const buildName = release.tag_name
            .replace(/-/g, " ")
            .replace(/\b\w/g, c => c.toUpperCase());

        label.textContent = `Download ${buildName}`;

        for (const [abi, button] of Object.entries(buttons)) {
            const apk = release.assets.find(asset =>
                asset.name.toLowerCase().includes(abi)
                && asset.name.toLowerCase().endsWith(".apk")
            );

            if (!apk) throw new Error(`Missing ${abi} APK`);

            button.href = apk.browser_download_url;
            button.textContent = abi === "arm64-v8a"
                ? "Download APK - 64 Bit"
                : "Download APK - 32 Bit";
        }

    } catch (error) {
        console.error("Download loading failed:", error);

        label.textContent = "Download unavailable";

        Object.values(buttons).forEach(button => {
            button.textContent = "Download unavailable";
            button.removeAttribute("href");
        });
    }
}

loadDownloads();
