<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>المصحف الشريف - صدقة جارية</title>
<link href="https://fonts.googleapis.com/css2?family=Amiri+Quran&family=Amiri:wght@400;700&display=swap" rel="stylesheet">
<style>
:root{--fs:26px;--ac:#b8912f;--hd:#1b4332;--bg:#efe6d0;--pg:#fbf6e9;--tx:#1d1a14;--ut:#2b2417}
[data-t=sepia]{--bg:#e4d3b0;--pg:#f1e3c3;--tx:#3b2a14;--ut:#3b2a14}
[data-t=green]{--bg:#cfe3d4;--pg:#e6f2e6;--tx:#14301f;--ut:#14301f}
[data-t=night]{--bg:#10161c;--pg:#1b2430;--tx:#e6dcc0;--ut:#cfc6ae;--hd:#0b1015}
[data-t=black]{--bg:#000;--pg:#000;--tx:#d9cfae;--ut:#cfc6ae;--hd:#000}
*{box-sizing:border-box}
body{margin:0;padding-bottom:70px;font-family:'Amiri','Traditional Arabic',Tahoma,serif;background:var(--bg);color:var(--ut)}
header{background:var(--hd) url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='40' height='40'%3E%3Cpath d='M20 4l4 10 10-4-4 10 10 4-10 4 4 10-10-4-4 10-4-10-10 4 4-10-10-4 10-4-4-10 10 4z' fill='none' stroke='%23d4af37' stroke-opacity='.35'/%3E%3C/svg%3E");color:#d4af37;display:flex;align-items:center;justify-content:space-between;padding:10px 14px;border-bottom:3px double #d4af37}
header h1{margin:0;font-size:22px;text-align:center;flex:1}header small{display:block;color:#fff;font-size:12px}
button,select,input{font-family:inherit;font-size:15px}
.ib{background:none;border:1px solid #d4af37;color:#d4af37;border-radius:50%;width:38px;height:38px;cursor:pointer}
nav{display:flex;justify-content:space-around;background:var(--hd);padding:8px 0}
nav button{background:none;border:none;color:#fff;font-weight:bold;padding:7px 14px;border-radius:20px;cursor:pointer}
nav button.active{background:#d4af37;color:#1b4332}
.wrap{max-width:640px;margin:0 auto;padding:10px}
.sec{display:none}.sec.on{display:block}
.tb{display:flex;gap:6px;align-items:center;margin-bottom:8px;flex-wrap:wrap}
.tb select,.tb input,.tb button,.card select{padding:8px;border-radius:8px;border:1px solid var(--ac);background:var(--pg);color:var(--tx)}
.tb input{width:64px;text-align:center}.tb select{flex:1;min-width:0}
.page{background:var(--pg);color:var(--tx);border:3px double var(--ac);box-shadow:inset 0 0 0 6px var(--pg),inset 0 0 0 7px var(--ac);border-radius:6px;padding:20px 16px;min-height:60vh;font-family:'Amiri Quran','Amiri','Traditional Arabic',serif;font-size:var(--fs);line-height:2.3;text-align:justify;text-align-last:center}
.ph,.ft{display:flex;justify-content:space-between;font-size:15px;color:var(--ac);font-family:Amiri,serif;border-bottom:1px solid var(--ac);margin-bottom:6px}
.ft{border:0;border-top:1px solid var(--ac);justify-content:center;margin:6px 0 0;padding-top:4px}
.sb{border:2px solid var(--ac);border-radius:10px;text-align:center;margin:10px 0;padding:2px;font-size:.85em;background:linear-gradient(90deg,transparent,color-mix(in srgb,var(--ac) 28%,transparent),transparent)}
.sb::before,.sb::after{content:' ۞ ';color:var(--ac)}
.bs{text-align:center;font-size:.9em}
.v{cursor:pointer;border-radius:6px}.v.on{background:color-mix(in srgb,var(--ac) 35%,transparent)}.v.sel{box-shadow:0 2px 0 var(--ac)}
.n{display:inline-flex;align-items:center;justify-content:center;min-width:1.6em;height:1.6em;border:1.5px solid var(--ac);border-radius:50%;font:.5em Amiri,serif;color:var(--ac);margin:0 .25em;vertical-align:middle}
.ld{text-align:center;color:var(--ac);font-size:16px}
#bar{position:fixed;bottom:0;left:0;right:0;background:var(--hd);display:flex;gap:6px;padding:8px;align-items:center;justify-content:center;border-top:2px solid #d4af37;z-index:5}
#bar button{background:none;border:1px solid #d4af37;color:#d4af37;border-radius:8px;padding:6px 10px;cursor:pointer}
#bar select{max-width:130px;padding:6px;border-radius:8px}
.card{background:var(--pg);color:var(--tx);border:1px solid var(--ac);border-radius:12px;padding:14px;margin-bottom:12px}
.card h3{margin:0 0 10px;color:var(--ac)}
.row{display:flex;justify-content:space-between;align-items:center;gap:8px;padding:8px 0;border-bottom:1px solid #8884}
.row button{background:var(--ac);border:none;color:#fff;border-radius:8px;padding:5px 12px;cursor:pointer}
.li{cursor:pointer}.li:active{background:#8883}
.sh{position:fixed;inset:0;background:#000a;display:none;z-index:9}.sh.on{display:flex;align-items:flex-end}
.sh>div{background:var(--pg);color:var(--tx);width:100%;max-height:85vh;overflow:auto;border-radius:16px 16px 0 0;padding:14px;border-top:3px double var(--ac)}
.th{display:flex;gap:8px;flex-wrap:wrap}.th button{flex:1;padding:10px;border-radius:8px;border:2px solid var(--ac);cursor:pointer}
#warm{position:fixed;inset:0;pointer-events:none;background:#ff8c00;mix-blend-mode:multiply;opacity:0;z-index:20}
#toast{position:fixed;top:80px;left:50%;transform:translateX(-50%);background:#000c;color:#fff;padding:8px 16px;border-radius:20px;display:none;z-index:30}
progress{height:14px;accent-color:var(--ac)}
</style>
</head>
<body data-t="paper">
<div id="warm"></div><div id="toast"></div>
<header><button class="ib" onclick="op('idx')" title="الفهرس">☰</button><h1>المصحف الشريف<small>صدقة جارية</small></h1><button class="ib" onclick="op('ap')" title="الألوان">🎨</button></header>
<nav>
<button id="btn-quran" class="active" onclick="showSection('quran')">المصحف الشريف</button>
<button id="btn-audio" onclick="showSection('audio')">التلاوات والصوتيات</button>
<button id="btn-settings" onclick="showSection('settings')">الإعدادات</button>
</nav>
<div class="wrap">
<div id="s-quran" class="sec on">
<div class="tb">
<button onclick="show(P+1)">▶ التالية</button><input id="pg-in" type="number" min="1" max="604" onchange="show(this.value)">
<button onclick="show(P-1)">السابقة ◀</button>
</div>
<div class="tb"><select id="sur" onchange="goSurah(+this.value)"></select><select id="juz" onchange="show(JP[this.value-1])"></select></div>
<div id="page" class="page"></div>
</div>
<div id="s-audio" class="sec">
<div class="card">
<h3>🎧 إدارة تحميل التلاوات</h3>
<p>حمّل التلاوة على الجهاز لتعمل دون إنترنت. <b>الحذيفي موصى به</b> (حجم أقل، أداء ممتاز).</p>
<div class="row">
<span>القارئ الحالي:</span>
<b id="cur-reciter">—</b>
</div>
<div class="row">
<span>حالة التحميل:</span>
<b id="dl-stat">—</b>
</div>
<progress id="dl-prog" value="0" max="6236" style="width:100%;margin:8px 0"></progress>
<div style="display:flex;gap:8px;flex-wrap:wrap;margin:8px 0">
<button class="ib" style="width:auto;padding:0 14px;color:var(--ac)" onclick="dlA()">⬇ تحميل القارئ الحالي كاملاً</button>
<button class="ib" style="width:auto;padding:0 14px;color:var(--ac)" onclick="cancelDownload()" id="dl-cancel" style="display:none">⏹ إيقاف</button>
</div>
<div id="dlp2" style="margin:8px 0;color:var(--ac)"></div>
</div>
<div class="card">
<h3>📚 تحميل قراء آخرين (اختياري)</h3>
<p><small>كل قارئ يستهلك مساحة كبيرة (~1-2GB). حمّل ما تحتاجه فقط.</small></p>
<div id="reciter-dl-list"></div>
</div>
<div class="card">
<h3>📖 فهرس السور</h3>
<div id="al"></div>
</div>
</div>
<div id="s-settings" class="sec">
<div class="card"><h3>📖 القراءة</h3>
<button class="ib" style="width:auto;padding:0 14px;color:var(--ac)" onclick="op('ap')">🎨 المظهر والألوان</button>
<p><button class="ib" id="dl" style="width:auto;padding:0 14px;color:var(--ac)" onclick="dlAll()">⬇ تحميل المصحف كاملاً للقراءة دون إنترنت</button></p><div id="dlp"></div></div>
<div class="card"><h3>💾 مساحة التخزين</h3>
<div class="row"><span>المستخدم:</span><b id="st-used">—</b></div>
<div class="row"><span>المتاح:</span><b id="st-avail">—</b></div>
<button class="ib" style="width:auto;padding:0 14px;color:var(--ac)" onclick="showStorage()">🔄 تحديث</button>
</div>
<div class="card"><h3>⚙️ التنبيه عند (فتح / إغلاق) الشاشة</h3>
<div class="row"><span>تلاوة صدى عند فتح الشاشة:</span><input type="checkbox" id="unlock-sound" checked onchange="saveSettings()"></div>
<div class="row"><span>تلاوة صدى عند إغلاق الشاشة:</span><input type="checkbox" id="lock-sound" checked onchange="saveSettings()"></div>
<p><label>اختر الصوت/الذكر للتنبيه: </label><select id="screen-sound-choice" onchange="saveSettings()"><option value="subhanallah">سبحان الله وبحمده</option><option value="alafasy_short">آية الكرسي بصوت العفاسي</option><option value="salawat">الصلاة على النبي ﷺ</option></select></p>
<small>* تعمل هذه الميزة عند تحويل التطبيق إلى APK وتثبيته.</small></div>
</div>
</div>
<div id="bar">
<button onclick="step(-1)">⏮</button><button id="pp" onclick="toggle()">▶</button><button onclick="step(1)">⏭</button>
<select id="rc" onchange="localStorage.rc=this.value;alist();updateCurReciter()">
<option value="Hudhaify_128kbps" selected>الحذيفي ⭐</option>
<option value="Alafasy_128kbps">مشاري العفاسي</option><option value="Abdul_Basit_Murattal_192kbps">عبد الباسط (مرتل)</option><option value="Minshawy_Murattal_128kbps">المنشاوي (مرتل)</option><option value="Husary_128kbps">الحصري</option><option value="Abdurrahmaan_As-Sudais_192kbps">السديس</option><option value="Saood_ash-Shuraym_128kbps">الشريم</option><option value="Abu_Bakr_Ash-Shaatree_128kbps">الشاطري</option><option value="Muhammad_Ayyoub_128kbps">محمد أيوب</option><option value="Hani_Rifai_192kbps">هاني الرفاعي</option>
</select>
<button onclick="bm()">🔖</button><button onclick="gbm()">📌</button><button onclick="share()">📤</button>
</div>
<div id="idx" class="sh" onclick="if(event.target==this)cl('idx')"><div><input id="q" placeholder="🔍 ابحث عن سورة" oninput="fl()" style="width:100%;padding:8px;margin-bottom:8px;background:var(--pg);color:var(--tx);border:1px solid var(--ac);border-radius:8px"><div id="il"></div></div></div>
<div id="ap" class="sh" onclick="if(event.target==this)cl('ap')"><div>
<h3 style="color:var(--ac)">🎨 المظهر وراحة العين</h3>
<div class="th"><button style="background:#fbf6e9;color:#1d1a14" onclick="setT('paper')">ورقي</button><button style="background:#f1e3c3;color:#3b2a14" onclick="setT('sepia')">سيبيا</button><button style="background:#e6f2e6;color:#14301f" onclick="setT('green')">أخضر هادئ</button><button style="background:#1b2430;color:#e6dcc0" onclick="setT('night')">ليلي</button><button style="background:#000;color:#d9cfae" onclick="setT('black')">أسود</button></div>
<p>حجم الخط <input type="range" min="18" max="44" id="fs" oninput="setFs(this.value)" style="width:100%"></p>
<p>فلتر دافئ (يقلل الضوء الأزرق) <input type="range" min="0" max="60" id="wm" oninput="setW(this.value)" style="width:100%"></p>
<p>لون الصفحة <input type="color" id="cp" oninput="setC('--pg',this.value)"> &nbsp; لون الخط <input type="color" id="ct" oninput="setC('--tx',this.value)"> &nbsp; <button onclick="resetC()">إعادة الضبط</button></p>
</div></div>
<script>
const N="الفاتحة,البقرة,آل عمران,النساء,المائدة,الأنعام,الأعراف,الأنفال,التوبة,يونس,هود,يوسف,الرعد,إبراهيم,الحجر,النحل,الإسراء,الكهف,مريم,طه,الأنبياء,الحج,المؤمنون,النور,الفرقان,الشعراء,النمل,القصص,العنكبوت,الروم,لقمان,السجدة,الأحزاب,سبأ,فاطر,يس,الصافات,ص,الزمر,غافر,فصلت,الشورى,الزخرف,الدخان,الجاثية,الأحقاف,محمد,الفتح,الحجرات,ق,الذاريات,الطور,النجم,القمر,الرحمن,الواقعة,الحديد,المجادلة,الحشر,الممتحنة,الصف,الجمعة,المنافقون,التغابن,الطلاق,التحريم,الملك,القلم,الحاقة,المعارج,نوح,الجن,المزمل,المدثر,القيامة,الإنسان,المرسلات,النبأ,النازعات,عبس,التكوير,الانفطار,المطففين,الانشقاق,البروج,الطارق,الأعلى,الغاشية,الفجر,البلد,الشمس,الليل,الضحى,الشرح,التين,العلق,القدر,البينة,الزلزلة,العاديات,القارعة,التكاثر,العصر,الهمزة,الفيل,قريش,الماعون,الكوثر,الكافرون,النصر,المسد,الإخلاص,الفلق,الناس".split(',');
const C=[7,286,200,176,120,165,206,75,129,109,123,111,43,52,99,128,111,110,98,135,112,78,118,64,77,227,93,88,69,60,34,30,73,54,45,83,182,88,75,85,54,53,89,59,37,35,38,29,18,45,60,49,62,55,78,96,29,22,24,13,14,11,11,18,12,12,30,52,52,44,28,28,20,56,40,31,50,40,46,42,29,19,36,25,22,17,19,26,30,20,15,21,11,8,8,19,5,8,8,11,11,8,3,9,5,4,7,3,6,3,5,4,5,6];
const SP=[1,2,50,77,106,128,151,177,187,208,221,235,249,255,262,267,282,293,305,312,322,332,342,350,359,367,377,385,396,404,411,415,418,428,434,440,446,453,458,467,477,483,489,496,499,502,507,511,515,518,520,523,526,528,531,534,537,542,545,549,551,553,554,556,558,560,562,564,566,568,570,572,574,575,577,578,580,582,583,585,586,587,587,589,590,591,591,592,593,594,595,595,596,596,597,597,598,598,599,599,600,600,601,601,601,602,602,602,603,603,603,604,604,604];
const JP=Array.from({length:30},(_,i)=>i?2+20*i:1);
const RECITERS=[
['Hudhaify_128kbps','الحذيفي ⭐'],
['Alafasy_128kbps','مشاري العفاسي'],
['Abdul_Basit_Murattal_192kbps','عبد الباسط (مرتل)'],
['Minshawy_Murattal_128kbps','المنشاوي (مرتل)'],
['Husary_128kbps','الحصري'],
['Abdurrahmaan_As-Sudais_192kbps','السديس'],
['Saood_ash-Shuraym_128kbps','الشريم'],
['Abu_Bakr_Ash-Shaatree_128kbps','الشاطري'],
['Muhammad_Ayyoub_128kbps','محمد أيوب'],
['Hani_Rifai_192kbps','هاني الرفاعي']
];
const $=id=>document.getElementById(id),ar=n=>String(n).replace(/\d/g,d=>'٠١٢٣٤٥٦٧٨٩'[d]),pad=n=>String(n).padStart(3,0);
const L=localStorage;let P=+L.p||1,sel=null,cur=null,cont=true,db,dlOn=false,dlCancelled=false,dlCurrentReciter=null;const mem={};
function toast(m){const t=$('toast');t.textContent=m;t.style.display='block';setTimeout(()=>t.style.display='none',2500)}
function showSection(s){['quran','audio','settings'].forEach(x=>{$('s-'+x).classList.toggle('on',x==s);$('btn-'+x).classList.toggle('active',x==s)})}
const op=i=>$(i).classList.add('on'),cl=i=>$(i).classList.remove('on');
/* ========== IndexedDB: مخزنان 'p' للصفحات و 'a' للصوت ========== */
const idbOpen=()=>new Promise(r=>{
  try{
    const q=indexedDB.open('quran',2);
    q.onupgradeneeded=()=>{
      const d=q.result;
      if(!d.objectStoreNames.contains('p'))d.createObjectStore('p');
      if(!d.objectStoreNames.contains('a'))d.createObjectStore('a');
    };
    q.onsuccess=()=>{db=q.result;r()};
    q.onerror=()=>r();
  }catch(e){r()}
});
const idbGet=(k,st='p')=>new Promise(r=>{
  if(!db)return r();
  const q=db.transaction(st).objectStore(st).get(k);
  q.onsuccess=()=>r(q.result);q.onerror=()=>r();
});
const idbSet=(k,v,st='p')=>new Promise(r=>{
  if(!db)return r();
  const t=db.transaction(st,'readwrite');
  t.objectStore(st).put(v,k);
  t.oncomplete=t.onerror=()=>r();
});
const idbDel=(k,st='a')=>new Promise(r=>{
  if(!db)return r();
  const t=db.transaction(st,'readwrite');
  t.objectStore(st).delete(k);
  t.oncomplete=t.onerror=()=>r();
});

/* ========== تحميل صفحات المصحف ========== */
async function getPage(n){if(mem[n])return mem[n];let v=await idbGet(n);if(!v){const r=await fetch('https://api.alquran.cloud/v1/page/'+n+'/quran-uthmani');const j=await r.json();v=j.data.ayahs.map(a=>[a.surah.number,a.numberInSurah,a.text,a.juz,a.hizbQuarter,a.sajda?1:0]);idbSet(n,v)}return mem[n]=v}
async function show(n){n=Math.min(604,Math.max(1,n|0));P=n;L.p=n;$('pg-in').value=n;const pg=$('page');pg.innerHTML='<p class="ld">جارٍ التحميل…</p>';
try{const v=await getPage(n);if(P!==n)return;let h=`<div class="ph"><span>الجزء ${ar(v[0][3])}</span><span>سورة ${N[v[0][0]-1]}</span></div>`;
v.forEach(([s,a,t,j,q,sj])=>{if(a==1){h+=`<div class="sb">سُورَةُ ${N[s-1]}</div>`;if(s!=1&&s!=9){h+='<div class="bs">بِسْمِ ٱللَّهِ ٱلرَّحْمَـٰنِ ٱلرَّحِيمِ</div>';t=t.split(' ').slice(4).join(' ')}}
h+=`<span class="v" data-s="${s}" data-a="${a}">${t} <span class="n">${ar(a)}</span>${sj?'<b style="color:var(--ac)">۩</b>':''} </span>`});
pg.innerHTML=h+`<div class="ft">${ar(n)}</div>`;$('juz').value=v[0][3];$('sur').value=v[0][0];getPage(n+1).catch(()=>{})}
catch(e){pg.innerHTML='<p class="ld">تعذر التحميل. تأكد من الاتصال بالإنترنت، أو حمّل المصحف من الإعدادات.</p>'}}
function goSurah(s){show(SP[s-1]);showSection('quran');cl('idx')}
$('page').onclick=e=>{const v=e.target.closest('.v');if(!v)return;document.querySelectorAll('.v.sel').forEach(x=>x.classList.remove('sel'));v.classList.add('sel');sel={s:+v.dataset.s,a:+v.dataset.a}};
let tx=0;$('page').ontouchstart=e=>tx=e.touches[0].clientX;$('page').ontouchend=e=>{const d=e.changedTouches[0].clientX-tx;if(Math.abs(d)>70)show(P+(d>0?1:-1))};
document.onkeydown=e=>{if(e.key=='ArrowLeft')show(P+1);if(e.key=='ArrowRight')show(P-1)};

/* ========== الصوت: تشغيل محلي أولاً ثم أونلاين ========== */
const aud=new Audio();
const url=(s,a,reciter)=>`https://everyayah.com/data/${reciter||$('rc').value}/${pad(s)}${pad(a)}.mp3`;

async function src(s,a,reciter,isBismillah=false){
  const r=reciter||$('rc').value;
  const k=isBismillah?r+'/bismillah':r+'/'+pad(s)+pad(a);
  const b=await idbGet(k,'a');
  return b?URL.createObjectURL(b):url(s,a,r);
}

async function play(s,a,c=true,reciter){
  const r=reciter||$('rc').value;
  cur={s,a,reciter:r};
  cont=c;
  const pre=a==1&&s!=1&&s!=9;
  aud._b=pre;
  aud.src=await src(pre?1:s,pre?1:a,r,pre);
  aud.play().catch(()=>{});
  $('pp').textContent='⏸';
  mark();
}

async function mark(){
  document.querySelectorAll('.v.on').forEach(e=>e.classList.remove('on'));
  const f=()=>document.querySelector(`.v[data-s="${cur.s}"][data-a="${cur.a}"]`);
  let el=f();
  if(!el&&P<604){await show(P+1);el=f()}
  if(el){el.classList.add('on');el.scrollIntoView({block:'center',behavior:'smooth'})}
}

aud.onended=async()=>{
  if(aud._b){
    aud._b=0;
    aud.src=await src(cur.s,cur.a,cur.reciter);
    aud.play();
    return;
  }
  const{s,a}=cur;
  if(a<C[s-1])play(s,a+1,cont,cur.reciter);
  else if(cont&&s<114)play(s+1,1,cont,cur.reciter);
  else stop();
};
aud.onerror=()=>{toast('تعذر تشغيل الصوت، تحقق من الإنترنت أو حمّل التلاوة');stop()};
function stop(){aud.pause();$('pp').textContent='▶'}
function toggle(){
  if(cur&&aud.src){
    if(aud.paused){aud.play();$('pp').textContent='⏸'}else stop();
    return;
  }
  const v=sel||(()=>{const e=document.querySelector('.v');return e&&{s:+e.dataset.s,a:+e.dataset.a}})();
  if(v)play(v.s,v.a);
}
function step(d){
  if(!cur)return toggle();
  let{s,a}=cur;a+=d;
  if(a<1){s=Math.max(1,s-1);a=C[s-1]}
  else if(a>C[s-1]){s=Math.min(114,s+1);a=1}
  play(s,a,cont,cur.reciter);
}
async function playSurah(s){await show(SP[s-1]);showSection('quran');play(s,1,false)}

/* ========== تحميل الصوت (محسّن) ========== */
function isSurahDownloaded(reciter,s){
  return L['d/'+reciter+'/'+s]==='1';
}

async function dlS(s,reciter){
  const r=reciter||$('rc').value;
  const st=$('dlp2');
  // قائمة الآيات: البسملة تُحفظ مرة واحدة بمفتاح موحّد
  const ls=[];
  if(s!=1&&s!=9)ls.push([1,1,'bismillah']);
  for(let a=1;a<=C[s-1];a++)ls.push([s,a,null]);
  let i=0;
  for(const[x,y,special]of ls){
    if(dlCancelled)throw new Error('cancelled');
    const k=special==='bismillah'?r+'/bismillah':r+'/'+pad(x)+pad(y);
    if(await idbGet(k,'a')){i++;continue}
    let ok=0;
    for(let t=0;t<3&&!ok;t++){
      try{
        const f=await fetch(url(x,y,r),{cache:'no-store'});
        if(!f.ok)throw new Error('HTTP '+f.status);
        const b=await f.blob();
        if(b.size<500)throw new Error('ملف تالف');
        await idbSet(k,b,'a');
        ok=1;
      }catch(e){
        await new Promise(z=>setTimeout(z,800*(t+1)));
      }
    }
    if(!ok){
      toast('توقف عند '+N[s-1]+' آية '+ar(y));
      return false;
    }
    st.textContent=`${N[s-1]}: ${ar(++i)} / ${ar(ls.length)}`;
  }
  L['d/'+r+'/'+s]='1';
  return true;
}

async function dlA(){
  if(dlOn){toast('تحميل جارٍ بالفعل');return}
  dlOn=true;dlCancelled=false;
  const r=$('rc').value;
  dlCurrentReciter=r;
  $('dl-cancel').style.display='inline-block';
  let done=0;
  const totalSurahs=114;
  for(let s=1;s<=114;s++){
    if(dlCancelled)break;
    if(isSurahDownloaded(r,s)){done++;continue}
    try{
      const ok=await dlS(s,r);
      if(!ok){break}
      done++;
      $('dl-stat').textContent=`${ar(done)} / ${ar(totalSurahs)} سورة`;
      $('dl-prog').value=done;
    }catch(e){
      if(e.message==='cancelled')break;
      toast('خطأ في التحميل: '+e.message);
      break;
    }
  }
  dlOn=false;
  $('dl-cancel').style.display='none';
  $('dlp2').textContent=dlCancelled?'⏸ تم الإيقاف':(done>=114?'✔ اكتمل التحميل':'⚠ اكتمل جزئياً');
  alist();
  renderReciterList();
}

function cancelDownload(){dlCancelled=true;toast('جارٍ الإيقاف...')}

/* ========== إدارة قائمة القراء للتحميل الاختياري ========== */
function renderReciterList(){
  $('reciter-dl-list').innerHTML=RECITERS.map(([val,name])=>{
    const downloaded=N.filter((_,i)=>isSurahDownloaded(val,i+1)).length;
    const pct=Math.round(downloaded/114*100);
    return `<div class="row">
      <span>${name}<br><small style="color:var(--ac)">${ar(downloaded)}/١١٤ سورة (${ar(pct)}%)</small></span>
      <span>
        <button onclick="dlReciter('${val}')">⬇ تحميل</button>
        ${downloaded>0?`<button onclick="clearReciter('${val}')" style="background:#a33">🗑</button>`:''}
      </span>
    </div>`;
  }).join('');
}

async function dlReciter(reciter){
  if(dlOn){toast('تحميل آخر جارٍ');return}
  const old=$('rc').value;
  $('rc').value=reciter;
  updateCurReciter();
  // استخدام dlA مع القارئ الجديد
  dlOn=false; // إعادة تعيين للسماح بالبدء
  await dlA();
  $('rc').value=old;
  updateCurReciter();
}

async function clearReciter(reciter){
  if(!confirm('حذف جميع تلاوات '+reciter+'؟'))return;
  for(let s=1;s<=114;s++){
    const key='d/'+reciter+'/'+s;
    if(L[key]){
      delete L[key];
      // حذف الآيات
      const ls=[];
      if(s!=1&&s!=9)ls.push('bismillah');
      for(let a=1;a<=C[s-1];a++)ls.push(pad(s)+pad(a));
      for(const k of ls){await idbDel(reciter+'/'+k,'a')}
    }
  }
  toast('تم الحذف');
  renderReciterList();
  alist();
}

function updateCurReciter(){
  const r=$('rc').value;
  const name=(RECITERS.find(x=>x[0]===r)||[r,r])[1];
  $('cur-reciter').textContent=name;
}

/* ========== فهرس السور في تبويب الصوت ========== */
function alist(){
  const r=$('rc').value;
  $('al').innerHTML=N.map((n,i)=>{
    const downloaded=isSurahDownloaded(r,i+1);
    return `<div class="row">
      <span>${ar(i+1)}. ${n}</span>
      <span>
        <button onclick="playSurah(${i+1})">▶</button>
        <button onclick="dlOneSurah(${i+1})" style="${downloaded?'background:#2a7':''}">${downloaded?'✔':'⬇'}</button>
      </span>
    </div>`;
  }).join('');
}

async function dlOneSurah(s){
  if(dlOn){toast('تحميل جارٍ');return}
  dlOn=true;dlCancelled=false;
  try{
    const ok=await dlS(s,$('rc').value);
    if(ok){toast('✔ تم تحميل '+N[s-1]);alist();renderReciterList()}
  }catch(e){}
  dlOn=false;
}

/* ========== العلامة والمشاركة ========== */
function bm(){L.bm=P;toast('تم حفظ العلامة في الصفحة '+ar(P))}
function gbm(){L.bm?show(+L.bm):toast('لا توجد علامة محفوظة')}
function share(){
  let t;
  if(sel){const e=document.querySelector(`.v[data-s="${sel.s}"][data-a="${sel.a}"]`);t=e.firstChild.nodeValue.trim()+` ﴿${N[sel.s-1]} ${ar(sel.a)}﴾`}
  else t=$('page').innerText;
  t+="\n\n(صدقة جارية)";
  navigator.share?navigator.share({title:'المصحف الشريف - صدقة جارية',text:t}):navigator.clipboard.writeText(t).then(()=>toast('تم النسخ'));
}

/* ========== الفهرس ========== */
function fl(){const q=$('q').value.trim();$('il').innerHTML=N.map((n,i)=>n.includes(q)?`<div class="row li" onclick="goSurah(${i+1})"><span>${ar(i+1)}. ${n}</span><small>${ar(C[i])} آية - ص ${ar(SP[i])}</small></div>`:'').join('')}
$('sur').innerHTML=N.map((n,i)=>`<option value="${i+1}">${ar(i+1)}. ${n}</option>`).join('');
$('juz').innerHTML=JP.map((p,i)=>`<option value="${i+1}">الجزء ${ar(i+1)}</option>`).join('');

/* ========== المظهر ========== */
function setT(t){document.body.dataset.t=t;L.t=t;resetC()}
function setFs(v){document.documentElement.style.setProperty('--fs',v+'px');L.fs=v}
function setW(v){$('warm').style.opacity=v/100;L.wm=v}
function setC(k,v){document.documentElement.style.setProperty(k,v);L[k]=v}
function resetC(){['--pg','--tx'].forEach(k=>{document.documentElement.style.removeProperty(k);L.removeItem(k)})}

function dlAll(){if(dlOn)return;dlOn=true;let n=0,done=0;const w=async()=>{while(n<604){const i=++n;for(let t=0;t<3;t++){try{await getPage(i);break}catch(e){await new Promise(r=>setTimeout(r,800))}}$('dlp').textContent=`تم تحميل ${ar(++done)} من ٦٠٤ صفحة`}};Promise.all([w(),w(),w()]).then(()=>{dlOn=false;$('dlp').textContent+=done>=604?' ✔ اكتمل':''})}

function saveSettings(){
  L.unlock_sound=$('unlock-sound').checked;
  L.lock_sound=$('lock-sound').checked;
  L.sound_choice=$('screen-sound-choice').value;
}

/* ========== مساحة التخزين ========== */
async function showStorage(){
  if(navigator.storage&&navigator.storage.estimate){
    const e=await navigator.storage.estimate();
    $('st-used').textContent=(e.usage/1024/1024).toFixed(1)+' MB';
    $('st-avail').textContent=(e.quota/1024/1024/1024).toFixed(2)+' GB';
  }else{
    $('st-used').textContent='غير متاح';
    $('st-avail').textContent='غير متاح';
  }
}

/* ========== التهيئة ========== */
(async()=>{
  if(L.t)document.body.dataset.t=L.t;
  if(L.fs)setFs(L.fs);
  $('fs').value=L.fs||26;
  if(L.wm){setW(L.wm);$('wm').value=L.wm}
  ['--pg','--tx'].forEach(k=>L[k]&&setC(k,L[k]));
  if(L.rc)$('rc').value=L.rc;
  if(L.unlock_sound)$('unlock-sound').checked=L.unlock_sound=='true';
  if(L.lock_sound)$('lock-sound').checked=L.lock_sound=='true';
  if(L.sound_choice)$('screen-sound-choice').value=L.sound_choice;
  fl();
  await idbOpen();
  updateCurReciter();
  alist();
  renderReciterList();
  showStorage();
  show(P);
  if(navigator.storage&&navigator.storage.persist)navigator.storage.persist();
})();
</script>
</body>
</html>