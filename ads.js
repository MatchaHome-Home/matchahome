/* Sample ads: a preview of how sponsored placements will look. Every ad here is labeled "Sample ad".
   Real ads would be added by hand for local businesses and Pros. Nothing here tracks visitors.
   LAUNCH: open-for-launch.cjs turns this off. To turn it off by hand, change true to false on the next line.
   To peek while it is off, add ?ads=1 to any page address. Add ?ads=0 to hide them. */
(function () {
  var ENABLED = true;
  try {
    var q = new URLSearchParams(location.search).get('ads');
    if (q === '0') ENABLED = false;
    if (q === '1') ENABLED = true;
  } catch (e) {}
  if (!ENABLED) return;

  var TAG = '<div class="adt"><span class="adl">Sponsored</span><span class="ads">Sample ad</span></div>';

  var LOCAL = '<aside class="ad adn" aria-label="Advertisement">' + TAG +
    '<div class="adb"><div class="adimg" aria-hidden="true">Your image</div><div>' +
    '<p class="adh">Spring yard cleanup, 10% off for Matcha Home families</p>' +
    '<p class="adp">Sample Local Business · Granite Bay</p><span class="adc">See the offer →</span></div></div></aside>';

  var PRO = '<aside class="ad adpro" aria-label="Sponsored Pro">' + TAG +
    '<div class="adb"><span class="adav" aria-hidden="true">S</span><div>' +
    '<p class="adh">Sample Pro <span class="adchip">Available now</span></p>' +
    '<p class="adp">★ 4.9 (27) · Childcare · Pet sitting · $28/hr · Granite Bay</p>' +
    '<p class="adbd"><span>✓ ID verified</span><span>✓ Background checked</span><span>✓ LiveScan</span></p>' +
    '<p class="adtm"><span>Today 5:00 PM</span><span>6:00 PM</span><span>7:00 PM</span></p></div></div></aside>';

  var BANNER = '<aside class="ad adbn" aria-label="Advertisement">' + TAG +
    '<p class="adh"><b>Your business here.</b> Reach Granite Bay families who are looking for help at home.</p>' +
    '<span class="adc">Advertise with us →</span></aside>';

  function el(html, wrap) {
    var d = document.createElement(wrap || 'div');
    d.innerHTML = html;
    return wrap ? d : d.firstChild;
  }

  function init() {
    var p = location.pathname;
    var cards = document.querySelector('.cards');
    var prose = document.querySelector('.prose');

    if (cards && /\/blog\/(index\.html)?$/.test(p)) {                   // blog index: one local ad, one sponsored Pro
      var list = cards.querySelectorAll('a.card');
      var a = el(LOCAL); a.className += ' card';
      var b = el(PRO); b.className += ' card';
      if (list[1]) list[1].insertAdjacentElement('afterend', a); else cards.appendChild(a);
      var list2 = cards.querySelectorAll('a.card');
      if (list2[4]) list2[4].insertAdjacentElement('afterend', b); else cards.appendChild(b);
      return;
    }
    if (prose && /\/blog\//.test(p)) {                                   // blog post: a local ad mid-article, a banner after the call to action
      var h2s = prose.querySelectorAll('h2');
      var mid = el(LOCAL);
      if (h2s[2]) h2s[2].insertAdjacentElement('beforebegin', mid); else prose.appendChild(mid);
      var cta = document.querySelector('.cta-box');
      var ban = el(BANNER);
      if (cta) cta.insertAdjacentElement('afterend', ban);
      return;
    }
    if (/\/areas\//.test(p)) {                                           // area page: a sponsored Pro near the bottom
      var foot = document.querySelector('footer');
      if (foot) {
        var s = el('<div class="wrap">' + PRO + '</div>', 'section');
        s.className = 'tight';
        foot.insertAdjacentElement('beforebegin', s);
      }
    }
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
