// Class Focus remote automation.
// Data-only companion to meet.json. Never patches media APIs, never collects
// anything, never talks to the network.
(function () {
  "use strict";

  function findByLabel(label) {
    if (!label) return null;
    var nodes = document.querySelectorAll("[aria-label]");
    for (var i = 0; i < nodes.length; i++) {
      if (nodes[i].getAttribute("aria-label") === label) return nodes[i];
    }
    return null;
  }

  // Returns which required controls are present, so the host can report
  // breakage instead of clicking blindly.
  window.__cfHealth = function (rules) {
    var meet = (rules && rules.meet) || {};
    var result = {};
    ["reactionButton", "chatInput", "leaveButton"].forEach(function (key) {
      result[key] = !!findByLabel(meet[key]);
    });
    return result;
  };

  window.__cfClick = function (label) {
    var el = findByLabel(label);
    if (!el) return false;
    el.click();
    return true;
  };
})();
