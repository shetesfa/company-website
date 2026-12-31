// የድርጅትዎን መረጃ እዚህ ይቀይሩ
const SITE={name:"System Developers",phone:"0939883508 (ክብረአብ ዘላለም), 0943854325 (ተስፋሁን ባይህ)",telegram:"@abamekari, @shetesfa",whatsapp:"0943854325",email:"tesfahunbaye6@gmail.com",location:"ኢትዮጵያ",endpoint:"https://formsubmit.co/ajax/61f56c4169697317b2cb929e7176ab01"};
const $=s=>document.querySelector(s),N=["መሠረታዊ","ፕሮፌሽናል","ሙሉ"];
function el(tag,html,parent){const e=document.createElement(tag);e.innerHTML=html;parent.append(e);return e}
document.querySelectorAll("[data-brand]").forEach(e=>e.textContent=SITE.name);
const link=(u,t)=>`<a href="${u}">${t}</a>`,intl=n=>"251"+n.replace(/\D/g,"").replace(/^(251|0)/,""),li=(t,v)=>el("li",t+"፦ "+v,$("#info"));
li("ስልክ",SITE.phone.replace(/0\d{9}/g,n=>link("tel:+"+intl(n),n)));
li("Telegram",SITE.telegram.replace(/@(\w+)/g,(m,u)=>link("https://t.me/"+u,m)));
li("WhatsApp",link("https://wa.me/"+intl(SITE.whatsapp),SITE.whatsapp));
li("ኢሜይል",link("mailto:"+SITE.email,SITE.email));li("አድራሻ",SITE.location);
function ask(topic,msg){$("#form").elements.namedItem("topic").value=topic;if(msg)$("#form").elements.namedItem("msg").value=msg}
const MOCK={school:[["አቴንዳንስ","96%"],["ያልከፈሉ","38"],["8ኛ A","42 ተማሪ"]],bakery:[["የወጣ ዳቦ","600"],["የተሸጠ","548"],["ቀሪ","52"]],restaurant:[["ጠረጴዛ 4","በዝግጅት"],["ጠረጴዛ 7","ተዘጋጅቷል"],["የዛሬ ትዕዛዝ","86"]]};
function mock(p){return MOCK[p.id]?`<figure class="mock"><div>${MOCK[p.id].map(([a,b])=>`<span><small>${a}</small><b>${b}</b></span>`).join("")}</div><figcaption>ማሳያ ንድፍ ብቻ፤ የተሠራ ሶፍትዌር ገጽ ወይም እውነተኛ መረጃ አይደለም።</figcaption></figure>`:""}
function compare(p){return `<div class="scroll"><table><tr><th>ሞጁል</th>${N.map(n=>`<th>${n}</th>`).join("")}</tr>${p.modules.flatMap((g,i)=>g.map(m=>`<tr><td>${m[0]}</td>${N.map((_,j)=>`<td>${j>=i?"✓":"—"}</td>`).join("")}</tr>`)).join("")}</table></div>`}
function render(cat){
 const list=PRODUCTS.filter(p=>!cat||p.category===cat);
 $("#catalog").innerHTML="";
 if(!list.length){$("#catalog").innerHTML='<p class="empty">በዚህ ዘርፍ ምርት አልተገኘም።</p>';return}
 list.forEach((p,index)=>{
  const total=p.modules.reduce((sum,g)=>sum+g.length,0);
  const card=el("article",`
   <div class="product-head">
    <div><span class="product-kicker">${p.category} · የሶፍትዌር መፍትሔ</span><h3>${p.name}</h3></div>
    <span class="product-count">${total} ባህሪያት</span>
   </div>
   <p class="product-overview">${p.overview}</p>
   <div class="product-highlights">
    <div><span class="highlight-label">የሚፈታው ችግር</span><p>${p.problems}</p></div>
    <div><span class="highlight-label">ለማን ይጠቅማል?</span><p>${p.customers}</p></div>
    <div><span class="highlight-label">የሚያመጣው ጥቅም</span><p>${p.benefits}</p></div>
   </div>
   ${mock(p)}
   <div class="feature-heading"><div><h4>በፓኬጅ የተከፋፈሉ ባህሪያት</h4><p>ፓኬጅ ሲቀይሩ የሚካተቱትን ባህሪያት ይመልከቱ።</p></div></div>
   <div class="tabs product-tabs" role="group" aria-label="${p.name} ፓኬጆች"></div>
   <div class="package-panel" aria-live="polite"></div>
   <details class="compare-details"><summary>ሶስቱን ፓኬጆች በሰንጠረዥ ያነጻጽሩ</summary>${compare(p)}</details>
   <div class="product-actions"><a class="btn" href="#contact" data-product-ask="ማሳያ (demo) መጠየቅ">ማሳያ ይጠይቁ</a><a class="btn btn-outline" href="#contact" data-product-ask="ዋጋ (quotation) መጠየቅ">ዋጋ ይጠይቁ</a></div>
  `,$("#catalog"));
  card.className="product product-card";
  const tabs=card.querySelector(".tabs"),panel=card.querySelector(".package-panel");
  const show=i=>{
   [...tabs.children].forEach((b,j)=>{b.setAttribute("aria-pressed",String(i===j));b.classList.toggle("active",i===j)});
   const groups=p.modules.slice(0,i+1);
   const items=groups.flat();
   panel.innerHTML=`<div class="package-summary"><b>${N[i]} ፓኬጅ</b><span>${items.length} ባህሪያት ተካትተዋል</span></div><div class="module-grid">${items.map(([name,desc,benefit])=>`<article class="module-item"><span class="module-check" aria-hidden="true">✓</span><div><h5>${name}</h5><p>${desc}</p>${benefit?`<p class="module-benefit"><b>ጥቅሙ፦</b> ${benefit}</p>`:''}</div></article>`).join("")}</div>`;
  };
  N.forEach((name,i)=>{const b=el("button",`<span>${name}</span><small>${p.modules.slice(0,i+1).reduce((n,g)=>n+g.length,0)} ባህሪያት</small>`,tabs);b.type="button";b.onclick=()=>show(i)});
  show(0);
  card.querySelectorAll("[data-product-ask]").forEach(link=>link.onclick=()=>ask(link.dataset.productAsk,p.name));
 });
}
["",...new Set(PRODUCTS.map(p=>p.category))].forEach((c,i)=>{const b=el("button",c||"ሁሉም",$("#filters"));b.setAttribute("aria-pressed",!i);b.onclick=()=>{[...$("#filters").children].forEach(x=>x.setAttribute("aria-pressed",x===b));render(c)}});
render("");
PRODUCTS.forEach(p=>{const d=el("details",`<summary>${p.name}</summary><div class="scroll"><table><tr><th>ፓኬጅ</th><th>ፈቃድ</th><th>ጥገና/ዓመት</th><th>ሆስቲንግ/ዓመት</th></tr>${p.prices.map((r,i)=>`<tr><td>${N[i]}</td>${r.map(v=>`<td>${v.toLocaleString("en-US")} ብር</td>`).join("")}</tr>`).join("")}</table></div>`,$("#prices"))});
document.querySelectorAll("[data-ask]").forEach(a=>a.onclick=()=>ask(a.dataset.ask));
$("#menu").onclick=()=>{const open=$("#links").classList.toggle("open");$("#menu").setAttribute("aria-expanded",String(open))};
$("#links").onclick=()=>{$("#links").classList.remove("open");$("#menu").setAttribute("aria-expanded",false)};
$("#form").onsubmit=async e=>{e.preventDefault();const f=e.target,s=$("#status");let ok=true;
for(const i of f.querySelectorAll("input,textarea")){const v=i.checkValidity()&&i.value.trim()!=="";i.classList.toggle("bad",!v);ok=ok&&v}
if(!ok){s.textContent="እባክዎ ቀዩን ክፍል በትክክል ይሙሉ።";return}
const text=`ስም፦ ${f.elements.namedItem("name").value}\nስልክ፦ ${f.elements.namedItem("phone").value}\nጉዳይ፦ ${f.elements.namedItem("topic").value}\n${f.elements.namedItem("msg").value}`;
if(SITE.endpoint){s.textContent="በመላክ ላይ...";try{const r=await fetch(SITE.endpoint,{method:"POST",body:new FormData(f)});if(!r.ok)throw 0;f.reset();s.textContent="መልእክትዎ ተልኳል።"}catch{s.textContent="አልተላከም። እባክዎ ይደውሉ ወይም ኢሜይል ያድርጉ።"}return}
if(SITE.email.includes("@")){location.href=`mailto:${SITE.email}?subject=${encodeURIComponent(f.elements.namedItem("topic").value)}&body=${encodeURIComponent(text)}`;s.textContent="የኢሜይል መተግበሪያዎ ውስጥ ላክ የሚለውን ይጫኑ።"}
else try{await navigator.clipboard.writeText(text);s.textContent="መልእክቱ ተቀድቷል፤ ገና አልተላከም። ለጥፈው ይላኩልን።"}catch{s.textContent=text}};