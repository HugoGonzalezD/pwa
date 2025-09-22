// lib2.js - utilidades simples
window.appUtils = (function () {
  function $(sel) { return document.querySelector(sel); }

  function fetchJSON(url) {
    return fetch(url).then(resp => {
      if (!resp.ok) throw new Error(resp.statusText);
      return resp.json();
    });
  }

  return {
    $,
    fetchJSON
  };
})();
