const projects = [
  {id:"1", title:"Velma's African Kitchen — Promotional Poster", category:"posters", description:"Food promotion poster combining photography, typography, color and layout.", image:"lawn-service-poster.jpg"},
  {id:"2", title:"Food Menu Design", category:"social", description:"Restaurant menu layout designed to present food items clearly and attractively.", image:"food-menu.jpg"},
  {id:"3", title:"Maxine Arts — Business Card", category:"branding", description:"Professional business card concept for a graphic design brand.", image:"business-card.jpg"},
  {id:"4", title:"Velma's African Kitchen — Menu", category:"posters", description:"African food menu design with structured sections, pricing and promotional elements.", image:"velmas-food-menu.jpg"},
  {id:"5", title:"Restaurant Promotional Template", category:"posters", description:"Restaurant promotional artwork combining food photography, event information and strong typography.", image:"restaurant-poster.jpg"}
];

let currentFilter = "all";
const grid = document.getElementById("portfolioGrid");
const empty = document.getElementById("emptyState");
function escapeHtml(s){return String(s).replace(/[&<>"']/g,m=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#039;"}[m]));}
function render(){
  grid.innerHTML="";
  const list=projects.filter(p=>currentFilter==="all"||p.category===currentFilter);
  empty.classList.toggle("hidden",list.length!==0);
  list.forEach(p=>{
    const card=document.createElement("article"); card.className="project";
    card.innerHTML=`<img src="${p.image}" alt="${escapeHtml(p.title)}"><div class="project-info"><h3>${escapeHtml(p.title)}</h3><p>${escapeHtml(p.description)}</p></div>`;
    card.addEventListener("click",()=>openLightbox(p)); grid.appendChild(card);
  });
}
document.querySelectorAll(".filter").forEach(btn=>btn.addEventListener("click",()=>{
  document.querySelectorAll(".filter").forEach(b=>b.classList.remove("active")); btn.classList.add("active"); currentFilter=btn.dataset.filter; render();
}));
document.getElementById("uploadForm").addEventListener("submit",e=>{
  e.preventDefault(); const file=document.getElementById("image").files[0]; if(!file)return;
  const reader=new FileReader(); reader.onload=()=>{
    const p={id:Date.now().toString(),title:document.getElementById("title").value,category:document.getElementById("category").value,description:document.getElementById("description").value,image:reader.result};
    try{const stored=JSON.parse(localStorage.getItem("portfolioUploads")||"[]"); stored.unshift(p); localStorage.setItem("portfolioUploads",JSON.stringify(stored)); e.target.reset(); alert("Artwork added to this browser."); location.reload();}
    catch(err){alert("This image is too large for browser storage. Use a smaller image or connect the site to cloud storage.");}
  }; reader.readAsDataURL(file);
});
function openLightbox(p){document.getElementById("lightboxImage").src=p.image;document.getElementById("lightboxImage").alt=p.title;document.getElementById("lightboxTitle").textContent=p.title;document.getElementById("lightboxDescription").textContent=p.description||"";document.getElementById("lightbox").classList.remove("hidden");}
function closeLightbox(){document.getElementById("lightbox").classList.add("hidden");}
document.getElementById("closeLightbox").onclick=closeLightbox;
document.getElementById("lightbox").addEventListener("click",e=>{if(e.target.id==="lightbox")closeLightbox();});
document.addEventListener("keydown",e=>{if(e.key==="Escape")closeLightbox();});
document.getElementById("year").textContent=new Date().getFullYear();
const uploads=JSON.parse(localStorage.getItem("portfolioUploads")||"[]"); projects.push(...uploads); render();
