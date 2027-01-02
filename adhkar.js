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
let adj={};try{adj=JSON.parse(localStorage.getItem("adj"))||{}}catch(e){}
function times(date,[lat,lng]){
  const base=Date.UTC(date.getFullYear(),date.getMonth(),date.getDate()),d=base/86400000+2440587.5-2451545+.5-lng/360;
  const g=fix(357.529+.98560028*d,360),q=fix(280.459+.98564736*d,360),L=fix(q+1.915*sin(g)+.02*sin(2*g),360),e=23.439-36e-8*d;
  const dec=Math.asin(sin(e)*sin(L))/R,ra=fix(Math.atan2(cos(e)*sin(L),cos(L))/R/15,24);
  let eq=q/15-ra;eq=fix(eq+12,24)-12;
  const noon=12-eq-lng/15,H=alt=>Math.acos((sin(alt)-sin(lat)*sin(dec))/(cos(lat)*cos(dec)))/R/15;
  const asr=H(Math.atan(1/(1+Math.tan(Math.abs(lat-dec)*R)))/R);
  return [["الفجر",noon-H(-19.5)],["الشروق",noon-H(-.833)],["الظهر",noon+1/60],["العصر",noon+asr],["المغرب",noon+H(-.833)],["العشاء",noon+H(-17.5)]].map(([n,h])=>[n,new Date(base+(Math.round(h*60)+(adj[n]||0))*60000)]);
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
const dt=document.createElement("details");dt.innerHTML="<summary>⚙️ ضبط الدقائق حسب مسجدك</summary>";$("pt").after(dt);
["الفجر","الظهر","العصر","المغرب","العشاء"].forEach(n=>{const r=document.createElement("div");r.className="pr";const s=document.createElement("span");
  const show=()=>s.textContent=n+": "+((adj[n]||0)>0?"+":"")+(adj[n]||0)+" د";show();
  const b=(t,d)=>{const x=document.createElement("button");x.textContent=t;x.style.cssText="min-width:44px;font:inherit";x.onclick=()=>{adj[n]=Math.max(-30,Math.min(30,(adj[n]||0)+d));try{localStorage.setItem("adj",JSON.stringify(adj))}catch(e){}show();tick()};return x};
  const g=document.createElement("span");g.dir="ltr";g.append(b("−",-1),b("+",1));r.append(s,g);dt.append(r)});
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
$("sh").textContent="🟢 مشاركة في حالة واتساب";
$("sh").onclick=()=>window.open("https://wa.me/?text="+encodeURIComponent(txt+"\nأنوار التلاوة: https://tinyurl.com/anwar-altilawa"),"_blank");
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
let lt=0;$("a").addEventListener("timeupdate",()=>{const t=$("a").currentTime;if(!last||t<1||Math.abs(t-lt)<3)return;lt=t;last.pos=t;try{localStorage.setItem("last",JSON.stringify(last))}catch(e){}});
$("h2").onclick=()=>{$("tq").click();if(!last)return;const pos=last.pos||0;const q=$("q");if(q&&q.value){q.value="";q.dispatchEvent(new Event("input"))}const rb=[...document.querySelectorAll(".tabs button")].find(x=>x.textContent===last.r);if(rb)rb.click();const b=[...$("list").querySelectorAll("button")].find(x=>x.textContent.startsWith(last.n+"."));if(!b)return;b.click();if(pos>1)$("a").addEventListener("loadedmetadata",()=>{$("a").currentTime=pos},{once:true})};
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
window.openMushaf=(n,a)=>{$("tm").click();read(n,a)};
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
(function(){
const $=id=>document.getElementById(id),grid=document.querySelector(".g4");
if(!grid||$("kh"))return;
const st=document.createElement("style");
st.textContent=`#kh,#du{max-width:640px;margin:auto;padding:14px;text-align:center}
#kh h2,#du h2{color:var(--g)}
#kh button,#du button,.g4 .x{font:inherit;color:var(--ink);background:var(--card);border:1px solid var(--line);border-radius:14px;padding:10px}
#kh .w,#du .w{width:100%;margin-bottom:8px}
.pb{height:16px;border-radius:10px;background:var(--card);border:1px solid var(--g);overflow:hidden;margin:6px 0}.pb i{display:block;height:100%;background:var(--g);transition:width .3s}
.jz{display:grid;grid-template-columns:repeat(5,1fr);gap:8px;margin:10px 0}
#kh .jz button.ok{background:var(--g);color:var(--a);font-weight:bold}
.da{background:var(--card);border:3px double var(--g);border-radius:18px;padding:14px;margin-bottom:12px;line-height:2.2;font-size:1.2rem}
.da small{display:block;color:var(--g)}
.kr{width:170px;height:170px;margin:8px auto;border-radius:50%;background:conic-gradient(var(--g) var(--p),#ffffff1c 0);display:flex;align-items:center;justify-content:center;box-shadow:0 10px 26px #0005}
.kr div{width:140px;height:140px;border-radius:50%;background:var(--a);display:flex;flex-direction:column;align-items:center;justify-content:center}.kr b{font-size:2.4rem;color:var(--g)}
.td{background:linear-gradient(160deg,#fffdf5,#f3e7c8);color:#1d3a2e;border:3px double #b08d3c;border-radius:22px;padding:14px;margin-bottom:10px}.td h3{margin:2px 0;font-size:1.8rem}.td p{margin:4px 0 10px}
#kh .td button{width:100%;margin-top:6px;border-radius:30px;border:1px solid #b08d3c}#kh .td .go{background:#1f4d3a;color:#f6e3a6;font-weight:bold}#kh .td .ok2{background:#fff;color:#1f4d3a}
#kh .jz button{aspect-ratio:1;border-radius:50%;padding:0;font-size:1.05rem}#kh .jz .nx{border:3px solid var(--g);color:var(--g)}

.dg{display:grid;grid-template-columns:1fr 1fr;gap:10px}#du .dc{padding:18px 6px;font-size:1.1rem;border:1px solid var(--g);border-radius:26px 26px 12px 12px}.dc span{display:block;font-size:2rem}`;
document.head.append(st);
$("az").insertAdjacentHTML("beforebegin",'<section id="kh" hidden></section><section id="du" hidden></section>');
const btn=(t,f,c)=>{const b=document.createElement("button");b.textContent=t;b.onclick=f;if(c)b.className=c;return b};
const J=[[1,1],[2,142],[2,253],[3,93],[4,24],[4,148],[5,82],[6,111],[7,88],[8,41],[9,93],[11,6],[12,53],[15,1],[17,1],[18,75],[21,1],[23,1],[25,21],[27,56],[29,46],[33,31],[36,28],[39,32],[41,47],[46,1],[51,31],[58,1],[67,1],[78,1]];
let done=[],n=0;try{done=JSON.parse(localStorage.getItem("khatma"))||[];n=+localStorage.getItem("khatmaN")||0}catch(e){}
const save=()=>{try{localStorage.setItem("khatma",JSON.stringify(done));localStorage.setItem("khatmaN",n)}catch(e){}};
const ar=v=>v.toLocaleString("ar-EG");
const back=z=>z.prepend(btn("➜ رجوع للرئيسية",()=>$("th").click(),"w"));
function khatma(){
  const z=$("kh"),next=J.findIndex((x,i)=>!done.includes(i)),pc=Math.round(done.length/30*100),where=i=>"سورة "+N[J[i][0]-1]+"، الآية "+ar(J[i][1]);
  z.innerHTML='<div class="kr" style="--p:'+pc+'%"><div><b>'+ar(pc)+'٪</b><small>'+ar(done.length)+' من ٣٠ جزءًا</small></div></div><p>'+(next<0?"أتممت الختمة، تقبّل الله منك":"باقي "+ar(30-done.length)+" جزءًا")+(n?" · ختمات سابقة: "+ar(n):"")+"</p>";
  if(next>=0){const card=document.createElement("div");card.className="td";card.innerHTML="<small>وردك القادم</small><h3>الجزء "+ar(next+1)+"</h3><p>يبدأ من "+where(next)+"</p>";
    card.append(btn("📖 ابدأ القراءة",()=>window.openMushaf&&openMushaf(J[next][0],J[next][1]),"go"),btn("✓ أتممت هذا الجزء",()=>{done.push(next);save();if(navigator.vibrate)navigator.vibrate(60);khatma()},"ok2"));z.append(card);
    if(done.length)z.append(btn("↶ تراجع عن آخر جزء",()=>{done.pop();save();khatma()},"w"))}
  else z.append(btn("🎉 مبارك الختمة! ابدأ ختمة جديدة",()=>{n++;done=[];save();khatma()},"w"));
  const h=document.createElement("p");h.textContent="الأجزاء (المس الجزء لتعليمه أو إلغائه)";
  const g=document.createElement("div");g.className="jz";
  J.forEach((x,i)=>{const b=btn(done.includes(i)?"✓":ar(i+1),()=>{done=done.includes(i)?done.filter(v=>v!==i):[...done,i];save();khatma()},done.includes(i)?"ok":i===next?"nx":"");b.setAttribute("aria-label","الجزء "+(i+1));g.append(b)});
  z.append(h,g);back(z);
}
const D=[["اللَّهُمَّ اغْفِرْ لَهُ وَارْحَمْهُ، وَعَافِهِ وَاعْفُ عَنْهُ، وَأَكْرِمْ نُزُلَهُ، وَوَسِّعْ مُدْخَلَهُ، وَاغْسِلْهُ بِالْمَاءِ وَالثَّلْجِ وَالْبَرَدِ، وَنَقِّهِ مِنَ الْخَطَايَا كَمَا يُنَقَّى الثَّوْبُ الْأَبْيَضُ مِنَ الدَّنَسِ","رواه مسلم"],
["رَبَّنَا اغْفِرْ لِي وَلِوَالِدَيَّ وَلِلْمُؤْمِنِينَ يَوْمَ يَقُومُ الْحِسَابُ","سورة إبراهيم، الآية 41"],
["رَّبِّ ارْحَمْهُمَا كَمَا رَبَّيَانِي صَغِيرًا","سورة الإسراء، الآية 24"],
["اللَّهُمَّ اغْفِرْ لِحَيِّنَا وَمَيِّتِنَا، وَشَاهِدِنَا وَغَائِبِنَا، وَصَغِيرِنَا وَكَبِيرِنَا، وَذَكَرِنَا وَأُنْثَانَا","رواه أبو داود والترمذي"],["اللَّهُمَّ اغْفِرْ لَهُ وَارْفَعْ دَرَجَتَهُ فِي الْمَهْدِيِّينَ، وَاخْلُفْهُ فِي عَقِبِهِ فِي الْغَابِرِينَ، وَاغْفِرْ لَنَا وَلَهُ يَا رَبَّ الْعَالَمِينَ، وَافْسَحْ لَهُ فِي قَبْرِهِ، وَنَوِّرْ لَهُ فِيهِ","رواه مسلم"],["اللَّهُمَّ أَدْخِلْهُ الْجَنَّةَ، وَأَعِذْهُ مِنْ عَذَابِ الْقَبْرِ وَعَذَابِ النَّارِ","رواه مسلم"],["اللَّهُمَّ إِنَّ الصِّدِّيقَ مُصْطَفَى فِي ذِمَّتِكَ وَحَبْلِ جِوَارِكَ، فَقِهِ مِنْ فِتْنَةِ الْقَبْرِ وَعَذَابِ النَّارِ، وَأَنْتَ أَهْلُ الْوَفَاءِ وَالْحَقِّ، فَاغْفِرْ لَهُ وَارْحَمْهُ، إِنَّكَ أَنْتَ الْغَفُورُ الرَّحِيمُ","رواه أبو داود وابن ماجه"],["رَبَّنَا اغْفِرْ لَنَا وَلِإِخْوَانِنَا الَّذِينَ سَبَقُونَا بِالْإِيمَانِ","سورة الحشر، الآية 10"],["رَّبِّ اغْفِرْ لِي وَلِوَالِدَيَّ وَلِمَن دَخَلَ بَيْتِيَ مُؤْمِنًا وَلِلْمُؤْمِنِينَ وَالْمُؤْمِنَاتِ","سورة نوح، الآية 28"],["اللَّهُمَّ اجْعَلْ قَبْرَهُ رَوْضَةً مِنْ رِيَاضِ الْجَنَّةِ، وَلَا تَجْعَلْهُ حُفْرَةً مِنْ حُفَرِ النَّارِ","دعاء عام"],["اللَّهُمَّ جَازِهِ بِالْحَسَنَاتِ إِحْسَانًا، وَبِالسَّيِّئَاتِ عَفْوًا وَغُفْرَانًا","دعاء عام"],["اللَّهُمَّ آنِسْ وَحْشَتَهُ، وَوَسِّعْ قَبْرَهُ، وَاجْعَلِ النُّورَ لَهُ أَنِيسًا","دعاء عام"],["اللَّهُمَّ ارْحَمْهُ بِرَحْمَتِكَ الَّتِي وَسِعَتْ كُلَّ شَيْءٍ","دعاء عام"],["اللَّهُمَّ أَسْكِنْهُ الْفِرْدَوْسَ الْأَعْلَى، وَارْزُقْهُ لَذَّةَ النَّظَرِ إِلَى وَجْهِكَ الْكَرِيمِ","دعاء عام"],["اللَّهُمَّ اجْمَعْنَا بِهِ فِي جَنَّاتِ النَّعِيمِ، غَيْرَ خَزَايَا وَلَا مَفْتُونِينَ","دعاء عام"]];
function dua(){
  const z=$("du");z.innerHTML='<h2>🤲 دعاء</h2><div class="dg"></div>';
  const M="رواه مسلم",Q=s=>"سورة "+s,C=[["🕊️","للوالد رحمه الله",D],
  ["👨‍👩‍👦","للوالدين",[D[2],D[1],["رَبِّ أَوْزِعْنِي أَنْ أَشْكُرَ نِعْمَتَكَ الَّتِي أَنْعَمْتَ عَلَيَّ وَعَلَىٰ وَالِدَيَّ وَأَنْ أَعْمَلَ صَالِحًا تَرْضَاهُ",Q("النمل، الآية 19")]]],
  ["💚","للمريض",[["اللَّهُمَّ رَبَّ النَّاسِ، أَذْهِبِ الْبَأْسَ، اشْفِ أَنْتَ الشَّافِي، لَا شِفَاءَ إِلَّا شِفَاؤُكَ، شِفَاءً لَا يُغَادِرُ سَقَمًا","متفق عليه"],["أَسْأَلُ اللَّهَ الْعَظِيمَ رَبَّ الْعَرْشِ الْعَظِيمِ أَنْ يَشْفِيَكَ","رواه أبو داود والترمذي"],["أَنِّي مَسَّنِيَ الضُّرُّ وَأَنتَ أَرْحَمُ الرَّاحِمِينَ",Q("الأنبياء، الآية 83")]]],
  ["🌧️","الهم والكرب",[["لَّا إِلَٰهَ إِلَّا أَنتَ سُبْحَانَكَ إِنِّي كُنتُ مِنَ الظَّالِمِينَ",Q("الأنبياء، الآية 87")],["اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنَ الْهَمِّ وَالْحَزَنِ، وَالْعَجْزِ وَالْكَسَلِ، وَالْبُخْلِ وَالْجُبْنِ، وَضَلَعِ الدَّيْنِ وَغَلَبَةِ الرِّجَالِ","رواه البخاري"]]],
  ["🌾","الرزق",[["اللَّهُمَّ اكْفِنِي بِحَلَالِكَ عَنْ حَرَامِكَ، وَأَغْنِنِي بِفَضْلِكَ عَمَّنْ سِوَاكَ","رواه الترمذي"],["رَبِّ إِنِّي لِمَا أَنزَلْتَ إِلَيَّ مِنْ خَيْرٍ فَقِيرٌ",Q("القصص، الآية 24")]]],
  ["👶","للأبناء",[["رَبَّنَا هَبْ لَنَا مِنْ أَزْوَاجِنَا وَذُرِّيَّاتِنَا قُرَّةَ أَعْيُنٍ وَاجْعَلْنَا لِلْمُتَّقِينَ إِمَامًا",Q("الفرقان، الآية 74")],["رَبِّ اجْعَلْنِي مُقِيمَ الصَّلَاةِ وَمِن ذُرِّيَّتِي رَبَّنَا وَتَقَبَّلْ دُعَاءِ",Q("إبراهيم، الآية 40")],["رَبِّ هَبْ لِي مِنَ الصَّالِحِينَ",Q("الصافات، الآية 100")]]],
  ["🧳","السفر",[["سُبْحَانَ الَّذِي سَخَّرَ لَنَا هَٰذَا وَمَا كُنَّا لَهُ مُقْرِنِينَ وَإِنَّا إِلَىٰ رَبِّنَا لَمُنقَلِبُونَ",Q("الزخرف، الآيتان 13–14")],["اللَّهُمَّ إِنَّا نَسْأَلُكَ فِي سَفَرِنَا هَذَا الْبِرَّ وَالتَّقْوَى، وَمِنَ الْعَمَلِ مَا تَرْضَى",M]]],
  ["✨","أدعية جامعة",[["رَبَّنَا آتِنَا فِي الدُّنْيَا حَسَنَةً وَفِي الْآخِرَةِ حَسَنَةً وَقِنَا عَذَابَ النَّارِ",Q("البقرة، الآية 201")],["اللَّهُمَّ إِنِّي أَسْأَلُكَ الْهُدَى وَالتُّقَى وَالْعَفَافَ وَالْغِنَى",M],["يَا مُقَلِّبَ الْقُلُوبِ ثَبِّتْ قَلْبِي عَلَى دِينِكَ","رواه الترمذي"]]]];
  C.forEach(([ic,name,list],k)=>{const c=btn("",()=>{z.innerHTML="<h2>"+ic+" "+name+"</h2>"+(k?"":"<p>الصديق مصطفى إبراهيم، رحمه الله وغفر له</p>");
    list.forEach(([t,s])=>{const d=document.createElement("div");d.className="da";d.textContent=t;const sm=document.createElement("small");sm.textContent=s;
      const b=btn("🟢 مشاركة في حالة واتساب",()=>window.open("https://wa.me/?text="+encodeURIComponent((k?"":"ادعوا لأبي (الصديق مصطفى إبراهيم) رحمه الله:\n")+t+"\n\nhttps://tinyurl.com/anwar-altilawa"),"_blank"));
      d.append(sm,b);z.append(d)});
    z.prepend(btn("➜ رجوع لأقسام الدعاء",dua,"w"));scrollTo(0,0)},"dc");
    c.innerHTML="<span>"+ic+"</span>"+name;z.querySelector(".dg").append(c)});
  back(z);scrollTo(0,0);
}
const hide=()=>{$("kh").hidden=$("du").hidden=true};
function show(id,draw){$("th").click();$("hm").hidden=true;hide();draw();$(id).hidden=false;scrollTo(0,0)}
document.querySelectorAll("#bar button").forEach(b=>b.addEventListener("click",hide));
grid.append(btn("📗 ختمتي",()=>show("kh",khatma),"x"),btn("🤲 دعاء",()=>show("du",dua),"x"));
const kt=[...grid.querySelectorAll("button")].find(b=>b.textContent==="📗 ختمتي");
kt.className="kt";$("h1").before(kt);
const ktd=()=>{const pc=Math.round(done.length/30*100);kt.innerHTML='<b>📗 ختمتي</b><small>أتممت '+done.length.toLocaleString("ar-EG")+' من ٣٠ جزءًا</small><span><i style="width:'+pc+'%"></i></span>'};
ktd();$("th").addEventListener("click",ktd);
const ks=document.createElement("style");ks.textContent=`#hm .kt{display:block;width:100%;margin-bottom:10px;background:linear-gradient(160deg,#fffdf5,#f3e7c8)!important;color:#1d3a2e!important;border:3px double #b08d3c!important}.kt b{display:block;font-size:1.4rem}.kt span{display:block;height:10px;border-radius:8px;background:#1d3a2e22;overflow:hidden;margin-top:6px}.kt i{display:block;height:100%;background:#1f4d3a}`;document.head.append(ks);
})();
(function(){
const $=id=>document.getElementById(id),f=document.querySelector("footer"),list=$("list");
if(!f||!list)return;
const st=document.createElement("style");
st.textContent=`
footer.off{display:none!important}
footer{background:linear-gradient(#fffaf0,#f3e7c8)!important;color:#1f3a2e!important;border:3px double #b08d3c!important;border-radius:18px!important;padding:6px 12px 8px!important;box-shadow:0 8px 22px #0005!important}
footer button{color:#1f3a2e!important;background:#fffdf6!important;border:1px solid #c9a24a!important;border-radius:20px!important;box-shadow:none!important}
#now{font-family:"Amiri Quran",Amiri,serif;font-size:.95rem!important;color:#7a5512!important;line-height:1.6!important;padding:0 36px!important;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
#mn{width:30px!important;height:30px!important;left:8px!important;top:5px!important;line-height:1}
footer .hd:not(.sv){display:grid!important;grid-template-columns:auto 1fr auto;align-items:center;gap:8px}
.tm{display:contents!important}.tm span:first-child{order:0;font-size:.75rem}.tm span:last-child{order:2;font-size:.75rem}
#seek{order:1;height:16px;margin:0;accent-color:#9a7426!important}
.ct{gap:14px!important;margin:2px 0!important}
.ct button{min-width:0!important;padding:2px 12px!important;font-size:.75rem}
.ct #pp{width:40px!important;height:40px!important;font-size:1rem!important;background:#1f4d3a!important;color:#f6e3a6!important;border:2px solid #c9a24a!important;border-radius:50%!important;padding:0!important}
.sv button{font-size:.68rem!important;padding:2px 4px!important;line-height:1.6}
footer.mini .hd{display:none!important}
body.open{padding-bottom:270px!important}`;
document.head.append(st);
const sync=()=>f.classList.toggle("off",list.hidden);
new MutationObserver(sync).observe(list,{attributes:true,attributeFilter:["hidden"]});sync();
})();
(function(){
const $=id=>document.getElementById(id),grid=document.querySelector(".g4");
if(!grid||$("ms2"))return;
const st=document.createElement("style");
st.textContent=`#ms2,#qb{max-width:640px;margin:auto;padding:14px;text-align:center}
#ms2 h2,#qb h2{color:var(--g)}
#ms2 button,#qb button{font:inherit;color:var(--ink);background:var(--card);border:1px solid var(--line);border-radius:14px;padding:10px}
#ms2 .w,#qb .w{width:100%;margin-bottom:8px}
#ms2 .big{display:block;width:210px;height:210px;margin:18px auto;border-radius:50%;font-size:4rem;font-weight:bold;color:var(--a);background:radial-gradient(circle at 35% 30%,#fbe7ac,#bf9638);border:8px double #fff3c9;box-shadow:0 12px 30px #0007;touch-action:manipulation}
#ms2 .big:active{transform:scale(.95)}#ms2 .ph.on{border:2px solid var(--g);color:var(--g)}

.qx{background:radial-gradient(circle at 50% 22%,#1c4a3a,#07130f 75%);color:#e9c977;border:1px solid #e9c97755;border-radius:26px;padding:12px 10px;margin-bottom:10px}
#qb .qx h2,#qb .qx h3{color:#e9c977;margin:6px 0}#qb .qx p{margin:4px 0;font-size:.9rem;color:#cdbd8c}
.kb{opacity:.35;transition:.4s;height:96px}.beam{width:80px;height:46px;margin:-6px auto -6px;opacity:0;transition:.4s;background:linear-gradient(#f6dc96cc,#f6dc9611);clip-path:polygon(32% 0,68% 0,100% 100%,0 100%)}
.qx .dial{position:relative;width:220px;height:220px;margin:0 auto 10px;border-radius:50%;border:2px solid #e9c97766;background:#00000055;display:flex;align-items:center;justify-content:center}
.qx .ndl{display:flex;transition:transform .2s}
.qx.ok .kb{opacity:1;filter:drop-shadow(0 0 14px #f6dc96)}.qx.ok .beam{opacity:1}.qx.ok .dial{border-color:#f6dc96;box-shadow:0 0 34px #f6dc9688}`;
st.textContent+=`
.phs{display:flex;gap:6px;overflow-x:auto;padding-bottom:6px}.phs button{white-space:nowrap;font-size:.8rem!important;padding:6px 10px!important}#ms2 .phs .on{border:2px solid var(--g);color:var(--g)}
.dk{font-family:"Amiri Quran",Amiri,serif;font-size:1.6rem;color:var(--g);margin:6px 0}
.wood{position:relative;max-width:330px;margin:12px auto;padding:20px 18px 24px;border-radius:50px 50px 70px 70px;border:2px solid #5a3a10;background:repeating-linear-gradient(92deg,#0000 0 9px,#5a32081f 9px 11px),linear-gradient(160deg,#c28a3c,#8a5a1c);box-shadow:0 14px 30px #0007,inset 0 2px 6px #ffe2a866}
.beads{position:absolute;left:-26px;bottom:40px;display:flex;flex-direction:column;gap:2px}.beads i{width:24px;height:24px;border-radius:50%;background:radial-gradient(circle at 35% 30%,#b07a3a,#4a2a08)}
.lcd{background:linear-gradient(#d9e6c4,#b4c79d);border:10px solid #120d05;border-radius:24px;color:#1d2a12;padding:8px 14px;min-height:96px;display:flex;justify-content:space-between;align-items:center}
.lcd b{font-size:3.6rem}.lcd small{font-size:1.2rem;opacity:.7}
#ms2 .wr{display:flex;gap:10px;justify-content:center;margin:12px 0}#ms2 .dkb{background:#211703!important;color:#f6ead0!important;border:0!important;border-radius:30px!important;padding:8px 20px!important}
.ring{--pc:0%;width:190px;height:190px;margin:auto;border-radius:50%;padding:12px;background:conic-gradient(#f1d27a var(--pc),#0004 0)}
#ms2 .ball{width:100%;height:100%;border-radius:50%!important;border:6px solid #8a5a1c!important;background:radial-gradient(circle at 36% 28%,#fff,#d8dade 55%,#a9adb5)!important;box-shadow:0 8px 16px #0006;touch-action:manipulation}#ms2 .ball:active{transform:scale(.95)}
#bk{max-width:640px;margin:auto;padding:14px;text-align:center}#bk button{font:inherit;color:var(--ink);background:var(--card);border:1px solid var(--line);border-radius:14px;padding:10px}#bk .w{width:100%;margin-bottom:8px}
#ms2 .str{display:block;position:relative;width:100%;max-width:300px;height:340px;margin:4px auto;padding:0!important;overflow:hidden;background:radial-gradient(ellipse at 50% 50%,#00000055,transparent 70%)!important;border:0!important;box-shadow:none!important;backdrop-filter:none;touch-action:manipulation;user-select:none;-webkit-user-select:none}#ms2 .str:active{transform:none}
.str svg{position:absolute;inset:0;width:100%;height:100%}.th1{fill:none;stroke:#d8b455;stroke-width:3}
.bead{position:absolute;width:46px;height:44px;margin:-22px 0 0 -23px;border-radius:50%;background:radial-gradient(circle at 33% 26%,#fff6 0 7%,transparent 18%),repeating-linear-gradient(var(--r),#0000 0 5px,#2a0f0233 5px 7px),radial-gradient(circle at 36% 30%,#d8924a,#8a451a 45%,#3c1804 80%,#1c0a01);box-shadow:inset -3px -5px 9px #0007,6px 10px 12px #0009;transition:left .24s ease-in,top .24s ease-in,opacity .2s}
.bead::after{content:"";position:absolute;left:18px;top:-2px;width:10px;height:5px;border-radius:50%;background:#180800}
.bead.fall{transition:left .22s cubic-bezier(.5,0,.9,.6),top .34s cubic-bezier(.45,0,.55,1.45),opacity .2s}
.str .hint{position:absolute;bottom:6px;right:8px;font-size:.75rem;color:var(--ink);opacity:.65}
.hud b{display:block;font-size:2.6rem;color:var(--g);line-height:1.2}.hud span{font-size:.8rem;opacity:.8}
@media(prefers-reduced-motion:reduce){.bead,.bead.fall{transition:none}}
.bh{display:flex;gap:14px;align-items:center;text-align:right;background:linear-gradient(150deg,#0f5a2c,#04261a);color:#fff;border-radius:22px;border-bottom:3px solid #c9a84c;padding:14px}.bh span{width:64px;height:64px;border-radius:50%;background:linear-gradient(145deg,#f6dc96,#c29a3f);display:flex;align-items:center;justify-content:center;font-size:2rem}.bh h2{color:#fff!important;margin:0}.bh p{margin:0}
.nt,.tt{background:#fffaf0;color:#1f2a14;border:2px solid #c9a84c;border-radius:20px;padding:14px;margin-top:10px;line-height:1.9}.tt b{display:block;font-size:4rem}.tt em{display:block;width:max-content;margin:8px auto;padding:4px 18px;border-radius:30px;background:#ece5cc;font-style:normal;color:#3f5c10}
.md{position:fixed;inset:0;z-index:30;background:#000a;display:flex;align-items:flex-end;justify-content:center}
.sheet{background:#fff;color:#1c2414;width:100%;max-width:480px;max-height:96vh;overflow:auto;border-radius:26px 26px 0 0;padding:14px;text-align:center}.sheet h3{margin:4px}
.sheet canvas{width:100%;max-width:360px;border-radius:18px}.sheet button{font:inherit;border:1px solid #ddd8c4;background:#fff;color:#1c2414;border-radius:30px;padding:10px 16px}
.sheet .go{display:block;width:100%;background:#4a7509;color:#fff;margin:8px 0}.sheet .wr{display:flex;gap:8px}.sheet .wr button{flex:1}.sheet .cx{float:left}`;
document.head.append(st);
$("az").insertAdjacentHTML("beforebegin",'<section id="ms2" hidden></section><section id="qb" hidden></section><section id="bk" hidden></section>');
const btn=(t,f,c)=>{const b=document.createElement("button");b.textContent=t;b.onclick=f;if(c)b.className=c;return b};
const back=z=>z.prepend(btn("➜ رجوع للرئيسية",()=>$("th").click(),"w"));
const get=(k,d)=>{try{return JSON.parse(localStorage.getItem(k))??d}catch(e){return d}};
const put=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}};
const PH=["سُبْحَانَ اللَّهِ","الْحَمْدُ لِلَّهِ","اللَّهُ أَكْبَرُ","لَا إِلَٰهَ إِلَّا اللَّهُ","أَسْتَغْفِرُ اللَّهَ","اللَّهُمَّ صَلِّ عَلَىٰ مُحَمَّدٍ"];
let p=0,c=get("tsb",[0,0,0,0,0,0]);
const ar=v=>v.toLocaleString("ar-EG",{useGrouping:false});
const day=()=>{const d=new Date();return d.getFullYear()+"-"+(d.getMonth()+1)+"-"+d.getDate()};
function count1(){const k=get("bank",{t:0,d:{}});k.t++;k.d[day()]=(k.d[day()]||0)+1;put("bank",k)}
$("az").addEventListener("click",e=>{const z=e.target.closest(".z");if(z&&!z.classList.contains("done"))count1()},true);
let ac,buf;const mute=()=>get("mute",false);
function tick1(){if(mute())return;try{ac=ac||new (window.AudioContext||window.webkitAudioContext)();ac.resume();
  if(!buf){const r=ac.sampleRate,L=Math.floor(r*.07);buf=ac.createBuffer(1,L,r);const d=buf.getChannelData(0);
    const hit=(at,g)=>{for(let i=Math.floor(at*r);i<L;i++){const t=i/r-at;d[i]+=g*((Math.random()*2-1)*.7*Math.exp(-t/.0011)+.5*Math.sin(6.2832*2350*t)*Math.exp(-t/.0045)+.35*Math.sin(6.2832*3900*t)*Math.exp(-t/.0022)+.4*Math.sin(6.2832*1150*t)*Math.exp(-t/.008))}};
    hit(0,.6);hit(.017,.22)}
  const s=ac.createBufferSource();s.buffer=buf;s.playbackRate.value=.94+Math.random()*.12;s.connect(ac.destination);s.start()}catch(e){}}
let goal=get("tsg",100);
function tasbih(){
  const z=$("ms2");z.innerHTML='<h2>المسبحة</h2><div class="phs"></div><div class="dk">'+PH[p]+'</div><div class="hud"><b id="nm"></b><span id="gl"></span></div>';
  PH.forEach((t,i)=>z.querySelector(".phs").append(btn(t,()=>{p=i;tasbih()},"ph"+(i===p?" on":""))));
  const w=document.createElement("button");w.className="str";w.setAttribute("aria-label","سبّح");
  w.innerHTML='<svg viewBox="0 0 300 340" preserveAspectRatio="none"><path class="th1"/></svg><div class="hint">المس لتقع الحبة ⬇</div>';
  const H=340,Y=[-36,4,44,84,124,164,240,280,320,362],X=y=>150+46*Math.sin(y/H*3.6-.4);
  let d="";for(let y=0;y<=H;y+=10)d+=(y?"L":"M")+X(y).toFixed(1)+" "+y;w.querySelector(".th1").setAttribute("d",d);
  const place=(e,k)=>{const y=Y[k];e.style.left=(X(y)/3)+"%";e.style.top=y+"px";e.style.opacity=k===0||k===Y.length-1?0:1};
  let beads=[];for(let k=0;k<Y.length;k++){const e=document.createElement("i");e.className="bead";e.style.setProperty("--r",(k*47%360)+"deg");place(e,k);w.append(e);beads.push(e)}
  const upd=()=>{z.querySelector("#nm").textContent=ar(c[p]);z.querySelector("#gl").textContent="الهدف "+ar(goal)+" · الدورة "+ar(Math.floor(c[p]/goal))};
  const drop=()=>{const last=beads.pop();last.style.transition="none";place(last,0);last.style.setProperty("--r",Math.floor(Math.random()*360)+"deg");void last.offsetWidth;last.style.transition="";beads.unshift(last);
    beads.forEach((e,k)=>{e.classList.toggle("fall",k===6);if(k)place(e,k)})};
  w.onpointerdown=e=>{e.preventDefault();c[p]++;put("tsb",c);count1();drop();upd();setTimeout(tick1,170);if(navigator.vibrate)navigator.vibrate(c[p]%goal?[0,170,18]:[0,170,300])};
  w.onkeydown=e=>{if(e.key===" "||e.key==="Enter"){e.preventDefault();w.onpointerdown(e)}};
  const row=document.createElement("div");row.className="wr";
  const sn=btn("",()=>{put("mute",!mute());sn.textContent=mute()?"🔇":"🔊";tick1()},"dkb");sn.textContent=mute()?"🔇":"🔊";
  row.append(btn("↺ تصفير",()=>{c[p]=0;put("tsb",c);upd()},"dkb"),btn("◎ الهدف",()=>{goal=goal===33?100:goal===100?1000:33;put("tsg",goal);upd()},"dkb"),sn);
  z.append(w,row,btn("🔗 شارك هذا الذكر",()=>card("ذكر",PH[p],"أكثروا من ذكر الله"),"sh2"));upd();back(z);
}
function bank(){
  const z=$("bk"),k=get("bank",{t:0,d:{}}),n=new Date(),pre=n.getFullYear()+"-"+(n.getMonth()+1)+"-";
  const month=Object.entries(k.d).filter(([d])=>d.startsWith(pre)).reduce((s,[,v])=>s+v,0);
  z.innerHTML='<div class="bh"><span>🏛️</span><div><h2>بنك الحسنات</h2><p>حسنات لا تنقطع.. وأثر يبقى</p></div></div><div class="nt">الأرقام أعمال عدَدتها فعلًا، لا حسنات مضمونة؛ القبول والأجر عند الله وحده.</div><div class="tt"><div>مجموع أذكارك المعدودة</div><b>'+ar(k.t)+'</b><p>ذكرًا وتسبيحة من كل عدّاداتك</p><em>عدّ اليوم: '+ar(k.d[day()]||0)+'</em><em>هذا الشهر: '+ar(month)+'</em><h3>ازرع خيرًا تجده عند الله</h3></div>';
  back(z);
}
function card(title,text,sub){
  const cv=document.createElement("canvas");cv.width=cv.height=1080;const x=cv.getContext("2d");
  const g=x.createLinearGradient(0,0,0,1080);g.addColorStop(0,"#2c5e34");g.addColorStop(1,"#03231a");x.fillStyle=g;x.fillRect(0,0,1080,1080);
  x.strokeStyle="#c9a84c";x.lineWidth=4;x.strokeRect(36,36,1008,1008);x.lineWidth=1.5;x.strokeRect(54,54,972,972);
  x.fillStyle="#e9cf82";x.textAlign="center";x.direction="rtl";
  [[36,36],[1044,36],[36,1044],[1044,1044]].forEach(([a,b])=>{x.font="44px serif";x.fillText("✴",a,b+15)});
  x.font="bold 58px Amiri,serif";x.fillText(title,540,170);x.font="40px Amiri,serif";x.fillStyle="#f4ecd2";x.fillText(sub,540,245);x.fillStyle="#e9cf82";x.fillText("────  ◆  ────",540,315);
  let fs=62,lines;do{x.font=fs+"px 'Amiri Quran',Amiri,serif";lines=[""];text.split(" ").forEach(w=>{const t=(lines.at(-1)+" "+w).trim();if(x.measureText(t).width>860&&lines.at(-1))lines.push(w);else lines[lines.length-1]=t});fs-=4}while(lines.length*fs*1.9>480&&fs>30);
  x.fillStyle="#fff";lines.forEach((l,i)=>x.fillText(l,540,600+(i-(lines.length-1)/2)*fs*2));
  x.fillStyle="#e9cf82";x.font="40px Amiri,serif";x.fillText("────  ◆  ────",540,930);x.fillText("أنوار التلاوة",540,995);
  const msg=text+"\n"+sub+"\nhttps://tinyurl.com/anwar-altilawa";
  let blob;cv.toBlob(b=>blob=b,"image/png");
  const m=document.createElement("div");m.className="md";m.innerHTML='<div class="sheet"><h3>بطاقة المشاركة</h3></div>';const sh=m.firstChild;
  const save=()=>{const l=document.createElement("a");l.href=cv.toDataURL();l.download="anwar.png";l.click()};
  const cp=btn("⧉ نسخ النص",()=>navigator.clipboard&&navigator.clipboard.writeText(msg).then(()=>cp.textContent="✅ تم النسخ"));
  const row=document.createElement("div");row.className="wr";row.append(cp,btn("⤓ حفظ الصورة",save));
  sh.prepend(btn("✕",()=>m.remove(),"cx"));
  sh.append(cv,btn("🔗 مشاركة الصورة (حالة واتساب)",()=>{const f=blob&&new File([blob],"anwar.png",{type:"image/png"});
    if(f&&navigator.canShare&&navigator.canShare({files:[f]}))navigator.share({files:[f]}).catch(()=>{});else save()},"go"),row);
  const n=document.createElement("small");n.textContent="المشاركة بضغطك فقط — لا يُنشر شيء تلقائيًا";sh.append(n);document.body.append(m);
}
const sb=$("sh");if(sb){sb.textContent="🟢 مشاركة في حالة واتساب";sb.onclick=()=>{const m=$("ay").textContent.match(/^﴿(.*)﴾\s*\[(.*)\]$/);if(m)card("آية اليوم","﴿"+m[1]+"﴾",m[2])}}
let head=null,q=0,was=false;
function turn(){const n=$("ndl");if(!n||head===null)return;const d=(q-head+360)%360,s=d>180?d-360:d,ok=Math.abs(s)<5;
  n.style.transform="rotate("+s+"deg)";$("dl").classList.toggle("ok",ok);
  $("qs").textContent=ok?"أنت باتجاه القبلة":"استدر "+(s>0?"يمينًا ":"يسارًا ")+Math.round(Math.abs(s))+"°";
  $("qt").textContent=ok?"تقبّل الله صلاتك":"استدر حتى تواجه الكعبة";
  if(ok&&!was&&navigator.vibrate)navigator.vibrate(120);was=ok}
function on(e){const h=e.webkitCompassHeading??(e.absolute&&e.alpha!==null?360-e.alpha:null);if(h===null||h===undefined)return;head=(h+(screen.orientation?.angle||0))%360;turn()}
const listen=()=>{addEventListener("deviceorientationabsolute",on);addEventListener("deviceorientation",on)};
const stop=()=>{removeEventListener("deviceorientationabsolute",on);removeEventListener("deviceorientation",on)};
function qibla(){
  const z=$("qb"),[la,lo]=get("loc",[15.5007,32.5599]),R=Math.PI/180,dl=(39.8262-lo)*R;
  q=(Math.atan2(Math.sin(dl),Math.cos(la*R)*Math.tan(21.4225*R)-Math.sin(la*R)*Math.cos(dl))/R+360)%360;
  z.innerHTML='<div class="qx" id="dl"><h2>اتجاه القبلة</h2><div class="kb"><svg viewBox="0 0 100 100" width="96" height="96"><path d="M50 8L88 24 50 40 12 24Z" fill="#2c261a" stroke="#e9c977" stroke-width="2"/><path d="M12 24L50 40V92L12 74Z" fill="#14120d" stroke="#e9c977" stroke-width="2"/><path d="M88 24L50 40V92L88 74Z" fill="#1f1b13" stroke="#e9c977" stroke-width="2"/><path d="M12 37L50 54 88 37V45L50 62 12 45Z" fill="#e9c977"/><path d="M62 85V67l12-5v18z" fill="#c9a24a"/></svg></div><div class="beam"></div><div class="dial"><div class="ndl" id="ndl"><svg viewBox="0 0 80 150" width="80" height="150"><g stroke="#e9c977" fill="none"><path d="M10 6v-5M22 6v-5M34 6v-5M46 6v-5M58 6v-5M70 6v-5M10 144v5M22 144v5M34 144v5M46 144v5M58 144v5M70 144v5"/><rect x="4" y="6" width="72" height="138" rx="5" fill="#6e2424" stroke-width="3"/><rect x="12" y="14" width="56" height="122" rx="3"/><path d="M22 70V46Q22 30 40 22Q58 30 58 46V70" stroke-width="2.5"/><path d="M28 98l12-10 12 10M28 114l12-10 12 10" stroke-width="2"/></g></svg></div></div><h3 id="qs">ضع الهاتف مستويًا</h3><p class="an">القبلة: '+q.toFixed(1)+'° من الشمال</p><p id="qt">لو السجادة لا تتحرك فهاتفك أو المتصفح لا يدعم البوصلة</p></div>';
  head=null;was=false;stop();
  const D=window.DeviceOrientationEvent;
  if(D&&D.requestPermission)z.append(btn("🧭 تفعيل البوصلة",()=>D.requestPermission().then(r=>r==="granted"&&listen()),"w"));else listen();
  z.append(btn("📍 تحديث موقعي",()=>navigator.geolocation&&navigator.geolocation.getCurrentPosition(x=>{put("loc",[x.coords.latitude,x.coords.longitude]);qibla()},()=>{$("qt").textContent="تعذّر تحديد الموقع، فعّل خدمة الموقع"}),"w"));
  back(z);
}
const hide=()=>{$("ms2").hidden=$("qb").hidden=$("bk").hidden=true;stop()};
function show(id,draw){$("th").click();$("hm").hidden=true;hide();draw();$(id).hidden=false;scrollTo(0,0)}
document.querySelectorAll("#bar button").forEach(b=>b.addEventListener("click",hide));
grid.append(btn("📿 المسبحة",()=>show("ms2",tasbih),"x"),btn("🧭 القبلة",()=>show("qb",qibla),"x"),btn("🏦 بنك الحسنات",()=>show("bk",bank),"x"));
})();
(function(){
const $=id=>document.getElementById(id),grid=document.querySelector(".g4");
if(!grid||$("an"))return;
const A="الرَّحْمَنُ,الرَّحِيمُ,الْمَلِكُ,الْقُدُّوسُ,السَّلَامُ,الْمُؤْمِنُ,الْمُهَيْمِنُ,الْعَزِيزُ,الْجَبَّارُ,الْمُتَكَبِّرُ,الْخَالِقُ,الْبَارِئُ,الْمُصَوِّرُ,الْغَفَّارُ,الْقَهَّارُ,الْوَهَّابُ,الرَّزَّاقُ,الْفَتَّاحُ,الْعَلِيمُ,الْقَابِضُ,الْبَاسِطُ,الْخَافِضُ,الرَّافِعُ,الْمُعِزُّ,الْمُذِلُّ,السَّمِيعُ,الْبَصِيرُ,الْحَكَمُ,الْعَدْلُ,اللَّطِيفُ,الْخَبِيرُ,الْحَلِيمُ,الْعَظِيمُ,الْغَفُورُ,الشَّكُورُ,الْعَلِيُّ,الْكَبِيرُ,الْحَفِيظُ,الْمُقِيتُ,الْحَسِيبُ,الْجَلِيلُ,الْكَرِيمُ,الرَّقِيبُ,الْمُجِيبُ,الْوَاسِعُ,الْحَكِيمُ,الْوَدُودُ,الْمَجِيدُ,الْبَاعِثُ,الشَّهِيدُ,الْحَقُّ,الْوَكِيلُ,الْقَوِيُّ,الْمَتِينُ,الْوَلِيُّ,الْحَمِيدُ,الْمُحْصِي,الْمُبْدِئُ,الْمُعِيدُ,الْمُحْيِي,الْمُمِيتُ,الْحَيُّ,الْقَيُّومُ,الْوَاجِدُ,الْمَاجِدُ,الْوَاحِدُ,الْأَحَدُ,الصَّمَدُ,الْقَادِرُ,الْمُقْتَدِرُ,الْمُقَدِّمُ,الْمُؤَخِّرُ,الْأَوَّلُ,الْآخِرُ,الظَّاهِرُ,الْبَاطِنُ,الْوَالِي,الْمُتَعَالِي,الْبَرُّ,التَّوَّابُ,الْمُنْتَقِمُ,الْعَفُوُّ,الرَّؤُوفُ,مَالِكُ الْمُلْكِ,ذُو الْجَلَالِ وَالْإِكْرَامِ,الْمُقْسِطُ,الْجَامِعُ,الْغَنِيُّ,الْمُغْنِي,الْمَانِعُ,الضَّارُّ,النَّافِعُ,النُّورُ,الْهَادِي,الْبَدِيعُ,الْبَاقِي,الْوَارِثُ,الرَّشِيدُ,الصَّبُورُ".split(",");
const st=document.createElement("style");
st.textContent=`#an{max-width:640px;margin:auto;padding:14px;text-align:center}#an h2{color:var(--g)}
#an button,#an input{font:inherit;color:var(--ink);background:var(--card);border:1px solid var(--line);border-radius:14px;padding:10px;width:100%;margin-bottom:8px}
.ag{display:grid;grid-template-columns:repeat(3,1fr);gap:8px}
.nm{background:linear-gradient(160deg,#fffdf5,#f3e7c8);color:#1d3a2e;border:2px solid #b08d3c;border-radius:40px 40px 12px 12px;padding:12px 4px 8px;font-family:"Amiri Quran",Amiri,serif;font-size:1.25rem;line-height:2;display:flex;flex-direction:column;justify-content:center}
.nm small{font-size:.75rem;color:#8a6420}`;
document.head.append(st);
$("az").insertAdjacentHTML("beforebegin",'<section id="an" hidden></section>');
const plain=s=>s.replace(/[\u064B-\u0652]/g,"").replace(/[أإآ]/g,"ا");
function draw(){
  const z=$("an");z.innerHTML='<button id="ab">➜ رجوع للرئيسية</button><h2>✨ أسماء الله الحسنى</h2><p>﴿وَلِلَّهِ الْأَسْمَاءُ الْحُسْنَىٰ فَادْعُوهُ بِهَا﴾</p><input id="as" type="search" placeholder="ابحث عن اسم"><div class="ag"></div>';
  $("ab").onclick=()=>$("th").click();
  const g=z.querySelector(".ag"),fill=()=>{const q=plain($("as").value.trim());g.innerHTML="";A.forEach((n,i)=>{if(!plain(n).includes(q))return;const d=document.createElement("div");d.className="nm";d.textContent=n;const s=document.createElement("small");s.textContent=(i+1).toLocaleString("ar-EG");d.append(s);g.append(d)})};
  $("as").oninput=fill;fill();
}
document.querySelectorAll("#bar button").forEach(b=>b.addEventListener("click",()=>$("an").hidden=true));
const b=document.createElement("button");b.className="x";b.textContent="✨ أسماء الله الحسنى";
b.onclick=()=>{$("th").click();$("hm").hidden=true;draw();$("an").hidden=false;scrollTo(0,0)};grid.append(b);
})();
(function(){
const $=id=>document.getElementById(id),grid=document.querySelector(".g4");
if(!grid||$("ex"))return;
const st=document.createElement("style");
st.textContent=`#ex{max-width:640px;margin:auto;padding:14px;text-align:center}#ex h2{color:var(--g)}
#ex button,#ex input{font:inherit;color:var(--ink);background:var(--card);border:1px solid var(--line);border-radius:14px;padding:10px;width:100%;margin-bottom:8px}
.hd1{background:var(--card);border:3px double var(--g);border-radius:18px;padding:14px;margin-bottom:12px;line-height:2.1;white-space:pre-wrap}
.hj{color:var(--g);margin:0 0 10px;line-height:1.8}
.tfb{position:fixed;z-index:12;left:50%;transform:translateX(-50%);bottom:100px;font:inherit;background:#1f4d3a;color:#f6e3a6;border:2px solid #c9a24a;border-radius:30px;padding:10px 22px;box-shadow:0 8px 20px #0007}`;
document.head.append(st);
$("az").insertAdjacentHTML("beforebegin",'<section id="ex" hidden></section>');
const btn=(t,f,c)=>{const b=document.createElement("button");b.textContent=t;b.onclick=f;if(c)b.className=c;return b};
const el=(t,c,x)=>{const e=document.createElement(t);e.className=c;e.textContent=x;return e};
const json=async u=>{const c=window.caches&&await caches.open("quran-text");let r=c&&await c.match(u);if(r)return r.json();r=await fetch(u);if(!r.ok)throw 0;if(c)await c.put(u,r.clone());return r.json()};
const share=t=>window.open("https://wa.me/?text="+encodeURIComponent(t+"\n\nhttps://tinyurl.com/anwar-altilawa"),"_blank");
let tb;const drop=()=>{if(tb)tb.remove();tb=null};
$("ms").addEventListener("click",e=>{const a=e.target.closest(".ay");drop();if(!a)return;
  const pg=a.closest(".pg"),n=N.indexOf($("ms").querySelector(".sh").textContent.replace(/✦|سورة/g,"").trim())+1,num=[...pg.querySelectorAll(".ay")].indexOf(a)+1;
  tb=btn("📖 تفسير الآية "+num.toLocaleString("ar-EG"),async()=>{drop();const m=el("div","md",""),s=el("div","sheet","");m.append(s);const p=el("p","","جارٍ التحميل…");p.style.lineHeight="2.1";
    s.append(btn("✕",()=>m.remove(),"cx"),el("h3","","التفسير الميسر · "+N[n-1]+" "+num),p);document.body.append(m);
    try{p.textContent=(await json("https://api.alquran.cloud/v1/surah/"+n+"/ar.muyassar")).data.ayahs[num-1].text}catch(x){p.textContent="تعذّر تحميل التفسير، اتصل بالإنترنت"}},"tfb");
  document.body.append(tb)});
function page(title){$("th").click();$("hm").hidden=true;const z=$("ex");z.hidden=false;z.innerHTML="";z.append(btn("➜ رجوع للرئيسية",()=>$("th").click()),el("h2","",title));scrollTo(0,0);return z}
async function nawawi(){
  const z=page("📚 الأربعون النووية"),w=el("p","","جارٍ التحميل…");z.append(w);
  try{const H=(await json("https://cdn.jsdelivr.net/gh/fawazahmed0/hadith-api@1/editions/ara-nawawi.json")).hadiths;w.remove();
    const show=i=>{const y=scrollY;[...z.children].slice(2).forEach(x=>x.remove());const d=el("div","hd1",H[i].text);
      z.append(el("p","","الحديث "+(i+1).toLocaleString("ar-EG")+" من "+H.length.toLocaleString("ar-EG")),d,btn("🟢 مشاركة في حالة واتساب",()=>share(H[i].text)),btn("الحديث التالي ⬅",()=>show((i+1)%H.length)),btn("الحديث السابق ➡",()=>show((i+H.length-1)%H.length)))};
    show(Math.floor(Date.now()/864e5)%H.length);
  }catch(x){w.textContent="تعذّر التحميل، افتح هذه الصفحة أول مرة والإنترنت شغال"}
}
function zakat(){
  const z=page("💰 حاسبة الزكاة");
  const inp=t=>{z.append(el("div","",t));const i=document.createElement("input");i.type="number";i.inputMode="decimal";i.min=0;z.append(i);return i};
  const cash=inp("المال المدخر (نقد وأرصدة)"),gold=inp("وزن الذهب المدخر بالجرام (عيار 24)"),price=inp("سعر جرام الذهب اليوم (عيار 24) بنفس العملة"),out=el("div","hd1","أدخل الأرقام");
  const calc=()=>{const p=+price.value,total=(+cash.value||0)+(+gold.value||0)*p;if(!p){out.textContent="أدخل سعر الجرام لمعرفة النصاب";return}
    const ni=85*p,f=v=>v.toLocaleString("ar-EG",{maximumFractionDigits:2});out.textContent="النصاب: "+f(ni)+"\nمالك الزكوي: "+f(total)+"\n"+(total>=ni?"الزكاة الواجبة: "+f(total*.025)+"\n(إذا حال عليه الحول)":"لم يبلغ النصاب، لا زكاة عليه")};
  [cash,gold,price].forEach(i=>i.oninput=calc);z.append(out,el("p","","حساب تقريبي للمال والذهب المدخر. للديون وعروض التجارة والحلي اسأل أهل العلم."));
}
const home=$("h1"),box=el("div","hj","");home.before(box);
function today(){
  const now=new Date(),h=d=>{const p=new Intl.DateTimeFormat("en-u-ca-islamic-umalqura",{day:"numeric",month:"numeric"}).formatToParts(d);return[+p.find(x=>x.type==="day").value,+p.find(x=>x.type==="month").value]};
  const tm=new Date(now.getTime()+864e5),[d,m]=h(tm),notes=[];
  try{box.textContent=new Intl.DateTimeFormat("ar-SA-u-ca-islamic-umalqura",{weekday:"long",day:"numeric",month:"long",year:"numeric"}).format(now)}catch(x){}
  const no=m===9||(m===10&&d===1)||(m===12&&d>=10&&d<=13);
  if(!no&&d>=13&&d<=15)notes.push("🌕 غدًا من الأيام البيض، يستحب صيامه");
  if(!no&&(tm.getDay()===1||tm.getDay()===4))notes.push("🌿 غدًا "+(tm.getDay()===1?"الاثنين":"الخميس")+"، يستحب صيامه");
  notes.forEach(t=>box.append(el("div","",t)));
  if(now.getDay()===5)box.append(btn("📜 يوم الجمعة: اقرأ سورة الكهف",()=>openMushaf(18,1),"x"));
}
today();$("th").addEventListener("click",today);
document.querySelectorAll("#bar button").forEach(b=>b.addEventListener("click",()=>{$("ex").hidden=true;drop()}));
grid.append(btn("📚 الأربعون النووية",nawawi,"x"),btn("💰 حاسبة الزكاة",zakat,"x"));
})();
(function(){
document.head.insertAdjacentHTML("beforeend",'<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Cairo:wght@400;600;700&family=Amiri+Quran&display=swap">');
const st=document.createElement("style");
st.textContent=`
html{scroll-behavior:smooth}
*{-webkit-tap-highlight-color:transparent}
body,button,input,select{font-family:"Cairo","Noto Naskh Arabic",sans-serif!important;line-height:1.7}
.ttl,h2,.sh,.mh h2,.hero h1,.td h3{font-family:"Cairo",sans-serif!important;font-weight:700;letter-spacing:0}
.ttl{font-size:2.8rem!important;text-shadow:0 3px 14px #0006}
.ttl::after{content:"❖";display:block;font-size:.9rem;opacity:.8;margin-top:-4px}
.pg,.nm,.dk,.mh{font-family:"Amiri Quran",Amiri,serif!important}
.sr b{font-family:"Cairo",sans-serif!important}
button{transition:transform .15s ease,box-shadow .2s ease,background-color .2s}
button:active{transform:scale(.96)}
.g4{grid-template-columns:repeat(3,1fr)!important;gap:10px!important}
.g4 button{grid-column:auto!important;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:6px;min-height:104px;padding:10px 4px!important;font-size:.92rem!important;line-height:1.5;border-radius:22px!important;border:1px solid var(--line)!important;background:linear-gradient(160deg,#ffffff14,#ffffff05),var(--card)!important;box-shadow:inset 0 1px 0 #ffffff14,0 8px 20px #0003!important}
.g4 button i{font-style:normal;font-size:1.5rem;width:48px;height:48px;border-radius:50%;display:flex;align-items:center;justify-content:center;border:1px solid var(--g);background:#0000002e}
.cd{border-radius:24px!important}
#hm #h1,#hm .kt{border-radius:24px!important}
#hm #h2{border-radius:40px!important}
.in{animation:in .35s cubic-bezier(.2,.8,.2,1)!important}
@media(prefers-reduced-motion:reduce){html{scroll-behavior:auto}button{transition:none}}`;
document.head.append(st);
document.querySelectorAll(".g4 button").forEach(b=>{const m=b.textContent.match(/^(\p{Extended_Pictographic}\uFE0F?)\s*(.*)$/u);if(!m)return;const i=document.createElement("i"),s=document.createElement("span");i.textContent=m[1];s.textContent=m[2];b.replaceChildren(i,s)});
})();
(function(){
const $=id=>document.getElementById(id),hm=$("hm"),h1=$("h1");
if(!hm||!h1)return;
const svg=d=>'<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+d+'</svg>';
const I={"الرئيسية":'<path d="M3 11l9-7 9 7M5 10v10h14V10M10 20v-6h4v6"/>',
"القرآن":'<path d="M12 6C10 4 6 4 3 5v14c3-1 7-1 9 1 2-2 6-2 9-1V5c-3-1-7-1-9 1zv14"/>',
"المصحف":'<path d="M6 3h12a1 1 0 011 1v17l-7-4-7 4V4a1 1 0 011-1z"/><path d="M12 6.5l1 2 2 1-2 1-1 2-1-2-2-1 2-1z"/>',
"المصحف المكتوب":'<path d="M6 3h12a1 1 0 011 1v17l-7-4-7 4V4a1 1 0 011-1z"/><path d="M12 6.5l1 2 2 1-2 1-1 2-1-2-2-1 2-1z"/>',
"الأذكار":'<path d="M12 3v3M12 18v3M3 12h3M18 12h3M6 6l2 2M16 16l2 2M18 6l-2 2M8 16l-2 2"/><circle cx="12" cy="12" r="3"/>',
"الصلاة":'<path d="M5 21V11c0-4 4-5 7-8 3 3 7 4 7 8v10M3 21h18M10 21v-4a2 2 0 014 0v4"/>',
"رمضان":'<path d="M20 14A8 8 0 1110 4a7 7 0 0010 10z"/><path d="M17 3v4M15 5h4"/>',
"دعاء":'<path d="M12 21v-9l-3-6c-1-2-3-1-2 1l1 6-4 4 3 4M12 12l3-6c1-2 3-1 2 1l-1 6 4 4-3 4"/>',
"المسبحة":'<circle cx="12" cy="4.5" r="2"/><circle cx="17.5" cy="7.5" r="2"/><circle cx="17.5" cy="13.5" r="2"/><circle cx="12" cy="16.5" r="2"/><circle cx="6.5" cy="13.5" r="2"/><circle cx="6.5" cy="7.5" r="2"/><path d="M12 18.5V22"/>',
"القبلة":'<circle cx="12" cy="12" r="9"/><path d="M15.5 8.5l-2 5-5 2 2-5z"/>',
"بنك الحسنات":'<path d="M3 9l9-5 9 5M5 10v8M9.5 10v8M14.5 10v8M19 10v8M3 20h18"/>',
"أسماء الله الحسنى":'<path d="M12 3l2.6 5.6 6 .7-4.5 4.1 1.2 6L12 16.4 6.700 19.4l1.2-6-4.500-4.100 6-.700z"/>',
"الأربعون النووية":'<path d="M5 4h11a3 3 0 013 3v13H8a3 3 0 01-3-3zM5 17a3 3 0 013-3h11M9 8h6"/>',
"حاسبة الزكاة":'<rect x="5" y="3" width="14" height="18" rx="2"/><path d="M8 7h8M8 12h1M12 12h1M16 12h0M8 16h1M12 16h1M16 16h0"/>'};
const short={"المصحف المكتوب":"المصحف","أسماء الله الحسنى":"الأسماء الحسنى","الأربعون النووية":"الأربعون","حاسبة الزكاة":"الزكاة","بنك الحسنات":"الحسنات"};
document.querySelectorAll(".g4 button").forEach(b=>{const i=b.querySelector("i"),s=b.querySelector("span");if(!i||!s||!I[s.textContent])return;i.innerHTML=svg(I[s.textContent]);s.textContent=short[s.textContent]||s.textContent});
document.querySelectorAll("#bar button").forEach(b=>{const i=b.querySelector("i"),k=b.textContent.replace(i?i.textContent:"","").trim();if(i&&I[k])i.innerHTML=svg(I[k])});
const fmt=()=>{if(h1.querySelector("b"))return;const m=h1.textContent.match(/صلاة (.+?): (\d\d:\d\d:\d\d)/);if(!m)return;h1.innerHTML="<small>الصلاة القادمة</small><strong>"+m[1]+"</strong><b dir='ltr'>"+m[2]+"</b><small>المتبقي</small>"};
new MutationObserver(fmt).observe(h1,{childList:true});fmt();
const hero=document.createElement("div");hero.className="hero2";h1.before(hero);const hj=hm.querySelector(".hj");if(hj)hero.append(hj);hero.append(h1);
const st=document.createElement("style");
st.textContent=`
#hm{padding:10px 14px 20px}
#hm .ttl{font-size:1.9rem!important;margin:4px 0 8px}#hm .ttl::after{display:none}
#hm .th{justify-content:center;gap:12px;margin-bottom:14px}
#hm .th button{flex:none;width:34px;height:34px;padding:3px!important;border-radius:50%!important;font-size:0;backdrop-filter:none}
#hm .th i{width:100%;height:100%;margin:0;border-radius:50%}
.hero2{position:relative;overflow:hidden;border-radius:32px;padding:14px 10px 6px;margin-bottom:12px;background:radial-gradient(circle at 15% 0,#ffffff26,transparent 45%),linear-gradient(150deg,var(--b),var(--nav));border:1px solid #ffffff22;box-shadow:0 18px 40px #0006;color:#fff}
.hero2::after{content:"";position:absolute;left:-50px;bottom:-60px;width:190px;height:190px;border-radius:50%;border:1px solid #e9c97755;box-shadow:0 0 0 22px #e9c97712,0 0 0 46px #e9c9770a;pointer-events:none}
.hero2 .hj{color:#f1d88e;font-size:.85rem;margin:0}
#hm #h1{background:none!important;border:0!important;outline:0;box-shadow:none!important;backdrop-filter:none;padding:6px!important;color:#fff!important}
#h1 small{display:block;font-size:.75rem;opacity:.75;font-weight:400}#h1 strong{display:block;font-size:1.6rem}#h1 b{display:block;font-size:3rem;color:#f6dc96;letter-spacing:2px;line-height:1.3;font-variant-numeric:tabular-nums}
#hm .kt{display:grid;grid-template-columns:auto 1fr;column-gap:12px;align-items:center;text-align:right;background:var(--card)!important;color:var(--ink)!important;border:1px solid var(--line)!important;padding:12px 16px!important}
#hm .kt b{font-size:1rem}#hm .kt small{text-align:left;opacity:.75}#hm .kt span{grid-column:1/-1;background:#8884}#hm .kt i{background:linear-gradient(90deg,#c29a3f,#f6dc96)}
#hm #h2{background:linear-gradient(100deg,#d8b455,#f6dc96)!important;color:#10281f!important;border:0!important;font-weight:700;font-size:.9rem;margin:0}
.g4{grid-template-columns:repeat(4,1fr)!important;gap:14px 6px!important;margin:18px 0!important}
#hm .g4 button{background:none!important;border:0!important;box-shadow:none!important;backdrop-filter:none!important;min-height:0;padding:0!important;font-size:.72rem!important;gap:7px;justify-content:flex-start}
.g4 button i{width:62px;height:62px;border-radius:22px;border:1px solid var(--line);background:linear-gradient(145deg,#ffffff1f,#ffffff08),var(--card);color:var(--g);box-shadow:inset 0 1px 0 #ffffff22,0 10px 20px #0004}
#hm .cd{border:1px solid var(--line)!important;box-shadow:0 10px 24px #0003}
#bar{backdrop-filter:blur(16px)}#bar button i{display:flex;justify-content:center;height:26px;align-items:center}`;
document.head.append(st);
})();
(function(){
const hero=document.querySelector(".hero2");if(!hero)return;
const sky='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 110" fill="#000" fill-opacity=".32"><path d="M0 110V88h30V40l5-14 5 14v48h25V78q0-18 24-26 24 8 24 26v10h30V68q5-34 57-52 52 18 57 52v20h30V78q0-18 24-26 24 8 24 26v10h25V40l5-14 5 14v48h30v22z"/></svg>';
const dots=[[8,14],[18,40],[29,9],[71,12],[84,34],[92,10],[62,28],[38,26]].map(([x,y])=>"radial-gradient(circle at "+x+"% "+y+"%,#fff9 0 1.2px,transparent 2px)").join(",");
const st=document.createElement("style");
st.textContent=`
.hero2{padding:18px 10px 64px;border-radius:170px 170px 30px 30px;border:1px solid #f1d27a88;outline:1px solid #f1d27a44;outline-offset:-8px;background:url("data:image/svg+xml,${encodeURIComponent(sky)}") bottom center/100% auto no-repeat,${dots},linear-gradient(170deg,var(--nav),var(--b) 75%,#c29a3f66)}
.hero2::after{left:auto;right:24%;bottom:auto;top:16px;width:22px;height:22px;border:0;box-shadow:-7px 3px 0 0 #f6dc96;background:none;transform:rotate(-20deg)}
.hero2>*{position:relative}.hero2 .hj{padding-top:16px}
#h1 b{text-shadow:0 0 24px #f6dc9677}
#hm .th button.sel{transform:scale(1.18);box-shadow:0 0 14px var(--g)!important}
.g4 button:nth-child(n) i{color:#fff;border:0;background:linear-gradient(145deg,var(--c1),var(--c2))!important;box-shadow:inset 0 2px 3px #ffffff55,0 10px 20px #0005}
.g4 button:nth-child(6n+1){--c1:#2fa57c;--c2:#0f5a44}.g4 button:nth-child(6n+2){--c1:#d9a441;--c2:#8a5a12}.g4 button:nth-child(6n+3){--c1:#4d86c9;--c2:#1f3f73}
.g4 button:nth-child(6n+4){--c1:#9a6bc7;--c2:#4b2a75}.g4 button:nth-child(6n+5){--c1:#cf6a6a;--c2:#7a2631}.g4 button:nth-child(6n){--c1:#33a3ad;--c2:#0f5560}`;
document.head.append(st);
})();
(function(){
const hm=document.getElementById("hm");if(!hm)return;
const st=document.createElement("style");
st.textContent=`.sdn{position:fixed;z-index:4;left:50%;bottom:calc(96px + env(safe-area-inset-bottom));transform:translateX(-50%);display:flex;align-items:center;gap:8px;white-space:nowrap;border:2px solid #fff3c9!important;border-radius:30px!important;background:linear-gradient(100deg,#d8b455,#f6dc96)!important;color:#10281f!important;font-weight:700;font-size:.9rem;padding:6px 18px!important;box-shadow:0 8px 22px #0008}
.sdn[hidden]{display:none}.sdn i{font-style:normal;display:inline-block;font-size:1.2rem;animation:dn 1s ease-in-out infinite}
@keyframes dn{50%{transform:translateY(5px)}}@media(prefers-reduced-motion:reduce){.sdn i{animation:none}}`;
document.head.append(st);
const b=document.createElement("button");b.className="sdn";b.innerHTML="اسحب لتحت، في المزيد <i>⬇</i>";document.body.append(b);
b.onclick=()=>scrollBy({top:innerHeight*.7,behavior:"smooth"});
const check=()=>b.hidden=hm.hidden||scrollY>60||document.documentElement.scrollHeight<=innerHeight+40;
addEventListener("scroll",check,{passive:true});addEventListener("resize",check);
new MutationObserver(()=>setTimeout(check,50)).observe(hm,{attributes:true,attributeFilter:["hidden"]});
setTimeout(check,300);
})();

