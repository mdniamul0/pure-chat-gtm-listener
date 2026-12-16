/* Pure Chat listener by MD Niamul - mdniamul.com */
(function () {
  if (window.__mdnPureChatListener) return; // tag fired twice: keep one copy
  window.__mdnPureChatListener = true;

  var EVENT = 'purechat_chat';
  var KEY = 'mdn_purechat_chat_on';
  var last = {};

  function push(action, args) {
    var now = new Date().getTime();
    if (last[action] && now - last[action] < 1000) return; // same action twice in a row
    last[action] = now;
    args = (args && typeof args === 'object') ? args : {};
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({
      event: EVENT,
      chat_action: action,
      chatbox_id: args.chatboxId ? String(args.chatboxId) : '',
      page_path: location.pathname
    });
  }

  function on(name, fn) {
    try { window.purechatApi.on(name, function (a) { try { fn(a); } catch (e) {} }); } catch (e) {}
  }

  function bind() {
    on('chat:start', function (a) {
      // Pure Chat fires chat:start again on every page during an open chat
      try { if (sessionStorage.getItem(KEY)) return; sessionStorage.setItem(KEY, '1'); } catch (e) {}
      push('chat_started', a);
    });
    on('chat:end', function (a) { try { sessionStorage.removeItem(KEY); } catch (e) {} push('chat_ended', a); });
    on('chat:rate', function (a) { push('chat_rated', a); });
    on('chatbox:expand', function (a) { push('chat_opened', a); });
    on('chatbox:collapse', function (a) { push('chat_closed', a); });
    on('chatbox:poppedOut', function (a) { push('chat_popped_out', a); });
    on('chatbox:restart', function (a) { push('chat_restarted', a); });
    on('email:send', function (a) { push('offline_email_sent', a); });
  }

  // Wait for Pure Chat's install code (window.purechatApi). Never create
  // it here: Pure Chat's snippet sets window.purechatApi = {...} and
  // would wipe anything queued before it.
  (function wait(tries) {
    if (window.purechatApi && typeof window.purechatApi.on === 'function') return bind();
    if (tries < 240) setTimeout(function () { wait(tries + 1); }, 250); // up to 60 seconds
  })(0);
})();
