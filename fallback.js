if (!window.__algentReady) {
  var fb = document.createElement("div");
  fb.setAttribute("style",
    "position:fixed;inset:0;z-index:99999;display:flex;align-items:center;" +
    "justify-content:center;background:rgba(10,11,18,0.95);padding:24px;font-family:sans-serif;color:#fff;");
  fb.innerHTML =
    '<div style="text-align:center;max-width:320px">' +
    '<p style="font-size:18px;font-weight:700;margin:0 0 8px">Loading error</p>' +
    '<p style="font-size:14px;color:#aaa;margin:0 0 20px">Something went wrong starting the app.</p>' +
    '<button onclick="location.reload()" style="padding:12px 32px;border:none;border-radius:12px;' +
    'background:#00E68A;color:#04220E;font-size:14px;font-weight:700;cursor:pointer">' +
    'Reload</button></div>';
  document.body.appendChild(fb);
}
