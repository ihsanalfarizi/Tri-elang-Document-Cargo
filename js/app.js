const F=[["Data tetap",[["tug","TUG BOAT","TB. MBP 2205"],["barge","BARGE","BG. MBP 9005"],["nbl","NUMBER OF ORIGINAL B/L","3 (THREE)"],["place","PLACE OF ISSUE","PALEMBANG"],["shipper","SHIPPER","PT MUSTIKA INDAH PERMAI"],["addr1","Alamat 1","CYBER 2 TOWER, LANTAI 24"],["addr2","Alamat 2","JL. HR RASUNA SAID BLOK X-5 NO. 13"],["addr3","Alamat 3","JAKARTA 12950"],["consignee","CONSIGNEE","TO ORDER OF SHIPPER"],["agent","AGENT","PT. TRIELANG INDO MARITIM"]]],["Data pengapalan ini",[["blno","B/L NO. & S/O NUMBER","1171/PLG/XII/26"],["qty","TOTAL CARGO (MT)","9,408.721"],["area","ARRIVAL AREA (untuk NOR)","Gandus Area"],["master","MASTER","CAPT. ASRUL SANI"],["mv","TRANSHIPMENT TO","MV. ORCHID RISING"],["cargo","DESCRIPTION OF GOODS / COMMODITIES","INDONESIAN STEAM COAL"],["pol","PORT OF LOADING","PORT JETTY WBS"],["pod","PORT OF DISCHARGE","TANJUNG KAMPEH ANCHORAGE, SOUTH SUMATRA, INDONESIA"],["voy","VOY. NO.",""],["sono","S/O NUMBER","1171/PLG/XII/26"]]],["Waktu",[["date_bl","DATE OF DOCUMENT","2026-12-07"],["t_arrive","DATE OF ARRIVAL OB","2026-12-05T02:50"],["t_anchor","DATE OF INNER ANCHOR","2026-12-05T14:50"],["t_berth","DATE OF BERTH","2026-12-07T03:10"],["t_start","DATE COMMENCE LOAD","2026-12-07T03:30"],["t_done","DATE COMPLETE LOAD","2026-12-07T11:35"],["date_nor","DATE OF NOR","2026-12-06"],["nor_time","TIME OF NOR","0900"]]]],
  $=i=>document.getElementById(i),M='January February March April May June July August September October November December'.split(' ');
for(const [h,a] of F){const t=h=='Data tetap',s=document.createElement(t?'details':'section');s.innerHTML=(t?`<summary>${h}</summary>`:`<h2>${h}</h2>`)+'<div class="g"></div>';
if(t){try{s.open=localStorage.getItem('dokumen_kapal_tetap')!='tutup'}catch{s.open=true}s.ontoggle=()=>{try{localStorage.setItem('dokumen_kapal_tetap',s.open?'buka':'tutup')}catch{}}}for(const [k,l,v] of a){const e=document.createElement('label'),i=document.createElement('input');i.id=k;i.type=k.startsWith('date_')?'date':k.startsWith('t_')?'datetime-local':'text';i.value=v;e.append(l,i);s.lastChild.append(e)}$('f').append(s)}
const keys=F.flatMap(x=>x[1].map(y=>y[0]));
function data(){const o={};for(const k of keys)o[k]=$(k).value.trim();
for(const k of ['date_bl','date_nor']){const [y,m,d]=o[k].split('-'),s=y?`${M[m-1]} ${d}, ${y}`:'';o[k]=s.toUpperCase();o['D'+k.slice(1)]=s;if(k=='date_nor'){o.Month_nor=y?M[m-1]:'';o.year_nor=y||''}}
for(const k of keys.filter(k=>k.startsWith('t_'))){const v=o[k];o[k]=v?`${M[v.slice(5,7)-1].toUpperCase()} ${v.slice(8,10)}/${v.slice(11,13)}${v.slice(14,16)}`:''}o.Date_bl=o.date_bl;return o}
const esc=s=>s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
async function make(t,x){const z=await JSZip.loadAsync(t.files[x],{base64:true}),o=data();for(const n in z.files)if(n.endsWith('.xml')){let s=await z.file(n).async('string');if(s.includes('{{'))z.file(n,s.replace(/\{\{(\w+)\}\}/g,(m,k)=>k in o?esc(o[k]):m))}return z.generateAsync({type:'blob',compression:'DEFLATE'})}
const base=()=>`${$('tug').value}_${$('barge').value}`.replace(/[^\w]+/g,'_');
// Nama file mengikuti penamaan dokumen asli
function nama(t){const bersih=id=>$(id).value.replace(/[\\/:*?"<>|.]+/g,' ').replace(/\s+/g,' ').trim(),tb=bersih('tug'),bg=bersih('barge'),no=tb.replace(/^TB /i,'');
return({CARGO:`CARGO MANIFEST ${no}`,MATE:`MATE RECEIPT ${tb} - ${bg}`,PROFORMA_BL:`PROFORMA BL ${no}`,STOW:`STOWAGE PLAN ${tb}`,NOR:`NOTICE OF READINESS (NOR) ${no}`,LOA:`LETTER OF AUTHORIZATION TO SIGN BL ${no}`}[t.name]||t.label).trim()}
function dl(b,n){const a=document.createElement('a');a.href=URL.createObjectURL(b);a.download=n;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),5000)}
for(const t of T){const r=document.createElement('div');r.className='r';r.innerHTML=`<b>${t.label}</b>`;for(const x in t.files){const b=document.createElement('button');b.textContent=x=='xlsx'?'Excel':'Word';b.onclick=async()=>dl(await make(t,x),`${nama(t)}.${x}`);r.append(b)}const v=document.createElement('button');v.textContent='Lihat';v.onclick=()=>view(t);r.querySelector('b').after(v);$('d').append(r)}
const CSS=l=>`@page{size:A4 ${l?'landscape':'portrait'};margin:0}body{margin:0;background:#777;color:#000}.page{position:relative;overflow:hidden;background:#fff;margin:12px auto;break-after:page}.s{position:absolute;transform-origin:0 0}.s>*{position:absolute;box-sizing:border-box}p{margin:0}@media print{body{background:#fff;-webkit-print-color-adjust:exact;print-color-adjust:exact}.page{margin:0}.page:last-child{break-after:auto}}`;
function view(t){const p=$('pv'),o=data(),v=t.view,h=v.html.replace(/\{\{(\w+)\}\}/g,(m,k)=>k in o?esc(o[k]):m);
p.innerHTML=`<h2>Pratinjau: ${t.label} (A4 ${v.land?'landscape':'portrait'})</h2><div class="r"><button id="print">Cetak / simpan PDF</button><button id="close" title="Tutup" aria-label="Tutup pratinjau">×</button></div><iframe title="Pratinjau" style="width:100%;height:80vh;border:0"></iframe>`;
const f=p.querySelector('iframe');f.onload=()=>{const d=f.contentDocument,fit=()=>d.body.style.zoom=Math.min(1,f.clientWidth/((v.land?1123:794)+40));fit();f.contentWindow.onbeforeprint=()=>d.body.style.zoom=1;f.contentWindow.onafterprint=fit};
f.srcdoc=`<!doctype html><meta charset="utf-8"><style>${CSS(v.land)}</style>${h}`;
$('print').onclick=()=>f.contentWindow.print();$('close').onclick=()=>p.hidden=true;p.hidden=false;p.scrollIntoView()}
$('all').onclick=async()=>{const z=new JSZip();for(const t of T)for(const x in t.files)z.file(`${nama(t)}.${x}`,await make(t,x));dl(await z.generateAsync({type:'blob'}),`DOKUMEN_${base()}.zip`)};
$('save').onclick=()=>dl(new Blob([JSON.stringify(Object.fromEntries(keys.map(k=>[k,$(k).value])))]),`data_${base()}.json`);
$('load').onchange=async e=>{try{const o=JSON.parse(await e.target.files[0].text());isi(o);simpan()}catch{$('load').insertAdjacentText('afterend',' File tidak bisa dibaca')}};

