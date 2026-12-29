/**
 * Keeps where each visitor came from, passes it to the checkout and publishes the clicks in the dataLayer.
 *
 * It is an inline script and not a React effect on purpose: it works from the first moment, so nobody loses
 * the origin by tapping the button before the page finishes loading on a slow phone.
 *
 * - Last visit with UTMs wins; a visit without them never erases the previous one, not even when it brings a
 *   click id (Instagram adds fbclid to any link). Kept for 7 days.
 * - The checkout link gets the UTMs and the version she saw (`landing`), without overriding its own parameters.
 *   Click ids (fbclid, gclid) are stored but not forwarded: they belong to the platform that issued them.
 * - Purchases are never sent from here: only the server knows that a payment was approved.
 */
const SCRIPT = `(function () {
  var KEY = "ld-attribution", WEEK = 6048e5, d = document;
  var PARAMS = ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term", "utm_id", "fbclid", "gclid"];
  var found = {}, query = new URLSearchParams(location.search);
  PARAMS.forEach(function (k) { var v = (query.get(k) || "").trim().slice(0, 300); if (v) found[k] = v; });
  function read() {
    try { var s = JSON.parse(localStorage.getItem(KEY)); return s && s.found && Date.now() - s.at < WEEK ? s : null; } catch (e) { return null; }
  }
  var keys = Object.keys(found), current = read();
  if (keys.some(function (k) { return /^utm_/.test(k); }) || (keys.length && !current)) current = { at: Date.now(), found: found };
  else if (keys.length) current = { at: current.at, found: Object.assign({}, current.found, found) };
  try { if (keys.length) localStorage.setItem(KEY, JSON.stringify(current)); } catch (e) {}

  function origin() { return (read() || current || { found: {} }).found; }
  function landing() { var el = d.querySelector("[data-landing]"); return el ? el.getAttribute("data-landing") : "sitio"; }
  function link(e) { return e.target.closest ? e.target.closest("a[data-cta-id]") : null; }
  function complete(a) {
    if (a.dataset.track !== "checkout") return;
    var url = new URL(a.href), data = Object.assign({}, origin(), { landing: landing() });
    Object.keys(data).forEach(function (k) { if (!/clid$/.test(k) && !url.searchParams.has(k)) url.searchParams.set(k, data[k]); });
    a.href = url.toString();
  }
  function id() { return window.crypto && crypto.randomUUID ? crypto.randomUUID() : Date.now() + "-" + Math.random().toString(36).slice(2); }

  // Middle click and "open in a new tab" also leave with the full link
  ["auxclick", "contextmenu"].forEach(function (type) { d.addEventListener(type, function (e) { var a = link(e); if (a) complete(a); }, true); });
  d.addEventListener("click", function (e) {
    var a = link(e); if (!a) return;
    complete(a);
    var pay = a.dataset.track === "checkout", event = { event: pay ? "checkout_click" : "cta_click", event_id: id(), landing: landing(), cta_id: a.dataset.ctaId };
    if (pay) { event.value = Number(a.dataset.value); event.currency = a.dataset.currency; }
    (window.dataLayer = window.dataLayer || []).push(event);
  }, true);
})();`;

export function Measure() {
  return <script dangerouslySetInnerHTML={{ __html: SCRIPT }} />;
}
