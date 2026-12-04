/* ============================================================
   DATA ETALASE — ganti isi array ini dengan listing asli.
   - foto: array URL/path gambar (mis. ["img/rumah-1.jpg"]). Kosong = ilustrasi otomatis.
   - sample: true menampilkan lencana "Contoh data". Hapus/ubah jadi false untuk data asli.
   ============================================================ */
const WA = "6287787615823";

const LISTINGS = [
  { id:100, nama:"Rumah Mewah Full Furnished Sentul City", lokasi:"Sentul City", tag:"Premium", kode:"JD464", harga:"Rp 6 M",
    lt:377, lb:300, kt:"4+1", km:"3+1", lantai:2, listrik:"7.700 VA", legal:"", carport:"Hingga 3 mobil",
    arsitek:"Yudho P (Arkananta)", interior:"Soka Living",
    fasilitas:["Full furnished","Dapur kotor & dapur bersih","Jacuzzi","Free AC 7 unit"],
    foto:["img/sentul-1-carport.jpg","img/sentul-2-taman.jpg","img/sentul-3-jacuzzi.jpg","img/sentul-5-ruang-tamu.jpg","img/sentul-4-kamar-mandi.jpg"], sample:false, tone:0 },
  { id:101, nama:"Rumah Mewah 3 Lantai Citra Gran Cibubur", lokasi:"Citra Gran Cibubur", tag:"Mewah", harga:"Tanya harga", tanyaHarga:true,
    lt:580, lb:1200, kt:7, km:7, lantai:3, listrik:"15.000 VA", legal:"SHM", air:"PAM dan sumur bor",
    foto:["img/citragran-1-teras.jpg","img/citragran-2-tangga.jpg","img/citragran-3-ruang-makan.jpg","img/citragran-4-balkon.jpg"], sample:false, tone:1 },
  { id:102, nama:"Rumah Mewah Full Furnished BSD Type 12", lokasi:"BSD", tag:"Premium", harga:"Rp 35 M",
    tipe:"Type 12 (12 x 25 m), lahan sudut", hadap:"Barat",
    lt:487, lb:479, kt:"5+1", km:"7+1", lantai:3, carport:"",
    fasilitas:["Full furnished","Private lift","Lahan sudut (hook)"],
    foto:["img/bsd-1-fasad.jpg","img/bsd-2-dapur-ruang-makan.jpg","img/bsd-3-ruang-makan-kolam.jpg","img/bsd-4-kamar-tidur.jpg"], sample:false, tone:2 },
  { id:1, nama:"Rumah 2 Lantai Modern Minimalis", lokasi:"Cibubur", tag:"Siap huni", harga:"Rp 1,25 M",
    lt:72, lb:90, kt:3, km:2, lantai:2, listrik:"2200 VA", legal:"SHM", carport:"1 mobil", foto:[], sample:true, tone:0 },
  { id:2, nama:"Rumah 1 Lantai Cluster Tenang", lokasi:"Cibubur", tag:"Terbaru", harga:"Rp 850 Jt",
    lt:84, lb:60, kt:2, km:1, lantai:1, listrik:"1300 VA", legal:"SHM", carport:"1 mobil", foto:[], sample:true, tone:1 },
  { id:3, nama:"Rumah 2 Lantai Hook Strategis", lokasi:"Cibubur", tag:"Unggulan", harga:"Rp 1,85 M",
    lt:110, lb:130, kt:4, km:3, lantai:2, listrik:"3500 VA", legal:"SHM", carport:"2 mobil", foto:[], sample:true, tone:2 },
  { id:4, nama:"Rumah 3 Lantai Premium", lokasi:"Cibubur", tag:"Premium", harga:"Rp 3,2 M",
    lt:140, lb:260, kt:5, km:4, lantai:3, listrik:"5500 VA", legal:"SHM", carport:"2 mobil", foto:[], sample:true, tone:3 }
];

/* ---------- util ---------- */
const $ = s => document.querySelector(s);
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const waLink = t => `https://wa.me/${WA}?text=${encodeURIComponent(t)}`;

const TONES = [
  ["#1B1245","#8B5CF6","#22D3EE"], ["#0E1F3A","#22D3EE","#5EEAD4"],
  ["#2A1040","#E879F9","#F4D27A"], ["#101B3A","#8B5CF6","#E879F9"]
];