// Simpan otomatis di browser (localStorage), tanpa database
function isi(o){for(const k of keys)if(k in o)$(k).value=o[k];if($('shipfull')){gabung();$('sono').value=$('blno').value}}
function simpan(){try{localStorage.setItem('dokumen_kapal',JSON.stringify(Object.fromEntries(keys.map(k=>[k,$(k).value]))))}catch{}}
try{isi(JSON.parse(localStorage.getItem('dokumen_kapal'))||{})}catch{}
$('f').addEventListener('input',simpan);

// Daftar vessel: pilih satu, semua template mengikuti. Data diingat per vessel.
const V=[['MICHELLE XI','BENAMI XI'],['MICHELLE XII','BENAMI XII'],['AMERTA 001','AMERTA 8001'],['KSA 40','RMN 355'],['KSA 48','RMN 338'],['KSA 76','RMN 373'],['KSA 80','RMN 379'],['MBP 2201','MBP 9001'],['MBP 2202','MBP 9002'],['MBP 2203','MBP 9009'],['MBP 2205','MBP 9005'],['MBP 2206','MBP 9006'],['MBP 2211','MBP 9003'],['MBP 2212','MBP 9008'],['MICHELLE XVIII','BENAMI XVIII']].map(([a,b])=>['TB. '+a,'BG. '+b]);
const sec=document.createElement('section');
sec.innerHTML='<h2>Pilih vessel</h2><select id="vessel" style="font:inherit;padding:7px;width:100%"><option value="">— lainnya (isi manual) —</option></select>';
$('f').before(sec);
V.forEach((v,i)=>$('vessel').add(new Option(v.join(' / '),i)));
const cocok=()=>V.findIndex(v=>v[0]==$('tug').value.trim()&&v[1]==$('barge').value.trim());
const sinkron=()=>{const i=cocok();$('vessel').value=i<0?'':i};
const arsip=()=>{try{return JSON.parse(localStorage.getItem('dokumen_kapal_vessel'))||{}}catch{return{}}};
function simpanVessel(){const i=cocok();if(i<0)return;try{const a=arsip();a[V[i].join('/')]=Object.fromEntries(keys.map(k=>[k,$(k).value]));localStorage.setItem('dokumen_kapal_vessel',JSON.stringify(a))}catch{}}
$('f').addEventListener('input',()=>{sinkron();simpanVessel()});
$('load').addEventListener('change',()=>setTimeout(()=>{sinkron();simpanVessel()},300));
$('vessel').onchange=e=>{if(e.target.value==='')return;simpanVessel();const v=V[e.target.value],d=arsip()[v.join('/')];if(d)isi(d);else{$('master').value='';$('voy').value=''}$('tug').value=v[0];$('barge').value=v[1];simpan();simpanVessel()};
sinkron();

// Vessel yang terakhir diubah/dipilih tampil paling atas
let baru=[];
try{const r=JSON.parse(localStorage.getItem('dokumen_kapal_urutan'));if(Array.isArray(r))baru=r}catch{}
function susun(){const s=$('vessel'),dipilih=s.value,nama=i=>V[i].join('/'),rank=i=>{const n=baru.indexOf(nama(i));return n<0?baru.length+i:n};
V.map((v,i)=>i).sort((a,b)=>rank(a)-rank(b)).forEach((i,n)=>{const o=s.querySelector(`option[value="${i}"]`);o.text=`${n+1}. ${V[i].join(' / ')}`;s.append(o)});s.value=dipilih}
function naik(){const i=cocok();if(i<0)return;const n=V[i].join('/');baru=[n,...baru.filter(x=>x!=n)];try{localStorage.setItem('dokumen_kapal_urutan',JSON.stringify(baru))}catch{}susun()}
$('f').addEventListener('input',naik);
$('vessel').addEventListener('change',naik);
$('load').addEventListener('change',()=>setTimeout(naik,400));
susun();

// Sidebar kiri: pilih vessel dan simpan/muat data
const bar=document.createElement('aside');
bar.append(sec,$('d').parentElement,$('save').parentElement);
document.body.prepend(bar);
$('save').addEventListener('click',()=>{simpan();simpanVessel();naik()});

// Shipper dan alamat dalam satu kotak (baris 1 = nama, baris berikutnya = alamat)
const bagian=['shipper','addr1','addr2','addr3'];
const kotak=document.createElement('label');
kotak.className='lebar';
kotak.innerHTML='SHIPPER<textarea id="shipfull" rows="4"></textarea>';
$('shipper').parentElement.before(kotak);
for(const k of bagian)$(k).parentElement.hidden=true;
function gabung(){$('shipfull').value=bagian.map(k=>$(k).value).join('\n').replace(/\n+$/,'')}
$('shipfull').addEventListener('input',e=>{const b=e.target.value.split('\n');bagian.forEach((k,i)=>$(k).value=i<3?b[i]||'':b.slice(3).filter(Boolean).join(' '))});
gabung();

