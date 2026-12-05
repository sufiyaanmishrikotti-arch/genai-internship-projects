const videoInput = document.getElementById("videoInput");
const addVideo = document.getElementById("addVideo");
const videoList = document.getElementById("videoList");

let seconds = 0;
let timerInterval = null;

// Load saved videos
chrome.storage.local.get(["videos"], function (result) {
    const videos = result.videos || [];
    videos.forEach(addVideoToScreen);
});

// Add a video
addVideo.addEventListener("click", function () {
    const link = videoInput.value.trim();

    if (!link.includes("youtube.com") && !link.includes("youtu.be")) {
        alert("Please enter a valid YouTube link.");
        return;
    }

    chrome.storage.local.get(["videos"], function (result) {
        const videos = result.videos || [];
        videos.push(link);

        chrome.storage.local.set({ videos: videos }, function () {
            addVideoToScreen(link);
            videoInput.value = "";
        });
    });
});

// Display video
function addVideoToScreen(link) {
    const item = document.createElement("li");
    item.textContent = link;
    videoList.appendChild(item);
}

// Focus timer
document.getElementById("startTimer").addEventListener("click", function () {
    if (timerInterval !== null) return;

    timerInterval = setInterval(function () {
        seconds++;

        const minutes = Math.floor(seconds / 60);
        const remainingSeconds = seconds % 60;

        document.getElementById("timer").textContent =
            String(minutes).padStart(2, "0") + ":" +
            String(remainingSeconds).padStart(2, "0");
    }, 1000);
});

// Stop timer
document.getElementById("stopTimer").addEventListener("click", function () {
    clearInterval(timerInterval);
    timerInterval = null;
});