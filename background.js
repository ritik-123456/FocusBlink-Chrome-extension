// Runs once when the extension is installed or reloaded
chrome.runtime.onInstalled.addListener(() => {
  // Set an alarm every 20 minutes (1200 seconds)
  chrome.alarms.create("blinkReminder", { periodInMinutes: 20 });
});

// When the alarm triggers
chrome.alarms.onAlarm.addListener((alarm) => {
  if (alarm.name === "blinkReminder") {
    chrome.notifications.create({
      type: "basic",
      iconUrl: "icon.png",
      title: "👀 Blink Reminder",
      message: "Time to blink and relax your eyes for a few seconds!",
      priority: 2
    });
  }
});