function art(p){
  const [bg,a,b] = TONES[(p.tone||0)%TONES.length];
  const floors = Math.max(1,Math.min(3,p.lantai));
  const h = 46*floors, top = 230-h;
  let rows = "";
  for(let f=0;f<floors;f++){
    const y = top + f*46 + 10;
    rows += `<rect x="112" y="${y}" width="26" height="22" fill="${b}" opacity=".9"/><rect x="160" y="${y}" width="26" height="22" fill="${b}" opacity=".9"/><rect x="208" y="${y}" width="26" height="22" fill="${b}" opacity=".9"/>`;
  }
  return `<svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
  <defs><linearGradient id="g${p.id}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${bg}"/><stop offset="1" stop-color="#06040F"/></linearGradient>
  <radialGradient id="r${p.id}"><stop offset="0" stop-color="${a}" stop-opacity=".55"/><stop offset="1" stop-color="${a}" stop-opacity="0"/></radialGradient></defs>
  <rect width="400" height="300" fill="url(#g${p.id})"/><circle cx="300" cy="80" r="130" fill="url(#r${p.id})"/>
  <g fill="#fff" opacity=".7"><circle cx="40" cy="40" r="1.5"/><circle cx="120" cy="22" r="1.2"/><circle cx="352" cy="140" r="1.5"/><circle cx="70" cy="110" r="1"/></g>
  <rect x="96" y="${top}" width="160" height="${h}" fill="#1A1040" stroke="${a}" stroke-width="2"/>
  <path d="M84 ${top} L176 ${top-46} L268 ${top} Z" fill="${a}" opacity=".9"/>
  ${rows}
  <rect x="262" y="${230-60}" width="62" height="60" fill="#1A1040" stroke="${b}" stroke-width="2"/>
  <path d="M256 ${170} L293 ${146} L330 ${170} Z" fill="${b}" opacity=".85"/>
  <rect x="0" y="230" width="400" height="70" fill="#06040F"/><path d="M0 230 H400" stroke="${a}" stroke-width="2" opacity=".8"/>
  </svg>`;
}
const photo = (p,i=0) => p.foto && p.foto[i] ? `<img src="${esc(p.foto[i])}" alt="${esc(p.nama)}" loading="lazy">` : art(p);

const ic = {
  lt:'<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#22D3EE" stroke-width="2"><path d="M3 3h18v18H3z"/></svg>',
  lb:'<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#22D3EE" stroke-width="2"><path d="M3 21V9l9-6 9 6v12z"/></svg>',
  kt:'<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#22D3EE" stroke-width="2"><path d="M3 18v-7a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v7M3 18h18M3 21v-3M21 21v-3M7 9V6h10v3"/></svg>',
  km:'<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#22D3EE" stroke-width="2"><path d="M4 12h16v3a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5zM6 12V6a2 2 0 0 1 4 0"/></svg>'
};

/* ---------- render etalase ---------- */
let filter = "all", q = "";

function chips(){
  const floors = [...new Set(LISTINGS.map(l=>l.lantai))].sort();
  const items = [["all","Semua"], ...floors.map(f=>[String(f), f+" Lantai"])];
  $("#chips").innerHTML = items.map(([v,t]) =>
    `<button class="chip${v===filter?' on':''}" data-v="${v}" aria-pressed="${v===filter}">${t}</button>`).join("");
}

function card(p){
  return `<button class="prod" data-id="${p.id}" aria-label="Lihat detail ${esc(p.nama)}">
    <div class="pimg">${photo(p)}<span class="badge">${esc(p.tag)}</span>${p.sample?'<span class="badge sample">Contoh data</span>':''}</div>
    <div class="pbody">
      <div class="ploc">${esc(p.lokasi)}</div>
      <h3 class="pname">${esc(p.nama)}</h3>
      <div class="specs"><span>${ic.lt}LT ${p.lt} m²</span><span>${ic.lb}LB ${p.lb} m²</span><span>${ic.kt}${p.kt} KT</span><span>${ic.km}${p.km} KM</span></div>
      <div class="pfoot"><div class="price"><small>${p.tanyaHarga?"Harga":"Harga mulai"}</small><b>${esc(p.harga)}</b></div><span class="more">Detail →</span></div>
    </div></button>`;
}