// Satu kotak untuk B/L NO. dan S/O NUMBER (isinya sama)
$('sono').parentElement.hidden=true;$('sono').value=$('blno').value;
$('blno').addEventListener('input',e=>$('sono').value=e.target.value);

// TOTAL CARGO: cukup ketik angka, koma dan titik otomatis (3 angka terakhir = desimal)
$('qty').inputMode='numeric';
$('qty').addEventListener('input',e=>{const n=e.target.value.replace(/\D/g,'').replace(/^0+/,'');
e.target.value=n?`${Number(n.slice(0,-3)||0).toLocaleString('en-US')}.${n.slice(-3).padStart(3,'0')}`:''});

// NUMBER OF ORIGINAL B/L: ketik angka, kata Inggrisnya otomatis
const KATA='ONE TWO THREE FOUR FIVE SIX SEVEN EIGHT NINE TEN'.split(' '),nbl=$('nbl');
nbl.inputMode='numeric';
nbl.addEventListener('focus',()=>setTimeout(()=>nbl.select()));
nbl.addEventListener('input',e=>{if((e.inputType||'').startsWith('delete')){nbl.value='';return}
let n=Number(nbl.value.replace(/\D/g,''));if(n>10)n=Number(e.data)||0;
nbl.value=KATA[n-1]?`${n} (${KATA[n-1]})`:''});

// Samakan ukuran & posisi pratinjau dengan hasil cetak Excel/Word
const UKUR={CARGO:[104,153,1066,712],MATE:[46,80,760,1001],PROFORMA_BL:[24,36,784,1080],STOW:[220,93,955,766]};
const ASAL={CARGO:[30,156,805,657],MATE:[50,18,746,979],PROFORMA_BL:[24,37,738,1112],STOW:[229,85,942,768]};
for(const t of T){const r=UKUR[t.name],c=ASAL[t.name];
if(r){t.view.html=t.view.html.replace(/class="s" style="left:([\d.]+)px;top:([\d.]+)px;([^"]*?)scale\(([\d.]+)\)/,(m,L,T0,mid,S)=>{const x=(r[2]-r[0])/(c[2]-c[0]),y=(r[3]-r[1])/(c[3]-c[1]);return `class="s" style="left:${r[0]-(c[0]-L)*x}px;top:${r[1]-(c[1]-T0)*y}px;${mid}scale(${S*x},${S*y})`})}}

// Pratinjau besar: halaman selebar kotak, digulir ke bawah, bisa di-zoom
const viewAsli=view;
view=t=>{viewAsli(t);const f=$('pv').querySelector('iframe');let z=1,pas;
f.style.height='92vh';
for(const [teks,kali] of [['Perkecil',.8],['Perbesar',1.25]]){const b=document.createElement('button');b.textContent=teks;b.onclick=()=>{z=Math.min(3,Math.max(.4,z*kali));if(pas)pas()};$('close').before(b)}
f.onload=()=>{const d=f.contentDocument,w=f.contentWindow,s=d.createElement('style');
s.textContent='@media screen{html{overflow-y:scroll}.page{margin:8px auto}}';d.head.append(s);
const hal=()=>[...d.querySelectorAll('.page')];
pas=()=>{const p=hal(),pw=Math.max(...p.map(e=>parseFloat(e.style.width)));const k=Math.min(d.documentElement.clientWidth-16,pw>900?1150:900)/pw*z;p.forEach(e=>e.style.zoom=k)};
pas();w.addEventListener('resize',pas);w.onbeforeprint=()=>hal().forEach(e=>e.style.zoom=1);w.onafterprint=pas;
segar=()=>{const o=data();d.body.innerHTML=t.view.html.replace(/\{\{(\w+)\}\}/g,(m,k)=>k in o?esc(o[k]):m);pas()}}};

// Pratinjau ikut berubah saat data diketik, ganti vessel, atau muat data
let segar;
const perbarui=()=>{if(segar&&!$('pv').hidden)segar()};
$('f').addEventListener('input',perbarui);
$('vessel').addEventListener('change',perbarui);
$('load').addEventListener('change',()=>setTimeout(perbarui,500));

// Tombol 🔔 per bagian: fungsi bagian dan data dipakai di dokumen mana (dibaca langsung dari template)
const dipakai=k=>T.filter(t=>(k=='shipper'?bagian:[k,...(k=='date_nor'?['Month_nor','year_nor']:k=='blno'?['sono']:k=='cargo'?['cargo_nor']:[])]).some(n=>t.view.html.includes(`{{${n}}}`))).map(t=>t.label);
const guna={'Data tetap':'Data yang biasanya sama di tiap pengapalan: kapal, komoditas, shipper, consignee, agen.','Data pengapalan ini':'Data yang diganti setiap ada pengapalan baru: master, muatan, nomor dokumen, pelabuhan.','Waktu':'Jam dan tanggal kejadian: muat dan B/L, kedatangan, lalu NOR.'};
const info=document.createElement('dialog');info.id='info';
info.innerHTML='<div class="kepala"><h2></h2><button id="tutupInfo">Tutup</button></div><p></p><dl></dl>';
document.body.append(info);
[...$('f').children].forEach((s,n)=>{const [h,a]=F[n],b=document.createElement('button');b.className='lonceng';b.textContent='🔔';b.title=b.ariaLabel=`Info bagian ${h}`;
b.onclick=e=>{e.preventDefault();e.stopPropagation();info.querySelector('h2').textContent=h;info.querySelector('p').textContent=guna[h];
info.querySelector('dl').innerHTML=a.filter(f=>!f[0].startsWith('addr')&&f[0]!='sono').map(([k,l])=>`<dt>${l}</dt><dd>${dipakai(k).join(', ')||'Belum dipakai di pratinjau mana pun'}</dd>`).join('');info.showModal();info.scrollTop=0};
s.firstElementChild.append(b)});
$('tutupInfo').onclick=()=>info.close();
info.onclick=e=>{if(e.target===info)info.close()};

