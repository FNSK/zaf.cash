// French first; English and Pidgin. The choice is kept in this browser.
window.ZL = (function () {
  var saved = localStorage.getItem('zaf.lang');
  var l = saved || ((navigator.language || '').toLowerCase().indexOf('fr') === 0 ? 'fr' : (navigator.language || '').toLowerCase().indexOf('en') === 0 ? 'en' : 'fr');
  function apply(T) {
    document.documentElement.lang = l === 'pcm' ? 'en' : l;
    document.querySelectorAll('[data-t]').forEach(function (e) { var k = e.getAttribute('data-t'); if (T[k]) e.innerHTML = T[k][l] || T[k].en; });
    document.querySelectorAll('[data-ph]').forEach(function (e) { var k = e.getAttribute('data-ph'); if (T[k]) e.placeholder = T[k][l] || T[k].en; });
    document.querySelectorAll('.lang button').forEach(function (b) { b.classList.toggle('on', b.getAttribute('data-l') === l); });
  }
  return { get: function () { return l; }, init: function (T, after) {
    document.querySelectorAll('.lang button').forEach(function (b) { b.onclick = function () { l = b.getAttribute('data-l'); localStorage.setItem('zaf.lang', l); apply(T); if (after) after(); }; });
    apply(T); if (after) after();
  } };
})();
