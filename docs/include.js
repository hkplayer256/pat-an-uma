const BASE = "/pat-an-uma/"

async function loadHeader() {
    const response = await fetch(BASE + "header.html");

    if (!response.ok) {
        throw new Error("Failed to load header");
    }

    document.getElementById("site-header").innerHTML =
        await response.text();
}

loadHeader().catch(console.error);

async function loadFooter() {
    const response = await fetch(BASE + "footer.html");

    if (!response.ok) {
        throw new Error("Failed to load footer");
    }

    document.getElementById("site-footer").innerHTML =
        await response.text();
}

loadFooter().catch(console.error);
