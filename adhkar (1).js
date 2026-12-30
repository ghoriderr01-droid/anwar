(function(){
const $=id=>document.getElementById(id);
const st=document.createElement("style");st.textContent="#bar{position:fixed;bottom:0;left:0;right:0;z-index:3;display:flex;background:#06251c;padding:6px 8px calc(6px + env(safe-area-inset-bottom))}\n#bar button{flex:1;background:none;border:0;color:#cfe0da}\n#bar button.on{background:#f1d27a!important;color:#06251c!important;font-weight:bold}\nfooter{bottom:calc(64px + env(safe-area-inset-bottom));padding-bottom:10px}\nbody{padding-bottom:90px}body.open{padding-bottom:270px}\n#az{max-width:640px;margin:auto;padding:16px}\n#az h2{text-align:center;margin:0 0 12px}\n.grid{display:grid;grid-template-columns:1fr 1fr;gap:12px}\n.cat{background:linear-gradient(160deg,#0f5538,#04291c);color:#fff;text-align:right;border-radius:20px;padding:16px;min-height:140px}\n.cat.wide{grid-column:1/-1}\n.cat i{display:flex;width:52px;height:52px;border-radius:50%;align-items:center;justify-content:center;font-style:normal;font-size:1.6rem;margin-right:auto}\n.cat b{display:block;font-size:1.4rem}\n.z{display:block;width:100%;text-align:center;border-radius:18px;padding:16px;margin-top:10px;font-size:1.25rem;line-height:2.1}\n.z small{display:block;color:var(--acc);font-weight:bold}\n.z.done{opacity:.45}\n";document.head.append(st);
document.querySelector("footer").insertAdjacentHTML("beforebegin","<section id=\"az\" hidden></section>\n<nav id=\"bar\"><button id=\"tq\" class=\"on\">📖 القرآن</button><button id=\"ta\">📿 الأذكار</button></nav>\n");

const K="اللَّهُ لَا إِلَٰهَ إِلَّا هُوَ الْحَيُّ الْقَيُّومُ ۚ لَا تَأْخُذُهُ سِنَةٌ وَلَا نَوْمٌ ۚ لَّهُ مَا فِي السَّمَاوَاتِ وَمَا فِي الْأَرْضِ ۗ مَن ذَا الَّذِي يَشْفَعُ عِندَهُ إِلَّا بِإِذْنِهِ ۚ يَعْلَمُ مَا بَيْنَ أَيْدِيهِمْ وَمَا خَلْفَهُمْ ۖ وَلَا يُحِيطُونَ بِشَيْءٍ مِّنْ عِلْمِهِ إِلَّا بِمَا شَاءَ ۚ وَسِعَ كُرْسِيُّهُ السَّمَاوَاتِ وَالْأَرْضَ ۖ وَلَا يَئُودُهُ حِفْظُهُمَا ۚ وَهُوَ الْعَلِيُّ الْعَظِيمُ";
const Q=["قُلْ هُوَ اللَّهُ أَحَدٌ ۝ اللَّهُ الصَّمَدُ ۝ لَمْ يَلِدْ وَلَمْ يُولَدْ ۝ وَلَمْ يَكُن لَّهُ كُفُوًا أَحَدٌ","قُلْ أَعُوذُ بِرَبِّ الْفَلَقِ ۝ مِن شَرِّ مَا خَلَقَ ۝ وَمِن شَرِّ غَاسِقٍ إِذَا وَقَبَ ۝ وَمِن شَرِّ النَّفَّاثَاتِ فِي الْعُقَدِ ۝ وَمِن شَرِّ حَاسِدٍ إِذَا حَسَدَ","قُلْ أَعُوذُ بِرَبِّ النَّاسِ ۝ مَلِكِ النَّاسِ ۝ إِلَٰهِ النَّاسِ ۝ مِن شَرِّ الْوَسْوَاسِ الْخَنَّاسِ ۝ الَّذِي يُوَسْوِسُ فِي صُدُورِ النَّاسِ ۝ مِنَ الْجِنَّةِ وَالنَّاسِ"];
const q3=c=>Q.map(t=>[t,c]);
const sayyid=["اللَّهُمَّ أَنْتَ رَبِّي لَا إِلَهَ إِلَّا أَنْتَ، خَلَقْتَنِي وَأَنَا عَبْدُكَ، وَأَنَا عَلَى عَهْدِكَ وَوَعْدِكَ مَا اسْتَطَعْتُ، أَعُوذُ بِكَ مِنْ شَرِّ مَا صَنَعْتُ، أَبُوءُ لَكَ بِنِعْمَتِكَ عَلَيَّ، وَأَبُوءُ بِذَنْبِي، فَاغْفِرْ لِي فَإِنَّهُ لَا يَغْفِرُ الذُّنُوبَ إِلَّا أَنْتَ",1];
const day=(a,b,c,d)=>[[K,1],...q3(3),[a+" وَالْحَمْدُ لِلَّهِ، لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ",1],[b,1],sayyid,["بِسْمِ اللَّهِ الَّذِي لَا يَضُرُّ مَعَ اسْمِهِ شَيْءٌ فِي الْأَرْضِ وَلَا فِي السَّمَاءِ وَهُوَ السَّمِيعُ الْعَلِيمُ",3],["رَضِيتُ بِاللَّهِ رَبًّا، وَبِالْإِسْلَامِ دِينًا، وَبِمُحَمَّدٍ صَلَّى اللَّهُ عَلَيْهِ وَسَلَّمَ نَبِيًّا",3],["يَا حَيُّ يَا قَيُّومُ بِرَحْمَتِكَ أَسْتَغِيثُ، أَصْلِحْ لِي شَأْنِي كُلَّهُ، وَلَا تَكِلْنِي إِلَى نَفْسِي طَرْفَةَ عَيْنٍ",1],...c,["سُبْحَانَ اللَّهِ وَبِحَمْدِهِ",100],...d];
const A=[
["أذكار الصباح","☀️","#e07800",day("أَصْبَحْنَا وَأَصْبَحَ الْمُلْكُ لِلَّهِ","اللَّهُمَّ بِكَ أَصْبَحْنَا، وَبِكَ أَمْسَيْنَا، وَبِكَ نَحْيَا، وَبِكَ نَمُوتُ، وَإِلَيْكَ النُّشُورُ",[],[["اللَّهُمَّ إِنِّي أَسْأَلُكَ عِلْمًا نَافِعًا، وَرِزْقًا طَيِّبًا، وَعَمَلًا مُتَقَبَّلًا",1]])],
["أذكار المساء","🌙","#4338ca",day("أَمْسَيْنَا وَأَمْسَى الْمُلْكُ لِلَّهِ","اللَّهُمَّ بِكَ أَمْسَيْنَا، وَبِكَ أَصْبَحْنَا، وَبِكَ نَحْيَا، وَبِكَ نَمُوتُ، وَإِلَيْكَ الْمَصِيرُ",[["أَعُوذُ بِكَلِمَاتِ اللَّهِ التَّامَّاتِ مِنْ شَرِّ مَا خَلَقَ",3]],[])],
["بعد الصلاة","🤲","#15803d",[["أَسْتَغْفِرُ اللَّهَ",3],["اللَّهُمَّ أَنْتَ السَّلَامُ وَمِنْكَ السَّلَامُ، تَبَارَكْتَ يَا ذَا الْجَلَالِ وَالْإِكْرَامِ",1],["سُبْحَانَ اللَّهِ",33],["الْحَمْدُ لِلَّهِ",33],["اللَّهُ أَكْبَرُ",33],["لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ",1],[K,1],...q3(1),["اللَّهُمَّ أَعِنِّي عَلَى ذِكْرِكَ وَشُكْرِكَ وَحُسْنِ عِبَادَتِكَ",1]]],
["أذكار النوم","✨","#7c3aed",[[K,1],...q3(3),["بِاسْمِكَ اللَّهُمَّ أَمُوتُ وَأَحْيَا",1],["اللَّهُمَّ قِنِي عَذَابَكَ يَوْمَ تَبْعَثُ عِبَادَكَ",3],["سُبْحَانَ اللَّهِ",33],["الْحَمْدُ لِلَّهِ",33],["اللَّهُ أَكْبَرُ",34]]]];
function cats(){
  const z=$("az");z.innerHTML='<h2>الأذكار</h2><div class="grid"></div>';
  A.forEach((c,i)=>{const b=document.createElement("button");b.className="cat"+(i<2?" wide":"");b.innerHTML='<i style="background:'+c[2]+'">'+c[1]+"</i><b>"+c[0]+"</b>"+c[3].length+" ذكرًا ودعاءً";b.onclick=()=>open_(c);z.lastChild.append(b)});
}
function open_(c){
  const z=$("az");z.innerHTML="<button>رجوع إلى الأقسام</button><h2>"+c[0]+"</h2>";z.firstChild.onclick=cats;
  c[3].forEach(([t,n])=>{let left=n;const b=document.createElement("button"),s=document.createElement("small");b.className="z";b.textContent=t;s.textContent="التكرار: "+n;b.append(s);
    b.onclick=()=>{if(!left)return;left--;s.textContent=left?"المتبقي: "+left:"✅ تم";if(!left){b.classList.add("done");if(navigator.vibrate)navigator.vibrate(60)}};z.append(b)});
  scrollTo(0,0);
}
function tab(a){
  $("az").hidden=!a;$("list").hidden=a;document.querySelector("header").hidden=a;$("list").nextElementSibling.hidden=a;
  $("ta").className=a?"on":"";$("tq").className=a?"":"on";if(a)cats();scrollTo(0,0);
}
$("ta").onclick=()=>tab(true);$("tq").onclick=()=>tab(false);
})();
(function(){
const $=id=>document.getElementById(id);
const a=$("a"),f=document.querySelector("footer");
if(!a||!f||$("pp"))return;
const st=document.createElement("style");
st.textContent=`
footer{background:linear-gradient(160deg,var(--r),#101c33)!important;color:#fff;border-top:3px solid #f1d27a!important;border-radius:26px 26px 0 0;padding:10px 18px 12px!important;box-shadow:0 -6px 24px #0006}
footer button{color:#fff;background:#ffffff1f;border:1px solid #ffffff33;border-radius:16px}
#now{font-size:1.2rem;font-weight:bold;color:#ffe08a;padding:0 44px;line-height:1.8}
#mn{position:absolute;left:12px;top:10px;width:38px;height:38px;padding:0}
#seek{width:100%;padding:0;border:0;background:none;accent-color:#f1d27a}
.tm{display:flex;justify-content:space-between;font-size:.85rem;opacity:.85}
.ct{display:flex;justify-content:center;align-items:center;gap:22px;margin:2px 0 8px}
.ct button{min-width:84px;padding:6px 10px}
.ct #pp{min-width:0;width:62px;height:62px;border-radius:50%;background:#f1d27a;color:#10241c;border:0;font-size:1.5rem}
.sv{display:flex;gap:8px}.sv button{flex:1;font-size:.8rem;padding:6px}
footer.mini .hd{display:none}
body.open{padding-bottom:350px}`;
document.head.append(st);
const el=(t,c)=>{const e=document.createElement(t);if(c)e.className=c;return e};
const btn=(id,txt,label)=>{const b=el("button");b.id=id;b.textContent=txt;b.setAttribute("aria-label",label);return b};
const mn=btn("mn","⌄","تصغير المشغل"),pp=btn("pp","▶","تشغيل");
const seek=el("input");seek.id="seek";seek.type="range";seek.min=0;seek.max=1000;seek.value=0;seek.setAttribute("aria-label","موضع التلاوة");
const tm=el("div","tm"),t1=el("span"),t2=el("span");tm.dir="ltr";t1.textContent=t2.textContent="0:00";tm.append(t1,t2);
const mid=el("div","hd");mid.dir="ltr";mid.append(seek,tm);
const ct=el("div","ct"),sv=el("div","sv hd"),old=[...f.querySelectorAll(".nav")];
$("prev").textContent="⏮ السابقة";$("next").textContent="التالية ⏭";
ct.append($("prev"),pp,$("next"));sv.append($("save"),$("saveall"));
old.forEach(o=>o.remove());a.controls=false;a.style.display="none";
f.append(mn,mid,ct,sv);
const fmt=s=>{if(!isFinite(s))return"0:00";s=Math.floor(s);const h=Math.floor(s/3600),m=Math.floor(s/60)%60,x=String(s%60).padStart(2,"0");return h?h+":"+String(m).padStart(2,"0")+":"+x:m+":"+x};
const upd=()=>{t1.textContent=fmt(a.currentTime);t2.textContent=fmt(a.duration);seek.value=a.duration?a.currentTime/a.duration*1000:0};
["timeupdate","durationchange","emptied"].forEach(e=>a.addEventListener(e,upd));
const icon=()=>{pp.textContent=a.paused?"▶":"❚❚";pp.setAttribute("aria-label",a.paused?"تشغيل":"إيقاف مؤقت")};
["play","pause","emptied","ended"].forEach(e=>a.addEventListener(e,icon));
pp.onclick=()=>a.paused?a.play().catch(()=>{}):a.pause();
seek.oninput=()=>{if(isFinite(a.duration))a.currentTime=seek.value/1000*a.duration};
const mini=v=>{f.classList.toggle("mini",v);mn.textContent=v?"⌃":"⌄"};
mn.onclick=()=>mini(!f.classList.contains("mini"));
if($("ta")){$("ta").addEventListener("click",()=>mini(true));$("tq").addEventListener("click",()=>mini(false))}
})();
(function(){
const $=id=>document.getElementById(id),bar=$("bar");
if(!bar||$("sl"))return;
const store=(k,v)=>{try{if(v===undefined)return localStorage.getItem(k);localStorage.setItem(k,v)}catch(e){return null}};
const st=document.createElement("style");
st.textContent=`#sl,#rs{max-width:640px;margin:auto;padding:16px;text-align:center}
.bx{background:linear-gradient(160deg,#0f5538,#04291c);color:#fff;border-radius:22px;padding:16px;margin-bottom:12px}
.bx b{display:block;font-size:2rem;color:#f1d27a}
.pr{display:flex;justify-content:space-between;background:var(--card);border:1px solid var(--line);border-radius:14px;padding:12px 16px;margin-bottom:6px}
.pr.on{background:#f1d27a;color:#06251c;font-weight:bold}
#sl select,#sl .b{width:100%;margin-bottom:8px;font:inherit;color:inherit;background:var(--card);border:1px solid var(--line);border-radius:12px;padding:10px}`;
document.head.append(st);
$("az").insertAdjacentHTML("afterend",'<section id="rs" hidden><div class="bx" id="rm"></div></section><section id="sl" hidden><div class="bx" id="nx"></div><select id="city" aria-label="المدينة"></select><button class="b" id="gps">📍 استخدم موقعي</button><div id="pt"></div><button class="b" id="ad"></button><p><small>المواقيت حسب طريقة الهيئة المصرية للمساحة، قارنها بأذان مسجدك. الأذان يعمل والتطبيق مفتوح فقط.</small></p></section>');
bar.insertAdjacentHTML("beforeend",'<button id="tp">🕌 الصلاة</button><button id="tr">🌙 رمضان</button>');
const C=[["الخرطوم",15.5007,32.5599],["أم درمان",15.6445,32.4777],["بورتسودان",19.6158,37.2164],["ود مدني",14.4012,33.5199],["الأبيض",13.1842,30.2167],["كسلا",15.451,36.4],["عطبرة",17.702,33.986],["دنقلا",19.18,30.48],["الفاشر",13.628,25.35],["نيالا",12.05,24.88],["مكة المكرمة",21.4225,39.8262],["القاهرة",30.0444,31.2357]];
C.forEach((c,i)=>$("city").add(new Option(c[0],i)));
let loc;try{loc=JSON.parse(store("loc"))}catch(e){}
loc=loc||[C[0][1],C[0][2]];
const si=C.findIndex(c=>c[1]===loc[0]&&c[2]===loc[1]);
if(si<0)$("city").add(new Option("موقعي","me"),0);$("city").value=si<0?"me":si;
const R=Math.PI/180,sin=d=>Math.sin(d*R),cos=d=>Math.cos(d*R),fix=(a,n)=>(a%n+n)%n;
function times(date,[lat,lng]){
  const base=Date.UTC(date.getFullYear(),date.getMonth(),date.getDate()),d=base/86400000+2440587.5-2451545+.5-lng/360;
  const g=fix(357.529+.98560028*d,360),q=fix(280.459+.98564736*d,360),L=fix(q+1.915*sin(g)+.02*sin(2*g),360),e=23.439-36e-8*d;
  const dec=Math.asin(sin(e)*sin(L))/R,ra=fix(Math.atan2(cos(e)*sin(L),cos(L))/R/15,24);
  let eq=q/15-ra;eq=fix(eq+12,24)-12;
  const noon=12-eq-lng/15,H=alt=>Math.acos((sin(alt)-sin(lat)*sin(dec))/(cos(lat)*cos(dec)))/R/15;
  const asr=H(Math.atan(1/(1+Math.tan(Math.abs(lat-dec)*R)))/R);
  return [["الفجر",noon-H(-19.5)],["الشروق",noon-H(-.833)],["الظهر",noon+1/60],["العصر",noon+asr],["المغرب",noon+H(-.833)],["العشاء",noon+H(-17.5)]].map(([n,h])=>[n,new Date(base+Math.round(h*60)*60000)]);
}
const hij=d=>{const p=new Intl.DateTimeFormat("en-u-ca-islamic-umalqura",{day:"numeric",month:"numeric"}).formatToParts(d);return{d:+p.find(x=>x.type==="day").value,m:+p.find(x=>x.type==="month").value}};
const left=ms=>{const s=Math.max(0,Math.floor(ms/1000)),p=n=>String(n).padStart(2,"0");return p(Math.floor(s/3600))+":"+p(Math.floor(s/60)%60)+":"+p(s%60)};
function ramadan(now,today){
  const h=hij(now);
  if(h.m===9){const fajr=today[0][1],mag=today[4][1],tm=new Date(now);tm.setDate(tm.getDate()+1);
    const [t,label]=now<fajr?[fajr,"متبقي للإمساك (الفجر)"]:now<mag?[mag,"متبقي للإفطار"]:[times(tm,loc)[0][1],"متبقي للسحور"];
    return "🌙 اليوم "+h.d+" من رمضان"+(h.d>=21?" · العشر الأواخر":"")+"<b>"+left(t-now)+"</b>"+label}
  if(h.m===10&&h.d<=3)return "🎉<b>عيد مبارك</b>تقبل الله منا ومنكم";
  const t=new Date(now.getFullYear(),now.getMonth(),now.getDate());let n=0;
  while(n<400&&hij(new Date(t.getTime()+n*864e5+432e5)).m!==9)n++;
  const ms=new Date(t.getFullYear(),t.getMonth(),t.getDate()+n)-now;
  return "🌙 متبقي على رمضان<b>"+Math.floor(ms/864e5)+" يوم</b>"+left(ms%864e5)+"<br><small>حسب تقويم أم القرى، ويتأكد برؤية الهلال</small>";
}
const adhan=new Audio("adhan.mp3");let on=store("adhan")==="1",last="",cache="";
if(window.caches)(async()=>{try{const c=await caches.open("quran-audio");let r=await c.match("adhan.mp3");if(!r){r=await fetch("adhan.mp3");if(!r.ok)return;await c.put("adhan.mp3",r.clone())}adhan.src=URL.createObjectURL(await r.blob())}catch(e){}})();
const label=()=>$("ad").textContent=on?"🔔 الأذان مفعل (اضغط للإيقاف)":"🔕 تفعيل الأذان";label();
let ready=false;
const unlock=()=>{if(!on||ready||!adhan.paused)return;adhan.muted=true;adhan.play().then(()=>{adhan.pause();adhan.currentTime=0;adhan.muted=false;ready=true}).catch(()=>{adhan.muted=false})};
addEventListener("click",unlock);
$("ad").onclick=()=>{on=!on;store("adhan",on?"1":"0");label();adhan.pause();adhan.currentTime=0;unlock()};
const tb=document.createElement("button");tb.className="b";tb.textContent="▶ تجربة صوت الأذان";$("ad").after(tb);
tb.onclick=e=>{e.stopPropagation();if(adhan.paused){adhan.muted=false;adhan.play().catch(()=>tb.textContent="تعذّر تشغيل adhan.mp3")}else{adhan.pause();adhan.currentTime=0}};
adhan.onplay=()=>{if(!adhan.muted)tb.textContent="⏹ إيقاف الأذان"};adhan.onpause=()=>tb.textContent="▶ تجربة صوت الأذان";
function tick(){
  const now=new Date(),today=times(now,loc),pr=today.filter((x,i)=>i!==1);
  let next=pr.find(x=>x[1]>now);
  if(!next){const t=new Date(now);t.setDate(t.getDate()+1);next=times(t,loc)[0]}
  const hit=pr.find(x=>now>=x[1]&&now-x[1]<60000);
  if(on&&hit&&last!==+hit[1]){last=+hit[1];if($("a"))$("a").pause();adhan.muted=false;adhan.currentTime=0;adhan.play().catch(()=>{})}
  $("hc").textContent="🕌 متبقي على صلاة "+next[0]+": "+left(next[1]-now);
  if($("sl").hidden&&$("rs").hidden)return;
  $("nx").innerHTML="الصلاة القادمة: "+next[0]+"<b>"+left(next[1]-now)+"</b>";
  try{$("rm").innerHTML=ramadan(now,today)}catch(e){$("rm").hidden=true}
  const h=today.map(([n,t])=>'<div class="pr'+(n===next[0]?" on":"")+'"><span>'+n+"</span><span>"+t.toLocaleTimeString("ar-EG",{hour:"numeric",minute:"2-digit"})+"</span></div>").join("");
  if(h!==cache){$("pt").innerHTML=cache=h}
}
const save=v=>{loc=v;store("loc",JSON.stringify(v));tick()};
$("city").onchange=()=>{const c=C[$("city").value];if(c)save([c[1],c[2]])};
$("gps").onclick=()=>{if(!navigator.geolocation){$("gps").textContent="الموقع غير متاح، اختر المدينة";return}
  navigator.geolocation.getCurrentPosition(p=>{if($("city").value!=="me"&&!$("city").querySelector('[value="me"]'))$("city").add(new Option("موقعي","me"),0);$("city").value="me";save([p.coords.latitude,p.coords.longitude])},()=>$("gps").textContent="تعذّر تحديد الموقع، اختر المدينة")};
function show(v){
  $("sl").hidden=v!=="sl";$("rs").hidden=v!=="rs";$("tp").className=v==="sl"?"on":"";$("tr").className=v==="rs"?"on":"";
  if(!v)return;
  $("az").hidden=true;$("list").hidden=true;$("list").nextElementSibling.hidden=true;document.querySelector("header").hidden=true;
  $("ta").className=$("tq").className="";const f=document.querySelector("footer");f.classList.add("mini");tick();scrollTo(0,0);
}
$("tp").onclick=()=>show("sl");$("tr").onclick=()=>show("rs");
["ta","tq"].forEach(id=>$(id).addEventListener("click",()=>show(false)));
document.querySelector("header").insertAdjacentHTML("afterbegin",'<button id="hc" style="display:block;width:100%;border:0;border-radius:0;background:#04291c;color:#f1d27a;font-weight:bold;padding:10px"></button>');
$("hc").onclick=()=>show("sl");tick();
setInterval(tick,1000);
})();
(function(){
const $=id=>document.getElementById(id),bar=$("bar");
const st=document.createElement("style");
st.textContent=`#hm{max-width:640px;margin:auto;padding:14px 14px 20px;text-align:center}
#hm button{font:inherit;color:inherit;border:1px solid #d5e3e0;background:#fff;border-radius:18px;padding:12px}
#hm #h1{width:100%;background:linear-gradient(160deg,#0f5538,#04291c);color:#f1d27a;border:0;font-size:1.3rem;font-weight:bold;padding:24px 10px}
#hm #h2{width:100%;margin-top:10px}
.g4{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin:10px 0}.g4 button{font-size:1.2rem;padding:18px 6px!important}
.cd{border:2px double #c9a227;border-radius:18px;padding:12px;line-height:2;background:#fff;margin-bottom:10px}
#bar button{font-size:.75rem;padding:8px 2px}`;
document.head.append(st);
$("az").insertAdjacentHTML("beforebegin",'<section id="hm"><button id="h1"></button><button id="h2"></button><div class="g4"><button data-t="tq">📖<br>القرآن</button><button data-t="ta">📿<br>الأذكار</button><button data-t="tp">🕌<br>الصلاة</button><button data-t="tr">🌙<br>رمضان</button></div><div class="cd"><b>آية اليوم</b><div id="ay"></div><button id="sh">📤 مشاركة</button></div><div class="cd">🤲 صدقة جارية عن أبي (الصديق مصطفى إبراهيم) رحمه الله وغفر له</div><p style="line-height:1.9">تم التطوير بواسطة غازي الصديق<br><span dir="ltr">Developed by Ghazi Al-Siddiq</span></p></section>');
bar.insertAdjacentHTML("afterbegin",'<button id="th">🏠 الرئيسية</button>');
const V=[["إِنَّ اللَّهَ مَعَ الصَّابِرِينَ","البقرة 153"],["فَاذْكُرُونِي أَذْكُرْكُمْ","البقرة 152"],["إِنَّ مَعَ الْعُسْرِ يُسْرًا","الشرح 6"],["أَلَا بِذِكْرِ اللَّهِ تَطْمَئِنُّ الْقُلُوبُ","الرعد 28"],["وَقُل رَّبِّ زِدْنِي عِلْمًا","طه 114"],["لَا تَقْنَطُوا مِن رَّحْمَةِ اللَّهِ","الزمر 53"],["فَإِنِّي قَرِيبٌ ۖ أُجِيبُ دَعْوَةَ الدَّاعِ إِذَا دَعَانِ","البقرة 186"],["لَا يُكَلِّفُ اللَّهُ نَفْسًا إِلَّا وُسْعَهَا","البقرة 286"],["وَلَا تَهِنُوا وَلَا تَحْزَنُوا وَأَنتُمُ الْأَعْلَوْنَ إِن كُنتُم مُّؤْمِنِينَ","آل عمران 139"],["إِنَّ اللَّهَ يُحِبُّ الْمُتَوَكِّلِينَ","آل عمران 159"],["حَسْبُنَا اللَّهُ وَنِعْمَ الْوَكِيلُ","آل عمران 173"],["وَرَحْمَتِي وَسِعَتْ كُلَّ شَيْءٍ","الأعراف 156"],["لَا تَحْزَنْ إِنَّ اللَّهَ مَعَنَا","التوبة 40"],["وَمَا تَوْفِيقِي إِلَّا بِاللَّهِ","هود 88"],["وَاصْبِرْ فَإِنَّ اللَّهَ لَا يُضِيعُ أَجْرَ الْمُحْسِنِينَ","هود 115"],["وَلَا تَيْأَسُوا مِن رَّوْحِ اللَّهِ","يوسف 87"],["لَئِن شَكَرْتُمْ لَأَزِيدَنَّكُمْ","إبراهيم 7"],["وَقُل رَّبِّ ارْحَمْهُمَا كَمَا رَبَّيَانِي صَغِيرًا","الإسراء 24"],["رَبِّ اشْرَحْ لِي صَدْرِي","طه 25"],["لَّا إِلَٰهَ إِلَّا أَنتَ سُبْحَانَكَ إِنِّي كُنتُ مِنَ الظَّالِمِينَ","الأنبياء 87"],["إِنَّ الصَّلَاةَ تَنْهَىٰ عَنِ الْفَحْشَاءِ وَالْمُنكَرِ","العنكبوت 45"],["يَا أَيُّهَا الَّذِينَ آمَنُوا اذْكُرُوا اللَّهَ ذِكْرًا كَثِيرًا","الأحزاب 41"],["ادْعُونِي أَسْتَجِبْ لَكُمْ","غافر 60"],["اللَّهُ لَطِيفٌ بِعِبَادِهِ","الشورى 19"],["وَنَحْنُ أَقْرَبُ إِلَيْهِ مِنْ حَبْلِ الْوَرِيدِ","ق 16"],["هَلْ جَزَاءُ الْإِحْسَانِ إِلَّا الْإِحْسَانُ","الرحمن 60"],["وَهُوَ مَعَكُمْ أَيْنَ مَا كُنتُمْ","الحديد 4"],["وَمَن يَتَّقِ اللَّهَ يَجْعَل لَّهُ مَخْرَجًا","الطلاق 2"],["وَمَن يَتَوَكَّلْ عَلَى اللَّهِ فَهُوَ حَسْبُهُ","الطلاق 3"],["وَلَسَوْفَ يُعْطِيكَ رَبُّكَ فَتَرْضَىٰ","الضحى 5"]];
const v=V[Math.floor((Date.now()-new Date().getTimezoneOffset()*6e4)/864e5)%V.length],txt="﴿"+v[0]+"﴾ [سورة "+v[1].replace(/ (\d+)$/,"، الآية $1")+"]";
$("ay").textContent=txt;
$("sh").onclick=()=>{const t=txt+"\nأنوار التلاوة: https://ghoriderr01-droid.github.io/anwar/";
  const copy=()=>navigator.clipboard&&navigator.clipboard.writeText(t).then(()=>$("sh").textContent="✅ تم النسخ");
  navigator.share?navigator.share({text:t}).catch(()=>{}):copy()};
let last;try{last=JSON.parse(localStorage.getItem("last"))}catch(e){}
const cont=()=>$("h2").textContent=last?"▶ متابعة الاستماع: "+last.t:"▶ ابدأ الاستماع";cont();
$("a").addEventListener("play",()=>{const m=$("a").src.match(/(\d{3})\.mp3$/);if(!m)return;const on=document.querySelector(".tabs button.on");last={n:+m[1],t:$("now").textContent,r:on&&on.textContent};try{localStorage.setItem("last",JSON.stringify(last))}catch(e){}cont()});
function show(){
  $("tq").click();$("hm").hidden=false;$("list").hidden=true;$("list").nextElementSibling.hidden=true;document.querySelector("header").hidden=true;
  $("tq").className="";$("th").className="on";document.querySelector("footer").classList.add("mini");scrollTo(0,0);
}
const leave=()=>{$("hm").hidden=true;$("th").className=""};
["tq","ta","tp","tr"].forEach(id=>$(id).addEventListener("click",leave));
$("th").onclick=show;
document.querySelectorAll(".g4 button").forEach(b=>b.onclick=()=>$(b.dataset.t).click());
$("h1").onclick=()=>$("tp").click();
$("h2").onclick=()=>{$("tq").click();if(!last)return;const q=$("q");if(q&&q.value){q.value="";q.dispatchEvent(new Event("input"))}const rb=[...document.querySelectorAll(".tabs button")].find(x=>x.textContent===last.r);if(rb)rb.click();const b=[...$("list").querySelectorAll("button")].find(x=>x.textContent.startsWith(last.n+"."));if(b)b.click()};
const mirror=()=>{if($("hc"))$("h1").textContent=$("hc").textContent};mirror();setInterval(mirror,1000);
show();
})();
(function(){
const $=id=>document.getElementById(id),bar=$("bar");
if(!bar||$("ms")||typeof N==="undefined")return;
const AY=[7,286,200,176,120,165,206,75,129,109,123,111,43,52,99,128,111,110,98,135,112,78,118,64,77,227,93,88,69,60,34,30,73,54,45,83,182,88,75,85,54,53,89,59,37,35,38,29,18,45,60,49,62,55,78,96,29,22,24,13,14,11,11,18,12,12,30,52,52,44,28,28,20,56,40,31,50,40,46,42,29,19,36,25,22,17,19,26,30,20,15,21,11,8,8,19,5,8,8,11,11,8,3,9,5,4,7,3,6,3,5,4,5,6];
const API="https://api.alquran.cloud/v1/",ALL=API+"quran/quran-uthmani";
const st=document.createElement("style");
st.textContent=`#ms{max-width:640px;margin:auto;padding:14px;text-align:center}
#ms button,#ms input{font:inherit;color:var(--ink);background:var(--card);border:1px solid var(--line);border-radius:14px;padding:10px}
#ms input,#ms .w{width:100%;margin-bottom:8px}
.sg{display:grid;grid-template-columns:repeat(3,1fr);gap:8px}
.tl{display:flex;gap:8px;justify-content:space-between;margin-bottom:10px}
.pg{background:#fffaf0;color:#1c1408;border:3px double #b08d3c;border-radius:18px;padding:18px 14px;font-family:"Amiri Quran",Amiri,serif;line-height:2.6;text-align:justify;text-align-last:center}
.pg .bs{display:block;text-align:center}.pg em{font-style:normal;color:#8a6420}
.g4 button[data-t=tm]{grid-column:1/-1}
#ms .zg{display:flex;gap:10px}#ms .zm{width:46px;height:46px;padding:0!important;border-radius:50%!important;display:flex;align-items:center;justify-content:center;background:linear-gradient(145deg,#f6dc96,#c29a3f)!important;color:#10281f!important;border:2px solid #fff3c9!important;box-shadow:0 4px 12px #0006}#ms .zm:active{transform:scale(.92)}
.pg .ay{cursor:pointer}.pg .ay.mk{background:#f4dc8f;border-radius:8px;box-decoration-break:clone;-webkit-box-decoration-break:clone}
.au{position:sticky;top:env(safe-area-inset-top,0px);z-index:5;display:flex;align-items:center;gap:8px;background:var(--nav,#06251d);color:#f1d88e;border:1px solid var(--line);border-radius:18px;padding:6px 10px;margin-bottom:10px;font-size:.85rem}
#ms .au input{flex:1;margin:0;padding:0;border:0;background:none;accent-color:#e9c977;min-width:0}#ms .au button{color:#f1d88e;white-space:nowrap}`;
const star="url(\"data:image/svg+xml,"+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" fill="none" stroke="#c9a24a" stroke-width="2"><path d="M9 9h30v30H9zM24 3l21 21-21 21L3 24z"/></svg>')+"\")";
st.textContent+=`
.mh{background:linear-gradient(150deg,#0f5a44,#05261c);border:1px solid #e9c977;outline:1px solid #e9c97755;outline-offset:-8px;border-radius:120px 120px 22px 22px;padding:22px 10px 8px;margin-bottom:12px;color:#f1d88e;font-family:"Amiri Quran",Amiri,serif}
.mh span{font-size:2.2rem}.mh h2{margin:4px 0 8px}
.sg{grid-template-columns:1fr!important}
#ms .sr{display:flex;align-items:center;gap:14px;padding:10px 14px!important;background:linear-gradient(100deg,#fffdf5,#f6ecd2)!important;color:#1d3a2e!important;border:1px solid #c9a24a!important;border-radius:18px!important;text-align:right}
.sr i{flex:none;width:48px;height:48px;display:flex;align-items:center;justify-content:center;font-style:normal;font-size:.85rem;background:${star} center/contain no-repeat}
.sr b{flex:1;font-family:"Amiri Quran",Amiri,serif;font-size:1.35rem}.sr small{color:#8a6420}
.sh{font-family:"Amiri Quran",Amiri,serif;font-size:1.6rem;color:#f1d88e;background:linear-gradient(90deg,#05261c,#14634a,#05261c);border-top:3px double #e9c977;border-bottom:3px double #e9c977;border-radius:40px;padding:8px;margin-bottom:10px}
.pg{background:radial-gradient(#fffdf4,#f7edd3)!important;border:2px solid #b08d3c!important;box-shadow:0 0 0 5px #f7edd3,0 0 0 7px #b08d3c,0 14px 30px #0006;border-radius:14px!important;margin:8px 7px 18px}
.pg .bs{border-bottom:1px solid #b08d3c66;margin-bottom:8px}
.pg em{font-size:.85em}
#list li button{background:linear-gradient(100deg,#fffdf5,#f6ecd2)!important;color:#1d3a2e!important;border:1px solid #c9a24a!important;border-right:6px solid var(--r)!important;font-family:Amiri,serif;font-size:1.25rem;padding:14px 16px}
#list li button.on{background:var(--r)!important;color:#fff!important}`;
document.head.append(st);
document.head.insertAdjacentHTML("beforeend",'<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Amiri+Quran&display=swap">');
$("az").insertAdjacentHTML("beforebegin",'<section id="ms" hidden></section>');
$("tq").insertAdjacentHTML("afterend",'<button id="tm">📜 المصحف</button>');
const grid=document.querySelector(".g4");
if(grid){const b=document.createElement("button");b.dataset.t="tm";b.textContent="📜 المصحف المكتوب";b.onclick=()=>$("tm").click();grid.append(b)}
const get=(k,v)=>{try{if(v===undefined)return localStorage.getItem(k);localStorage.setItem(k,v)}catch(e){}};
let size=+get("msz")||1.6,me=0,speed=+get("mspd")||3,run=0,lt=0,acc=0,ab=null;
function stop(){cancelAnimationFrame(run);run=0;if(ab)ab.textContent="▶ تمرير تلقائي"}
function step(t){
  if(!run)return;
  if($("ms").hidden)return stop();
  acc+=Math.min(100,t-lt)/1000*speed*7;lt=t;
  const px=Math.floor(acc);if(px){acc-=px;scrollBy(0,px)}
  if(innerHeight+scrollY>=document.documentElement.scrollHeight-2)return stop();
  run=requestAnimationFrame(step);
}
const json=async u=>{const c=window.caches&&await caches.open("quran-text");let r=c&&await c.match(u);if(r)return r.json();r=await fetch(u);if(!r.ok)throw 0;if(c)await c.put(u,r.clone());return r.json()};
async function surah(n){
  if(window.caches){const r=await(await caches.open("quran-text")).match(ALL);if(r)return(await r.json()).data.surahs[n-1].ayahs}
  return(await json(API+"surah/"+n+"/quran-uthmani")).data.ayahs;
}
const btn=(t,f,c)=>{const b=document.createElement("button");b.textContent=t;b.onclick=f;if(c)b.className=c;return b};
function index(){
  stop();me++;const z=$("ms");z.innerHTML='<div class="mh"><span>✦ ۞ ✦</span><h2>المصحف الشريف</h2></div>';
  const m=mark();if(m)z.append(btn("🔖 وقفت هنا: سورة "+N[m.n-1]+"، الآية "+m.a,()=>read(m.n,m.a),"w"));
  const last=+get("mlast");if(last)z.append(btn("📑 متابعة القراءة: سورة "+N[last-1],()=>read(last),"w"));
  const dl=btn("⬇️ تنزيل المصحف كاملًا للقراءة بدون إنترنت",async()=>{dl.disabled=true;dl.textContent="جارٍ التنزيل…";
    try{await json(ALL);dl.textContent="✅ المصحف محفوظ"}catch(e){dl.disabled=false;dl.textContent="تعذّر التنزيل، حاول مرة أخرى"}},"w");
  if(window.caches){z.append(dl);caches.open("quran-text").then(c=>c.match(ALL)).then(r=>{if(r){dl.disabled=true;dl.textContent="✅ المصحف محفوظ"}})}
  const q=document.createElement("input");q.type="search";q.placeholder="ابحث عن سورة";
  const g=document.createElement("div");g.className="sg";
  const fill=()=>{g.innerHTML="";N.forEach((s,i)=>{if(s.includes(q.value.trim())){const b=btn("",()=>read(i+1),"sr");b.innerHTML="<i>"+(i+1).toLocaleString("ar-EG")+"</i><b>سورة "+s+"</b><small>"+AY[i].toLocaleString("ar-EG")+(AY[i]<11?" آيات":" آية")+"</small>";g.append(b)}})};
  q.oninput=fill;z.append(q,g);fill();scrollTo(0,0);
}
const mark=()=>{try{return JSON.parse(get("mmark"))}catch(e){return null}};
async function read(n,go){
  stop();const id=++me,z=$("ms");z.innerHTML="";get("mlast",n);
  const tl=document.createElement("div");tl.className="tl";
  const pg=document.createElement("div");pg.className="pg";pg.style.fontSize=size+"rem";pg.textContent="جارٍ التحميل…";
  const zoom=d=>{size=Math.min(2.6,Math.max(1.1,size+d));pg.style.fontSize=size+"rem";get("msz",size)};
  const zb=(svg,label,d)=>{const b=btn("",()=>zoom(d),"zm");b.innerHTML=svg;b.setAttribute("aria-label",label);return b};
  const zg=document.createElement("div");zg.className="zg";zg.append(zb('<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><circle cx="10.5" cy="10.5" r="7"/><path d="M16 16l5 5M7.5 10.5h6"/></svg>',"تصغير الخط",-.2),zb('<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><circle cx="10.5" cy="10.5" r="7"/><path d="M16 16l5 5M7.5 10.5h6M10.5 7.5v6"/></svg>',"تكبير الخط",.2));
  tl.append(btn("☰ الفهرس",index),zg);
  const h=document.createElement("div");h.className="sh";h.textContent="✦ سورة "+N[n-1]+" ✦";
  const nav=document.createElement("div");nav.className="tl";
  if(n>1)nav.append(btn("السورة السابقة",()=>read(n-1)));if(n<114)nav.append(btn("السورة التالية",()=>read(n+1)));
  const au=document.createElement("div");au.className="au";
  ab=btn("▶ تمرير تلقائي",()=>{if(run)return stop();ab.textContent="❚❚ إيقاف";lt=performance.now();acc=0;run=requestAnimationFrame(step)});
  const rg=document.createElement("input");rg.type="range";rg.min=1;rg.max=10;rg.value=speed;rg.setAttribute("aria-label","سرعة التمرير");
  const lb=document.createElement("span");lb.textContent="السرعة "+speed;
  rg.oninput=()=>{speed=+rg.value;lb.textContent="السرعة "+speed;get("mspd",speed)};
  au.append(ab,rg,lb);const tip=document.createElement("p");tip.textContent="🔖 المس أي آية لوضع علامة التوقف";tip.style.cssText="color:var(--ink);font-size:.85rem;margin:0 0 8px";
  z.append(tl,h,au,tip,pg,nav);scrollTo(0,0);
  try{const ay=await surah(n);if(id!==me)return;pg.textContent="";
    ay.forEach((v,i)=>{let t=v.text.replace(/\uFEFF/g,"").trim();
      if(!i&&n!==1&&n!==9){const w=t.split(/\s+/),b=document.createElement("span");b.className="bs";b.textContent=w.slice(0,4).join(" ");pg.append(b);t=w.slice(4).join(" ")}
      const e=document.createElement("em");e.textContent=" ﴿"+v.numberInSurah.toLocaleString("ar-EG")+"﴾ ";const a=document.createElement("span");a.className="ay";a.append(t,e);const num=v.numberInSurah,m=mark();
      if(m&&m.n===n&&m.a===num)a.classList.add("mk");
      a.onclick=()=>{const was=a.classList.contains("mk");pg.querySelectorAll(".mk").forEach(x=>x.classList.remove("mk"));
        if(was){get("mmark","null")}else{a.classList.add("mk");get("mmark",JSON.stringify({n,a:num}))}};
      pg.append(a);if(go===num)setTimeout(()=>a.scrollIntoView({block:"center"}),50)});
  }catch(e){if(id===me)pg.textContent="تعذّر تحميل السورة. اتصل بالإنترنت أو نزّل المصحف كاملًا."}
}
if(window.caches)setTimeout(()=>json(ALL).then(()=>navigator.storage&&navigator.storage.persist&&navigator.storage.persist()).catch(()=>{}),4000);
["th","tq","ta","tp","tr"].forEach(i=>$(i)&&$(i).addEventListener("click",()=>{$("ms").hidden=true;$("tm").className=""}));
$("tm").onclick=()=>{$("tq").click();$("list").hidden=true;$("list").nextElementSibling.hidden=true;document.querySelector("header").hidden=true;
  $("ms").hidden=false;$("tq").className="";$("tm").className="on";document.querySelector("footer").classList.add("mini");index()};
})();
(function(){
const $=id=>document.getElementById(id),root=document.documentElement;
const T={emerald:["زمردي","#06251d","#0d4a39","#e9c977","#f8f4e8","#12382d","#fffdf6"],
night:["ليلي","#070b1d","#18254d","#d9c08a","#eef0fa","#131b38","#151d3b"],
sand:["رملي","#efe4cc","#f9f3e4","#8a6420","#3b2c12","#6d4f19","#fffaf0"],
plum:["عنابي","#210c18","#4a1a34","#eac18b","#fbeff3","#3a1429","#3d1a2d"]};
const star=c=>"url(\"data:image/svg+xml,"+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="80" height="80" fill="none" stroke="'+c+'" stroke-opacity=".13"><path d="M20 20h40v40H20zM40 12l28 28-28 28-28-28zM0 40h12M68 40h12M40 0v12M40 68v12"/></svg>')+"\")";
function set(k){const t=T[k]||T.emerald,s=root.style,light=k==="sand";
  s.setProperty("--a",t[1]);s.setProperty("--b",t[2]);s.setProperty("--g",t[3]);s.setProperty("--tx",light?t[4]:t[4]);s.setProperty("--ink",t[4]);s.setProperty("--nav",t[5]);
  s.setProperty("--card",light?"#fffaf0":"rgba(255,255,255,.08)");s.setProperty("--line",t[3]+"55");s.setProperty("--acc",t[3]);s.setProperty("--pat",star(t[3]));
  try{localStorage.setItem("theme",k)}catch(e){}
  document.querySelectorAll(".th button").forEach(b=>b.classList.toggle("sel",b.dataset.k===k))}
const st=document.createElement("style");
st.textContent=`
body{background:var(--pat),linear-gradient(170deg,var(--b),var(--a)) !important;background-attachment:fixed !important;color:var(--ink)!important;font-family:Amiri,"Noto Naskh Arabic",serif!important;min-height:100vh}
#hm button,#sl select,#sl .b,li button,#az .z,#az>button,.pr,.cd,#list button{background:var(--card)!important;color:var(--ink)!important;border:1px solid var(--line)!important;backdrop-filter:blur(10px);box-shadow:0 6px 18px #0002}
#sl select option{color:#111}
#hm #h1,.bx,.cat{background:linear-gradient(145deg,#ffffff1f,#0000002e),var(--nav)!important;color:#fbf3da!important;border:1px solid var(--g)!important;outline:1px solid var(--line);outline-offset:-7px;box-shadow:0 10px 28px #0004}
.bx b,#hm #h1{color:#f1d88e!important}
.pr.on{background:var(--g)!important;color:var(--a)!important}
.cd{border:3px double var(--g)!important}
.g4 button{border-radius:28px 28px 10px 10px!important}
header h2,#az h2{color:var(--g);text-align:center}
#hc{background:var(--nav)!important;color:#f1d88e!important}
.ttl{font-size:2.3rem;color:var(--g);margin:6px 0 12px;font-weight:bold}
#bar{left:10px!important;right:10px!important;bottom:calc(8px + env(safe-area-inset-bottom))!important;padding:6px!important;border-radius:28px;border:1px solid var(--g);background:var(--nav)!important;box-shadow:0 10px 30px #0006;transition:transform .25s}
#bar.hide{transform:translateY(140%)}
#bar button{border-radius:22px!important;box-shadow:none!important;line-height:1.5;color:#eee3c4}
#bar button i{display:block;font-style:normal;font-size:1.35rem}
#bar button.on{background:var(--g)!important;color:var(--a)!important}
footer{bottom:calc(84px + env(safe-area-inset-bottom))!important;left:10px!important;right:10px!important;border-radius:26px!important}
.th{display:flex;gap:8px;justify-content:center;margin-bottom:12px}
.th button{flex:1;padding:8px!important;font-size:.85rem}
.th button.sel{border:2px solid var(--g)!important}
.th i{display:block;height:22px;border-radius:12px;margin-bottom:4px}
.in{animation:in .3s ease}@keyframes in{from{opacity:0;transform:translateY(14px)}}
li button.on{background:var(--r)!important;color:#fff!important}
#q{background:var(--card)!important;color:var(--ink)!important}
body{padding-bottom:100px!important}body.open{padding-bottom:370px!important}
@media(prefers-reduced-motion:reduce){.in{animation:none}#bar{transition:none}}`;
document.head.append(st);
document.head.insertAdjacentHTML("beforeend",'<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Amiri:wght@400;700&display=swap">');
const box=document.createElement("div");box.className="th";
Object.entries(T).forEach(([k,t])=>{const b=document.createElement("button");b.dataset.k=k;b.innerHTML='<i style="background:linear-gradient(135deg,'+t[2]+','+t[1]+');border:1px solid '+t[3]+'"></i>'+t[0];b.onclick=()=>set(k);box.append(b)});
$("hm").prepend(Object.assign(document.createElement("div"),{className:"ttl",textContent:"أنوار التلاوة"}),box);
document.querySelectorAll("#bar button").forEach(b=>{const[ic,...n]=b.textContent.split(" ");b.innerHTML="<i>"+ic+"</i>"+n.join(" ")});
let k="emerald";try{k=localStorage.getItem("theme")||k}catch(e){}set(k);
const ids=["th","tq","tm","ta","tp","tr"],sec={th:"hm",tq:"list",tm:"ms",ta:"az",tp:"sl",tr:"rs"};let cur="th",back=false;
ids.forEach(id=>$(id).addEventListener("click",()=>{const e=$(sec[id]);e.classList.remove("in");void e.offsetWidth;e.classList.add("in");
  if(!back&&id!==cur&&id!=="th"&&cur==="th")history.pushState(1,"");cur=id}));
addEventListener("popstate",()=>{back=true;$("th").click();back=false});
let x,y,skip;
addEventListener("touchstart",e=>{x=e.touches[0].clientX;y=e.touches[0].clientY;skip=!!e.target.closest("input,select,footer,#bar")},{passive:true});
addEventListener("touchend",e=>{const dx=e.changedTouches[0].clientX-x,dy=e.changedTouches[0].clientY-y;
  if(skip||Math.abs(dx)<80||Math.abs(dx)<Math.abs(dy)*2)return;const n=ids.indexOf(cur)+(dx>0?1:-1);if(ids[n])$(ids[n]).click()},{passive:true});
let ly=0;addEventListener("scroll",()=>{$("bar").classList.toggle("hide",scrollY>ly&&scrollY>80&&scrollY+innerHeight<document.body.scrollHeight-40);ly=scrollY},{passive:true});
})();
