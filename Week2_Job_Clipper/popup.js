document.getElementById("openBoard").addEventListener("click", () => {
  chrome.tabs.create({
    url: chrome.runtime.getURL("board.html")
  });
});
document.getElementById("clipJob").addEventListener("click", async () => {
  const [tab] = await chrome.tabs.query({
    active: true,
    currentWindow: true
  });

  chrome.tabs.sendMessage(
    tab.id,
    { action: "detectJob" },
    async (job) => {
      if (chrome.runtime.lastError || !job) {
        alert("Could not detect job details. Please enter them manually.");
        return;
      }

      const data = await chrome.storage.local.get("jobs");
      const jobs = data.jobs || [];

      jobs.push({
        id: Date.now().toString(),
        role: job.role,
        company: job.company,
        link: job.link,
        deadline: "",
        status: "Saved"
      });

      await chrome.storage.local.set({ jobs });
      alert("Job clipped successfully!");
    }
  );
});