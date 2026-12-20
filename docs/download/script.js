const REPO = "hkplayer256/pat-an-uma";

async function loadLatest64BitAPK() {
    const button = document.getElementById("download-apk-64bit");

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
            .find(asset => asset.name.toLowerCase().endsWith("arm64-v8a.apk"));

        if (!apk) {
            throw new Error("No APK found in releases.");
        }

        button.href = apk.browser_download_url;
        button.textContent = "Download APK - 64 Bit";

    } catch (error) {
        console.error(error);
        button.textContent = "Download unavailable";
    }
}

async function loadLatest32BitAPK() {
    const button = document.getElementById("download-apk-32bit");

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
            .find(asset => asset.name.toLowerCase().endsWith("armeabi-v7a.apk"));

        if (!apk) {
            throw new Error("No APK found in releases.");
        }

        button.href = apk.browser_download_url;
        button.textContent = "Download APK - 32 Bit";

    } catch (error) {
        console.error(error);
        button.textContent = "Download unavailable";
    }
}

loadLatest64BitAPK();
loadLatest32BitAPK();
