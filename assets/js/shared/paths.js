window.ZapVilla = window.ZapVilla || {};

window.ZapVilla.inPages = function inPages() {
  return /\/pages\//.test(window.location.pathname);
};

window.ZapVilla.asset = function asset(path) {
  return (window.ZapVilla.inPages() ? "../" : "") + path;
};

window.ZapVilla.page = function page(path) {
  if (path === "index.html") {
    return window.ZapVilla.inPages() ? "../index.html" : "index.html";
  }
  return window.ZapVilla.inPages() ? path.replace("pages/", "") : path;
};
