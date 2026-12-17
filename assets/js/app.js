(function(){
"use strict";
const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>Array.from(r.querySelectorAll(s));
const fmt=n=>"KES "+Number(n||0).toLocaleString("en-KE");
const uid=p=>p+Date.now().toString(36)+Math.random().toString(36).slice(2,7);
const escapeHtml=v=>String(v??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const today=()=>new Date().toISOString().slice(0,10);
const monthName=m=>new Date(m+"-01").toLocaleDateString("en-US",{month:"short"});

const seed=()=>{
 const names=["Greenwood Apartments","Palm Court","Riverside House","Milele Commercial","Kiambu Student Homes"];
 const types=["Apartments","Residential houses","Commercial buildings","Office spaces","Student accommodation"];
 const towns=["Nairobi","Nairobi","Nakuru","Nairobi","Kiambu"];
 const counties=["Nairobi","Nairobi","Nakuru","Nairobi","Kiambu"];
 const properties=names.map((n,i)=>({id:"p"+(i+1),name:n,address:["12 Moi Avenue","45 Park Road","8 River Lane","22 Industrial Way","5 Campus Road"][i],county:counties[i],town:towns[i],type:types[i],description:"Well maintained property with reliable access and essential services.",buildings:i<2?2:1,units:0,expenses:i*12500+48000,amenities:"Parking, Water, Security"}));
 const units=[]; let unitIndex=1;
 properties.forEach((p,pi)=>{
  for(let i=1;i<=[8,7,5,6,4][pi];i++){
   const occupied=(i<=[6,5,3,4,3][pi]);
   units.push({id:"u"+unitIndex,number:(pi<2?"A":"")+String(i).padStart(2,"0"),propertyId:p.id,building:pi<2?"Block "+((i%2)+1):"Main",floor:String(Math.ceil(i/2)),type:pi===4?"Bedsitter":(pi===3?"Office": "One bedroom"),bedrooms:pi===3?0:1,bathrooms:1,rent:[28000,35000,22000,45000,9000][pi],deposit:[28000,35000,22000,45000,9000][pi],status:occupied?"Occupied":"Vacant"});
   unitIndex++;
  }
 });
 properties.forEach(p=>p.units=units.filter(u=>u.propertyId===p.id).length);
 const tenantNames=["Amina Hassan","David Mwangi","Grace Njeri","Brian Otieno","Faith Wambui","Kevin Kiptoo","Mercy Achieng","Samuel Maina","Joy Muthoni","Peter Kamau","Jane Atieno","John Kariuki","Lucy Chebet","Eric Omondi","Diana Nyambura"];
 const tenants=tenantNames.map((name,i)=>({id:"t"+(i+1),tenantId:"EP-"+String(1001+i),name,email:name.toLowerCase().replace(" ",".")+"@mail.com",phone:"07"+String(10000000+i*123456).slice(0,8),nationalId:"32"+String(100000+i),emergency:"Emergency Contact "+(i+1),address:"Nairobi",propertyId:i<6?"p1":(i<11?"p2":"p3"),unitId:(i<6? "u"+(i+1):(i<11?"u"+(9+i-6):"u"+(16+i-11))),moveIn:"2025-"+String((i%6)+1).padStart(2,"0")+"-01",status:"Active",monthlyRent:units.find(u=>u.id==(i<6?"u"+(i+1):(i<11?"u"+(9+i-6):"u"+(16+i-11))))?.rent||28000,deposit:28000,password:"tenant123"}));
 const payments=[],leases=[];
 tenants.forEach((t,i)=>{
  const unit=units.find(u=>u.id===t.unitId);
  leases.push({id:"l"+(i+1),tenantId:t.id,propertyId:t.propertyId,unitId:t.unitId,start:t.moveIn,end:"2026-12-31",rent:unit?.rent||t.monthlyRent,deposit:t.deposit,dueDate:"5",status:"Active",renewal:"Not submitted"});
  for(let m=1;m<=8;m++){
   const month="2026-"+String(m).padStart(2,"0");
   const amount=m===8?(i%4===0?unit.rent*.5:unit.rent):(m===7&&i%5===0?unit.rent*.75:unit.rent);
   payments.push({id:"r"+payments.length,tenantId:t.id,propertyId:t.propertyId,unitId:t.unitId,reference:"RCT-"+month.replace("-","")+String(i+1).padStart(3,"0"),amount,mDate:month+"-"+(m===8?"15":"04"),method:i%3===0?"M-Pesa":(i%3===1?"Bank transfer":"Cash"),month,status:amount>=unit.rent?"Paid":"Partial"});
  }
 });
 const maintenance=[["Plumbing","Water leakage in kitchen","Plumbing","High","Submitted"],["Electrical","Hallway lights not working","Electrical","Medium","Under review"],["Cleaning","Common area cleaning","Cleaning","Low","Assigned"],["Security","Gate lock needs replacement","Security","High","In progress"],["Roofing","Roof leak after rain","Roofing","High","Submitted"]].map((x,i)=>({id:"m"+(i+1),tenantId:"t"+(i+1),propertyId: i<3?"p1":"p2",unitId:i<3?"u"+(i+1):"u"+(9+i-3),category:x[2],description:x[1],priority:x[3],submitted: "2026-12-"+String(i+10).padStart(2,"0"),status:x[4],personnel:"",cost:0,notes:""}));
 const expenses=["Repairs","Water bills","Electricity","Security","Cleaning","Property taxes"].map((cat,i)=>({id:"e"+(i+1),category:cat,propertyId:"p"+((i%5)+1),description:cat+" expense",amount:[42000,27000,35000,48000,18000,65000][i],date:"2026-"+String(i%8+1).padStart(2,"0")+"-"+String(8+i).padStart(2,"0"),method:"Bank transfer",reference:"EXP-"+(100+i)}));
 const announcements=[{id:"a1",title:"December Rent Reminder",message:"Rent for December is due on 5th. Please retain your payment receipts.",audience:"All tenants",date:"2026-12-01"},{id:"a2",title:"Water Maintenance",message:"Water interruption scheduled at Greenwood Apartments from 9am to 12pm.",audience:"Property tenants",date:"2026-11-28"}];
 const activities=[{text:"Rent payment received from Amina Hassan",time:"Today, 10:24 AM"},{text:"New maintenance request submitted",time:"Today, 9:15 AM"},{text:"Unit A-03 updated by property manager",time:"Yesterday"},{text:"Lease renewal created",time:"2 days ago"}];
 return {properties,units,tenants,payments,leases,maintenance,expenses,announcements,activities,settings:{businessName:"EstatePro Properties",contact:"+254 700 000 000",address:"Nairobi, Kenya",currency:"KES",dueDate:"5",instructions:"Send M-Pesa payments to Paybill 000000, Account: Unit Number"}};
};
const Store={
 key:"estatepro_data",
 get(){let d=localStorage.getItem(this.key);if(!d){d=seed();localStorage.setItem(this.key,JSON.stringify(d));return d}try{const parsed=JSON.parse(d);return parsed&&parsed.tenants?parsed:seed()}catch(e){const fresh=seed();localStorage.setItem(this.key,JSON.stringify(fresh));return fresh}},
 set(d){localStorage.setItem(this.key,JSON.stringify(d))},
 reset(){localStorage.removeItem(this.key);location.reload()}
};

function authGuard(role){
 const s=JSON.parse(sessionStorage.getItem("estatepro_session")||"null");
 if(!s||s.role!==role){location.replace("../index.html");return null}return s;
}

document.addEventListener("DOMContentLoaded",()=>{
 const login=$("#loginForm");
 if(login){
  login.addEventListener("submit",e=>{
   e.preventDefault();
   const role=$("#loginRole").value,email=$("#loginEmail").value.trim();
   if(role==="landlord"){
    const s=Store.get().settings||{},adminEmail=s.adminEmail||"admin@estatepro.co.ke",adminPassword=s.adminPassword||"admin123";
    if(email===adminEmail&&$("#loginPassword").value===adminPassword){sessionStorage.setItem("estatepro_session",JSON.stringify({role:"landlord",name:s.businessName||"Admin User"}));location.href="landlord/dashboard.html"}
    else alert("Use admin@estatepro.co.ke and password admin123.");
   }else{
    const d=Store.get(),t=d.tenants.find(x=>x.email===email||x.tenantId===email);
    const enteredPassword=$("#loginPassword").value;
    if(t&&enteredPassword==(t.password||"tenant123")){sessionStorage.setItem("estatepro_session",JSON.stringify({role:"tenant",tenantId:t.id,name:t.name}));location.href="tenant/dashboard.html"}
    else alert("Demo tenant: amina.hassan@mail.com / tenant123");
   }
  });
  return;
 }
 const page=document.body.dataset.page, role=document.body.dataset.role;
 if(!page)return;
 const session=authGuard(role); if(!session)return;
 if(role==="landlord")renderLandlord(page,session);else renderTenant(page,session);
});

function shell(role,session,page,title){
 const landlord=[["dashboard","Dashboard","▦"],["properties","Properties","⌂"],["units","Rental Units","▦"],["tenants","Tenants","♟"],["rent","Rent Records","KES"],["payments","Payments","₹"],["leases","Leases","▤"],["maintenance","Maintenance","⚒"],["expenses","Expenses","↗"],["reports","Reports","▥"],["announcements","Announcements","◉"],["settings","Settings","⚙"]];
 const tenant=[["dashboard","Overview","▦"],["profile","My Profile","♟"],["rent","Rent Statement","₹"],["payments","Payment History","▤"],["lease","My Lease","▥"],["maintenance","Maintenance","⚒"],["announcements","Announcements","◉"]];
 const links=(role==="landlord"?landlord:tenant).map(x=>`<a class="nav-link ${x[0]==page?"active":""}" href="${x[0]}.html"><span class="nav-icon">${x[2]}</span>${x[1]}</a>`).join("");
 document.body.innerHTML=`<div class="app"><aside class="sidebar" id="sidebar"><div class="brand"><span class="brandmark">EP</span><span>EstatePro</span></div><div class="nav-section">${role==="landlord"?"Management":"Tenant portal"}</div>${links}<div style="border-top:1px solid #31526f;margin-top:18px;padding-top:12px"><a class="nav-link" href="#" id="logout"><span class="nav-icon">↪</span>Sign out</a></div></aside><main class="main"><header class="topbar"><div style="display:flex;align-items:center;gap:10px"><button class="btn btn-secondary mobile-toggle" id="menuBtn">☰</button><h1>${title}</h1></div><div class="top-actions"><span class="muted">${escapeHtml(session.name)}</span><span class="avatar">${escapeHtml(session.name[0])}</span></div></header><div class="content" id="content"></div></main></div>`;
 $("#menuBtn").addEventListener("click",()=>$("#sidebar").classList.toggle("open"));
 $("#logout").addEventListener("click",e=>{e.preventDefault();sessionStorage.removeItem("estatepro_session");location.href="../index.html"});
}

function openModal(title,fields,submit,large){
 let old=$("#modal");if(old)old.remove();
 document.body.insertAdjacentHTML("beforeend",`<div class="modal-backdrop open" id="modal"><div class="modal ${large?"":""}"><div class="modal-head"><strong>${title}</strong><button class="close-btn" data-close>&times;</button></div><form id="modalForm"><div class="modal-body"><div class="form-grid">${fields}</div></div><div class="modal-foot"><button type="button" class="btn btn-secondary" data-close>Cancel</button><button class="btn btn-primary">Save</button></div></form></div></div>`);
 $$("[data-close]").forEach(b=>b.onclick=()=>$("#modal").remove());
 $("#modalForm").onsubmit=e=>{e.prevent();submit(new FormData(e.target));$("#modal").remove()};
}
function field(name,label,value="",type="text",extra="",full=false){return `<div class="field ${full?"full":""}"><label>${label}</label>${type==="select"?`<select name="${name}" ${extra}>${value}</select>`:type==="textarea"?`<textarea name="${name}" ${extra}>${value}</textarea>`:`<input name="${name}" type="${type}" value="${escapeHtml(value)}" ${extra}>`}</div>`}
function options(items,selected,valueKey="id",labelFn){return items.map(x=>{const v=x[valueKey],l=typeof labelFn==="function"?labelFn(x):escapeHtml(x.name||x);return `<option value="${escapeHtml(v)}" ${String(v)==String(selected)?"selected":""}>${l}</option>`}).join("")}
function badge(s){const k=/paid|active|occupied|completed/i.test(s)?"green":/vacant|submitted/i.test(s)?"blue":/overdue|rejected/i.test(s)?"red":/partial|pending|review|progress/i.test(s)?"amber":"grey";return `<span class="badge b-${k}">${escapeHtml(s)}</span>`}

function renderLandlord(page,session){
 const d=Store.get();shell("landlord",session,page,pageLabels(page));const c=$("#content");
 if(page==="dashboard")dashboard(c,d);
 if(page==="properties")properties(c,d);
 if(page==="units")units(c,d);
 if(page==="tenants")tenants(c,d);
 if(page==="rent")rent(c,d);
 if(page==="payments")payments(c,d);
 if(page==="leases")leases(c,d);
 if(page==="maintenance")maintenance(c,d);
 if(page==="expenses")expenses(c,d);
 if(page==="reports")reports(c,d);
 if(page==="announcements")announcements(c,d);
 if(page==="settings")settings(c,d);
}
function pageLabels(p){return ({dashboard:"Dashboard",properties:"Properties",units:"Rental Units",tenants:"Tenant Management",rent:"Rent Records",payments:"Payment History",leases:"Lease Management",maintenance:"Maintenance",expenses:"Expenses",reports:"Reports & Analytics",announcements:"Announcements",settings:"Settings"})[p]||"EstatePro"}

function dashboard(c,d){
 const occupied=d.units.filter(u=>u.status==="Occupied").length,vacant=d.units.length-occupied;
 const expected=d.units.reduce((a,u)=>a+(u.status==="Occupied"?u.rent:0),0);
 const collected=d.payments.filter(p=>p.month.startsWith("2026-12")||p.month.startsWith("2026-08")).reduce((a,p)=>a+p.amount,0);
 const stats=[["Total properties",d.properties.length,"Across "+d.properties.reduce((a,p)=>a+(p.buildings||1),0)+" buildings"],["Rental units",d.units.length,occupied+" occupied"],["Occupied units",occupied,Math.round(occupied/d.units.length*100)+"% occupancy"],["Monthly expected rent",fmt(expected),"Active rent roll"],["Rent collected",fmt(collected),"Selected period"],["Outstanding rent",fmt(expected-collected),"Balance remaining"],["Registered tenants",d.tenants.filter(t=>t.status==="Active").length,"Active tenants"],["Maintenance pending",d.maintenance.filter(m=>m.status!=="Completed").length,"Needs attention"],["Vacant units",vacant,"Available now"],["Property expenses",fmt(d.expenses.reduce((a,e)=>a+e.amount,0)),"This year"]];
 c.innerHTML=`<div class="page-head"><div><h2>Good morning, Admin</h2><p>Here is your property portfolio overview.</p></div><button class="btn btn-primary no-print" onclick="window.print()">Print overview</button></div><div class="stats-grid">${stats.map(x=>`<div class="card stat"><div class="stat-label">${x[0]}</div><div class="stat-value">${x[1]}</div><div class="stat-note">${x[2]}</div></div>`).join("")}</div><div class="grid-2"><div class="card card-pad"><div class="panel-head"><h3>Monthly rent collection</h3><span class="muted">2026</span></div><div class="chart">${[62,68,74,71,82,88,79,94,91,100,106,112].map((v,i)=>`<div class="bar-col"><div class="bar" style="height:${v/112*82}%"></div><div class="bar-label">${monthName("2026-"+String(i+1).padStart(2,"0"))}</div></div>`).join("")}</div></div><div class="card card-pad"><div class="panel-head"><h3>Occupancy</h3><span class="muted">${occupied}/${d.units.length}</span></div><div style="text-align:center;padding:28px 10px"><div style="font-size:44px;font-weight:700;color:var(--green)">${Math.round(occupied/d.units.length*100)}%</div><p class="muted">Overall occupancy rate</p><div class="progress"><span style="width:${occupied/d.units.length*100}%"></span></div><div style="display:flex;justify-content:space-around;margin-top:24px"><div><strong>${occupied}</strong><div class="muted">Occupied</div></div><div><strong>${vacant}</strong><div class="muted">Vacant</div></div></div></div></div></div><div class="grid-2"><div class="card card-pad"><div class="panel-head"><h3>Recent payments</h3><a class="muted" href="payments.html">View all</a></div><div class="table-wrap">${paymentTable(d.payments.slice(-6).reverse(),d,true)}</div></div><div class="card card-pad"><div class="panel-head"><h3>Recent activity</h3></div>${d.activities.map(a=>`<div class="activity-row"><span class="activity-dot"></span><div><strong>${escapeHtml(a.text)}</strong><div class="muted" style="font-size:11px">${escapeHtml(a.time)}</div></div></div>`).join("")}</div></div>`;
}
function paymentTable(rows,d,compact=false){
 return `<table><thead><tr><th>Tenant</th><th>Amount</th><th>Month</th>${compact?"":"<th>Method</th><th>Status</th>"}</tr></thead><tbody>${rows.map(p=>{const t=d.tenants.find(x=>x.id===p.tenantId);return `<tr><td>${escapeHtml(t?.name||"Unknown")}</td><td>${fmt(p.amount)}</td><td>${escapeHtml(p.month)}</td>${compact?"":`<td>${escapeHtml(p.method)}</td><td>${badge(p.status)}</td>`}</tr>`}).join("")}</tbody></table>`;
}

function properties(c,d){
 c.innerHTML=`<div class="page-head"><div><h2>Properties</h2><p>${d.properties.length} properties in your portfolio</p></div><button class="btn btn-primary" id="addProperty">+ Add property</button></div><div class="toolbar"><input id="search" placeholder="Search properties..."><select id="filterType"><option value="">All types</option>${[...new Set(d.properties.map(p=>p.type))].map(x=>`<option>${x}</option>`).join("")}</select></div><div class="card table-wrap"><table><thead><tr><th>Property</th><th>Location</th><th>Type</th><th>Units</th><th>Monthly expenses</th><th>Actions</th></tr></thead><tbody id="propertyRows"></tbody></table></div>`;
 const render=()=>{const q=$("#search").value.toLowerCase(),type=$("#filterType").value;$("#propertyRows").innerHTML=d.properties.filter(p=>(p.name+" "+p.address+" "+p.town).toLowerCase().includes(q)&&(!type||p.type===type)).map(p=>`<tr><td><strong>${escapeHtml(p.name)}</strong><div class="muted">${escapeHtml(p.address)}</div></td><td>${escapeHtml(p.town)}, ${escapeHtml(p.county)}</td><td>${escapeHtml(p.type)}</td><td>${d.units.filter(u=>u.propertyId===p.id).length}</td><td>${fmt(p.expenses)}</td><td><button class="btn btn-secondary btn-sm edit" data-id="${p.id}">Edit</button> <button class="btn btn-danger btn-sm del" data-id="${p.id}">Delete</button></td></tr>`).join("")||`<tr><td colspan="6" class="muted">No properties found</td></tr>`};
 render();$("#search").oninput=render;$("#filterType").onchange=render;
 const form=(p={})=>openModal(p.id?"Edit property":"Add property",field("name","Property name",p.name||"","text","required")+field("address","Address",p.address||"","text","required")+field("county","County",p.county||"")+field("town","Town",p.town||"")+field("type","Property type",options(["Apartments","Residential houses","Bedsitters","Single rooms","Commercial buildings","Office spaces","Shops","Student accommodation"],p.type||"Apartments"),"select")+field("buildings","Number of buildings",p.buildings||1,"number","min=1")+field("expenses","Monthly operating expenses",p.expenses||0,"number","min=0")+field("amenities","Amenities",p.amenities||"","","",""),formData=>{
  const x=Object.fromEntries(formData);x.id=p.id||uid("p");x.buildings=+x.buildings;x.expenses=+x.expenses;
  if(p.id)Object.assign(d.properties.find(v=>v.id===p.id),x);else d.properties.push({...x,units:0,description:""});
  Store.set(d);properties(c,d)
 });
 $("#addProperty").onclick=()=>form();
 $$(".edit").forEach(b=>b.onclick=()=>form(d.properties.find(p=>p.id===b.dataset.id)));
 $$(".del").forEach(b=>b.onclick=()=>{if(confirm("Delete this property and its units?")){d.properties=d.properties.filter(p=>p.id!==b.dataset.id);d.units=d.units.filter(u=>u.propertyId!==b.dataset.id);Store.set(d);properties(c,d)}});
}

function units(c,d){
 c.innerHTML=`<div class="page-head"><div><h2>Rental Units</h2><p>Manage unit availability and occupancy</p></div><button class="btn btn-primary" id="addUnit">+ Add unit</button></div><div class="toolbar"><input id="search" placeholder="Search units..."><select id="statusFilter"><option value="">All statuses</option><option>Vacant</option><option>Occupied</option><option>Reserved</option><option>Under maintenance</option></select></div><div class="card table-wrap"><table><thead><tr><th>Unit</th><th>Property</th><th>Building / Floor</th><th>Monthly rent</th><th>Status</th><th>Actions</th></tr></thead><tbody id="unitRows"></tbody></table></div>`;
 const render=()=>{const q=$("#search").value.toLowerCase(),s=$("#statusFilter").value;$("#unitRows").innerHTML=d.units.filter(u=>(u.number+" "+(d.properties.find(p=>p.id===u.propertyId)?.name||"")).toLowerCase().includes(q)&&(!s||u.status===s)).map(u=>{const p=d.properties.find(x=>x.id===u.propertyId);return `<tr><td><strong>${escapeHtml(u.number)}</strong><div class="muted">${escapeHtml(u.type)}</div></td><td>${escapeHtml(p?.name||"Unknown")}</td><td>${escapeHtml(u.building)} / ${escapeHtml(u.floor)}</td><td>${fmt(u.rent)}</td><td>${badge(u.status)}</td><td><button class="btn btn-secondary btn-sm edit" data-id="${u.id}">Edit</button> <button class="btn btn-danger btn-sm delete-unit" data-id="${u.id}">Delete</button></td></tr>`}).join("")};render();$("#search").oninput=render;$("#statusFilter").onchange=render;
 const form=(u={})=>openModal(u.id?"Edit unit":"Add unit",field("number","Unit number",u.number||"","text","required")+field("propertyId","Property",options(d.properties,u.propertyId,"id",p=>p.name),"select")+field("building","Building / block",u.building||"")+field("floor","Floor",u.floor||"")+field("type","Unit type",options(["Bedsitter","Single room","One bedroom","Two bedroom","Three bedroom","Office","Shop"],u.type||"Bedsitter"),"select")+field("rent","Monthly rent",u.rent||0,"number","min=0")+field("deposit","Security deposit",u.deposit||0,"number","min=0")+field("status","Occupancy status",options(["Vacant","Occupied","Reserved","Under maintenance"],u.status||"Vacant"),"select"),x=>{
  const v=Object.fromEntries(x);v.rent=+v.rent;v.deposit=+v.deposit;v.id=u.id||uid("u");if(u.id)Object.assign(d.units.find(a=>a.id===u.id),v);else d.units.push(v);Store.set(d);units(c,d)
 });$("#addUnit").onclick=()=>form();$$(".edit").forEach(b=>b.onclick=()=>form(d.units.find(u=>u.id===b.dataset.id)));$$(".delete-unit").forEach(b=>b.onclick=()=>{const u=d.units.find(x=>x.id===b.dataset.id);if(u.status==="Occupied"){alert("Vacate the tenant before deleting this unit.");return}if(confirm("Delete this rental unit?")){d.units=d.units.filter(x=>x.id!==u.id);Store.set(d);units(c,d)}})
}

function tenants(c,d){
 c.innerHTML=`<div class="page-head"><div><h2>Tenants</h2><p>${d.tenants.length} registered tenant records</p></div><button class="btn btn-primary" id="addTenant">+ Register tenant</button></div><div class="toolbar"><input id="search" placeholder="Search name, phone or ID..."><select id="statusFilter"><option value="">All statuses</option><option>Active</option><option>Moving out</option><option>Former</option></select></div><div class="card table-wrap"><table><thead><tr><th>Tenant</th><th>Contact</th><th>Property / Unit</th><th>Move-in</th><th>Status</th><th>Actions</th></tr></thead><tbody id="tenantRows"></tbody></table></div>`;
 const render=()=>{const q=$("#search").value.toLowerCase(),s=$("#statusFilter").value;$("#tenantRows").innerHTML=d.tenants.filter(t=>(t.name+" "+t.phone+" "+t.nationalId+" "+t.tenantId).toLowerCase().includes(q)&&(!s||t.status===s)).map(t=>{const p=d.properties.find(x=>x.id===t.propertyId),u=d.units.find(x=>x.id===t.unitId);return `<tr><td><div class="tenant-card"><span class="avatar">${escapeHtml(t.name.split(" ").map(x=>x[0]).join("").slice(0,2))}</span><div><strong>${escapeHtml(t.name)}</strong><div class="muted">${escapeHtml(t.tenantId)}</div></div></div></td><td>${escapeHtml(t.phone)}<div class="muted">${escapeHtml(t.email)}</div></td><td>${escapeHtml(p?.name||"")} / ${escapeHtml(u?.number||"")}</td><td>${escapeHtml(t.moveIn)}</td><td>${badge(t.status)}</td><td><button class="btn btn-secondary btn-sm edit" data-id="${t.id}">Edit</button> ${t.status==="Former"?"":`<button class="btn btn-danger btn-sm moveout" data-id="${t.id}">Move out</button>`}</td></tr>`}).join("")};render();$("#search").oninput=render;$("#statusFilter").onchange=render;
 const form=(t={})=>openModal(t.id?"Edit tenant":"Register tenant",
  field("name","Full name",t.name||"","text","required")+field("nationalId","National ID / Passport",t.nationalId||"")+field("phone","Phone number",t.phone||"","tel","required")+field("email","Email address",t.email||"","email")+field("emergency","Emergency contact",t.emergency||"")+field("address","Current address",t.address||"")+field("propertyId","Assigned property",options(d.properties,t.propertyId||d.properties[0]?.id,"id",p=>p.name),"select")+field("unitId","Assigned unit",options(d.units.filter(u=>u.status==="Vacant"||u.id===t.unitId),t.unitId||"","id",u=>u.number+" - "+d.properties.find(p=>p.id===u.propertyId)?.name),"select")+field("moveIn","Move-in date",t.moveIn||today(),"date")+field("moveOut","Move-out date",t.moveOut||"","date")+field("monthlyRent","Monthly rent",t.monthlyRent||0,"number","min=0")+field("deposit","Security deposit",t.deposit||0,"number","min=0")+field("status","Tenant status",options(["Active","Moving out","Former"],t.status||"Active"),"select"),x=>{
  const v=Object.fromEntries(x);v.monthlyRent=+v.monthlyRent;v.deposit=+v.deposit;v.id=t.id||uid("t");v.tenantId=t.tenantId||"EP-"+Math.floor(1000+Math.random()*8999);v.password=t.password||"tenant123";
  if(t.id)Object.assign(d.tenants.find(a=>a.id===t.id),v);else d.tenants.push(v);
  const u=d.units.find(a=>a.id===v.unitId);if(u)u.status=v.status==="Former"?"Vacant":"Occupied";
  Store.set(d);tenants(c,d);
 });$("#addTenant").onclick=()=>form();$$(".edit").forEach(b=>b.onclick=()=>form(d.tenants.find(t=>t.id===b.dataset.id)));$$(".moveout").forEach(b=>b.onclick=()=>{const t=d.tenants.find(x=>x.id===b.dataset.id);if(confirm("Move "+t.name+" out and make the assigned unit vacant?")){t.status="Former";t.moveOut=today();const u=d.units.find(x=>x.id===t.unitId);if(u)u.status="Vacant";d.activities.unshift({text:t.name+" moved out",time:"Just now"});Store.set(d);tenants(c,d)}})
}

function rent(c,d){
 c.innerHTML=`<div class="page-head"><div><h2>Rent Records</h2><p>Generate monthly records and track balances</p></div><div class="toolbar no-print"><input id="rentMonth" type="month" value="2026-12"><button class="btn btn-primary" id="generate">Generate rent records</button></div></div><div id="rentSummary"></div><div class="card table-wrap"><table><thead><tr><th>Tenant</th><th>Property / Unit</th><th>Due month</th><th>Rent</th><th>Paid</th><th>Balance</th><th>Status</th></tr></thead><tbody id="rentRows"></tbody></table></div>`;
 const renderRent=()=>{const month=$("#rentMonth").value||"2026-12",active=d.tenants.filter(t=>t.status==="Active"),rows=active.map(t=>{const paid=d.payments.filter(p=>p.tenantId===t.id&&p.month===month).reduce((a,p)=>a+p.amount,0),p=d.properties.find(x=>x.id===t.propertyId),u=d.units.find(x=>x.id===t.unitId);return {t,paid,p,u,balance:Math.max(0,t.monthlyRent-paid)}});const expected=rows.reduce((a,r)=>a+r.t.monthlyRent,0),collected=rows.reduce((a,r)=>a+r.paid,0);$("#rentSummary").innerHTML=`<div class="stats-grid" style="grid-template-columns:repeat(4,1fr)"><div class="card stat"><div class="stat-label">Expected</div><div class="stat-value">${fmt(expected)}</div></div><div class="card stat"><div class="stat-label">Collected</div><div class="stat-value">${fmt(collected)}</div></div><div class="card stat"><div class="stat-label">Outstanding</div><div class="stat-value">${fmt(expected-collected)}</div></div><div class="card stat"><div class="stat-label">Overdue tenants</div><div class="stat-value">${rows.filter(r=>r.paid===0).length}</div></div></div>`;$("#rentRows").innerHTML=rows.map(r=>`<tr><td><strong>${escapeHtml(r.t.name)}</strong></td><td>${escapeHtml(r.p?.name||"")} / ${escapeHtml(r.u?.number||"")}</td><td>${month}</td><td>${fmt(r.t.monthlyRent)}</td><td>${fmt(r.paid)}</td><td>${fmt(r.balance)}</td><td>${badge(r.paid>=r.t.monthlyRent?"Paid":r.paid>0?"Partial":"Overdue")}</td></tr>`).join("")};renderRent();$("#rentMonth").onchange=renderRent;
 $("#generate").onclick=()=>{const month=$("#rentMonth").value||"2026-12";let n=0;d.tenants.filter(t=>t.status==="Active").forEach(t=>{if(!d.payments.some(p=>p.tenantId===t.id&&p.month===month)){d.payments.push({id:uid("r"),tenantId:t.id,propertyId:t.propertyId,unitId:t.unitId,reference:"",amount:0,mDate:month+"-05",method:"",month,status:"Overdue"});n++}});Store.set(d);alert(n+" rent records generated for "+month+".");renderRent()};
}

function payments(c,d){
 c.innerHTML=`<div class="page-head"><div><h2>Rent Payments</h2><p>Record and review manually entered payments</p></div><button class="btn btn-primary" id="addPayment">+ Record payment</button></div><div class="toolbar"><input id="search" placeholder="Search tenant or reference..."><select id="methodFilter"><option value="">All methods</option><option>M-Pesa</option><option>Bank transfer</option><option>Cash</option><option>Other</option></select></div><div class="card table-wrap"><table><thead><tr><th>Reference</th><th>Tenant</th><th>Property / Unit</th><th>Amount</th><th>Date</th><th>Method</th><th>Status</th><th>Receipt</th></tr></thead><tbody id="paymentRows"></tbody></table></div>`;
 const render=()=>{const q=$("#search").value.toLowerCase(),m=$("#methodFilter").value;$("#paymentRows").innerHTML=d.payments.filter(p=>(p.reference+" "+(d.tenants.find(t=>t.id===p.tenantId)?.name||"")).toLowerCase().includes(q)&&(!m||p.method===m)).slice().reverse().map(p=>{const t=d.tenants.find(x=>x.id===p.tenantId),pr=d.properties.find(x=>x.id===p.propertyId),u=d.units.find(x=>x.id===p.unitId);return `<tr><td>${escapeHtml(p.reference||"Not assigned")}</td><td>${escapeHtml(t?.name||"Unknown")}</td><td>${escapeHtml(pr?.name||"")} / ${escapeHtml(u?.number||"")}</td><td>${fmt(p.amount)}</td><td>${escapeHtml(p.mDate)}</td><td>${escapeHtml(p.method||"Pending")}</td><td>${badge(p.status)}</td><td><button class="btn btn-secondary btn-sm receipt" data-id="${p.id}">Print</button></td></tr>`}).join("")};render();$("#search").oninput=render;$("#methodFilter").onchange=render;
 $("#addPayment").onclick=()=>openModal("Record rent payment",
  field("tenantId","Tenant",options(d.tenants,"","id",t=>t.name),"select")+field("amount","Amount",0,"number","required min=1")+field("mDate","Payment date",today(),"date","required")+field("method","Payment method",options(["M-Pesa","Bank transfer","Cash","Other"],"M-Pesa"),"select")+field("month","Month being paid","2026-12","month","required")+field("reference","Payment reference","","text","required"),x=>{
   const v=Object.fromEntries(x),t=d.tenants.find(a=>a.id===v.tenantId);v.id=uid("r");v.amount=+v.amount;v.propertyId=t?.propertyId;v.unitId=t?.unitId;v.reference=v.reference.toUpper();
   const previousPaid=d.payments.filter(p=>p.tenantId===v.tenantId&&p.month===v.month).reduce((a,p)=>a+p.amount,0);
   const totalPaid=previousPaid+v.amount;
   v.status=totalPaid>t.monthlyRent?"Overpayment":totalPaid>=t.monthlyRent?"Paid":"Partial";
   d.payments.push(v);Store.set(d);payments(c,d);
 });
 $$(".receipt").forEach(b=>b.onclick=()=>{const p=d.payments.find(x=>x.id===b.dataset.id),t=d.tenants.find(x=>x.id===p.tenantId);const w=window.open("","_blank");w.document.write(`<html><body><h1>${d.settings.businessName}</h1><h2>Rent Payment Receipt</h2><p>Receipt: ${p.reference}</p><p>Tenant: ${t.name}</p><p>Amount: ${fmt(p.amount)}</p><p>Date: ${p.mDate}</p><p>Month: ${p.month}</p><p>Method: ${p.method}</p><script>print()<\\/script></body></html>`);w.document.close()});
}

function leases(c,d){
 c.innerHTML=`<div class="page-head"><div><h2>Lease Agreements</h2><p>Create and monitor tenancy agreements</p></div><button class="btn btn-primary" id="addLease">+ Create lease</button></div><div class="toolbar"><select id="leaseStatus"><option value="">All statuses</option><option>Active</option><option>Expiring</option><option>Expired</option><option>Renewed</option></select></div><div class="card table-wrap"><table><thead><tr><th>Tenant</th><th>Property / Unit</th><th>Period</th><th>Monthly rent</th><th>Status</th><th>Renewal</th><th>Actions</th></tr></thead><tbody>${d.leases.map(l=>{const t=d.tenants.find(x=>x.id===l.tenantId),p=d.properties.find(x=>x.id===l.propertyId),u=d.units.find(x=>x.id===l.unitId);return `<tr><td><strong>${escapeHtml(t?.name||"")}</strong></td><td>${escapeHtml(p?.name||"")} / ${escapeHtml(u?.number||"")}</td><td>${escapeHtml(l.start)} to ${escapeHtml(l.end)}</td><td>${fmt(l.rent)}</td><td>${badge(l.status)}</td><td>${escapeHtml(l.renewal)}</td><td><button class="btn btn-secondary btn-sm printLease" data-id="${l.id}">Print</button></td></tr>`}).join("")}</tbody></table></div>`;
 $("#leaseStatus").onchange=e=>{const val=e.target.value;$$("tbody tr").forEach((tr,i)=>tr.style.display=!val||tr.cells[4].innerText===val?"":"none")};
 $("#addLease").onclick=()=>openModal("Create lease",
 field("tenantId","Tenant",options(d.tenants,"","id",t=>t.name),"select")+field("propertyId","Property",options(d.properties,d.properties[0]?.id,"id",p=>p.name),"select")+field("unitId","Unit",options(d.units,"","id",u=>u.number),"select")+field("start","Start date",today(),"date")+field("end","End date","2027-12-31","date")+field("rent","Monthly rent",0,"number","min=0")+field("deposit","Security deposit",0,"number","min=0")+field("dueDate","Payment due date","5","number","min=1 max=31")+field("status","Lease status",options(["Active","Expiring","Expired","Renewed"],"Active"),"select")+field("renewal","Renewal status",options(["Not submitted","Renewed","Pending"],"Not submitted"),"select"),x=>{
  const v=Object.fromEntries(x);v.id=uid("l");v.rent=+v.rent;v.deposit=+v.deposit;d.leases.push(v);Store.set(d);leases(c,d)
 });
 $$(".printLease").forEach(b=>b.onclick=()=>{const l=d.leases.find(x=>x.id===b.dataset.id),t=d.tenants.find(x=>x.id===l.tenantId),p=d.properties.find(x=>x.id===l.propertyId),u=d.units.find(x=>x.id===l.unitId);const w=window.open("","_blank");w.document.write(`<html><head><style>body{font-family:Arial;padding:40px}h1{color:#102a43}table{width:100%;border-collapse:collapse}td{border:1px solid #ccc;padding:10px}</style></head><body><h1>${d.settings.businessName}</h1><h2>Tenancy Agreement Summary</h2><table><tr><td>Tenant</td><td>${t?.name}</td></tr><tr><td>Property</td><td>${p?.name}</td></tr><tr><td>Unit</td><td>${u?.number}</td></tr><tr><td>Period</td><td>${l.start} to ${l.end}</td></tr><tr><td>Rent</td><td>${fmt(l.rent)}</td></tr><tr><td>Security deposit</td><td>${fmt(l.deposit)}</td></tr><tr><td>Due date</td><td>Day ${l.dueDate}</td></tr></table><script>print()<\\/script></body></html>`);w.document.close()});
}

function maintenance(c,d){
 c.innerHTML=`<div class="page-head"><div><h2>Maintenance Requests</h2><p>Assign personnel and track repairs</p></div></div><div class="toolbar"><select id="priorityFilter"><option value="">All priorities</option><option>Low</option><option>Medium</option><option>High</option></select><select id="statusFilter"><option value="">All statuses</option><option>Submitted</option><option>Under review</option><option>Assigned</option><option>In progress</option><option>Completed</option><option>Rejected</option></select></div><div class="card table-wrap"><table><thead><tr><th>Request</th><th>Tenant</th><th>Category</th><th>Priority</th><th>Submitted</th><th>Status</th><th>Actions</th></tr></thead><tbody id="maintRows"></tbody></table></div>`;
 const render=()=>{const p=$("#priorityFilter").value,s=$("#statusFilter").value;$("#maintRows").innerHTML=d.maintenance.filter(m=>(!p||m.priority===p)&&(!s||m.status===s)).map(m=>{const t=d.tenants.find(x=>x.id===m.tenantId);return `<tr><td><strong>${escapeHtml(m.description)}</strong></td><td>${escapeHtml(t?.name||"")}</td><td>${escapeHtml(m.category)}</td><td>${badge(m.priority==="High"?"Overdue":m.priority)}</td><td>${escapeHtml(m.submitted)}</td><td>${badge(m.status)}</td><td><button class="btn btn-secondary btn-sm manage" data-id="${m.id}">Manage</button></td></tr>`}).join("")};render();$("#priorityFilter").onchange=render;$("#statusFilter").onchange=render;
 $$(".manage").forEach(b=>b.onclick=()=>{const m=d.maintenance.find(x=>x.id===b.dataset.id);openModal("Manage maintenance request",
  field("status","Status",options(["Submitted","Under review","Assigned","In progress","Completed","Rejected"],m.status),"select")+field("personnel","Assigned personnel",m.personnel||"")+field("cost","Repair cost",m.cost||0,"number","min=0")+field("notes","Maintenance notes",m.notes||"","textarea","","full"),x=>{
  const v=Object.fromEntries(x);m.status=v.status;m.personnel=v.personnel;m.cost=+v.cost;m.notes=v.notes;if(m.status==="Completed"){const u=d.units.find(a=>a.id===m.unitId);if(u&&u.status==="Under maintenance")u.status="Vacant"}Store.set(d);maintenance(c,d)
 })});
}

function expenses(c,d){
 c.innerHTML=`<div class="page-head"><div><h2>Expenses</h2><p>Track operating costs and property expenditure</p></div><button class="btn btn-primary" id="addExpense">+ Record expense</button></div><div class="card card-pad" style="margin-bottom:16px"><strong>Expense total: ${fmt(d.expenses.reduce((a,e)=>a+e.amount,0))}</strong></div><div class="card table-wrap"><table><thead><tr><th>Date</th><th>Category</th><th>Property</th><th>Description</th><th>Amount</th><th>Method</th><th>Reference</th></tr></thead><tbody>${d.expenses.slice().reverse().map(e=>{const p=d.properties.find(x=>x.id===e.propertyId);return `<tr><td>${escapeHtml(e.date)}</td><td>${escapeHtml(e.category)}</td><td>${escapeHtml(p?.name||"")}</td><td>${escapeHtml(e.description)}</td><td>${fmt(e.amount)}</td><td>${escapeHtml(e.method)}</td><td>${escapeHtml(e.reference)}</td></tr>`}).join("")}</tbody></table></div>`;
 $("#addExpense").onclick=()=>openModal("Record expense",
 field("category","Category",options(["Repairs","Maintenance","Water bills","Electricity","Security","Cleaning","Property taxes","Insurance","Staff salaries","Other"],"Repairs"),"select")+field("propertyId","Property",options(d.properties,d.properties[0]?.id,"id",p=>p.name),"select")+field("description","Description","","text","required")+field("amount","Amount",0,"number","min=0 required")+field("date","Date",today(),"date")+field("method","Payment method",options(["M-Pesa","Bank transfer","Cash","Other"],"Bank transfer"),"select")+field("reference","Reference number","","text","required"),x=>{
  const v=Object.fromEntries(x);v.id=uid("e");v.amount=+v.amount;d.expenses.push(v);Store.set(d);expenses(c,d)
 });
}

function reports(c,d){
 c.innerHTML=`<div class="page-head"><div><h2>Reports & Analytics</h2><p>Printable portfolio reports and CSV exports</p></div><button class="btn btn-primary no-print" id="exportCsv">Export CSV</button></div><div class="toolbar no-print"><select id="reportProperty"><option value="">All properties</option>${d.properties.map(p=>`<option value="${p.id}">${escapeHtml(p.name)}</option>`).join("")}</select><input id="dateFrom" type="month" value="2026-01"><input id="dateTo" type="month" value="2026-12"></div><div class="grid-3"><div class="card stat"><div class="stat-label">Rent collected</div><div class="stat-value" id="rentTotal">${fmt(d.payments.reduce((a,p)=>a+p.amount,0))}</div></div><div class="card stat"><div class="stat-label">Property expenses</div><div class="stat-value">${fmt(d.expenses.reduce((a,e)=>a+e.amount,0))}</div></div><div class="card stat"><div class="stat-label">Net operating result</div><div class="stat-value">${fmt(d.payments.reduce((a,p)=>a+p.amount,0)-d.expenses.reduce((a,e)=>a+e.amount,0))}</div></div></div><div class="grid-2"><div class="card card-pad"><div class="panel-head"><h3>Property income</h3></div><div class="table-wrap"><table><thead><tr><th>Property</th><th>Income</th><th>Expenses</th><th>Net</th></tr></thead><tbody id="propertyIncomeRows">${d.properties.map(p=>{const income=d.payments.filter(x=>x.propertyId===p.id).reduce((a,x)=>a+x.amount,0),exp=d.expenses.filter(x=>x.propertyId===p.id).reduce((a,x)=>a+x.amount,0);return `<tr><td>${escapeHtml(p.name)}</td><td>${fmt(income)}</td><td>${fmt(exp)}</td><td>${fmt(income-exp)}</td></tr>`}).join("")}</tbody></table></div></div><div class="card card-pad"><div class="panel-head"><h3>Occupancy report</h3></div>${d.properties.map(p=>{const us=d.units.filter(u=>u.propertyId===p.id),occ=us.filter(u=>u.status==="Occupied").length,rate=us.length?Math.round(occ/us.length*100):0;return `<div class="list-row"><div><strong>${escapeHtml(p.name)}</strong><div class="muted">${occ} occupied / ${us.length-occ} vacant</div></div><strong>${rate}%</strong></div><div class="progress"><span style="width:${rate}%"></span></div>`}).join("")}</div></div>`;
 const applyReportFilters=()=>{const pid=$("#reportProperty").value,from=$("#dateFrom").value,to=$("#dateTo").value;const payments=d.payments.filter(p=>(!pid||p.propertyId===pid)&&(!from||p.month>=from)&&(!to||p.month<=to));const expenses=d.expenses.filter(e=>(!pid||e.propertyId===pid)&&(!from||e.date.slice(0,7)>=from)&&(!to||e.date.slice(0,7)<=to));const values=$$(".grid-3 .stat-value");if(values.length>=3){const income=payments.reduce((a,p)=>a+p.amount,0),cost=expenses.reduce((a,e)=>a+e.amount,0);values[0].textContent=fmt(income);values[1].textContent=fmt(cost);values[2].textContent=fmt(income-cost)}const propertyRows=$$("#propertyIncomeRows");if(propertyRows.length){const filtered=d.properties.filter(p=>!pid||p.id===pid);propertyRows[0].innerHTML=filtered.map(p=>{const pi=payments.filter(x=>x.propertyId===p.id).reduce((a,x)=>a+x.amount,0),pe=expenses.filter(x=>x.propertyId===p.id).reduce((a,x)=>a+x.amount,0);return `<tr><td>${escapeHtml(p.name)}</td><td>${fmt(pi)}</td><td>${fmt(pe)}</td><td>${fmt(pi-pe)}</td></tr>`}).join("")}};["#reportProperty","#dateFrom","#dateTo"].forEach(id=>$(id).onchange=applyReportFilters);
 $("#exportCsv").onclick=()=>{const pid=$("#reportProperty").value,from=$("#dateFrom").value,to=$("#dateTo").value,rows=d.payments.filter(p=>(!pid||p.propertyId===pid)&&(!from||p.month>=from)&&(!to||p.month<=to)).map(p=>[p.reference,p.tenantId,p.propertyId,p.amount,p.mDate,p.method,p.month,p.status]);const csv=["Reference,Tenant,Property,Amount,Date,Method,Month,Status",...rows.map(r=>r.map(v=>`"${String(v).replace(/"/g,'""')}"`).join(","))].join("\n");const a=document.createElement("a");a.href=URL.createObjectURL(new Blob([csv],{type:"text/csv"}));a.download="estatepro-rent-report.csv";a.click();URL.revokeObjectURL(a.href)};
}

function announcements(c,d){
 c.innerHTML=`<div class="page-head"><div><h2>Announcements</h2><p>Publish notices and property updates</p></div><button class="btn btn-primary" id="addNotice">+ New announcement</button></div><div class="grid-2">${d.announcements.slice().reverse().map(a=>`<div class="card card-pad"><div class="panel-head"><h3>${escapeHtml(a.title)}</h3><span class="badge b-blue">${escapeHtml(a.audience)}</span></div><p>${escapeHtml(a.message)}</p><div class="muted">${escapeHtml(a.date)}</div></div>`).join("")}</div>`;
 $("#addNotice").onclick=()=>openModal("Publish announcement",
 field("title","Announcement title","","text","required")+field("audience","Audience",options(["All tenants","Property tenants","Individual tenant"],"All tenants"),"select")+field("message","Message","","textarea","required","","full")+field("date","Publish date",today(),"date"),x=>{
  const v=Object.fromEntries(x);v.id=uid("a");d.announcements.push(v);d.activities.unshift({text:"Announcement published: "+v.title,time:"Just now"});Store.set(d);announcements(c,d)
 });
}

function settings(c,d){
 const s=d.settings||{};
 c.innerHTML=`<div class="page-head"><div><h2>System Settings</h2><p>Business profile, account credentials and application preferences</p></div></div><div class="card card-pad"><form id="settingsForm"><div class="form-grid">${field("businessName","Business name",s.businessName||"EstatePro")+field("contact","Contact information",s.contact||"")+field("address","Business address",s.address||"", "text","",true)+field("currency","Currency",s.currency||"KES")+field("dueDate","Default payment due date",s.dueDate||"5","number","min=1 max=31")+field("adminEmail","Landlord login email",s.adminEmail||"admin@estatepro.co.ke","email","required")+field("adminPassword","Landlord login password",s.adminPassword||"admin123","password","required")+field("instructions","Rent payment instructions",s.instructions||"","textarea","","full")}</div><div style="margin-top:18px;display:flex;justify-content:flex-end;gap:8px"><button type="button" class="btn btn-secondary" id="resetData">Reset demo data</button><button class="btn btn-primary">Save settings</button></div></form></div><div class="notice" style="margin-top:16px"><strong>Data notice:</strong> EstatePro stores records in browser LocalStorage and is an interface demonstration. Authentication is not production-grade security, and LocalStorage is not a secure database.</div>`;
 $("#settingsForm").onsubmit=e=>{e.preventDefault();d.settings=Object.fromEntries(new FormData(e.target));Store.set(d);alert("Settings saved.")};
 $("#resetData").onclick=()=>{if(confirm("Restore all demonstration data? This removes local changes.")){localStorage.removeItem(Store.key);location.reload()}};
}

function renderTenant(page,session){
 const d=Store.get(),tenant=d.tenants.find(t=>t.id===session.tenantId);if(!tenant){sessionStorage.removeItem("estatepro_session");location.replace("../index.html");return}
 shell("tenant",session,page,tenantNames(page));const c=$("#content");
 if(page==="dashboard")tenantDashboard(c,d,tenant);
 if(page==="profile")tenantProfile(c,d,tenant);
 if(page==="rent")tenantRent(c,d,tenant);
 if(page==="payments")tenantPayments(c,d,tenant);
 if(page==="lease")tenantLease(c,d,tenant);
 if(page==="maintenance")tenantMaintenance(c,d,tenant);
 if(page==="announcements")tenantAnnouncements(c,d,tenant);
}
function tenantNames(p){return ({dashboard:"Tenant Overview",profile:"My Profile",rent:"Rent Statement",payments:"Payment History",lease:"My Lease",maintenance:"Maintenance Requests",announcements:"Announcements"})[p]||"Tenant Portal"}

function tenantDashboard(c,d,t){
 const p=d.properties.find(x=>x.id===t.propertyId),u=d.units.find(x=>x.id===t.unitId),paid=d.payments.filter(x=>x.tenantId===t.id&&x.month==="2026-12").reduce((a,x)=>a+x.amount,0),balance=Math.max(0,t.monthlyRent-paid);
 c.innerHTML=`<div class="card tenant-hero card-pad" style="margin-bottom:16px"><h2>Welcome, ${escapeHtml(t.name.split(" ")[0])}</h2><p>${escapeHtml(p?.name||"")} - Unit ${escapeHtml(u?.number||"")}</p></div><div class="stats-grid" style="grid-template-columns:repeat(4,1fr)"><div class="card stat"><div class="stat-label">Monthly rent</div><div class="stat-value">${fmt(t.monthlyRent)}</div></div><div class="card stat"><div class="stat-label">Outstanding balance</div><div class="stat-value">${fmt(balance)}</div></div><div class="card stat"><div class="stat-label">Paid this month</div><div class="stat-value">${fmt(paid)}</div></div><div class="card stat"><div class="stat-label">Lease status</div><div class="stat-value">${d.leases.find(l=>l.tenantId===t.id)?.status||"Active"}</div></div></div><div class="grid-2"><div class="card card-pad"><div class="panel-head"><h3>Recent payments</h3><a href="payments.html" class="muted">View all</a></div>${paymentTable(d.payments.filter(p=>p.tenantId===t.id).slice(-5).reverse(),d,true)}</div><div class="card card-pad"><div class="panel-head"><h3>Announcements</h3><a href="announcements.html" class="muted">View all</a></div>${d.announcements.slice(-3).reverse().map(a=>`<div class="notice"><strong>${escapeHtml(a.title)}</strong><div class="muted">${escapeHtml(a.message)}</div></div>`).join("")}</div></div>`;
}
function tenantProfile(c,d,t){
 c.innerHTML=`<div class="page-head"><div><h2>My Profile</h2><p>Review your details and update permitted account information</p></div></div><div class="card card-pad"><form id="profileForm"><div class="form-grid">${field("name","Full name",t.name,"text","readonly")+field("nationalId","National ID",t.nationalId,"text","readonly")+field("phone","Phone number",t.phone,"tel","required")+field("email","Email address",t.email,"email","required")+field("emergency","Emergency contact",t.emergency)+field("address","Current address",t.address)+field("password","New password","", "password","autocomplete=new-password")+field("confirmPassword","Confirm new password","","password","autocomplete=new-password")}</div><div style="margin-top:18px;text-align:right"><button class="btn btn-primary">Save profile</button></div></form></div>`;
 $("#profileForm").onsubmit=e=>{e.preventDefault();const v=Object.fromEntries(new FormData(e.target));if(v.password||v.confirmPassword){if(v.password.length<6){alert("Password must be at least 6 characters.");return}if(v.password!==v.confirmPassword){alert("Passwords do not match.");return}t.password=v.password}delete v.password;delete v.confirmPassword;Object.assign(t,v);Store.set(d);alert("Profile updated.")};
}
function tenantRent(c,d,t){
 const rows=["2026-01","2026-02","2026-03","2026-04","2026-05","2026-06","2026-07","2026-08","2026-09","2026-10","2026-11","2026-12"].map(month=>{const paid=d.payments.filter(p=>p.tenantId===t.id&&p.month===month).reduce((a,p)=>a+p.amount,0);return `<tr><td>${month}</td><td>${fmt(t.monthlyRent)}</td><td>${fmt(paid)}</td><td>${fmt(Math.max(0,t.monthlyRent-paid))}</td><td>${badge(paid>=t.monthlyRent?"Paid":paid>0?"Partial":"Overdue")}</td></tr>`}).join("");
 c.innerHTML=`<div class="page-head"><div><h2>Monthly Rent Statement</h2><p>Rental account for ${escapeHtml(t.name)}</p></div><button class="btn btn-secondary no-print" onclick="window.print()">Print statement</button></div><div class="card table-wrap"><table><thead><tr><th>Month</th><th>Rent due</th><th>Paid</th><th>Balance</th><th>Status</th></tr></thead><tbody>${rows}</tbody></table></div>`;
}
function tenantPayments(c,d,t){
 c.innerHTML=`<div class="page-head"><div><h2>Payment History</h2><p>All payments recorded for this tenant</p></div></div><div class="card table-wrap"><table><thead><tr><th>Reference</th><th>Amount</th><th>Date</th><th>Method</th><th>Month</th><th>Status</th><th>Receipt</th></tr></thead><tbody>${d.payments.filter(p=>p.tenantId===t.id).slice().reverse().map(p=>`<tr><td>${escapeHtml(p.reference||"Not assigned")}</td><td>${fmt(p.amount)}</td><td>${escapeHtml(p.mDate)}</td><td>${escapeHtml(p.method||"Pending")}</td><td>${escapeHtml(p.month)}</td><td>${badge(p.status)}</td><td><button class="btn btn-secondary btn-sm" onclick='printReceipt(${JSON.stringify(p).replace(/'/g,"&#39;")})'>Print</button></td></tr>`).join("")}</tbody></table></div>`;
}
window.printReceipt=p=>{const w=window.open("","_blank");w.document.write(`<html><body><h1>EstatePro Payment Receipt</h1><p>Reference: ${escapeHtml(p.reference||"")}</p><p>Amount: ${fmt(p.amount)}</p><p>Date: ${escapeHtml(p.mDate)}</p><p>Month: ${escapeHtml(p.month)}</p><p>Method: ${escapeHtml(p.method||"")}</p><script>print()<\\/script></body></html>`);w.document.close()};
function tenantLease(c,d,t){
 const l=d.leases.find(x=>x.tenantId===t.id),p=d.properties.find(x=>x.id===t.propertyId),u=d.units.find(x=>x.id===t.unitId);
 c.innerHTML=`<div class="page-head"><div><h2>Rental Agreement</h2><p>Your lease and tenancy information</p></div><button class="btn btn-secondary no-print" onclick="window.print()">Print lease</button></div><div class="card card-pad"><div class="grid-2" style="grid-template-columns:repeat(2,1fr)"><div><span class="muted">Property</span><h3>${escapeHtml(p?.name||"")}</h3></div><div><span class="muted">Unit</span><h3>${escapeHtml(u?.number||"")}</h3></div><div><span class="muted">Lease start</span><h3>${escapeHtml(l?.start||t.moveIn)}</h3></div><div><span class="muted">Lease end</span><h3>${escapeHtml(l?.end||"2026-12-31")}</h3></div><div><span class="muted">Monthly rent</span><h3>${fmt(l?.rent||t.monthlyRent)}</h3></div><div><span class="muted">Security deposit</span><h3>${fmt(l?.deposit||t.deposit)}</h3></div></div><p><strong>Status:</strong> ${badge(l?.status||"Active")} &nbsp; <strong>Renewal:</strong> ${escapeHtml(l?.renewal||"Not submitted")}</p></div>`;
}
function tenantMaintenance(c,d,t){
 c.innerHTML=`<div class="page-head"><div><h2>Maintenance Requests</h2><p>Submit and track repairs for your unit</p></div><button class="btn btn-primary" id="submitRequest">+ Submit request</button></div><div class="card table-wrap"><table><thead><tr><th>Issue</th><th>Category</th><th>Priority</th><th>Date</th><th>Assigned to</th><th>Status</th><th>Notes</th></tr></thead><tbody>${d.maintenance.filter(m=>m.tenantId===t.id).map(m=>`<tr><td>${escapeHtml(m.description)}</td><td>${escapeHtml(m.category)}</td><td>${escapeHtml(m.priority)}</td><td>${escapeHtml(m.submitted)}</td><td>${escapeHtml(m.personnel||"Not assigned")}</td><td>${badge(m.status)}</td><td>${escapeHtml(m.notes||"-")}</td></tr>`).join("")}</tbody></table></div>`;
 $("#submitRequest").onclick=()=>openModal("Submit maintenance request",
 field("category","Issue category",options(["Plumbing","Electrical","Roofing","Security","Cleaning","Structural damage","Other"],"Plumbing"),"select")+field("description","Description","","textarea","required","",true)+field("priority","Priority",options(["Low","Medium","High"],"Medium"),"select")+field("photographs","Photographs","","file","accept=image/*",true),x=>{
  const v=Object.fromEntries(x);d.maintenance.push({id:uid("m"),tenantId:t.id,propertyId:t.propertyId,unitId:t.unitId,category:v.category,description:v.description,priority:v.priority,submitted:today(),status:"Submitted",personnel:"",cost:0,notes:""});d.activities.unshift({text:"Maintenance request submitted by "+t.name,time:"Just now"});Store.set(d);tenantMaintenance(c,d,t)
 });
}
function tenantAnnouncements(c,d,t){
 c.innerHTML=`<div class="page-head"><div><h2>Announcements</h2><p>Property notices and important updates</p></div></div><div>${d.announcements.slice().reverse().map(a=>`<div class="card card-pad" style="margin-bottom:12px"><div class="panel-head"><h3>${escapeHtml(a.title)}</h3><span class="muted">${escapeHtml(a.date)}</span></div><p>${escapeHtml(a.message)}</p><span class="badge b-blue">${escapeHtml(a.audience)}</span></div>`).join("")}</div>`;
}

})();
