window.SC=(function(){
const get=(k,d)=>{try{return JSON.parse(localStorage.getItem(k))??d}catch(e){return d}};
const set=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}};
const esc=t=>String(t).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const P=(key,name,story,act,hing)=>({key,name,story,act,hing});
const patterns=[
P('authority','Fake police or “digital arrest”','A caller claims to be an officer and says you are under investigation.','Hang up. Call 1930 if unsure.','Police ya sarkari officer banne ka natak hai. Asli police phone par arrest nahi karti.'),
P('urgency','Rush and pressure','You are told to act within minutes.','Stop and talk to someone you trust.','Jaldi karne ka pressure hai, taaki aap soch na sako.'),
P('money','Money, OTP or bank details','The sender asks for a payment or secret code.','Do not pay or share the code.','Paise, OTP ya bank details maange gaye hain. Share mat kijiye.'),
P('prize','Fake prize or lottery','You “won” something you never entered.','Ignore it. Never pay a fee to get a prize.','Aisa inaam jiske liye aapne kabhi entry nahi di.'),
P('remote','Remote access app','You are asked to install an app or share your screen.','Do not install. If you did, disconnect the internet and call your bank.','Screen share karne se scammer aapka phone dekh sakta hai.'),
P('emotional','Family emergency','A “relative” needs money and asks for secrecy.','Call that person on their known number.','Emotion aur secrecy ka pressure hai. Pehle khud phone karke check karein.'),
P('kyc','KYC or account block','Your account or SIM will be blocked unless you act.','Check in the official app or branch.','KYC ya account band hone ka darr dikhaya gaya hai.'),
P('phishing_link','Suspicious link','A message pushes you to open a link.','Do not click it.','Anjaan link par click mat kijiye.')];
const hing=Object.fromEntries(patterns.map(p=>[p.key,p.hing]));
const words={en:['Explain my result','Words that raised concern','What to do','Closest known patterns','No known pattern matched. That does not guarantee it is safe.'],
hi:['मेरा नतीजा समझाइए','चिंता वाले शब्द','क्या करें','मिलते-जुलते स्कैम','कोई ज्ञात पैटर्न नहीं मिला। फिर भी सावधान रहें।'],
hinglish:['Mera result samjhao','Shak wale words','Ab kya karein','Milte-julte scam','Koi known pattern nahi mila. Phir bhi savdhaan rahein.']};
const act_hi='पैसे या OTP न दें। परिवार के किसी सदस्य को जाने-पहचाने नंबर पर फ़ोन करें।';
const act_hing='Paise ya OTP mat dijiye. Family ko unke purane number par call karein.';
function after(text,shape,lang,local){
 const w=words[lang]||words.en;
 let box=document.getElementById('explain');
 if(!box){box=document.createElement('div');box.id='explain';box.className='box';document.getElementById('result').appendChild(box)}
 const rows=local.matched.map(c=>{const p=patterns.find(x=>x.key===c.key);
  const found=c.patterns.map(r=>(text.match(r)||[])[0]).filter(Boolean);
  return `<h4>${p.name} (+${c.weight})</h4><p>${w[1]}: “${found.map(esc).join('”, “')}”<br>${lang==='hi'?c.reason_hi:lang==='hinglish'?p.hing:c.reason_en}<br><strong>${w[2]}:</strong> ${lang==='hi'?act_hi:lang==='hinglish'?act_hing:p.act}</p>`}).join('');
 box.innerHTML=`<h3>${w[0]}</h3><p><small>Based on SafeCircle’s built-in rules (rule score ${local.score}/100). An AI score, if shown above, may differ.</small></p><h4>${w[3]}</h4>${rows||'<p>'+w[4]+'</p>'}`;
 if(document.getElementById('saveHist').checked){const h=get('sc_history',[]);h.unshift({date:new Date().toLocaleString(),text:text.replace(/\d{4,}/g,'••••'),score:shape.score,verdict:shape.verdict});set('sc_history',h.slice(0,30))}
}
function apply(){const a=get('sc_access',{});['big','contrast','simple'].forEach(k=>document.documentElement.classList.toggle(k,!!a[k]))}
function menu(){const b=document.getElementById('hamburgerBtn'),n=document.getElementById('navLinks');b.onclick=()=>b.setAttribute('aria-expanded',n.classList.toggle('open'))}
apply();
const here=location.pathname.split('/').pop()||'index.html';
document.querySelectorAll('.nav-links a').forEach(a=>{if(a.getAttribute('href')===here)a.setAttribute('aria-current','page')});
return{get,set,esc,patterns,hing,after,apply,menu};
})();
