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
