const $=s=>document.querySelector(s);
const seedTrips=[
 {id:1,name:"Egypt",dates:"February 2027 · 8 days",status:"Planning",emoji:"🇪🇬",budget:3000},
 {id:2,name:"Whistler, Canada",dates:"July 10–17, 2027",status:"Planned",emoji:"🇨🇦",budget:3000},
 {id:3,name:"Bangkok, Thailand",dates:"Dates not set · 3 days",status:"Idea",emoji:"🇹🇭",budget:0}
];
let trips=JSON.parse(localStorage.getItem("travelloTrips")||"null")||seedTrips;
let checklist=JSON.parse(localStorage.getItem("travelloChecklist")||"null")||["Check passport validity","Book flights and hotels","Check visa requirements","Arrange travel insurance","Prepare packing list"].map((t,i)=>({text:t,done:i<2}));
let budgetData=JSON.parse(localStorage.getItem("travelloBudget")||"null")||{total:3000,spent:0};
const save=()=>{localStorage.setItem("travelloTrips",JSON.stringify(trips));localStorage.setItem("travelloChecklist",JSON.stringify(checklist));localStorage.setItem("travelloBudget",JSON.stringify(budgetData));};
function renderTrips(filter=""){
 $("#tripCount").textContent=trips.length;
 $("#tripList").innerHTML=trips.filter(t=>t.name.toLowerCase().includes(filter.toLowerCase())).map(t=>`<article class="trip-card" data-trip="${t.id}"><div class="trip-art">${t.emoji}</div><div class="trip-body"><h3>${escapeHtml(t.name)}</h3><p>${escapeHtml(t.dates)}</p><span class="pill">${escapeHtml(t.status)}</span></div></article>`).join("")||'<p class="muted">No matching trips yet.</p>';
 document.querySelectorAll("[data-trip]").forEach(el=>el.onclick=()=>openTrip(Number(el.dataset.trip)));
}
function escapeHtml(s){return String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}
function showPage(title,html){$("#main").classList.add("hidden");$("#subpage").classList.remove("hidden");$("#pageTitle").textContent=title;$("#pageContent").innerHTML=html;window.scrollTo(0,0);}
function goHome(){ $("#subpage").classList.add("hidden");$("#main").classList.remove("hidden");document.querySelectorAll(".nav-item").forEach(x=>x.classList.toggle("active",x.dataset.nav==="Home")); }
function openTrip(id){const t=trips.find(x=>x.id===id);if(!t)return;showPage(t.name,`<div class="panel"><div style="font-size:38px">${t.emoji}</div><h3>${escapeHtml(t.dates)}</h3><p>Status: ${escapeHtml(t.status)} · Planned budget: CAD $${Number(t.budget||0).toLocaleString("en-CA")}</p></div><div class="panel"><h3>Trip workspace</h3><p>Add your daily plans, places to visit, hotel details and booking references here as you organize the trip.</p><button class="primary-btn" id="tripChecklist">Open travel checklist</button></div><div class="panel"><h3>Quick actions</h3><p>Use the Travello sections to organize your budget, bookings, documents and route notes.</p></div>`);$("#tripChecklist").onclick=()=>openFeature("Checklist");}
function openFeature(name){
 if(name==="Budget"){showPage(name,`<div class="panel"><h3>Trip budget · CAD</h3><label class="field">Total budget<input id="budgetTotal" type="number" min="0" value="${budgetData.total}"></label><label class="field">Amount spent<input id="budgetSpent" type="number" min="0" value="${budgetData.spent}"></label><h2 id="remaining" style="color:var(--cyan)">CAD $${(budgetData.total-budgetData.spent).toLocaleString("en-CA")}</h2><button class="primary-btn" id="saveBudget">Save budget</button></div>`);$("#saveBudget").onclick=()=>{budgetData.total=Number($("#budgetTotal").value)||0;budgetData.spent=Number($("#budgetSpent").value)||0;save();openFeature("Budget");};return;}
 if(name==="Checklist"){showPage(name,`<div class="panel"><h3>Before you travel</h3><div id="checks">${checklist.map((x,i)=>`<label class="check-row"><input type="checkbox" data-check="${i}" ${x.done?"checked":""}><span>${escapeHtml(x.text)}</span></label>`).join("")}</div><label class="field">Add a checklist item<input id="newCheck" placeholder="e.g. Download offline maps"></label><button class="primary-btn" id="addCheck">Add item</button></div>`);document.querySelectorAll("[data-check]").forEach(el=>el.onchange=()=>{checklist[Number(el.dataset.check)].done=el.checked;save();openFeature("Checklist");});$("#addCheck").onclick=()=>{let v=$("#newCheck").value.trim();if(v){checklist.push({text:v,done:false});save();openFeature("Checklist");}};return;}
 const descriptions={
 "Trip planner":"Organize each day of your trip, add activities and keep useful notes together.",
 "Tour guides":"Save local guide contacts, agreed services, pickup details and quotes. Verify providers before paying.",
 "Maps":"Open your preferred map service to explore places and plan routes.",
 "Bookings":"Keep flight, hotel and booking references organized. Travello does not make bookings yet.",
 "Documents":"Plan a secure place for travel documents. Avoid storing passport or payment details in this browser-only prototype.",
 "Photos":"Keep travel memories together. Photo upload and cloud backup are not enabled yet.",
 "Visa info":"Check entry rules with official government and embassy sources. Requirements depend on your passport and destination.",
 "Emergency":"Save local emergency numbers and your country's embassy contact before departure. Verify numbers for each destination."
 };
 let extra=name==="Maps"?'<a class="primary-btn" style="display:block;text-align:center;text-decoration:none" href="https://www.google.com/maps" target="_blank" rel="noopener">Open Google Maps ↗</a>':name==="Visa info"?'<a class="primary-btn" style="display:block;text-align:center;text-decoration:none" href="https://travel.gc.ca/travelling/advisories" target="_blank" rel="noopener">Canada travel advice ↗</a>':name==="Emergency"?'<a class="primary-btn" style="display:block;text-align:center;text-decoration:none" href="https://travel.gc.ca/assistance/emergency-assistance" target="_blank" rel="noopener">Canadian emergency assistance ↗</a>':"";
 showPage(name,`<div class="panel"><h3>${escapeHtml(name)}</h3><p>${descriptions[name]||"Your travel workspace."}</p>${extra}</div><div class="panel"><h3>Coming next</h3><p>Cloud sync, friend invitations and live travel integrations can be added in a future version.</p></div>`);
}
function addTrip(){ $("#tripDialog").showModal(); }
$("#tripForm").addEventListener("submit",e=>{if(e.submitter?.value==="cancel")return;e.preventDefault();const name=$("#destination").value.trim();if(!name)return;trips.unshift({id:Date.now(),name,dates:$("#dates").value.trim()||"Dates not set",status:"Planning",emoji:"🌍",budget:Number($("#tripBudget").value)||0});save();renderTrips();$("#tripDialog").close();$("#tripForm").reset();goHome();});
$("#addTripTop").onclick=addTrip;$("#navAdd").onclick=addTrip;
$("#searchInput").addEventListener("input",e=>renderTrips(e.target.value));
$("#backBtn").onclick=goHome;
document.querySelectorAll(".feature").forEach(b=>b.onclick=()=>openFeature(b.dataset.page));
document.querySelectorAll(".nav-item").forEach(b=>b.onclick=()=>{document.querySelectorAll(".nav-item").forEach(x=>x.classList.toggle("active",x===b));if(b.dataset.nav==="Home")goHome();else if(b.dataset.nav==="Trips")showPage("My trips",trips.map(t=>`<div class="panel" data-trip="${t.id}"><h3>${t.emoji} ${escapeHtml(t.name)}</h3><p>${escapeHtml(t.dates)} · ${escapeHtml(t.status)}</p></div>`).join("")||"<p>No trips yet.</p>");else if(b.dataset.nav==="Maps")openFeature("Maps");else showPage("Profile & friends",'<div class="panel"><h3>Your Travello profile</h3><p>Friend accounts and shared trip access will be added when cloud sign-in is connected.</p></div>');});
$("#notifyBtn").onclick=()=>alert("You're all caught up!");
if("serviceWorker" in navigator && location.protocol.startsWith("http"))navigator.serviceWorker.register("./sw.js").catch(()=>{});
renderTrips();
