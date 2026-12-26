window.ZapVilla = window.ZapVilla || {};

(function () {
  function start() {
    window.ZapVilla.loadSiteData().then(function () {
      if (window.ZapVilla.mountLayout) window.ZapVilla.mountLayout();
      if (window.ZapVilla.mountGallery) window.ZapVilla.mountGallery();
      if (window.ZapVilla.mountInquiry) window.ZapVilla.mountInquiry();
      if (window.ZapVilla.mountMap) window.ZapVilla.mountMap();
      document.dispatchEvent(new CustomEvent("zapvilla:ready"));
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", start);
  } else {
    start();
  }
})();
