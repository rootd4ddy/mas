(function () {
  var P = (window.__ffProof = { started: Date.now(), events: [] });
  function log(type, data) {
    try { P.events.push({ t: Date.now() - P.started, type: type, data: data }); } catch (e) {}
  }
  function summarize(x) {
    try {
      if (typeof x === 'string') return x.slice(0, 500);
      var s = JSON.stringify(x);
      return s && s.length > 1500 ? s.slice(0, 1500) + '...' : s;
    } catch (e) { return String(e); }
  }
  log('script-loaded', { origin: location.origin, href: location.href });

  var frame = document.createElement('iframe');
  frame.id = 'ff-proof-frame';
  frame.src = 'https://firefly.adobe.com/video/editor?inDakota=true&shell=dakota';
  frame.style.cssText = 'position:fixed;left:0;top:0;width:1200px;height:800px;z-index:2147483647;background:#fff;border:0';

  window.addEventListener('message', function (ev) {
    try {
      if (ev.origin !== 'https://firefly.adobe.com') return;
      if (ev.source !== frame.contentWindow) return;
      var d = ev.data;
      log('window-message', summarize(d));
      if (d && d.type === 'editor:command' && d.command === 'requestMessagingChannel') {
        if (P.port) return;
        var ch = new MessageChannel();
        P.port = ch.port1;
        ch.port1.onmessage = function (m) {
          log('port-message', summarize(m.data));
          if (m.data && m.data.type === 'editor:command') {
            P.lastEditorCommand = m.data.command;
          }
        };
        ch.port1.start();
        frame.contentWindow.postMessage({
          type: 'host:command',
          command: 'messagingChannelAttached',
          payload: { version: 1 }
        }, '*', [ch.port2]);
        log('attach-sent', {});
        setTimeout(function () {
          try {
            P.port.postMessage({ type: 'host:command', command: 'colorThemeUpdated', payload: { value: 'dark' } });
            log('sent-colorThemeUpdated', {});
          } catch (e) { log('send-error', String(e)); }
        }, 5000);
      }
    } catch (e) { log('message-handler-error', String(e)); }
  });

  document.documentElement.appendChild(frame);
  P.frame = frame;
})();
