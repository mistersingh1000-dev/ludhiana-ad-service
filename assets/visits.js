// Vercel Web Analytics: counts page views without cookies. It only records
// once Web Analytics is turned on for the project in Vercel.
window.va = window.va || function () { (window.vaq = window.vaq || []).push(arguments); };
(function () {
  if (!/(^|\.)lasmediaagency\.online$/.test(location.hostname)) return;
  var s = document.createElement('script');
  s.defer = true;
  s.src = '/_vercel/insights/script.js';
  document.head.appendChild(s);
})();
