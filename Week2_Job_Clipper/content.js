function detectJobDetails() {
  const title =
    document.querySelector("h1")?.innerText ||
    document.title;

  const company =
    document.querySelector('[class*="company"]')?.innerText ||
    document.querySelector('[class*="employer"]')?.innerText ||
    "";

  return {
    role: title.trim(),
    company: company.trim(),
    link: window.location.href
  };
}

chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
  if (message.action === "detectJob") {
    sendResponse(detectJobDetails());
  }
});