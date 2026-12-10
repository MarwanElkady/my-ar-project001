// iPhone Safari fix: make sure the AR.js camera <video> is muted, inline and actually playing.
(function () {
  function kick() {
    var v = document.querySelector('video');
    if (!v) return;
    v.muted = true;
    v.setAttribute('muted', '');
    v.setAttribute('playsinline', '');
    v.setAttribute('webkit-playsinline', '');
    if (v.paused && v.srcObject) {
      var p = v.play();
      if (p && p.catch) p.catch(function (e) { if (window.arFixLog) window.arFixLog('play() rejected: ' + e.name + ' ' + e.message); });
    }
  }
  setInterval(kick, 500);
  ['touchstart', 'touchend', 'click'].forEach(function (ev) { document.addEventListener(ev, kick, { passive: true }); });
})();
