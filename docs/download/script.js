const REPO = "hkplayer256/pat-an-uma";

async function loadLatestAPK() {
    const button = document.getElementById("download-apk");

    try {
        const response = await fetch(
            `https://api.github.com/repos/${REPO}/releases`
        );

        if (!response.ok) {
            throw new Error(`GitHub API error: ${response.status}`);
        }

        const releases = await response.json();

        const apk = releases
            .flatMap(release => release.assets)
            .find(asset => asset.name.toLowerCase().endsWith(".apk"));

        if (!apk) {
            throw new Error("No APK found in releases.");
        }

        button.href = apk.browser_download_url;
        button.textContent = "Download APK";

    } catch (error) {
        console.error(error);
        button.textContent = "Download unavailable";
    }
}

loadLatestAPK();