// Tanggal & jam: ketik angka saja, atau pilih lewat tombol kalender
function baca(teks,jam){let n=teks.replace(/\D/g,'');const y=String(new Date().getFullYear());
if(n.length==(jam?8:4))n=n.slice(0,4)+y+n.slice(4);
if(n.length!=(jam?12:8))return null;
const d=n.slice(0,2),m=n.slice(2,4),th=n.slice(4,8),h=n.slice(8,10),mt=n.slice(10,12),c=new Date(+th,m-1,+d);
if(c.getMonth()!=m-1||c.getDate()!=+d||(jam&&(+h>23||+mt>59)))return null;
return `${th}-${m}-${d}`+(jam?`T${h}:${mt}`:'')}
const tulis=v=>v?`${v.slice(8,10)}/${v.slice(5,7)}/${v.slice(0,4)}`+(v[10]?` ${v.slice(11,13)}.${v.slice(14,16)}`:''):'';
const ketik=[];
for(const k of keys.filter(k=>k.startsWith('t_')||k.startsWith('date_'))){
const asli=$(k),jam=k.startsWith('t_'),baris=document.createElement('span'),teks=document.createElement('input'),tombol=document.createElement('button');
baris.className='waktu';teks.inputMode='numeric';teks.placeholder=jam?'tgl bln jam, mis. 1212 1225':'tgl bln, mis. 1412';
tombol.type='button';tombol.textContent='📅';tombol.title=tombol.ariaLabel='Pilih dari kalender';
asli.before(baris);baris.append(teks,tombol,asli);asli.tabIndex=-1;
baris.style.cssText='display:flex;gap:6px;position:relative';teks.style.minWidth=0;
tombol.style.cssText='padding:0 12px;background:transparent';
asli.style.cssText='position:absolute;right:0;bottom:0;width:1px;height:1px;padding:0;border:0;opacity:0;pointer-events:none';
const tampil=()=>{teks.value=tulis(asli.value);teks.classList.remove('salah')};
const kirim=()=>asli.dispatchEvent(new Event('input',{bubbles:true}));
teks.onchange=()=>{const v=teks.value.trim()?baca(teks.value,jam):'';asli.value=v||'';if(v===null)teks.classList.add('salah');else tampil();kirim()};
asli.addEventListener('input',()=>{if(document.activeElement!==teks&&!teks.classList.contains('salah'))tampil()});
asli.addEventListener('change',tampil);
tombol.onclick=()=>{try{asli.showPicker()}catch{asli.focus()}};
ketik.push(tampil);tampil()}
const tampilSemua=()=>ketik.forEach(f=>f());
$('vessel').addEventListener('change',tampilSemua);
$('load').addEventListener('change',()=>setTimeout(tampilSemua,500));


// Pratinjau selayar penuh: tombol di kanan atas, tombol Tutup merah
const gaya=document.createElement('style');
gaya.textContent=`body>#pv:not([hidden]){position:fixed;inset:0;z-index:50;max-width:none;margin:0;border:0;border-radius:0;padding:0;display:flex;flex-wrap:wrap;align-content:flex-start;flex-direction:row}
#pv>h2{flex:1;align-self:center;margin:0;padding:10px 16px}
#pv>.r{padding:10px 16px;justify-content:flex-end}
#pv>iframe{flex:0 0 100%;height:calc(100% - 64px)!important}
#pv #close{position:static;width:auto;height:auto;padding:8px 20px;font-size:16px;line-height:1.5;background:#c62828;border-color:#c62828;color:#fff;margin-left:12px}
@media(max-width:700px){#pv>iframe{height:calc(100% - 170px)!important}}`;
document.head.append(gaya);
const viewPenuh=view;
view=t=>{viewPenuh(t);$('close').textContent='✕ Tutup'};
addEventListener('keydown',e=>{if(e.key==='Escape')$('pv').hidden=true});

// NOR: hilangkan spasi di dalam tanda kutip agar baris rata
for(const t of T)if(t.name==='NOR')t.view.html=t.view.html
.replace(/(>“<\/span><span[^>]*>) (<\/span>)/,'$1$2')
.replace('{{barge}} ”','{{barge}}”')
.replace('{{cargo}} ”','{{cargo}}”');


// Excel/Word: buka pratinjau dulu, tombol unduh ada di pratinjau
const viewUnduh=view;
view=t=>{viewUnduh(t);for(const x in t.files){const b=document.createElement('button');b.textContent=`⬇ Unduh ${x=='xlsx'?'Excel':'Word'}`;
b.onclick=async()=>dl(await make(t,x),`${nama(t)}.${x}`);$('print').before(b)}};
T.forEach((t,n)=>{for(const b of $('d').children[n].querySelectorAll('button'))if(b.textContent!=='Lihat')b.onclick=()=>view(t)});

// Ikon ⓘ di tiap kotak (pengganti lonceng): data ini dipakai di dokumen apa
for(const b of document.querySelectorAll('.lonceng'))b.remove();
gaya.textContent+=`#f label{position:relative}
#f .tanda{position:absolute;top:0;right:0;width:19px;height:19px;padding:0;border-radius:50%;background:transparent;border:1.5px solid currentColor;color:inherit;font:italic 700 12px/1 Georgia,serif}`;
const namaDokumen=k=>{const n=k==='shipper'?bagian.slice():[k];
if(k.startsWith('date_'))n.push('D'+k.slice(1));
if(k==='date_nor')n.push('Month_nor','year_nor');
if(k==='blno')n.push('sono');
return T.filter(t=>n.some(x=>t.view.html.includes(`{{${x}}}`))).map(t=>t.label)};
for(const label of $('f').querySelectorAll('.g>label')){if(label.hidden)continue;
const k=label.querySelector('#shipfull')?'shipper':label.querySelector('[id]').id,judul=label.firstChild.textContent,daftar=namaDokumen(k),b=document.createElement('button');
b.type='button';b.className='tanda';b.textContent='i';b.title=daftar.join(', ')||'Belum dipakai di dokumen mana pun';b.ariaLabel=`Info ${judul}`;
b.onclick=e=>{e.preventDefault();info.querySelector('h2').textContent=judul;info.querySelector('p').textContent=daftar.length?'Dipakai di dokumen:':'Belum dipakai di pratinjau dokumen mana pun.';
info.querySelector('dl').innerHTML=daftar.map(d=>`<dt style="grid-column:1/-1">${d}</dt>`).join('');info.showModal()};
label.append(b)}

// Ikon ⓘ lebih jelas: lebih besar, bulat penuh, warna mencolok
gaya.textContent+=`#f .g>label{padding-top:2px}
#f .tanda{top:-3px;width:24px;height:24px;background:#ffc53d;border:0;color:#1b1400;font:700 16px/24px Georgia,serif}`;

