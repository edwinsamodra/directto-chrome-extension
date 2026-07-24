// Rule ID for dynamic rule
const RULE_ID = 1;

// Update dynamic rules on install or startup
function applyDeclarativeNetRequestRules() {
  chrome.declarativeNetRequest.updateDynamicRules({
    removeRuleIds: [RULE_ID],
    addRules: [
      {
        id: RULE_ID,
        priority: 1,
        action: {
          type: "modifyHeaders",
          responseHeaders: [
            { header: "x-frame-options", operation: "remove" },
            { header: "content-security-policy", operation: "remove" }
          ]
        },
        condition: {
          resourceTypes: ["sub_frame"]
        }
      }
    ]
  });
}

chrome.runtime.onInstalled.addListener(() => {
  applyDeclarativeNetRequestRules();
});

chrome.runtime.onStartup.addListener(() => {
  applyDeclarativeNetRequestRules();
});
