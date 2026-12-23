const $=s=>document.querySelector(s);
const data=window.KORAT_DATA;
let activeCategory="ทั้งหมด";
const placeholder=(title)=>"data:image/svg+xml;charset=UTF-8,"+encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="900" height="600" viewBox="0 0 900 600"><rect width="900" height="600" fill="#e8eee7"/><path d="M0 430 Q180 330 340 430 T680 420 T900 400 V600 H0Z" fill="#d3dfd1"/><circle cx="700" cy="150" r="55" fill="#d9c7a8"/><text x="450" y="285" text-anchor="middle" font-family="sans-serif" font-size="30" fill="#365641">KORAT TRAVEL</text><text x="450" y="335" text-anchor="middle" font-family="sans-serif" font-size="24" fill="#647568">${title}</text><text x="450" y="385" text-anchor="middle" font-family="sans-serif" font-size="17" fill="#829084">ภาพสถานที่อยู่ระหว่างตรวจสอบ</text></svg>`);
const photo=p=>p.image || placeholder(p.name);
function renderPlaces(){
 const term=$("#search").value.trim().toLowerCase();
 const list=data.places.filter(p=>(activeCategory==="ทั้งหมด"||p.category===activeCategory)&&[p.name,p.district,p.category,...p.tags].join(" ").toLowerCase().includes(term));
 $("#placeGrid").innerHTML=list.map((p,i)=>`<article class="place-card" data-place="${data.places.indexOf(p)}"><div class="place-photo"><img loading="lazy" src="${photo(p)}" alt="${p.name}"><span class="place-cat">${p.category}</span></div><div class="place-info"><span class="card-arrow">↗</span><h3>${p.name}</h3><span class="place-district">อำเภอ${p.district}</span><p>${p.desc}</p></div></article>`).join("");
 $("#empty").hidden=list.length>0;
 document.querySelectorAll(".place-card").forEach(el=>el.addEventListener("click",()=>openPlace(data.places[+el.dataset.place])));
}
function renderDistricts(){
 const term=$("#districtSearch").value.trim().toLowerCase();
 const list=data.districts.filter(d=>(d.name+d.english+d.description).toLowerCase().includes(term));
 $("#districtGrid").innerHTML=list.map(d=>`<button class="district-item" data-name="${d.name}"><strong>${d.name}</strong><span>${d.english.toUpperCase()}</span><small>${d.description}</small></button>`).join("");
 $("#districtCount").textContent=`${list.length} / 32 อำเภอ`;
 document.querySelectorAll(".district-item").forEach(el=>el.addEventListener("click",()=>{ $("#search").value=el.dataset.name;activeCategory="ทั้งหมด";document.querySelectorAll(".chip").forEach(c=>c.classList.toggle("active",c.dataset.cat==="ทั้งหมด"));renderPlaces();$("#discover").scrollIntoView({behavior:"smooth"});}));
}
function openPlace(p){
 $("#modalImage").src=photo(p);$("#modalImage").alt=p.name;$("#modalCategory").textContent=p.category+" · อำเภอ"+p.district;$("#modalTitle").textContent=p.name;$("#modalDesc").textContent=p.desc;$("#modalTags").innerHTML=p.tags.map(t=>`<span>${t}</span>`).join("")+(p.imageVerified?`<span>ภาพ: ${p.imageCredit}</span>`:``);$("#modalMap").href="https://www.google.com/maps/search/?api=1&query="+encodeURIComponent(p.map);$("#modal").classList.add("open");$("#modal").setAttribute("aria-hidden","false");
}
function closeModal(){ $("#modal").classList.remove("open");$("#modal").setAttribute("aria-hidden","true");}
$("#search").addEventListener("input",renderPlaces);$("#districtSearch").addEventListener("input",renderDistricts);
document.querySelectorAll(".chip").forEach(c=>c.addEventListener("click",()=>{activeCategory=c.dataset.cat;document.querySelectorAll(".chip").forEach(x=>x.classList.toggle("active",x===c));renderPlaces();}));
document.querySelectorAll("[data-close]").forEach(x=>x.addEventListener("click",closeModal));document.addEventListener("keydown",e=>{if(e.key==="Escape")closeModal()});
$(".menu-btn").addEventListener("click",()=>document.querySelector(".topbar nav").classList.toggle("mobile-open"));
renderPlaces();renderDistricts();
