const defaults=["Clothes","Shoes","Food","Cosmetics","Essentials"];
const icons={"Clothes":"◈","Shoes":"⌁","Food":"◌","Cosmetics":"✧","Essentials":"▣"};
function loadData(){
  try{
    const saved=JSON.parse(localStorage.getItem("vybe-data")||"null");
    if(saved && Array.isArray(saved.items)) {
      const legacy={"Clothing":"Clothes","Groceries":"Food","Accessories":"Essentials","Electronics":"Essentials","Room & Decor":"Essentials","University":"Essentials"};
      const items=saved.items.map(x=>({...x,category:legacy[x.category]||(defaults.includes(x.category)?x.category:"Essentials")}));
      return {items,budget:Number(saved.budget)||0,categories:defaults};
    }
  }catch(e){console.warn("VYBE saved data could not be read",e)}
  return {items:[],budget:0,categories:defaults};
}
let data=loadData();
let tab="home",selected=null,photo="";
const $=id=>document.getElementById(id),money=n=>"K"+Number(n||0).toLocaleString("en-ZM",{minimumFractionDigits:2,maximumFractionDigits:2});
function save(){
  try{localStorage.setItem("vybe-data",JSON.stringify(data));return true}
  catch(e){alert("VYBE could not save this change. Try a smaller photo or export a backup.");console.error(e);return false}
}
function totals(){let wish=data.items.filter(x=>!x.bought).reduce((a,x)=>a+Number(x.price),0),bought=data.items.filter(x=>x.bought).reduce((a,x)=>a+Number(x.price),0);return{wish,bought}}
function setTab(t){tab=t;document.querySelectorAll(".tab").forEach(b=>b.classList.toggle("active",b.dataset.tab===t));render()}
function itemCard(x){return `<article class="item-card" onclick="openDetail('${x.id}')"><div class="item-photo">${x.photo?`<img src="${x.photo}">`:"◇"}</div><h3>${esc(x.name)}</h3><div class="sub">${esc(x.category)} · ${money(x.price)}</div></article>`}
function esc(s){return String(s||"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]))}
function render(){let s=$("screen"),t=totals(),cats=data.categories;
if(tab==="home"){s.innerHTML=`<section class="hero"><p class="eyebrow">YOUR PERSONAL SHOPPING SPACE</p><div class="hero-row"><div><h1>Make it yours.</h1><div class="sub">Everything you want, all in one place.</div></div><button class="round-action" onclick="showModal()">＋ Add item</button></div></section>
<div class="stats"><div class="stat"><span>Wishlist value</span><strong>${money(t.wish)}</strong></div><div class="stat"><span>Budget remaining</span><strong>${data.budget>0?money(Number(data.budget)-t.wish):"Not set"}</strong></div></div>
<div class="section-head"><h2>Explore categories</h2><button class="all-categories-link" onclick="setTab('lists')">All Categories <span aria-hidden="true">→</span></button></div><div class="category-grid">${cats.slice(0,4).map(c=>`<button class="category" onclick="showCategory('${esc(c)}')"><span class="cat-icon">${icons[c]||"◇"}</span><span><b>${esc(c)}</b><br><small>${data.items.filter(x=>x.category===c&&!x.bought).length} items</small></span></button>`).join("")}</div>
<div class="section-head"><h2>Recently added</h2></div>${data.items.filter(x=>!x.bought).length?`<div class="item-grid">${data.items.filter(x=>!x.bought).slice(-4).reverse().map(itemCard).join("")}</div>`:`<div class="empty"><b>Your wishlist starts here</b>Add the things you want to buy and keep them organised.</div>`}`}
else if(tab==="lists"){s.innerHTML=`<section class="hero"><p class="eyebrow">YOUR COLLECTION</p><h1>All Categories</h1><div class="sub">Browse every category in your collection.</div></section><div class="category-grid">${cats.map(c=>`<button class="category" onclick="showCategory('${esc(c)}')"><span class="cat-icon">${icons[c]||"◇"}</span><span><b>${esc(c)}</b><br><small>${data.items.filter(x=>x.category===c&&!x.bought).length} items</small></span></button>`).join("")}</div><div class="section-head"><h2>All Categories</h2></div><div class="sub">Your complete category collection.</div>`}
else if(tab==="budget"){let rem=Number(data.budget)-t.wish;s.innerHTML=`<section class="hero"><p class="eyebrow">STAY ON TRACK</p><h1>My budget</h1><div class="sub">Keep your wishlist within your plans.</div></section><div class="panel"><span class="sub">Total allocated budget</span><div class="big-number">${money(data.budget)}</div><button class="round-action" onclick="editBudget()">Set budget</button><div class="progress"><div style="width:${data.budget?Math.min(100,t.wish/data.budget*100):0}%"></div></div><div class="sub">Wishlist value: ${money(t.wish)}</div><div class="sub">Remaining: ${money(rem)}</div></div><div class="stats"><div class="stat"><span>Not yet purchased</span><strong>${money(t.wish)}</strong></div><div class="stat"><span>Already bought</span><strong>${money(t.bought)}</strong></div></div><div class="section-head"><h2>Data backup</h2></div>
<div class="panel"><div class="sub">Save a copy of your wishlist, budget and item photos.</div>
<button class="round-action" onclick="exportBackup()">Export backup</button>
<button class="round-action" onclick="document.getElementById('backupInput').click()">Import backup</button></div>
<div class="section-head"><h2>Category budgets</h2></div><div class="empty">Category budgets can be added in the next build stage.</div>`}
else {let bought=data.items.filter(x=>x.bought);s.innerHTML=`<section class="hero"><p class="eyebrow">YOUR PURCHASE RECORD</p><h1>Bought</h1><div class="sub">Things you've already picked up.</div></section>${bought.length?`<div class="item-grid">${bought.map(itemCard).join("")}</div>`:`<div class="empty"><b>Nothing here yet</b>Mark an item as purchased and it will appear here.</div>`}`}
}
function showCategory(c){let items=data.items.filter(x=>x.category===c&&!x.bought);$("screen").innerHTML=`<section class="hero"><p class="eyebrow">CATEGORY</p><h1>${esc(c)}</h1><div class="sub">${items.length} items on your wishlist</div></section>${items.length?`<div class="item-grid">${items.map(itemCard).join("")}</div>`:`<div class="empty"><b>This list is waiting for you</b>Add your first ${esc(c.toLowerCase())} item.</div>`}<button class="primary" onclick="showModal('${esc(c)}')">＋ Add to ${esc(c)}</button><button class="detail-actions" onclick="setTab('lists')">← Back to lists</button>`}
function showModal(cat,id){
  $("itemForm").reset(); photo=""; $("editingId").value=id||"";
  $("photoPreview").textContent="＋";
  $("itemCategory").innerHTML=data.categories.map(c=>`<option ${c===(cat||"")?"selected":""}>${esc(c)}</option>`).join("");
  const x=id?data.items.find(i=>i.id===id):null;
  $("modalTitle").textContent=x?"Edit item":"Add an item";
  $("itemName").value=x?.name||""; $("itemPrice").value=x?.price??"";
  $("itemColour").value=x?.colour||""; $("itemContact").value=x?.contact||"";
  $("itemLocation").value=x?.location||""; photo=x?.photo||"";
  if(photo) $("photoPreview").innerHTML=`<img src="${photo}" style="width:75px;height:75px;object-fit:cover;border-radius:12px">`;
  $("modalBackdrop").classList.add("show");
}
function hideModal(){$("modalBackdrop").classList.remove("show")}
$("addBtn").onclick=()=>showModal();$("closeModal").onclick=hideModal;$("modalBackdrop").onclick=e=>{if(e.target===$("modalBackdrop"))hideModal()};
$("photoInput").onchange=e=>{
  const f=e.target.files[0];if(!f)return;
  const reader=new FileReader();
  reader.onload=()=>{
    const img=new Image();
    img.onload=()=>{
      const scale=Math.min(1,960/Math.max(img.width,img.height));
      const canvas=document.createElement("canvas");
      canvas.width=Math.round(img.width*scale);canvas.height=Math.round(img.height*scale);
      canvas.getContext("2d").drawImage(img,0,0,canvas.width,canvas.height);
      photo=canvas.toDataURL("image/jpeg",0.72);
      $("photoPreview").innerHTML=`<img src="${photo}" style="width:75px;height:75px;object-fit:cover;border-radius:12px">`;
    };
    img.src=reader.result;
  };
  reader.readAsDataURL(f);
};
$("itemForm").onsubmit=e=>{
  e.preventDefault(); const id=$("editingId").value; const old=id?data.items.find(x=>x.id===id):null;
  const item={...(old||{}),id:id||(Date.now().toString()+Math.random().toString(16).slice(2,6)),
    name:$("itemName").value.trim(),price:Number($("itemPrice").value),colour:$("itemColour").value.trim(),
    category:$("itemCategory").value,contact:$("itemContact").value.trim(),location:$("itemLocation").value.trim(),
    photo:photo||old?.photo||"",bought:old?.bought||false};
  if(old) Object.assign(old,item); else data.items.push(item);
  if(save()){hideModal();setTab("home")}
};
function openDetail(id){selected=data.items.find(x=>x.id===id);if(!selected)return;let x=selected;$("screen").innerHTML=`<section class="hero"><button onclick="setTab('home')" style="background:none;color:#aeb4c0;padding:0 0 18px">← Back</button><p class="eyebrow">ITEM DETAILS</p><h1>${esc(x.name)}</h1></section><img class="detail-image" src="${x.photo||''}" onerror="this.style.display='none'"><div class="panel"><div class="sub">Price</div><div class="big-number">${money(x.price)}</div><p class="sub">Category · ${esc(x.category)}</p><p class="sub">Colour · ${esc(x.colour||"Not specified")}</p><p class="sub">Seller · ${esc(x.contact||"Not provided")}</p><p class="sub">Location · ${esc(x.location||"Not provided")}</p><p class="sub">Status · ${x.bought?"Purchased":"Not purchased"}</p></div><div class="detail-actions"><button class="done" onclick="toggleBought('${x.id}')">${x.bought?"Move to wishlist":"Mark as purchased"}</button><button onclick="showModal('${esc(x.category)}','${x.id}')">Edit item</button><button onclick="deleteItem('${x.id}')">Delete</button></div>`}
function toggleBought(id){let x=data.items.find(x=>x.id===id);x.bought=!x.bought;save();setTab(x.bought?"bought":"home")}
function deleteItem(id){if(confirm("Delete this item?")){data.items=data.items.filter(x=>x.id!==id);save();setTab("home")}}
function editBudget(){
  let v=prompt("Enter your total budget in Kwacha:",data.budget||"");
  if(v!==null&&v.trim()!==""&&!isNaN(Number(v))&&Number(v)>=0){data.budget=Number(v);if(save())render()}
}
function exportBackup(){
  const blob=new Blob([JSON.stringify({app:"VYBE",version:1,exportedAt:new Date().toISOString(),data},null,2)],{type:"application/json"});
  const url=URL.createObjectURL(blob),a=document.createElement("a");
  a.href=url;a.download="vybe-backup.json";a.click();URL.revokeObjectURL(url);
}
function importBackup(file){
  if(!file)return;
  const reader=new FileReader();
  reader.onload=()=>{
    try{
      const backup=JSON.parse(reader.result),incoming=backup.data||backup;
      if(!incoming||!Array.isArray(incoming.items))throw new Error("Invalid backup");
      if(!confirm("Restore this backup? It will replace the VYBE data currently on this phone."))return;
      const legacy={"Clothing":"Clothes","Groceries":"Food","Accessories":"Essentials","Electronics":"Essentials","Room & Decor":"Essentials","University":"Essentials"};
      data={items:incoming.items.map(x=>({...x,category:legacy[x.category]||(defaults.includes(x.category)?x.category:"Essentials")})),budget:Number(incoming.budget)||0,categories:defaults};
      if(save()){render();alert("VYBE backup restored successfully.")}
    }catch(e){alert("That file is not a valid VYBE backup.")}
    $("backupInput").value="";
  };
  reader.readAsText(file);
}
const backupInput=document.createElement("input");
backupInput.type="file";backupInput.accept="application/json,.json";backupInput.id="backupInput";backupInput.hidden=true;
backupInput.onchange=e=>importBackup(e.target.files[0]);document.body.appendChild(backupInput);
document.querySelectorAll(".tab").forEach(b=>b.onclick=()=>setTab(b.dataset.tab));$("profileBtn").onclick=()=>alert("VYⒷE · Personal mode\\nYour items are saved on this device.");
if("serviceWorker" in navigator)window.addEventListener("load",()=>navigator.serviceWorker.register("./sw.js").catch(()=>{}));
render();