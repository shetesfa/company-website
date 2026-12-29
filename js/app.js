// የድርጅትዎን መረጃ እዚህ ይቀይሩ
const SITE={name:"System Developers",phone:"0939883508 (ክብረአብ ዘላለም), 0943854325 (ተስፋሁን ባይህ)",telegram:"@abamekari, @shetesfa",whatsapp:"0943854325",email:"tesfahunbaye6@gmail.com",location:"ኢትዮጵያ"};
const $=s=>document.querySelector(s),N=["መሠረታዊ","ፕሮፌሽናል","ሙሉ"];
function el(tag,html,parent){const e=document.createElement(tag);e.innerHTML=html;parent.append(e);return e}
document.querySelectorAll("[data-brand]").forEach(e=>e.textContent=SITE.name);
for(const [k,t] of [["phone","ስልክ"],["telegram","Telegram"],["whatsapp","WhatsApp"],["email","ኢሜይል"],["location","አድራሻ"]])el("li",t+"፦ "+SITE[k],$("#info"));
function ask(topic,msg){$("#form").topic.value=topic;if(msg)$("#form").msg.value=msg}
function render(cat){$("#catalog").innerHTML="";PRODUCTS.filter(p=>!cat||p.category===cat).forEach(p=>{
const a=el("article",`<small>በትዕዛዝ የሚዘጋጅ · ${p.category}</small><h3>${p.name}</h3><p>${p.overview}</p><p><b>የሚፈታቸው ችግሮች፦</b> ${p.problems}<br><b>ደንበኞች፦</b> ${p.customers}<br><b>ጥቅሙ፦</b> ${p.benefits}</p><div class="tabs"></div><div class="mods"></div>`,$("#catalog"));a.className="product";
const tabs=a.querySelector(".tabs"),mods=a.querySelector(".mods");
const show=i=>{[...tabs.children].forEach((b,j)=>b.setAttribute("aria-pressed",i===j));mods.innerHTML=p.modules.slice(0,i+1).flat().map(([t,d,g])=>`<details><summary>${t}</summary><p>${d}${g?"<br><b>ጥቅሙ፦</b> "+g:""}</p></details>`).join("")};
N.forEach((n,i)=>el("button",n,tabs).onclick=()=>show(i));show(0);
for(const t of ["ማሳያ (demo) መጠየቅ","ዋጋ (quotation) መጠየቅ"]){const l=el("a",t,a);l.href="#contact";l.className="btn";l.style.marginRight="8px";l.onclick=()=>ask(t,p.name)}})}
["",...new Set(PRODUCTS.map(p=>p.category))].forEach((c,i)=>{const b=el("button",c||"ሁሉም",$("#filters"));b.setAttribute("aria-pressed",!i);b.onclick=()=>{[...$("#filters").children].forEach(x=>x.setAttribute("aria-pressed",x===b));render(c)}});
render("");
PRODUCTS.forEach(p=>{const d=el("details",`<summary>${p.name}</summary><div class="scroll"><table><tr><th>ፓኬጅ</th><th>ፈቃድ</th><th>ጥገና/ዓመት</th><th>ሆስቲንግ/ዓመት</th></tr>${p.prices.map((r,i)=>`<tr><td>${N[i]}</td>${r.map(v=>`<td>${v.toLocaleString("en-US")} ብር</td>`).join("")}</tr>`).join("")}</table></div>`,$("#prices"))});
document.querySelectorAll("[data-ask]").forEach(a=>a.onclick=()=>ask(a.dataset.ask));
$("#menu").onclick=()=>$("#menu").setAttribute("aria-expanded",$("#links").classList.toggle("open"));
$("#links").onclick=()=>{$("#links").classList.remove("open");$("#menu").setAttribute("aria-expanded",false)};
$("#form").onsubmit=async e=>{e.preventDefault();const f=e.target,s=$("#status");let ok=true;
for(const i of f.querySelectorAll("input,textarea")){const v=i.checkValidity()&&i.value.trim()!=="";i.classList.toggle("bad",!v);ok=ok&&v}
if(!ok){s.textContent="እባክዎ ቀዩን ክፍል በትክክል ይሙሉ።";return}
const text=`ስም፦ ${f.name.value}\nስልክ፦ ${f.phone.value}\nጉዳይ፦ ${f.topic.value}\n${f.msg.value}`;
if(SITE.email.includes("@")){location.href=`mailto:${SITE.email}?subject=${encodeURIComponent(f.topic.value)}&body=${encodeURIComponent(text)}`;s.textContent="የኢሜይል መተግበሪያዎ ውስጥ ላክ የሚለውን ይጫኑ።"}
else try{await navigator.clipboard.writeText(text);s.textContent="መልእክቱ ተቀድቷል፤ ገና አልተላከም። ለጥፈው ይላኩልን።"}catch{s.textContent=text}};