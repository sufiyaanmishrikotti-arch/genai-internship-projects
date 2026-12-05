function hideDistractions() {
    // Hide Shorts sections
    document.querySelectorAll(
        "ytd-reel-shelf-renderer, ytd-rich-shelf-renderer[is-shorts]"
    ).forEach(el => el.style.display = "none");

    // Hide Shorts from left menu
    document.querySelectorAll('a[href="/shorts"]').forEach(link => {
        const item = link.closest("ytd-guide-entry-renderer");
        if (item) item.style.display = "none";
    });

    // Hide YouTube home recommendations
    document.querySelectorAll("ytd-rich-grid-renderer").forEach(el => {
        el.style.display = "none";
    });

    // Hide comments and suggested videos on watch pages
    // Hide Shorts from YouTube sidebar
document.querySelectorAll(
    'a[href*="/shorts"]'
).forEach(link => {
    const item = link.closest(
        "ytd-guide-entry-renderer, ytd-mini-guide-entry-renderer"
    );

    if (item) {
        item.style.setProperty("display", "none", "important");
    }
});
    document.querySelectorAll(
        "ytd-comments, #related"
    ).forEach(el => el.style.display = "none");
}

hideDistractions();

const observer = new MutationObserver(hideDistractions);

observer.observe(document.body, {
    childList: true,
    subtree: true
});