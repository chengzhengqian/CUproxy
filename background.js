const EZPROXY_PREFIX = "https://ezproxy.cul.columbia.edu/login?url=";

chrome.commands.onCommand.addListener(async command => {
  if (command !== "open-through-ezproxy") return;

  const [activeTab] = await chrome.tabs.query({
    active: true,
    currentWindow: true
  });

  if (!activeTab || !activeTab.url) return;

  // Reopen the tab through Columbia's EZProxy gateway.
  chrome.tabs.update(activeTab.id, {
    url: `${EZPROXY_PREFIX}${activeTab.url}`
  });
});