function grid(){
  const list = LISTINGS.filter(l =>
    (filter==="all" || String(l.lantai)===filter) &&
    (!q || (l.nama+" "+l.lokasi+" "+l.tag).toLowerCase().includes(q)));
  $("#grid").innerHTML = list.length ? list.map(card).join("") : '<p class="empty">Tidak ada hunian yang cocok. Coba ubah filter atau kata kunci.</p>';
}

/* ---------- modal ---------- */
let lastFocus = null;
function openModal(id){
  const p = LISTINGS.find(l=>l.id===id); if(!p) return;
  lastFocus = document.activeElement;
  const specs = [["Luas tanah",p.lt+" m²"],["Luas bangunan",p.lb+" m²"],["Kamar tidur",p.kt],["Kamar mandi",p.km],
                 ["Jumlah lantai",p.lantai],["Tipe",p.tipe],["Arah hadap",p.hadap],["Listrik",p.listrik],["Sumber air",p.air],["Legalitas",p.legal],["Carport",p.carport],
                 ["Arsitek",p.arsitek],["Desain interior",p.interior],["Kode listing",p.kode]].filter(([,v]) => v);
  const fas = (p.fasilitas||[]).length ? `<div class="fas">${p.fasilitas.map(f=>`<span>${esc(f)}</span>`).join("")}</div>` : "";
  const thumbs = (p.foto||[]).length>1 ? `<div class="thumbs">${p.foto.map((f,i)=>`<button data-i="${i}" class="${i?'':'on'}" aria-label="Foto ${i+1}"><img src="${esc(f)}" alt=""></button>`).join("")}</div>` : "";
  $("#mbox").innerHTML = `
    <button class="mclose" aria-label="Tutup">✕</button>
    <div class="mimg" id="mimg">${photo(p)}</div>
    <div class="mbody">
      <div class="ploc">${esc(p.lokasi)} · ${esc(p.tag)}</div>
      <h3 id="mtitle">${esc(p.nama)}</h3>
      <div class="price"><small>${p.tanyaHarga?"Harga":"Harga mulai"}</small><b>${esc(p.harga)}</b></div>
      <div class="spectable">${specs.map(([k,v])=>`<div><small>${k}</small><b>${esc(v)}</b></div>`).join("")}</div>
      ${fas}
      ${thumbs}
      ${p.sample?'<p class="note" style="margin:0">Data contoh. Spesifikasi final akan dikonfirmasi konsultan.</p>':''}
      <div class="cta-row">
        <a class="btn btn-main" href="${waLink(`Halo Cibubur Houses, saya tertarik dengan "${p.nama}"${p.tanyaHarga?"":` (${p.harga})`}. ${p.kode?`Kode ${p.kode}. `:""}Mohon info detail dan jadwal survei.`)}">Tanya via WhatsApp</a>
      </div>
    </div>`;
  const m = $("#modal"); m.classList.add("open"); m.setAttribute("aria-hidden","false");
  document.body.style.overflow = "hidden";
  m.querySelector(".mclose").focus();
  m.querySelectorAll(".thumbs button").forEach(b => b.onclick = () => {
    const i = +b.dataset.i;
    $("#mimg").innerHTML = photo(p,i);
    m.querySelectorAll(".thumbs button").forEach(x=>x.classList.toggle("on",x===b));
  });
}
function closeModal(){
  const m = $("#modal"); m.classList.remove("open"); m.setAttribute("aria-hidden","true");
  document.body.style.overflow = ""; if(lastFocus) lastFocus.focus();
}

/* ---------- init ---------- */
document.addEventListener("DOMContentLoaded", () => {
  chips(); grid();
  $("#chips").addEventListener("click", e => {
    const b = e.target.closest(".chip"); if(!b) return;
    filter = b.dataset.v; chips(); grid();
  });
  $("#cari").addEventListener("input", e => { q = e.target.value.trim().toLowerCase(); grid(); });
  $("#grid").addEventListener("click", e => {
    const c = e.target.closest(".prod"); if(c) openModal(+c.dataset.id);
  });
  $("#modal").addEventListener("click", e => { if(e.target.id==="modal" || e.target.closest(".mclose")) closeModal(); });
  document.addEventListener("keydown", e => { if(e.key==="Escape" && $("#modal").classList.contains("open")) closeModal(); });
});
