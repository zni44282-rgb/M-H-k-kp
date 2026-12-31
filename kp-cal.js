(function(){
var $=function(s){return document.querySelector(s)},V='\uFE0E';
var SG=['♈','♉','♊','♋','♌','♍','♎','♏','♐','♑','♒','♓'].map(function(x){return x+V}),
SN=['Aries','Taurus','Gemini','Cancer','Leo','Virgo','Libra','Scorpio','Sagittarius','Capricorn','Aquarius','Pisces'],
PG={Su:'☉',Mo:'☽',Ma:'♂',Me:'☿',Ju:'♃',Ve:'♀',Sa:'♄',Ra:'☊',Ke:'☋',Ur:'♅',Ne:'♆',Pl:'♇'},
M=['ဇန်နဝါရီ','ဖေဖော်ဝါရီ','မတ်','ဧပြီ','မေ','ဇွန်','ဇူလိုင်','ဩဂုတ်','စက်တင်ဘာ','အောက်တိုဘာ','နိုဝင်ဘာ','ဒီဇင်ဘာ'],
PH=[['🌑','လကွယ် New Moon'],['🌓','First Quarter'],['🌕','လပြည့် Full Moon'],['🌗','Last Quarter']];
var now=new Date(),Y=now.getFullYear(),Mo=now.getMonth(),sel=now.getDate(),time='06:30';
function two(n){return (n<10?'0':'')+n}
function at(t){return computeChartForDate(new Date(t)).bodies}
function find(a,b,key){var k=key(at(a));for(var i=0;i<12;i++){var m=(a+b)/2;if(key(at(m))===k)a=m;else b=m}return b}
function deg(b){var d=Math.floor(b.degInSign),m=Math.floor((b.degInSign-d)*60);return d+'°'+two(m)+'′'}
function phase(bs){var s,m;bs.forEach(function(b){if(b.code==='Su')s=b.lon;if(b.code==='Mo')m=b.lon});return Math.floor(((m-s+360)%360)/90)}
function month(){var n=new Date(Y,Mo+1,0).getDate(),ev={},days=[],prev=at(new Date(Y,Mo,1).getTime());
for(var d=1;d<=n;d++){ev[d]=[];var a=new Date(Y,Mo,d).getTime(),z=new Date(Y,Mo,d+1).getTime(),next=at(z);days[d]=prev;
var add=function(t,txt,ph){var x=new Date(t);ev[x.getDate()===d?d:d].push({t:two(x.getHours())+':'+two(x.getMinutes()),x:txt,ph:ph})};
prev.forEach(function(b,i){var c=next[i];if(!PG[b.code])return;
if(b.rIdx!==c.rIdx){var t=find(a,z,function(q){return q[i].rIdx});add(t,(PG[b.code]||b.code)+' → '+SG[c.rIdx]+' '+SN[c.rIdx])}
if(!/Ra|Ke|Su|Mo/.test(b.code)&&!!b.retro!==!!c.retro){var u=find(a,z,function(q){return !!q[i].retro});add(u,(PG[b.code]||b.code)+(c.retro?' Rx စ':' Direct'))}});
var p=phase(next);if(phase(prev)!==p)add(find(a,z,phase),PH[p][1],PH[p][0]);
ev[d].sort(function(x,y){return x.t<y.t?-1:1});prev=next}
return{n:n,ev:ev}}
var data;
function place(){var s=window.kpState?kpState():{};return (s.place||s.name||'')+' · UTC+'+s.tz+' · '+(+s.lat).toFixed(2)+', '+(+s.lon).toFixed(2)}
function detail(){var t=time.split(':'),bs=at(new Date(Y,Mo,sel,+t[0],+t[1]).getTime());
$('#kcDet').innerHTML='<h3>'+sel+' '+M[Mo]+' '+Y+' · '+time+'</h3><table><tbody>'+bs.map(function(b){return '<tr><td>'+(PG[b.code]||'↑')+' '+b.code+(b.retro&&!/Ra|Ke/.test(b.code)?' (R)':'')+'</td><td>'+SG[b.rIdx]+' '+SN[b.rIdx]+'</td><td>'+deg(b)+'</td></tr>'}).join('')+'</tbody></table>'+(data.ev[sel].length?'<p>'+data.ev[sel].map(function(e){return e.t+'  '+e.x}).join('<br>')+'</p>':'')}
function draw(){data=month();var first=new Date(Y,Mo,1).getDay(),h='';
['တနင်္ဂနွေ','တနင်္လာ','အင်္ဂါ','ဗုဒ္ဓဟူး','ကြာသပတေး','သောကြာ','စနေ'].forEach(function(w){h+='<b>'+w+'</b>'});
for(var i=0;i<first;i++)h+='<span></span>';
for(var d=1;d<=data.n;d++){var mo=at(new Date(Y,Mo,d,12).getTime()).filter(function(b){return b.code==='Mo'})[0],e=data.ev[d],ph=e.filter(function(x){return x.ph})[0],mm='';
try{var q=getMyanmarCalendarInfo(new Date(Y,Mo,d),kpState().tz);mm=q.fortnightTxt.replace(' ရက်','')}catch(x){}
var today=new Date();h+='<div data-d="'+d+'" class="'+(d===sel?'s ':'')+(d===today.getDate()&&Mo===today.getMonth()&&Y===today.getFullYear()?'t':'')+'"><u>'+d+'</u><em>'+(ph?ph.ph:SG[mo.rIdx])+'</em><small>☽'+V+' '+deg(mo)+'</small><small>'+mm+'</small>'+(e.length?'<i>●'+e.length+'</i>':'')+'</div>'}
var list='';for(var k=1;k<=data.n;k++)data.ev[k].forEach(function(x){list+='<li>'+k+' ရက် '+x.t+' — '+(x.ph||'')+' '+x.x+'</li>'});
$('#kcTitle').textContent=M[Mo]+' '+Y;$('#kcPlace').textContent=place();$('#kcGrid').innerHTML=h;$('#kcEv').innerHTML=list;detail()}
window.kpCalendar=function(){var o=$('#kpCal');if(!o){o=document.body.appendChild(document.createElement('div'));o.id='kpCal';
o.innerHTML='<header><button data-m="-1">‹</button><h2 id="kcTitle"></h2><button data-m="1">›</button><button data-x>✕</button></header><p id="kcPlace"></p><div id="kcGrid"></div><label>အချိန် <input type="time" id="kcTime" value="06:30"></label><div id="kcDet"></div><h3>ဤလ၏ ဂြိုဟ်ပြောင်းချိန်များ</h3><ul id="kcEv"></ul>';
o.onclick=function(e){var c=e.target.closest('[data-d],[data-m],[data-x]');if(!c)return;if(c.dataset.d){sel=+c.dataset.d;o.querySelectorAll('.s').forEach(function(x){x.classList.remove('s')});c.classList.add('s');detail()}else if(c.dataset.m){var n=new Date(Y,Mo+ +c.dataset.m,1);Y=n.getFullYear();Mo=n.getMonth();sel=1;draw()}else o.style.display='none'};
$('#kcTime').onchange=function(){time=this.value||'06:30';detail()}}
o.style.display='block';draw()};
setInterval(function(){[['#calTodayBtn','afterend'],['#kpFont','afterend']].forEach(function(a){var e=$(a[0]);if(e&&!e.parentElement.querySelector('.kp-calbtn')){e.insertAdjacentHTML(a[1],'<button type="button" class="kp-calbtn step-btn">🪐 ဂြိုဟ်သွားပြက္ခဒိန်</button>');e.parentElement.querySelector('.kp-calbtn').onclick=kpCalendar}})},900);
})();
