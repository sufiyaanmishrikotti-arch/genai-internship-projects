chrome.runtime.onInstalled.addListener(() => {
  chrome.alarms.create("deadlineCheck", {
    periodInMinutes: 60
  });
});

chrome.alarms.onAlarm.addListener(async (alarm) => {
  if (alarm.name !== "deadlineCheck") return;

  const data = await chrome.storage.local.get([
    "jobs",
    "remindedJobs"
  ]);

  const jobs = data.jobs || [];
  const remindedJobs = data.remindedJobs || [];

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const tomorrow = new Date(today);
  tomorrow.setDate(tomorrow.getDate() + 1);

  const tomorrowText = [
    tomorrow.getFullYear(),
    String(tomorrow.getMonth() + 1).padStart(2, "0"),
    String(tomorrow.getDate()).padStart(2, "0")
  ].join("-");

  for (const job of jobs) {
    if (
      job.deadline === tomorrowText &&
      !remindedJobs.includes(job.id)
    ) {
      chrome.notifications.create("job-" + job.id, {
        type: "basic",
        iconUrl: "icon.png",
        title: "Job Application Reminder",
        message: `${job.role} at ${job.company} has a deadline tomorrow!`,
        priority: 2
      });

      remindedJobs.push(job.id);
    }
  }

  await chrome.storage.local.set({ remindedJobs });
});