// Jendela info lebih jelas: di tengah layar, huruf besar, tiap dokumen jadi kartu
gaya.textContent+=`body>dialog#info{position:fixed;inset:0;margin:auto;width:min(560px,92vw);background:#fff;color:#0b1f2b;border:3px solid #ffc53d;box-shadow:0 20px 60px #000c;padding:0 24px 22px}
#info::backdrop{background:#000c}
#info .kepala{background:#fff;border-bottom:3px solid #ffc53d}
#info h2{font-size:24px}
#info p{font-size:18px;font-weight:600}
#info dl{display:grid;gap:10px;counter-reset:dok}
#info dl dt{counter-increment:dok;font-size:19px;font-weight:700;color:#0b1f2b;background:#fff4d6;border:0;border-left:6px solid #e0a100;border-radius:8px;padding:12px 16px}
#info dl dt::before{content:counter(dok) ". "}
#tutupInfo{background:#c62828;border-color:#c62828;color:#fff;font-size:16px}`;

// Time of NOR: ketik angka, atau pilih lewat tombol jam
{const teks=$('nor_time'),baris=document.createElement('span'),tombol=document.createElement('button'),jam=document.createElement('input');
baris.className='waktu';baris.style.cssText='display:flex;gap:6px;position:relative';
tombol.type='button';tombol.textContent='🕒';tombol.title=tombol.ariaLabel='Pilih jam';tombol.style.cssText='padding:0 12px;background:transparent';
jam.type='time';jam.tabIndex=-1;jam.style.cssText='position:absolute;right:0;bottom:0;width:1px;height:1px;padding:0;border:0;opacity:0;pointer-events:none';
teks.style.minWidth=0;teks.inputMode='numeric';teks.placeholder='mis. 2330';
teks.before(baris);baris.append(teks,tombol,jam);
tombol.onclick=()=>{const v=teks.value.replace(/\D/g,'');jam.value=v.length==4?`${v.slice(0,2)}:${v.slice(2)}`:'';try{jam.showPicker()}catch{jam.focus()}};
jam.addEventListener('input',e=>{e.stopPropagation();if(!jam.value)return;teks.value=jam.value.replace(':','');teks.style.outline='';teks.dispatchEvent(new Event('input',{bubbles:true}))});
teks.addEventListener('change',()=>{const v=teks.value.replace(/\D/g,''),sah=/^([01]\d|2[0-3])[0-5]\d$/.test(v);
if(sah){teks.value=v;teks.dispatchEvent(new Event('input',{bubbles:true}))}teks.style.outline=sah||!teks.value?'':'2px solid #e5484d'})}

// Daftar dokumen: tinggal tombol Lihat. Unduh Word (biru) dan Excel (hijau) ada di pratinjau
for(const b of $('d').querySelectorAll('button'))if(b.textContent!=='Lihat')b.remove();
gaya.textContent+=`aside #d .r button{flex:1}
#pv>.r button.unduh{font-size:17px;font-weight:700;padding:10px 22px;color:#fff;border:2px solid #fff;box-shadow:0 2px 8px #0008}
#pv>.r button.word{background:#1d5fbf}
#pv>.r button.excel{background:#147a42}`;
const viewWarna=view;
view=t=>{viewWarna(t);for(const b of $('pv').querySelectorAll('.r button'))if(b.textContent.includes('Unduh'))b.className=`unduh ${b.textContent.includes('Word')?'word':'excel'}`};

// Daftar dokumen lebih jelas
gaya.textContent+=`aside h2{font-size:21px}
aside #d{counter-reset:urut;gap:12px}
aside #d .r{counter-increment:urut;background:#fff;border:0;border-left:7px solid #ffc53d;border-radius:10px;padding:12px 14px;gap:10px}
aside #d .r b{font-size:18px;color:#08263a}
aside #d .r b::before{content:counter(urut) ". "}
aside #d .r button{background:#0a6c80;border:0;color:#fff;font-size:17px;font-weight:700;padding:9px}
aside #d .r button:hover{background:#08566a}`;
for(const b of $('d').querySelectorAll('button'))b.textContent='👁 Lihat';
const viewKelas=view;
view=t=>{viewKelas(t);for(const k of $('d').children)k.style.borderLeftColor=k.querySelector('b').textContent===t.label?'#e5484d':''};

// Tombol Lihat di jendela info: langsung buka pratinjau dokumennya
gaya.textContent+=`#info dl dt{display:flex;align-items:center;gap:10px}
#info dl dt button{margin-left:auto;background:#0a6c80;border:0;color:#fff;font-size:16px;padding:8px 18px}`;
for(const i of $('f').querySelectorAll('.tanda'))i.addEventListener('click',()=>{
for(const dt of info.querySelectorAll('dl dt')){const t=T.find(x=>x.label===dt.textContent);if(!t)continue;
const b=document.createElement('button');b.textContent='👁 Lihat';b.onclick=()=>{info.close();view(t)};dt.append(b)}});

// Proforma B/L: tanggal di "Place and date of issue" diperkecil (18pt jadi 12pt)
for(const t of T)if(t.name==='PROFORMA_BL')t.view.html=t.view.html.replace(/18\.0pt([^>]*>\s*<span[^>]*>\{\{date_bl\}\})/,'12.0pt$1');

// Teks panjang turun ke bawah: kotaknya otomatis meninggi (isi di dokumen tetap satu baris)
const panjang=['pol','pod','mv','area','cargo','consignee','agent'].map(k=>{const lama=$(k),a=document.createElement('textarea');
a.id=k;a.rows=1;a.value=lama.value;a.style.cssText='resize:none;overflow:hidden';lama.replaceWith(a);
a.addEventListener('keydown',e=>{if(e.key==='Enter'&&k!=='cargo')e.preventDefault()});
a.addEventListener('input',()=>{if(k!=='cargo'&&/[\r\n]/.test(a.value))a.value=a.value.replace(/[\r\n]+/g,' ')});
return a});
const tinggi=()=>panjang.forEach(a=>{a.style.height='auto';a.style.height=a.scrollHeight+2+'px'});
$('f').addEventListener('input',tinggi);
$('vessel').addEventListener('change',tinggi);
$('load').addEventListener('change',()=>setTimeout(tinggi,500));
for(const d of $('f').querySelectorAll('details'))d.addEventListener('toggle',tinggi);
addEventListener('resize',tinggi);
tinggi();

// Daftar dokumen dibuat sederhana: tanpa kartu putih dan garis warna
gaya.textContent+=`aside #d{gap:0}
aside #d .r{background:transparent;border:0;border-bottom:1px solid var(--l);border-radius:0;padding:12px 0;gap:10px;flex-wrap:nowrap;align-items:center}
aside #d .r b{flex:1;font-size:16px;font-weight:600;color:var(--t)}
aside #d .r button{flex:none;background:transparent;border:1px solid var(--l);color:var(--t);font-size:15px;font-weight:600;padding:6px 16px}
aside #d .r button:hover{background:#ffffff1a}`;
for(const b of $('d').querySelectorAll('button'))b.textContent='Lihat';

