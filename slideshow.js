/* Slideshow nav: injected into every mockup page at deploy time.
   One shared screen list — all five collections use identical filenames. */
(function () {
  var SCREENS = [
    "s01a-life.html", "s01b-ask.html", "s01c-limits.html", "s01d-amex.html", "s01e-begin.html",
    "s02-amex-connect.html", "s03-home.html", "s04-home-empty.html", "s05-compose.html",
    "s06-clarify.html", "s07-recommend.html", "s08-authorize.html", "s09-handling.html",
    "s10-exception.html", "s11-completion.html", "s12-activity.html", "s13-record.html",
    "s14-wallet.html", "s15-connection.html", "s16-limits.html",
    "s17a-groceries.html", "s17b-travel.html", "s17c-subscriptions.html", "s17d-bills.html",
    "s18-handoff.html",
    "s19a-notifications.html", "s19b-la-handling.html", "s19c-la-exception.html", "s19d-la-completion.html",
    "x1-auth-expired.html", "x2-cancelled.html", "x3-cap-breach.html",
    "x4-connection-revoked.html", "x5-face-id-declined.html", "x6-price-moved.html"
  ];
  var here = location.pathname.split("/").pop();
  var i = SCREENS.indexOf(here);
  if (i < 0) return; // index.html / components.html: no slideshow chrome

  var prev = SCREENS[(i - 1 + SCREENS.length) % SCREENS.length];
  var next = SCREENS[(i + 1) % SCREENS.length];

  var bar = document.createElement("div");
  bar.innerHTML =
    '<a href="' + prev + '" title="Previous (←)">‹</a>' +
    '<span>' + (i + 1) + " / " + SCREENS.length + "</span>" +
    '<a href="' + next + '" title="Next (→)">›</a>';
  bar.style.cssText =
    "position:fixed;bottom:16px;right:16px;z-index:2147483647;display:flex;gap:2px;" +
    "align-items:center;background:rgba(0,0,0,.75);border-radius:999px;padding:6px 10px;" +
    "font:13px/1 -apple-system,'Segoe UI',sans-serif;color:#fff;box-shadow:0 2px 8px rgba(0,0,0,.25)";
  var links = bar.querySelectorAll("a");
  for (var k = 0; k < links.length; k++) {
    links[k].style.cssText =
      "color:#fff;text-decoration:none;padding:4px 10px;border-radius:999px;background:rgba(255,255,255,.15)";
  }
  bar.children[1].style.padding = "0 8px";
  bar.children[1].style.opacity = ".8";
  document.body.appendChild(bar);

  document.addEventListener("keydown", function (e) {
    if (e.key === "ArrowLeft") location.href = prev;
    else if (e.key === "ArrowRight") location.href = next;
  });
})();