document.documentElement.classList.add("ok");
(function(){
const $=id=>document.getElementById(id),hm=$("hm"),grid=document.querySelector(".g4");
if(!hm||!grid||$("wr1"))return;
const st=document.createElement("style");
st.textContent=`#wr1{border:1px solid var(--line);border-radius:24px;background:var(--card);padding:12px;margin:10px 0}#hm #wr1 button{margin:4px;font-size:.9rem}#wr1 .done{background:var(--g)!important;color:var(--a)!important;font-weight:700}
#hm .shr{display:block;width:100%;margin:10px 0;background:linear-gradient(100deg,#d8b455,#f6dc96)!important;color:#10281f!important;border:0!important;border-radius:28px!important;font-weight:700;padding:12px!important}.shr small{display:block;font-weight:400}`;
document.head.append(st);
let log={};try{log=JSON.parse(localStorage.getItem("wird"))||{}}catch(e){}
const key=o=>{const d=new Date();d.setDate(d.getDate()-o);return d.getFullYear()+"-"+(d.getMonth()+1)+"-"+d.getDate()};
const ar=v=>v.toLocaleString("ar-EG");
const total=f=>Object.values(log).filter(x=>x[f]).length;
const streak=()=>{let n=0,o=log[key(0)]?0:1;while(log[key(o)]&&(log[key(o)].r||log[key(o)].h)){n++;o++}return n};
const box=document.createElement("div");box.id="wr1";grid.before(box);
function draw(){
  const t=log[key(0)]||{};box.innerHTML="<b>🌱 وردي وحفظي اليوم</b><div></div><small>أيام متتالية: "+ar(streak())+" · أيام القراءة: "+ar(total("r"))+" · أيام الحفظ: "+ar(total("h"))+"</small>";
  [["r","قرأت وردي"],["h","حفظت اليوم"]].forEach(([f,l])=>{const b=document.createElement("button");b.textContent=(t[f]?"✅ ":"○ ")+l;if(t[f])b.className="done";
    b.onclick=()=>{const k=key(0);log[k]=log[k]||{};log[k][f]=!log[k][f];if(!log[k].r&&!log[k].h)delete log[k];try{localStorage.setItem("wird",JSON.stringify(log))}catch(e){}draw()};box.children[1].append(b)});
}
draw();
const msg="الدال على الخير كفاعله 🤍\nتطبيق أنوار التلاوة: القرآن والأذكار ومواقيت الصلاة\nhttps://tinyurl.com/anwar-altilawa";
const sh=document.createElement("button");sh.className="shr";sh.innerHTML="📤 شارك التطبيق<small>الدال على الخير كفاعله</small>";
sh.onclick=()=>{const wa=()=>window.open("https://wa.me/?text="+encodeURIComponent(msg),"_blank");
  navigator.share?navigator.share({text:msg}).catch(e=>{if(e.name!=="AbortError")wa()}):wa()};
box.after(sh);
})();
(function(){
const $=id=>document.getElementById(id),grid=document.querySelector(".g4");
if(!grid||$("hf")||typeof N==="undefined")return;
const st=document.createElement("style");
st.textContent=`#hf{max-width:640px;margin:auto;padding:14px;text-align:center}#hf h2{color:var(--g)}
#hf button,#hf select,#hf input{font:inherit;color:var(--ink);background:var(--card);border:1px solid var(--line);border-radius:14px;padding:9px}#hf select option{color:#111}
.fm{display:grid;grid-template-columns:1fr 1fr;gap:8px;text-align:right;font-size:.85rem}.fm label>*{width:100%}.fm .f2{grid-column:1/-1}
#hf .w{width:100%;margin-top:8px}#hf .go{background:var(--g);color:var(--a);font-weight:700}
.hp{background:#fffaf0;color:#1c1408;border:3px double #b08d3c;border-radius:18px;padding:14px;margin:12px 0;font-family:"Amiri Quran",Amiri,serif;font-size:1.5rem;line-height:2.5}
.hp span{cursor:pointer;border-radius:8px}.hp span.on{background:#f4dc8f}.hp.hide span{color:transparent;text-shadow:0 0 12px #1c1408aa}`;
document.head.append(st);
$("az").insertAdjacentHTML("beforebegin",'<section id="hf" hidden></section>');
const R=[["الحصري (مناسب للحفظ)","Husary_64kbps"],["السديس","Abdurrahmaan_As-Sudais_64kbps"],["العفاسي","Alafasy_64kbps"]];
const get=(k,d)=>{try{return JSON.parse(localStorage.getItem(k))??d}catch(e){return d}},put=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}};
const au=new Audio(),pad=n=>String(n).padStart(3,"0"),ar=v=>v.toLocaleString("ar-EG");
let q=[],qi=0,on=false,timer=0,cur={s:114,f:1,t:6,rp:3,all:1,gap:1,r:0};
function stop(){on=false;clearTimeout(timer);au.pause();const b=$("pb");if(b)b.textContent="▶ ابدأ التكرار"}
const el=(t,c,x)=>{const e=document.createElement(t);if(c)e.className=c;if(x!==undefined)e.textContent=x;return e};
const text=async n=>{const c=window.caches&&await caches.open("quran-text");
  if(c){const all=await c.match("https://api.alquran.cloud/v1/quran/quran-uthmani");if(all)return(await all.json()).data.surahs[n-1].ayahs}
  const u="https://api.alquran.cloud/v1/surah/"+n+"/quran-uthmani";let r=c&&await c.match(u);if(!r){r=await fetch(u);if(!r.ok)throw 0;if(c)await c.put(u,r.clone())}return(await r.json()).data.ayahs};