// Nama dokumen lebih jelas, seluruh baris bisa diklik
gaya.textContent+=`aside #d .r{border-bottom:1px solid #6f97ab;padding:14px 6px;cursor:pointer}
aside #d .r:hover{background:#ffffff14}
aside #d .r b{font-size:19px;font-weight:700;color:#fff}
aside #d .r button{border-color:#fff;color:#fff;font-size:16px}`;
for(const r of $('d').children)r.addEventListener('click',e=>{if(!e.target.closest('button'))r.querySelector('button').click()});

// Description of Goods banyak baris: ikut turun di pratinjau, Word, dan Excel
for(const t of T)t.view.html=t.view.html.replace(/align-items:flex-end(?=(?:(?!<div)[\s\S])*?\{\{cargo\}\})/g,'align-items:flex-start');
const makeSatuBaris=make;
make=async(t,x)=>{const baris=data().cargo.split(/\r?\n/);if(baris.length<2)return makeSatuBaris(t,x);
const z=await JSZip.loadAsync(t.files[x],{base64:true}),baca=n=>z.file(n).async('string');
if(x==='docx'){const n='word/document.xml';z.file(n,(await baca(n)).replace('{{cargo}}',()=>baris.map(esc).join('</w:t><w:br/><w:t xml:space="preserve">')))}
else{const nl='xl/worksheets/sheet1.xml',ns='xl/styles.xml';let lembar=await baca(nl);const n=baris.length-1;
if(t.name==='NOR')lembar=lembar.replace(/(<row r="18"[^>]*?) ht="[\d.]+"/,`$1 ht="${30+15*n}"`);
else{const [sel,akhir,huruf]={CARGO:['D11','',14],MATE:['A37','F37',16],PROFORMA_BL:['A30','F30',16],STOW:['K11','Q11',12]}[t.name]||[];
const m=sel&&lembar.match(new RegExp(`<c r="${sel}" s="(\\d+)"`));
if(m){let gaya2=await baca(ns);const isiXf=gaya2.match(/<cellXfs[^>]*>([\s\S]*?)<\/cellXfs>/)[1],xf=isiXf.match(/<xf [^>]*?(?:\/>|>[\s\S]*?<\/xf>)/g);
const baru=xf[+m[1]].replace(/<alignment[^>]*\/>/,'<alignment horizontal="left" vertical="top" wrapText="true"/>').replace('applyAlignment="false"','applyAlignment="true"');
gaya2=gaya2.replace('</cellXfs>',()=>baru+'</cellXfs>').replace(/(<cellXfs[^>]*count=")\d+/,`$1${xf.length+1}`);z.file(ns,gaya2);
lembar=lembar.replace(m[0],`<c r="${sel}" s="${xf.length}"`);
const r=sel.slice(1);lembar=lembar.replace(new RegExp(`<row r="${r}"[^>]*>`),row=>{const h=Number((row.match(/ ht="([\d.]+)"/)||[0,huruf*1.35])[1]);
return row.replace(/ ht="[\d.]+"| customHeight="\w+"/g,'').replace('<row ',`<row ht="${(h+huruf*1.35*n).toFixed(2)}" customHeight="true" `)});
if(akhir)lembar=lembar.includes('<mergeCells')?lembar.replace('</mergeCells>',`<mergeCell ref="${sel}:${akhir}"/></mergeCells>`).replace(/(<mergeCells[^>]*count=")(\d+)/,(a,b,c)=>b+(+c+1))
:lembar.replace('</sheetData>',`</sheetData><mergeCells count="1"><mergeCell ref="${sel}:${akhir}"/></mergeCells>`)}}
z.file(nl,lembar)}
return makeSatuBaris({...t,files:{[x]:await z.generateAsync({type:'base64'})}},x)};

// Pratinjau: Description of Goods yang panjang tidak menabrak isian lain
const viewRapi=view;
view=t=>{viewRapi(t);if(t.name!=='CARGO'&&t.name!=='STOW')return;const f=$('pv').querySelector('iframe');
const atur=()=>{const d=f.contentDocument,isi=data().cargo;if(!isi)return;
const sp=[...d.querySelectorAll('.s span')].find(e=>e.textContent===isi);if(!sp)return;
const kotak=sp.parentElement,s=kotak.parentElement,awal=kotak.offsetHeight;
sp.style.whiteSpace='pre-wrap';sp.style.width=(t.name==='CARGO'?kotak.offsetWidth:420)+'px';
if(t.name!=='STOW')return;
kotak.style.width=sp.style.width;
sp.style.lineHeight=awal+'px';
const lebih=sp.offsetHeight-awal;if(lebih<=0)return;
const atas=parseFloat(kotak.style.top),semua=[...s.children],dasar=Math.max(...semua.map(e=>parseFloat(e.style.top||0)+e.offsetHeight));
for(const e of semua)if(e!==kotak&&parseFloat(e.style.top)>atas+10)e.style.top=parseFloat(e.style.top)+lebih+'px';
kotak.style.height=sp.offsetHeight+'px';
const kiri=parseFloat(kotak.style.left),kanan=Math.max(...semua.filter(e=>Math.abs(parseFloat(e.style.top)+e.offsetHeight-atas-awal)<8).map(e=>parseFloat(e.style.left)+e.offsetWidth));
for(let i=2;i<=Math.round(sp.offsetHeight/awal);i++){const g=d.createElement('div');g.style.cssText=`left:${kiri-2}px;top:${atas+i*awal-1}px;width:${kanan-kiri+2}px;height:0;border-bottom:1px dashed #000`;s.append(g)}
s.style.transform+=` scale(${dasar/(dasar+lebih)})`};
f.addEventListener('load',()=>{atur();const lama=segar;segar=()=>{lama();atur()}})};

// Muat ulang halaman: kembalikan baris-baris Description of Goods (kotak satu baris tadi sempat menghapusnya)
try{const c=(JSON.parse(localStorage.getItem('dokumen_kapal'))||{}).cargo;if(typeof c==='string'){$('cargo').value=c;tinggi()}}catch{}
// NOR: kalimat tetap lurus, semua baris Description of Goods disambung jadi satu baris
const dataLengkap=data;
data=()=>{const o=dataLengkap();o.cargo_nor=o.cargo.split(/\r?\n/).map(b=>b.trim()).filter(Boolean).join(' ');return o};
const pakaiNamaSaja=s=>s.replace(/\{\{cargo\}\} ?”/g,'{{cargo_nor}}”');
for(const t of T)if(t.name==='NOR')t.view.html=pakaiNamaSaja(t.view.html);
const makeSemuaBaris=make;
make=async(t,x)=>{if(t.name!=='NOR')return makeSemuaBaris(t,x);
const z=await JSZip.loadAsync(t.files[x],{base64:true});
for(const n of ['word/document.xml','xl/sharedStrings.xml'])if(z.file(n))z.file(n,pakaiNamaSaja(await z.file(n).async('string')));
return makeSatuBaris({...t,files:{[x]:await z.generateAsync({type:'base64'})}},x)};

// Tambah & hapus vessel (daftar disimpan di browser)
try{const d=JSON.parse(localStorage.getItem('dokumen_kapal_daftar'));if(Array.isArray(d))V.splice(0,V.length,...d)}catch{}
const simpanDaftar=()=>{try{localStorage.setItem('dokumen_kapal_daftar',JSON.stringify(V))}catch{}};
function muatDaftar(){const s=$('vessel');while(s.options.length>1)s.remove(1);V.forEach((v,i)=>s.add(new Option(v.join(' / '),i)));susun();sinkron()}
muatDaftar();

const tombolVessel=document.createElement('div');
tombolVessel.className='r';
tombolVessel.style.cssText='display:flex;gap:8px';
tombolVessel.innerHTML='<button id="tambahVessel" style="flex:1">+ Tambah</button><button id="hapusVessel" style="flex:1;background:#c62f36;border-color:#c62f36;color:#fff">Hapus</button>';
sec.append(tombolVessel);

const popup=document.createElement('dialog');
popup.style.cssText='width:min(420px,92vw);padding:20px;border-radius:12px;border:1px solid var(--l);background:var(--c);color:var(--t)';
document.body.append(popup);
// Pop-up umum: isi = HTML, aksi = dijalankan saat tombol utama ditekan (kembalikan false agar tetap terbuka)
function tanya(judul,isi,teks,aksi){
popup.innerHTML=`<h2>${judul}</h2>${isi}<div class="r" style="justify-content:flex-end"><button id="batalPop" style="background:transparent;color:var(--t);border-color:var(--l)">${aksi?'Batal':'Tutup'}</button>${aksi?`<button id="okPop">${teks}</button>`:''}</div>`;
$('batalPop').onclick=()=>popup.close();
if(aksi){$('okPop').onclick=()=>{if(aksi()!==false)popup.close()};
popup.onkeydown=e=>{if(e.key==='Enter'&&e.target.tagName==='INPUT'){e.preventDefault();$('okPop').click()}}}
popup.showModal()}

$('tambahVessel').onclick=()=>tanya('Tambah vessel','<label>TUG BOAT<input id="tugBaru" placeholder="contoh: KSA 90"></label><label style="margin-top:10px">BARGE<input id="bargeBaru" placeholder="contoh: RMN 400"></label><p id="pesanPop" style="color:#e5484d"></p>','Simpan',()=>{
const rapi=(id,awal)=>{const n=$(id).value.toUpperCase().replace(new RegExp(`^\\s*${awal}\\b\\.?`),'').replace(/\//g,' ').replace(/\s+/g,' ').trim();return n&&`${awal}. ${n}`};
const tb=rapi('tugBaru','TB'),bg=rapi('bargeBaru','BG');
if(!tb||!bg){$('pesanPop').textContent='Isi nama tug boat dan barge.';return false}
if(V.some(v=>v[0]==tb&&v[1]==bg)){$('pesanPop').textContent='Vessel itu sudah ada di daftar.';return false}
V.push([tb,bg]);simpanDaftar();muatDaftar();
$('vessel').value=V.length-1;$('vessel').dispatchEvent(new Event('change'))});

$('hapusVessel').onclick=()=>{const pilih=$('vessel').value;
if(pilih==='')return tanya('Hapus vessel','<p>Pilih dulu vessel yang mau dihapus.</p>');
const i=Number(pilih),nama=V[i].join(' / '),kunci=V[i].join('/');
const aman=nama.replace(/&/g,'&amp;').replace(/</g,'&lt;');
tanya('Hapus vessel?',`<p><b>${aman}</b> akan dihapus dari daftar, beserta data tersimpannya.</p>`,'Ya, hapus',()=>{
V.splice(i,1);simpanDaftar();
try{const a=arsip();delete a[kunci];localStorage.setItem('dokumen_kapal_vessel',JSON.stringify(a))}catch{}
muatDaftar()})};

// CONSIGNEE masuk bagian "Data pengapalan ini" (termasuk di daftar info bagian)
$('f').children[1].querySelector('.g').append($('consignee').parentElement);
F[1][1].push(...F[0][1].splice(F[0][1].findIndex(x=>x[0]==='consignee'),1));
tinggi();

// Pilihan warna tema + kode warna (disimpan di browser)
const WARNA=[['Biru','#0f74b3'],['Biru tua','#243b91'],['Toska','#0e8a8a'],['Hijau','#2e8b57'],['Ungu','#6d4bb5'],['Merah marun','#a83250'],['Abu','#5b7083']];
const panelWarna=document.createElement('section');
panelWarna.innerHTML='<h2>Warna tampilan</h2><div class="warna"></div><div class="kode"><input type="color" id="pilihWarna" aria-label="Pilih warna"><input type="text" id="kodeWarna" maxlength="7" aria-label="Kode warna" placeholder="#0f74b3"></div>';
bar.append(panelWarna);
function pakaiWarna(w){w=w.trim().toLowerCase();if(w[0]!=='#')w='#'+w;if(!/^#[0-9a-f]{6}$/.test(w))return;
document.documentElement.style.setProperty('--dasar',w);$('pilihWarna').value=w;
if(document.activeElement!==$('kodeWarna'))$('kodeWarna').value=w;
for(const b of panelWarna.querySelectorAll('.warna button'))b.setAttribute('aria-pressed',b.dataset.w===w);
try{localStorage.setItem('dokumen_kapal_warna',w)}catch{}}
for(const [nama,w] of WARNA){const b=document.createElement('button');b.type='button';b.dataset.w=w;b.style.background=w;b.title=`${nama} ${w}`;b.setAttribute('aria-label',b.title);b.onclick=()=>pakaiWarna(w);panelWarna.querySelector('.warna').append(b)}
$('pilihWarna').oninput=e=>pakaiWarna(e.target.value);
$('kodeWarna').oninput=e=>pakaiWarna(e.target.value);
let warnaAwal='#0f74b3';try{warnaAwal=localStorage.getItem('dokumen_kapal_warna')||warnaAwal}catch{}
pakaiWarna(warnaAwal);

// Bantuan untuk pengguna baru: urutan kerja, nama tombol, keterangan simpan otomatis
const langkah=document.createElement('ol');langkah.className='langkah';
langkah.innerHTML='<li>Pilih vessel</li><li>Isi data</li><li>Lihat dan unduh dokumen</li>';
document.querySelector('.merek').after(langkah);
for(const b of $('d').querySelectorAll('button'))b.textContent='Lihat / Unduh';
const otomatis=document.createElement('small');otomatis.textContent='✓ Isian tersimpan otomatis di browser ini';
otomatis.style.cssText='display:block;width:100%;font-size:13px';
$('save').before(otomatis);
// Tombol .json hanya untuk cadangan / pindah komputer
$('save').textContent='Cadangkan data (.json)';
$('load').parentElement.firstChild.textContent='Buka file cadangan';

// Daftar vessel buatan sendiri: tiap baris punya tombol × untuk hapus
$('hapusVessel').remove();
const pilihan=$('vessel');pilihan.hidden=true;pilihan.style.display='none';
const tombolPilih=document.createElement('button');tombolPilih.type='button';tombolPilih.id='tombolPilih';tombolPilih.setAttribute('aria-expanded','false');
const daftar=document.createElement('div');daftar.id='daftarVessel';
const popVessel=document.createElement('dialog');popVessel.id='popVessel';
popVessel.innerHTML='<div class="kepala"><h2>Pilih vessel</h2><button type="button" id="tutupVessel">Tutup</button></div>';
popVessel.append(daftar);document.body.append(popVessel);
pilihan.after(tombolPilih);
$('tutupVessel').onclick=()=>popVessel.close();
popVessel.addEventListener('close',()=>tombolPilih.setAttribute('aria-expanded','false'));
popVessel.addEventListener('click',e=>{if(e.target===popVessel)popVessel.close()});
const labelVessel=()=>tombolPilih.textContent=`${pilihan.selectedOptions[0]?.text||'— lainnya (isi manual) —'} ▾`;
const buka=ya=>{tombolPilih.setAttribute('aria-expanded',ya);if(ya){isiDaftar();popVessel.showModal()}else popVessel.close()};
function tanyaHapus(i){const nama=V[i].join(' / '),kunci=V[i].join('/'),aman=nama.replace(/&/g,'&amp;').replace(/</g,'&lt;');
tanya('Hapus vessel?',`<p><b>${aman}</b> akan dihapus dari daftar, beserta data tersimpannya.</p>`,'Ya, hapus',()=>{
V.splice(i,1);simpanDaftar();
try{const a=arsip();delete a[kunci];localStorage.setItem('dokumen_kapal_vessel',JSON.stringify(a))}catch{}
muatDaftar();labelVessel()})}
function isiDaftar(){daftar.textContent='';
for(const o of pilihan.options){const baris=document.createElement('div'),nama=document.createElement('button');baris.className='baris';
nama.type='button';nama.textContent=o.text;if(o.value===pilihan.value)nama.setAttribute('aria-current','true');
nama.onclick=()=>{pilihan.value=o.value;pilihan.dispatchEvent(new Event('change'));labelVessel();buka(false)};
baris.append(nama);
if(o.value!==''){const x=document.createElement('button');x.type='button';x.className='x';x.textContent='×';x.title=x.ariaLabel=`Hapus ${V[o.value].join(' / ')}`;
x.onclick=()=>{buka(false);tanyaHapus(Number(o.value))};baris.append(x)}
daftar.append(baris)}}
tombolPilih.onclick=()=>buka(true);
$('f').addEventListener('input',labelVessel);
pilihan.addEventListener('change',labelVessel);
$('load').addEventListener('change',()=>setTimeout(labelVessel,500));
labelVessel();

// Undo / Redo untuk semua isian (maks. 100 langkah, selama halaman terbuka)
const potret=()=>JSON.stringify(Object.fromEntries(keys.map(k=>[k,$(k).value])));
let riwayat=[potret()],posisi=0,tunda=0;
const kotakUR=document.createElement('div');kotakUR.className='undo';
kotakUR.innerHTML='<button type="button" id="undo" title="Batalkan (Ctrl+Z)">↶ Undo</button><button type="button" id="redo" title="Ulangi (Ctrl+Y)">↷ Redo</button>';
langkah.append(kotakUR);
const aturTombol=()=>{$('undo').disabled=posisi===0&&!tunda;$('redo').disabled=posisi>=riwayat.length-1||!!tunda};
function rekam(){clearTimeout(tunda);tunda=0;const s=potret();
if(s!==riwayat[posisi]){riwayat=riwayat.slice(0,posisi+1);riwayat.push(s);if(riwayat.length>100)riwayat.shift();posisi=riwayat.length-1}
aturTombol()}
function jadwalkan(ms){clearTimeout(tunda);tunda=setTimeout(rekam,ms);aturTombol()}
function geser(n){if(tunda)rekam();const baru=posisi+n;if(baru<0||baru>=riwayat.length)return;
posisi=baru;isi(JSON.parse(riwayat[posisi]));tampilSemua();tinggi();sinkron();labelVessel();simpan();simpanVessel();perbarui();aturTombol()}
$('undo').onclick=()=>geser(-1);$('redo').onclick=()=>geser(1);
$('f').addEventListener('input',()=>jadwalkan(600));
$('vessel').addEventListener('change',()=>jadwalkan(50));
$('load').addEventListener('change',()=>setTimeout(rekam,600));
addEventListener('keydown',e=>{if(!(e.ctrlKey||e.metaKey)||document.querySelector('dialog[open]')||e.target.id==='kodeWarna')return;
const t=e.key.toLowerCase();if(t!=='z'&&t!=='y')return;
e.preventDefault();if(e.target.matches('input,textarea'))e.target.blur();geser(t==='y'||e.shiftKey?1:-1)});
aturTombol();

// Pop-up info: tombol tutup jadi ×
$('tutupInfo').textContent='×';$('tutupInfo').title='Tutup';$('tutupInfo').setAttribute('aria-label','Tutup');