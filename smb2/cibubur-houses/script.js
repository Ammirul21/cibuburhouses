(function () {
  var homes = [
    { name: 'Tipe Arunika', floors: '2', beds: 3, baths: 2, tone: '#3E8F6B' },
    { name: 'Tipe Rimba', floors: '1', beds: 2, baths: 1, tone: '#5A9A7A' },
    { name: 'Tipe Senja', floors: '2', beds: 4, baths: 3, tone: '#8B5A34' },
    { name: 'Tipe Embun', floors: '1', beds: 3, baths: 2, tone: '#3E8F6B' },
    { name: 'Tipe Cakrawala', floors: '2', beds: 4, baths: 3, tone: '#5A9A7A' },
    { name: 'Tipe Pelita', floors: '1', beds: 2, baths: 2, tone: '#8B5A34' }
  ];
  var chipDefs = [['all', 'Semua tipe'], ['1', 'Satu lantai'], ['2', 'Dua lantai']];
  var filter = 'all';
  var WA = 'https://wa.me/6287787615823';

  function svgTwo(tone) {
    return '<svg viewBox="0 0 320 180" role="img" aria-label="Ilustrasi rumah dua lantai" style="display:block;width:100%;height:auto">' +
      '<rect width="320" height="180" fill="#153524"/><circle cx="268" cy="38" r="13" fill="#F4D27A" opacity="0.9"/>' +
      '<path d="M0 152 Q80 126 160 144 T320 134 V180 H0 Z" fill="#0F2A1E"/>' +
      '<g style="color:' + tone + '"><rect x="66" y="104" width="188" height="48" fill="currentColor"/>' +
      '<rect x="92" y="68" width="136" height="38" fill="currentColor" opacity="0.8"/></g>' +
      '<path d="M82 70 L160 40 L238 70 Z" fill="#EAF5EC"/>' +
      '<g fill="#F4D27A"><rect x="108" y="80" width="18" height="16"/><rect x="194" y="80" width="18" height="16"/><rect x="82" y="118" width="22" height="18"/><rect x="216" y="118" width="22" height="18"/></g>' +
      '<rect x="144" y="116" width="32" height="36" fill="#8B5A34"/><path d="M54 152 H266" stroke="#D9B15F" stroke-width="3" stroke-linecap="round"/></svg>';
  }
  function svgOne(tone) {
    return '<svg viewBox="0 0 320 180" role="img" aria-label="Ilustrasi rumah satu lantai" style="display:block;width:100%;height:auto">' +
      '<rect width="320" height="180" fill="#153524"/><circle cx="52" cy="40" r="13" fill="#F4D27A" opacity="0.9"/>' +
      '<path d="M0 152 Q80 126 160 144 T320 134 V180 H0 Z" fill="#0F2A1E"/>' +
      '<g style="color:' + tone + '"><rect x="76" y="94" width="168" height="58" fill="currentColor"/></g>' +
      '<path d="M62 98 L160 54 L258 98 Z" fill="#EAF5EC"/>' +
      '<g fill="#F4D27A"><rect x="94" y="110" width="22" height="18"/><rect x="204" y="110" width="22" height="18"/></g>' +
      '<rect x="144" y="108" width="32" height="44" fill="#8B5A34"/><path d="M54 152 H266" stroke="#D9B15F" stroke-width="3" stroke-linecap="round"/></svg>';
  }

  function renderChips() {
    var el = document.getElementById('chips');
    el.innerHTML = '';
    chipDefs.forEach(function (d) {
      var b = document.createElement('button');
      var active = filter === d[0];
      b.type = 'button';
      b.setAttribute('aria-pressed', active ? 'true' : 'false');
      b.textContent = d[1];
      b.style.cssText = 'font:inherit;font-size:15px;cursor:pointer;border-radius:999px;padding:10px 20px;min-height:44px;' +
        (active
          ? 'font-weight:600;background:#D9B15F;color:#07170F;border:1px solid #D9B15F'
          : 'font-weight:500;background:transparent;color:#EAF5EC;border:1px solid rgba(234,245,236,0.3)');
      b.addEventListener('click', function () { filter = d[0]; renderChips(); renderGrid(); });
      el.appendChild(b);
    });
  }

  function renderGrid() {
    var el = document.getElementById('grid');
    el.innerHTML = homes.filter(function (h) { return filter === 'all' || h.floors === filter; }).map(function (h) {
      var label = h.floors === '2' ? 'Dua lantai' : 'Satu lantai';
      return '<article class="card" style="background:#0F2A1E;border:1px solid rgba(234,245,236,0.12);border-radius:20px;overflow:hidden;display:flex;flex-direction:column;min-width:0">' +
        (h.floors === '2' ? svgTwo(h.tone) : svgOne(h.tone)) +
        '<div style="padding:24px;display:flex;flex-direction:column;gap:14px">' +
        '<div style="display:flex;flex-direction:column;gap:2px"><h3 style="margin:0;font-size:21px;font-weight:700">' + h.name + '</h3>' +
        '<span style="color:#A3C2AE;font-size:15px">' + label + ', Cibubur</span></div>' +
        '<div style="display:flex;flex-wrap:wrap;gap:6px 18px;color:#EAF5EC;font-size:15px"><span>' + h.beds + ' kamar tidur</span><span>' + h.baths + ' kamar mandi</span></div>' +
        '<div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;padding-top:14px;border-top:1px solid rgba(234,245,236,0.12)">' +
        '<span style="font-weight:700;font-size:17px;color:#F4D27A">Rp [harga]</span>' +
        '<a href="' + WA + '" style="font-size:15px;font-weight:600;color:#EAF5EC;text-decoration:underline;text-underline-offset:4px;text-decoration-color:#D9B15F">Tanya tipe ini</a>' +
        '</div></div></article>';
    }).join('');
  }

  renderChips();
  renderGrid();
})();