const src=n=>"https://everyayah.com/data/"+R[cur.r][1]+"/"+pad(cur.s)+pad(n)+".mp3";
function play(){if(!on)return;const n=q[qi];au.src=src(n);au.play().catch(()=>{});
  document.querySelectorAll(".hp span").forEach(x=>x.classList.toggle("on",+x.dataset.n===n));
  const s=document.querySelector(".hp span.on");if(s)s.scrollIntoView({block:"center",behavior:"smooth"});$("hs").textContent="الآية "+ar(n)+" · "+ar(qi+1)+" من "+ar(q.length)}
au.onended=()=>{if(!on)return;const wait=cur.gap?au.duration*1000*1.2:300;if(cur.gap)$("hs").textContent="🎙️ ردّد الآن…";
  timer=setTimeout(()=>{if(++qi>=q.length){stop();$("hs").textContent="✅ انتهى التكرار، أحسنت";return}play()},wait)};
au.onerror=()=>{if(on){stop();$("hs").textContent="تعذّر تشغيل الصوت، تأكد من الإنترنت"}};
async function page(){
  stop();cur=Object.assign(cur,get("hifz",{}));const z=$("hf");z.innerHTML="";
  const back=el("button","w","➜ رجوع للرئيسية");back.onclick=()=>$("th").click();z.append(back,el("h2","","🎓 حفظ القرآن"));
  const fm=el("div","fm");z.append(fm);
  const field=(label,node,c)=>{const l=el("label",c,label);l.append(node);fm.append(l);return node};
  const sel=(opts,v)=>{const s=el("select");opts.forEach(([t,val])=>s.add(new Option(t,val)));s.value=v;return s};
  const su=field("السورة",sel(N.map((n,i)=>[(i+1)+". "+n,i+1]),cur.s),"f2");
  const num=v=>{const i=el("input");i.type="number";i.min=1;i.value=v;return i};
  const from=field("من الآية",num(cur.f)),to=field("إلى الآية",num(cur.t));
  const rp=field("تكرار كل آية",sel([1,3,5,7,10].map(x=>[x,x]),cur.rp)),all=field("تكرار المقطع",sel([1,2,3,5].map(x=>[x,x]),cur.all));
  const rc=field("القارئ",sel(R.map((x,i)=>[x[0],i]),cur.r),"f2");
  const gp=field("وقفة لأردّد بعد القارئ",sel([["نعم",1],["لا",0]],cur.gap),"f2");
  const pb=el("button","w go","▶ ابدأ التكرار");pb.id="pb";const status=el("p","","");status.id="hs";
  const hide=el("button","w","🙈 إخفاء النص للتسميع"),done=el("button","w","✅ حفظت هذا المقطع"),list=el("p","",""),pane=el("div","hp","جارٍ التحميل…");
  z.append(pb,status,pane,hide,done,list);
  const saved=()=>{const h=get("hifzDone",[]);list.textContent=h.length?"محفوظاتك: "+h.join("، "):""};saved();
  let ay=[],ver=0;
  const read=()=>{cur={s:+su.value,f:Math.max(1,+from.value||1),t:+to.value||1,rp:+rp.value,all:+all.value,r:+rc.value,gap:+gp.value};
    if(ay.length){cur.f=Math.min(cur.f,ay.length);cur.t=Math.min(Math.max(cur.t,cur.f),ay.length);from.value=cur.f;to.value=cur.t}put("hifz",cur)};
  const show=()=>{read();pane.innerHTML="";ay.slice(cur.f-1,cur.t).forEach(v=>{let t=v.text.replace(/\uFEFF/g,"").trim();if(v.numberInSurah===1&&cur.s!==1&&cur.s!==9)t=t.split(/\s+/).slice(4).join(" ");
    const s=el("span","",t+" ﴿"+ar(v.numberInSurah)+"﴾ ");s.dataset.n=v.numberInSurah;pane.append(s)})};
  const load=async()=>{stop();const me=++ver;ay=[];read();pane.textContent="جارٍ التحميل…";try{const a=await text(cur.s);if(me!==ver)return;ay=a;show()}catch(e){pane.textContent="تعذّر تحميل النص، اتصل بالإنترنت"}};
  su.onchange=()=>{from.value=1;to.value=5;load()};[from,to,rc].forEach(i=>i.onchange=()=>{stop();if(ay.length)show()});[rp,all,gp].forEach(i=>i.onchange=()=>{stop();read()});
  pb.onclick=()=>{if(on)return stop();if(!ay.length)return load();read();q=[];for(let k=0;k<cur.all;k++)for(let n=cur.f;n<=cur.t;n++)for(let j=0;j<cur.rp;j++)q.push(n);qi=0;on=true;if($("a"))$("a").pause();pb.textContent="⏹ إيقاف";play()};
  hide.onclick=()=>{hide.textContent=pane.classList.toggle("hide")?"👁️ إظهار النص":"🙈 إخفاء النص للتسميع"};
  done.onclick=()=>{read();const t=N[cur.s-1]+" ("+cur.f+"-"+cur.t+")",h=get("hifzDone",[]);if(!h.includes(t))h.push(t);put("hifzDone",h);saved();done.textContent="🌟 بارك الله فيك، حُفظ";
    const b=[...document.querySelectorAll("#wr1 button")].find(x=>x.textContent==="○ حفظت اليوم");if(b)b.click()};
  await load();
}
const hideAll=()=>{stop();$("hf").hidden=true};
document.querySelectorAll("#bar button").forEach(b=>b.addEventListener("click",hideAll));
const b=document.createElement("button");b.className="x";
b.innerHTML='<i><svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"><path d="M2 9l10-5 10 5-10 5zM6 11v5c3 3 9 3 12 0v-5M22 9v6"/></svg></i><span>حفظ القرآن</span>';
b.onclick=()=>{$("th").click();$("hm").hidden=true;$("hf").hidden=false;page();scrollTo(0,0)};grid.prepend(b);
})();
(function(){
if(typeof R==="undefined"||typeof draw!=="function"||typeof play!=="function")return;
const base="https://archive.org/download/20240220_20240220_2227/";
const F={1:base+"001%20%20%D8%B3%D9%88%D8%B1%D8%A9%20%D8%A7%D9%84%D9%81%D8%A7%D8%AA%D8%AD%D8%A9%20%F0%9F%8E%A7%F0%9F%8E%A7%F0%9F%8E%A4%20%D8%A7%D9%84%D9%82%D8%A7%D8%B1%D8%A6%20%D8%AD%D8%B3%D8%A7%D9%85%20%D8%B9%D8%A8%D8%AF%D8%A7%D9%84%D8%A8%D8%A7%D9%82%D9%8A.mp3",
17:base+"055%20%20%D8%A7%D9%84%D9%82%D8%A7%D8%B1%D8%A6%20%D8%AD%D8%B3%D8%A7%D9%85%20%D8%B9%D8%A8%D8%AF%D8%A7%D9%84%D8%A8%D8%A7%D9%82%D9%8A%20%23%D8%B3%D9%88%D8%B1%D8%A9%20%D8%A7%D9%84%D8%A5%D8%B3%D8%B1%D8%A7%D8%A1%20%D9%83%D8%A7%D9%85%D9%84%D9%87.mp3",
24:base+"024%20%20%D8%B3%D9%88%D8%B1%D8%A9%20%D8%A7%D9%84%D9%86%D9%88%D8%B1%20%D9%83%D8%A7%D9%85%D9%84%D9%87%20%D8%A7%D9%84%D9%82%D8%A7%D8%B1%D8%A6%20%D8%AD%D8%B3%D8%A7%D9%85%20%D8%B9%D8%A8%D8%AF%D8%A7%D9%84%D8%A8%D8%A7%D9%82%D9%8A.mp3"};
R.push({name:"حسام عبدالباقي",url:base,s:[1,17,24],files:F,icon:"🎙️",color:"#1f6f5c"});
const a=document.getElementById("a"),op=play;
play=function(i,n){op(i,n);const f=R[i].files;if(f&&f[n]){a.src=f[n];if(typeof mark==="function")mark(a.src);a.play().catch(()=>{})}};
const sa=document.getElementById("saveall"),os=sa&&sa.onclick;
if(sa)sa.onclick=e=>{if(typeof r!=="undefined"&&R[r].files){sa.textContent="احفظ كل سورة بزر الحفظ";return}if(os)os.call(sa,e)};
draw();
})();
(function(){
if(typeof R==="undefined"||typeof draw!=="function")return;
const x=R.find(y=>y.name.includes("مسعد"));
if(!x||x.url)return;
x.url="https://archive.org/download/010_20221110/";
x.s=[10,15,19,23,25,29,32,49,67,73,78,87,88,100,107,112,113,114];
draw();
})();
