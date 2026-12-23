const D=JSON.parse(document.getElementById('d').textContent),$=(s,e=document)=>e.querySelector(s),$$=(s,e=document)=>[...e.querySelectorAll(s)];
const N=['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'];
const T=h=>{const m=Math.round((h%1)*60),H=Math.floor(h);return((H+11)%12+1)+(m?':'+String(m).padStart(2,'0'):'')+(H<12||H==24?' am':' pm')};
const p=Object.fromEntries(new Intl.DateTimeFormat('en-US',{timeZone:'America/New_York',weekday:'long',hour:'numeric',minute:'numeric',hourCycle:'h23',year:'numeric',month:'numeric',day:'numeric'}).formatToParts(new Date()).map(x=>[x.type,x.value]));
const dow=N.indexOf(p.weekday),now=+p.hour+p.minute/60,base=new Date(p.year,p.month-1,p.day);
const op=$('.op');
if(D.hours){const h=D.hours[dow];if(h&&now>=h[0]&&now<h[1]){op.classList.add('y');op.lastChild.textContent='Open now until '+T(h[1])}
 else{let k=(h&&now<h[0])?0:1;while(!D.hours[(dow+k)%7])k++;op.classList.add('n');op.lastChild.textContent='Closed now, opens '+(k==0?'today':k==1?'tomorrow':N[(dow+k)%7])+' at '+T(D.hours[(dow+k)%7][0])}
 $('#hrs').innerHTML='<table>'+[1,2,3,4,5,6,0].map(i=>`<tr class="${i==dow?'t':''}"><td>${N[i]}</td><td>${D.hours[i]?T(D.hours[i][0])+' to '+T(D.hours[i][1]):(D.appt||[]).includes(i)?'By appointment':'Closed'}</td></tr>`).join('')+'</table>'}
// service search and filter
let cat='All';const q=$('#q');
function filt(){let n=0;$$('.sv button').forEach(b=>{const ok=(cat=='All'||b.dataset.c==cat)&&b.textContent.toLowerCase().includes(q.value.trim().toLowerCase());b.hidden=!ok;b.style.display=ok?'':'none';n+=ok});$('#none').hidden=n>0}
q.oninput=filt;$$('.tools .ch').forEach(c=>c.onclick=()=>{cat=c.textContent;$$('.tools .ch').forEach(x=>x.setAttribute('aria-pressed',x==c));filt()});
// booking
const B={},f=$('#bf');
function days(){const el=$('.days');el.innerHTML='';for(let i=1,c=0;c<7&&i<21;i++){const d=new Date(base);d.setDate(d.getDate()+i);const w=d.getDay();if((d.getMonth()==11&&d.getDate()==25)||(d.getMonth()==0&&d.getDate()==1))continue;if(D.hours?!D.hours[w]:(w==0||w==6))continue;c++;const b=document.createElement('button');b.type='button';b.className='ch';b.innerHTML=d.toLocaleDateString('en-US',{weekday:'short'})+'<br><b>'+d.toLocaleDateString('en-US',{month:'short',day:'numeric'})+'</b>';b.setAttribute('aria-pressed',false);b.onclick=()=>{$$('.ch',el).forEach(x=>x.setAttribute('aria-pressed',x==b));B.day=d.toLocaleDateString('en-US',{weekday:'long',month:'long',day:'numeric'});B.time=null;times(w)};el.append(b)}$('.ch',el).click()}
function times(w){const h=D.hours?D.hours[w]:[9,17],el=$('.times'),n=6,s=(h[1]-1-h[0])/(n-1);el.innerHTML='';for(let i=0;i<n;i++){const t=Math.round((h[0]+s*i)*2)/2,b=document.createElement('button');b.type='button';b.className='ch';b.textContent=T(t);b.setAttribute('aria-pressed',false);b.onclick=()=>{$$('.ch',el).forEach(x=>x.setAttribute('aria-pressed',x==b));B.time=T(t);ok()};el.append(b)}ok()}
function ok(){$('#go').disabled=!B.time;$('#go').textContent=B.time?'Request '+B.time:'Choose a time'}
days();
f.onsubmit=e=>{e.preventDefault();const o=document.createElement('div');o.setAttribute('role','status');const s=$('#sv').value;o.innerHTML='<h3>This is how a booking would look</h3><p></p><p class="fine">Demo only. Nothing was sent or saved. In the finished website, this request reaches the front desk and the client gets a confirmation.</p>';o.children[1].textContent=s+', '+B.day+' at '+B.time+'.';const b=document.createElement('button');b.className='b';b.textContent='Try another time';b.onclick=()=>{o.replaceWith(f)};o.append(b);f.replaceWith(o)};
$$('.sv button').forEach(b=>b.onclick=()=>{if(document.contains(f)){$('#sv').value=b.dataset.n}$('#book').scrollIntoView()});
// theme
$('#th').onclick=()=>document.body.classList.toggle('alt');
// chat
const c=$('.chat'),lg=$('.lg');const say=(t,m)=>{const d=document.createElement('div');if(m)d.className='me';d.textContent=t;lg.append(d);lg.scrollTop=1e5};
$('.cb').onclick=()=>{c.classList.toggle('on');$('.cb').setAttribute('aria-expanded',c.classList.contains('on'))};
const A={'Hours':()=>D.hours?op.lastChild.textContent+'.':'Hours vary. Please contact the office for current times.','Where are you?':()=>D.addr,'Services':()=>'We offer '+D.sv.slice(0,5).join(', ')+(D.sv.length>5?' and more.':'.'),'Book':()=>{setTimeout(()=>{c.classList.remove('on');$('#book').scrollIntoView()},700);return'Taking you to the booking form.'}};
Object.keys(A).forEach(k=>{const b=document.createElement('button');b.className='ch';b.type='button';b.textContent=k;b.onclick=()=>{say(k,1);setTimeout(()=>say(A[k]()),250)};$('#qs').append(b)});
