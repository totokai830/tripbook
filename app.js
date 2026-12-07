/* 旅程手帳 — 可離線的旅行規劃 PWA。資料存在這台裝置（localStorage），地圖 OpenStreetMap、搜尋 Photon、附近 Overpass、天氣 Open-Meteo。 */
"use strict";
{
/* ---------- constants ---------- */
const P={sight:"M4 8h3l2-3h6l2 3h3v11H4z M12 16.5a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7",food:"M7 3v18 M4.5 3v5a2.5 2.5 0 0 0 5 0V3 M17 21V3c-2.5 1.5-3 6-3 9h3",stay:"M3 19V6 M3 15h18v4 M21 15v-2.5a3 3 0 0 0-3-3h-7V15 M7 12.5a1.5 1.5 0 1 0 0-.01",move:"M4 7h16v3.5a1.8 1.8 0 0 0 0 3.6V18H4v-3.9a1.8 1.8 0 0 0 0-3.6z M14 7v11",shop:"M5 8h14l-1 13H6z M9 8V6a3 3 0 0 1 6 0v2",act:"M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z",etc:"M5 12h.01 M12 12h.01 M19 12h.01",
walk:"M13 4.5a1.5 1.5 0 1 0 0-.01 M10 21l2-6 3 3v3 M12 15l-1-5 4 2 2 3 M11 10l-3 2v3",train:"M6 3h12v12a3 3 0 0 1-3 3H9a3 3 0 0 1-3-3z M6 10h12 M9 14h.01 M15 14h.01 M8 21l2-3 M16 21l-2-3",bus:"M5 4h14v13H5z M5 11h14 M8 17v3 M16 17v3 M8 14h.01 M16 14h.01",car:"M4 16v-4l2-5h12l2 5v4z M4 16v3 M20 16v3 M7.5 13h.01 M16.5 13h.01",plane:"M2 13l20-8-6 16-4-6z M12 15l4-6",boat:"M3 16l2 5h14l2-5z M12 3v13 M12 4l6 9h-6",bike:"M6 18a3 3 0 1 0 0-.01 M18 18a3 3 0 1 0 0-.01 M6 18l4-8h6l2 8 M10 10L9 7H7 M12 18l3-8",
plan:"M9 6h11 M9 12h11 M9 18h11 M4.5 6h.01 M4.5 12h.01 M4.5 18h.01",map:"M9 4L3 6v14l6-2 6 2 6-2V4l-6 2z M9 4v14 M15 6v14",near:"M12 2v3 M12 19v3 M2 12h3 M19 12h3 M12 17a5 5 0 1 0 0-10 5 5 0 0 0 0 10 M12 13a1 1 0 1 0 0-2",wish:"M12 20s-8-5-8-11a4.5 4.5 0 0 1 8-2.6A4.5 4.5 0 0 1 20 9c0 6-8 11-8 11z",money:"M3 6h18v12H3z M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6",pack:"M4 8h16v12H4z M9 8V5h6v3 M9 12v4 M15 12v4",info:"M6 3h9l4 4v14H6z M14 3v5h5 M9 13h7 M9 17h5",book:"M4 19.5V5a2 2 0 0 1 2-2h14v14H6a2 2 0 0 0-2 2.5 2 2 0 0 0 2 2.5h14 M8 7h8",
pin:"M12 21s7-6 7-12a7 7 0 0 0-14 0c0 6 7 12 7 12z M12 11a2 2 0 1 0 0-.01",up:"M12 19V5 M6 11l6-6 6 6",down:"M12 5v14 M6 13l6 6 6-6",check:"M5 12l5 5 9-10",x:"M6 6l12 12 M18 6L6 18",plus:"M12 5v14 M5 12h14",magic:"M4 20L15 9 M14 4v3 M19 9h3 M17.5 5.5l2-2 M12.5 6.5L11 5 M17.5 12.5l1.5 1.5",copy:"M8 8h12v12H8z M4 16V4h12",edit:"M4 20h4L19 9l-4-4L4 16z",search:"M10.5 17a6.5 6.5 0 1 0 0-13 6.5 6.5 0 0 0 0 13 M15.5 15.5L21 21",save:"M12 3v12 M7 10l5 5 5-5 M4 20h16",nav:"M3 11l18-8-8 18-2-8z",
sun:"M12 7a5 5 0 1 0 0 10 5 5 0 0 0 0-10 M12 1.5v2 M12 20.5v2 M4.6 4.6l1.4 1.4 M18 18l1.4 1.4 M1.5 12h2 M20.5 12h2 M4.6 19.4l1.4-1.4 M18 6l1.4-1.4",partly:"M8 2.5v1.5 M3.2 6.2l1 1 M1.5 11h1.5 M8 6.5a3.5 3.5 0 0 0-3.2 5 M9 20h8a3.5 3.5 0 0 0 0-7 5 5 0 0 0-9.6 1.4A2.8 2.8 0 0 0 9 20z",cloud:"M7 18h10a4 4 0 0 0 0-8 6 6 0 0 0-11.5 1.5A3.3 3.3 0 0 0 7 18z",rain:"M7 15h10a4 4 0 0 0 0-8 6 6 0 0 0-11.5 1.5A3.3 3.3 0 0 0 7 15z M8 21l1-3 M12 21l1-3 M16 21l1-3",snow:"M7 15h10a4 4 0 0 0 0-8 6 6 0 0 0-11.5 1.5A3.3 3.3 0 0 0 7 15z M8 19.5h.01 M12 21h.01 M16 19.5h.01",storm:"M7 15h10a4 4 0 0 0 0-8 6 6 0 0 0-11.5 1.5A3.3 3.3 0 0 0 7 15z M13 15l-2 3h3l-2 3",fog:"M4 9h16 M4 13h16 M6 17h12"};
const ico=(n,c="")=>`<svg class="i ${c}" viewBox="0 0 24 24" aria-hidden="true"><path d="${P[n]||P.etc}"/></svg>`;
const CATS={sight:["景點","#2348d8"],food:["美食","#d9462a"],stay:["住宿","#7a3fd0"],move:["交通","#4b5873"],shop:["購物","#b0620c"],act:["活動","#0e7c66"]};
const ECATS={...CATS,etc:["其他","#68738f"]};
const MOVES={walk:["步行",4.5,0],train:["電車/捷運",32,8],bus:["公車",18,6],car:["開車/計程車",28,3],bike:["單車",13,0],boat:["船",22,15],plane:["飛機",550,90]};
const HUES={"--c1":"#2348d8","--c2":"#e0502e","--c3":"#0e7c66","--c4":"#7a3fd0","--c5":"#b5650a"};
const HNAME={"--c1":"群青","--c2":"夕陽","--c3":"海綠","--c4":"紫藤","--c5":"琥珀"};
const DAYC=["#2348d8","#e0502e","#0e7c66","#7a3fd0","#b5650a","#0a7ea4","#c0306f","#4b5873"];
const PACK={證件:["護照","簽證/入境資料","身分證","駕照/國際駕照","信用卡","外幣現金"],電子:["手機充電器","行動電源","轉接頭","耳機","網卡/漫遊設定"],衣物:["換洗衣物","睡衣","外套","好走的鞋","帽子"],盥洗:["牙刷牙膏","保養品","防曬","毛巾"],藥品:["個人常備藥","腸胃藥","OK 繃","暈車藥"],其他:["雨傘","購物袋","筆","水壺"]};
const BTYPES={flight:["航班","plane"],stay:["住宿","stay"],train:["車票","train"],ticket:["門票/活動","act"],other:["其他","info"]};
const TABS=[["plan","行程"],["map","地圖"],["near","附近探索"],["wish","口袋清單"],["money","記帳分帳"],["pack","行李"],["info","票券資料"],["book","旅遊小書"]];
const NEAR={food:["餐廳",'nwr["amenity"~"^(restaurant|fast_food|food_court)$"]',"food"],cafe:["咖啡甜點",'nwr["amenity"~"^(cafe|ice_cream)$"];nwr["shop"~"^(bakery|confectionery|pastry)$"]',"food"],sight:["景點",'nwr["tourism"~"^(attraction|museum|viewpoint|gallery|zoo|theme_park|aquarium)$"];nwr["historic"~"^(castle|monument|memorial|temple|shrine|ruins)$"]',"sight"],shop:["逛街",'nwr["shop"~"^(mall|department_store|gift|books|clothes|variety_store)$"]',"shop"],conv:["便利商店",'nwr["shop"~"^(convenience|supermarket)$"]',"shop"],station:["車站",'nwr["railway"~"^(station|halt)$"];nwr["amenity"="bus_station"]',"move"],util:["藥局/ATM/廁所",'nwr["amenity"~"^(pharmacy|atm|toilets|bank|bureau_de_change)$"]',"act"]};
const WMO=c=>c===0?["晴","sun"]:c<=2?["晴時多雲","partly"]:c===3?["陰","cloud"]:c<=48?["霧","fog"]:c<=57?["毛毛雨","rain"]:c<=67?["雨","rain"]:c<=77?["雪","snow"]:c<=82?["陣雨","rain"]:c<=86?["陣雪","snow"]:["雷雨","storm"];
const KEY="tripbook.v1",WXKEY="tripbook.wx";

let trips={},cur=null,day=0,tab="plan",toastT=null,draft=null,maps=[],myPos=null,installEvt=null;
let near={cat:"food",center:null,src:"",res:null,busy:false,q:""};
const $=s=>document.querySelector(s),app=$("#app"),sheet=$("#sheet"),panel=$("#panel"),sync=$("#sync"),toastEl=$("#toast");
const esc=v=>String(v??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const uid=()=>Math.random().toString(36).slice(2,10);
const num=v=>{const n=Number(v);return isFinite(n)?n:0};
const clone=o=>JSON.parse(JSON.stringify(o));
const toMin=t=>{const m=/^(\d{1,2}):(\d{2})$/.exec(t||"");return m?(+m[1])*60+(+m[2]):null};
const fmt=m=>m==null?"":String(Math.floor(m/60)%24).padStart(2,"0")+":"+String(m%60).padStart(2,"0");
const dur=m=>m>=60?Math.floor(m/60)+" 小時"+(m%60?" "+m%60+" 分":""):m+" 分";
const parseD=s=>{const m=/^(\d{4})-(\d{2})-(\d{2})$/.exec(s||"");return m?new Date(+m[1],m[2]-1,+m[3]):null};
const today=()=>{const d=new Date();d.setHours(0,0,0,0);return d};
const ymd=d=>d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0");
const wk="日一二三四五六";
const dayDate=(t,i)=>{const d=parseD(t.start);if(!d)return null;d.setDate(d.getDate()+i);return d};
const dayLabel=(t,i)=>{const d=dayDate(t,i);return d?(d.getMonth()+1)+"/"+d.getDate()+"（"+wk[d.getDay()]+"）":""};
const money=(n,c)=>(c?c+" ":"")+Math.round(n).toLocaleString();
const hue=t=>HUES[t.color]||HUES["--c1"];
const hasXY=s=>!!s&&s.lat!==null&&s.lng!==null&&s.lat!==""&&s.lng!==""&&isFinite(s.lat)&&isFinite(s.lng);
const km=(a,b)=>{const R=6371,r=Math.PI/180,dl=(b.lat-a.lat)*r,dn=(b.lng-a.lng)*r,x=Math.sin(dl/2)**2+Math.cos(a.lat*r)*Math.cos(b.lat*r)*Math.sin(dn/2)**2;return 2*R*Math.asin(Math.sqrt(x))};
const fmtKm=k=>k<1?Math.round(k*1000)+" m":k.toFixed(1)+" km";
const estMin=(mode,d)=>{const m=MOVES[mode]||MOVES.walk;return Math.max(1,Math.round(d*1.3/m[1]*60+m[2]))};
const modeOf=(s,d)=>s.move&&s.move.mode||(d!=null&&d>1.5?"train":"walk");
const gq=s=>hasXY(s)?s.lat+","+s.lng:encodeURIComponent((s.addr||s.name||"")+(s.addr?"":" "+((cur&&cur.place)||"")));
const mapUrl=s=>"https://www.google.com/maps/search/?api=1&query="+gq(s);
const navUrl=(a,b,mode)=>{const tm={walk:"walking",bike:"bicycling",car:"driving"}[mode]||"transit";return"https://www.google.com/maps/dir/?api=1"+(a?"&origin="+gq(a):"")+"&destination="+gq(b)+"&travelmode="+tm};
const online=()=>navigator.onLine!==false;
function parseLoc(txt){
  txt=(txt||"").trim();if(!txt)return null;let m,name="";
  try{const u=decodeURIComponent(txt);const pm=/\/place\/([^/@]+)/.exec(u);if(pm)name=pm[1].replace(/\+/g," ");txt=u}catch(e){}
  if(m=/!3d(-?\d+\.\d+)!4d(-?\d+\.\d+)/.exec(txt))return{lat:+m[1],lng:+m[2],name};
  if(m=/@(-?\d+\.\d+),(-?\d+\.\d+)/.exec(txt))return{lat:+m[1],lng:+m[2],name};
  if(m=/[?&](?:q|query|ll|destination)=(-?\d+\.\d+),\s*(-?\d+\.\d+)/.exec(txt))return{lat:+m[1],lng:+m[2],name};
  if(m=/^(-?\d{1,2}\.\d+)\s*,\s*(-?\d{1,3}\.\d+)$/.exec(txt))return{lat:+m[1],lng:+m[2],name};
  if(/goo\.gl|maps\.app/.test(txt))return{short:true};
  return null;
}
function norm(t){
  t.days=Array.isArray(t.days)&&t.days.length?t.days:[{stops:[]}];
  t.days.forEach(d=>{d.stops=Array.isArray(d.stops)?d.stops:[];d.stops.forEach(s=>{s.id=s.id||uid();s.move=s.move||{}})});
  ["wish","packing","expenses","bookings"].forEach(k=>{if(!Array.isArray(t[k]))t[k]=[]});
  t.wish.forEach(s=>{s.id=s.id||uid();s.move=s.move||{}});
  t.members=Array.isArray(t.members)&&t.members.length?t.members:["我"];
  t.currency=t.currency||"NT$";t.home=t.home||"NT$";t.rate=num(t.rate)||1;
  return t;
}
function status(t){
  const s=parseD(t.start);if(!s)return{k:"none",txt:"未定日期"};
  const n=Math.round((s-today())/864e5),len=t.days.length;
  if(n>0)return{k:"soon",n,txt:"還有 "+n+" 天出發"};
  if(-n<len)return{k:"live",d:-n,txt:"旅行中 · Day "+(-n+1)};
  return{k:"past",txt:"已結束"};
}
function tripLoc(t,di){
  const d=di!=null&&t.days[di];if(d){const s=d.stops.find(hasXY);if(s)return s}
  if(hasXY(t))return t;for(const x of t.days){const s=x.stops.find(hasXY);if(s)return s}
  return null;
}
function land(t,cls="land"){
  let h=0;for(const c of t.id||"x")h=(h*31+c.charCodeAt(0))%9973;
  const sx=250+h%110,a=60+h%40,b=80+h%30;
  return`<svg class="${cls}" viewBox="0 0 400 160" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
  <circle cx="${sx}" cy="${48+h%20}" r="${22+h%10}" style="fill:var(--sun)" opacity=".95"/>
  <path d="M0 ${b+20} C60 ${a+10} 120 ${a+30} 170 ${b+12} S270 ${a} 330 ${b} S385 ${b+10} 400 ${b-4} V160 H0Z" style="fill:color-mix(in srgb,var(--tc) 45%,#ffffff)"/>
  <path d="M0 ${b+40} C80 ${b+14} 140 ${b+30} 210 ${b+24} S330 ${b+8} 400 ${b+30} V160 H0Z" style="fill:color-mix(in srgb,var(--tc) 80%,#000000)"/>
  <path d="M30 ${a-6} Q190 ${a-60} 340 ${a-34}" fill="none" stroke="#fff" stroke-width="2" stroke-dasharray="3 7" stroke-linecap="round" opacity=".8"/>
  <g transform="translate(340 ${a-34}) rotate(-12) scale(.9)"><path d="M-12 1l24-9-7 19-5-7z" fill="#fff"/></g></svg>`;
}

/* ---------- storage (this device) ---------- */
function load(){try{const o=JSON.parse(localStorage.getItem(KEY)||"null");if(o&&typeof o==="object"){trips={};Object.values(o).forEach(t=>{if(t&&t.id)trips[t.id]=norm(t)});return true}}catch(e){}return false}
function persist(){try{localStorage.setItem(KEY,JSON.stringify(trips));return true}catch(e){toast("儲存失敗：手機空間不足或瀏覽器禁止儲存");return false}}
function save(t){t.updated=Date.now();trips[t.id]=t;persist();render()}
function remove(id){delete trips[id];persist();render()}
function mut(fn,undoMsg){const t=cur,before=clone(t);fn(t);save(t);if(undoMsg)toast(undoMsg,()=>save(norm(before)))}
function toast(msg,undo){clearTimeout(toastT);toastEl.innerHTML=`<span>${esc(msg)}</span>${undo?'<button type="button">復原</button>':""}`;toastEl.hidden=false;if(undo)toastEl.querySelector("button").onclick=()=>{undo();toastEl.hidden=true};toastT=setTimeout(()=>toastEl.hidden=true,5000)}
function netState(){sync.className="sync"+(online()?"":" off");sync.innerHTML=`<i></i>${online()?"資料存在這支手機":"離線中，照常可用"}`}

/* ---------- network helpers ---------- */
async function getJSON(url,opt={},ms=15000){
  if(!online())throw new Error("offline");
  const c=new AbortController(),tm=setTimeout(()=>c.abort(),ms);
  try{const r=await fetch(url,{...opt,signal:c.signal});if(!r.ok)throw new Error("HTTP "+r.status);return await r.json()}finally{clearTimeout(tm)}
}
async function searchPlace(q,near){
  const u="https://photon.komoot.io/api/?limit=10&q="+encodeURIComponent(q)+(near?"&lat="+near.lat.toFixed(4)+"&lon="+near.lng.toFixed(4):"");
  const j=await getJSON(u);
  return(j.features||[]).map(f=>{const p=f.properties||{},c=f.geometry&&f.geometry.coordinates||[];
    return{name:p.name||[p.street,p.housenumber].filter(Boolean).join(" ")||q,addr:[p.street&&(p.street+(p.housenumber?" "+p.housenumber:"")),p.district,p.city,p.state,p.country].filter(Boolean).join("，"),lat:+c[1],lng:+c[0],kind:p.osm_value||""}}).filter(hasXY);
}
async function nearby(cat,c,radius=900){
  const parts=NEAR[cat][1].split(";").map(p=>`${p}["name"](around:${radius},${c.lat.toFixed(5)},${c.lng.toFixed(5)});`).join("");
  const body="data="+encodeURIComponent(`[out:json][timeout:20];(${parts});out center 80;`);let j=null,err;
  for(const host of ["https://overpass-api.de/api/interpreter","https://overpass.kumi.systems/api/interpreter"]){
    try{j=await getJSON(host,{method:"POST",body,headers:{"Content-Type":"application/x-www-form-urlencoded"}},12000);if(j&&j.elements)break}catch(e){err=e;j=null;if(!online())break;await new Promise(r=>setTimeout(r,600))}}
  if(!j)return nearbyPhoton(cat,c,err);
  const seen=new Set();
  return(j.elements||[]).map(e=>{const g=e.tags||{},lat=e.lat??(e.center&&e.center.lat),lng=e.lon??(e.center&&e.center.lon);
    const nm=g["name:zh-Hant"]||g["name:zh-TW"]||g["name:zh"]||g.name;
    return{name:nm,orig:g.name!==nm?g.name:"",lat,lng,kind:g.cuisine||g.tourism||g.amenity||g.shop||g.historic||g.railway||"",hours:g.opening_hours||"",cat:NEAR[cat][2],d:km(c,{lat,lng})}})
    .filter(x=>hasXY(x)&&x.name&&!seen.has(x.name)&&seen.add(x.name)).sort((a,b)=>a.d-b.d).slice(0,40);
}
/* Overpass 忙線時的備用：Photon 依類別標籤找附近（結果較少） */
const PH={food:["restaurant",["amenity:restaurant","amenity:fast_food"]],cafe:["cafe",["amenity:cafe","shop:bakery","shop:confectionery"]],sight:["attraction",["tourism:attraction","tourism:museum","tourism:viewpoint","historic:temple","historic:castle"]],shop:["mall",["shop:mall","shop:department_store","shop:gift"]],conv:["convenience",["shop:convenience","shop:supermarket"]],station:["station",["railway:station","amenity:bus_station"]],util:["pharmacy",["amenity:pharmacy","amenity:atm","amenity:toilets"]]};
async function nearbyPhoton(cat,c,prevErr){
  if(!online())throw prevErr||new Error("offline");
  const [q,tags]=PH[cat],u="https://photon.komoot.io/api/?limit=40&zoom=16&location_bias_scale=0.1&q="+q+"&lat="+c.lat.toFixed(4)+"&lon="+c.lng.toFixed(4)+tags.map(t=>"&osm_tag="+encodeURIComponent(t)).join("");
  const j=await getJSON(u);const seen=new Set();
  const out=(j.features||[]).map(f=>{const p=f.properties||{},g=f.geometry&&f.geometry.coordinates||[],x={name:p.name,lat:+g[1],lng:+g[0],kind:p.osm_value||"",addr:[p.street,p.city].filter(Boolean).join("，"),hours:"",cat:NEAR[cat][2]};x.d=km(c,x);return x})
    .filter(x=>hasXY(x)&&x.name&&x.d<3&&!seen.has(x.name)&&seen.add(x.name)).sort((a,b)=>a.d-b.d).slice(0,30);
  out.backup=true;return out;
}
function locate(){
  return new Promise((ok,no)=>{if(!navigator.geolocation)return no(new Error("這個瀏覽器不支援定位"));
    navigator.geolocation.getCurrentPosition(p=>{myPos={lat:p.coords.latitude,lng:p.coords.longitude,acc:p.coords.accuracy,t:Date.now()};ok(myPos)},
      e=>no(new Error(e.code===1?"沒有定位權限，請到手機設定允許這個網站使用位置":"暫時抓不到位置，請到空曠處再試")),{enableHighAccuracy:true,timeout:15000,maximumAge:60000})});
}
/* weather: cached per place so it still shows offline */
let wxStore={};try{wxStore=JSON.parse(localStorage.getItem(WXKEY)||"{}")||{}}catch(e){}
const wxBusy={};
function wxFor(loc){
  if(!hasXY(loc))return null;const k=(+loc.lat).toFixed(2)+","+(+loc.lng).toFixed(2),c=wxStore[k];
  if((!c||Date.now()-c.t>3*36e5)&&online()&&!wxBusy[k]){wxBusy[k]=true;
    getJSON(`https://api.open-meteo.com/v1/forecast?latitude=${(+loc.lat).toFixed(3)}&longitude=${(+loc.lng).toFixed(3)}&daily=weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max&current=temperature_2m,weather_code&timezone=auto&forecast_days=16`)
    .then(j=>{wxStore[k]={t:Date.now(),j};try{localStorage.setItem(WXKEY,JSON.stringify(wxStore))}catch(e){}if(!sheet.hidden)return;const ae=document.activeElement;if(ae&&app.contains(ae)&&/^(INPUT|TEXTAREA|SELECT)$/.test(ae.tagName))return;render()}).catch(()=>{}).finally(()=>{wxBusy[k]=false})}
  return c||null;
}
function wxDay(loc,date){
  const c=wxFor(loc);if(!c||!date)return null;const dd=c.j.daily,i=dd.time.indexOf(ymd(date));if(i<0)return{none:true,c};
  return{code:dd.weather_code[i],hi:dd.temperature_2m_max[i],lo:dd.temperature_2m_min[i],rain:dd.precipitation_probability_max[i],c};
}
const ago=t=>{const m=Math.round((Date.now()-t)/6e4);return m<60?m+" 分鐘前":m<1440?Math.round(m/60)+" 小時前":Math.round(m/1440)+" 天前"};

/* ---------- schedule math ---------- */
function plan(t,d){
  let clock=toMin(d.startTime||"09:00");const st=d.stops,out=[];
  st.forEach((s,i)=>{
    const a=toMin(s.time)??clock,e=a==null?null:a+num(s.dur),nx=st[i+1];let mm=null,est=false,dist=null;
    if(nx){if(hasXY(s)&&hasXY(nx))dist=km(s,nx);if(s.move.min!==undefined&&s.move.min!==null&&s.move.min!=="")mm=num(s.move.min);else if(dist!=null){mm=estMin(modeOf(s,dist),dist);est=true}}
    out.push({s,a,e,mm,est,dist,mode:modeOf(s,dist)});clock=e==null?null:e+(mm||0);
  });return out;
}
const dayKm=d=>{let k=0;for(let i=0;i<d.stops.length-1;i++)if(hasXY(d.stops[i])&&hasXY(d.stops[i+1]))k+=km(d.stops[i],d.stops[i+1]);return k};
function optimize(stops){
  const fixedEnd=stops.length>2&&stops[stops.length-1].cat==="stay";
  const first=stops[0],end=fixedEnd?stops[stops.length-1]:null,mid=stops.slice(1,fixedEnd?-1:undefined);
  const geo=mid.filter(hasXY),no=mid.filter(s=>!hasXY(s));
  if(!hasXY(first)||geo.length<2)return null;
  const path=[first];let rest=[...geo];
  while(rest.length){const p=path[path.length-1];rest.sort((x,y)=>km(p,x)-km(p,y));path.push(rest.shift())}
  const endGeo=end&&hasXY(end);if(endGeo)path.push(end);
  const len=p=>{let k=0;for(let i=0;i<p.length-1;i++)k+=km(p[i],p[i+1]);return k};
  let better=true,guard=0;
  while(better&&guard++<200){better=false;const lim=endGeo?path.length-1:path.length;
    for(let i=1;i<lim-1;i++)for(let j=i+1;j<lim;j++){const np=[...path.slice(0,i),...path.slice(i,j+1).reverse(),...path.slice(j+1)];if(len(np)<len(path)-1e-6){path.splice(0,path.length,...np);better=true}}}
  return endGeo?[...path.slice(0,-1),...no,end]:[...path,...no,...(end?[end]:[])];
}
function settle(t){
  const bal={};t.members.forEach(m=>bal[m]=0);
  t.expenses.forEach(x=>{const v=num(x.amt)*(x.cur==="home"?1:t.rate),who=(x.split||[]).filter(m=>m in bal);if(!who.length||!(x.payer in bal))return;bal[x.payer]+=v;who.forEach(m=>bal[m]-=v/who.length)});
  const cr=Object.entries(bal).filter(e=>e[1]>.5).sort((a,b)=>b[1]-a[1]),de=Object.entries(bal).filter(e=>e[1]<-.5).map(e=>[e[0],-e[1]]).sort((a,b)=>b[1]-a[1]),tr=[];
  let i=0,j=0;while(i<cr.length&&j<de.length){const v=Math.min(cr[i][1],de[j][1]);tr.push([de[j][0],cr[i][0],v]);cr[i][1]-=v;de[j][1]-=v;if(cr[i][1]<.5)i++;if(de[j][1]<.5)j++}
  return{bal,tr};
}

/* ---------- real maps (Leaflet + OpenStreetMap) ---------- */
function unmountMaps(){maps.forEach(m=>{try{m.remove()}catch(e){}});maps=[]}
const pinIcon=(n,c,cls="")=>L.divIcon({className:"",html:`<div class="mk ${cls}" style="background:${c}">${esc(n)}</div>`,iconSize:cls?[22,22]:[28,28],iconAnchor:cls?[11,11]:[14,14]});
function mountMaps(){
  document.querySelectorAll("div[data-map]").forEach(el=>{
    if(!window.L){el.innerHTML=`<div class="empty" style="height:100%;display:grid;place-items:center">地圖元件還沒載入。連上網路開一次這個 App，之後離線也能用。</div>`;return}
    const m=L.map(el,{zoomControl:true,attributionControl:true});maps.push(m);
    L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png",{maxZoom:19,crossOrigin:"anonymous",attribution:'&copy; <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap</a>'}).addTo(m);
    const kind=el.dataset.map,b=[];
    const addStops=(stops,color,dash)=>{const pts=[];stops.forEach((s,k)=>{if(!hasXY(s))return;const ll=[+s.lat,+s.lng];pts.push(ll);b.push(ll);
      L.marker(ll,{icon:pinIcon(k+1,color||(CATS[s.cat]||CATS.sight)[1])}).bindPopup(`<b>${esc(s.name)}</b><br><a href="${esc(mapUrl(s))}" target="_blank" rel="noopener">在 Google 地圖開啟</a>`).addTo(m)});
      if(pts.length>1)L.polyline(pts,{color:color||"#2348d8",weight:4,opacity:.8,dashArray:dash?"8 8":null}).addTo(m)};
    if(kind==="day")addStops(cur.days[day].stops,null,true);
    else if(kind==="all")cur.days.forEach((d,i)=>addStops(d.stops,DAYC[i%DAYC.length],false));
    else if(kind==="near"){if(near.center){const c=[near.center.lat,near.center.lng];b.push(c);L.circle(c,{radius:900,color:"#2348d8",weight:1,fillOpacity:.04}).addTo(m)}
      (near.res||[]).forEach((r,k)=>{const ll=[r.lat,r.lng];b.push(ll);L.marker(ll,{icon:pinIcon(k+1,(CATS[r.cat]||CATS.sight)[1],"poi")}).bindPopup(`<b>${esc(r.name)}</b><br>${esc(fmtKm(r.d))}`).addTo(m)})}
    if(myPos&&(kind==="near"||Date.now()-myPos.t<36e5)){L.marker([myPos.lat,myPos.lng],{icon:L.divIcon({className:"",html:'<div class="me"></div>',iconSize:[18,18],iconAnchor:[9,9]}),zIndexOffset:1000}).bindPopup("你在這裡").addTo(m);if(kind==="near")b.push([myPos.lat,myPos.lng])}
    if(b.length>1)m.fitBounds(b,{padding:[30,30],maxZoom:16});else if(b.length)m.setView(b[0],15);
    else{const l=tripLoc(cur);m.setView(l?[+l.lat,+l.lng]:[25.04,121.56],l?12:10)}
    setTimeout(()=>m.invalidateSize(),60);
  });
}

/* ---------- views ---------- */
function render(){
  unmountMaps();
  const h=location.hash.slice(1);cur=h.startsWith("t-")&&trips[h.slice(2)]?trips[h.slice(2)]:null;
  if(cur){renderTrip(cur);mountMaps();return}
  const list=Object.values(trips).sort((a,b)=>(a.start||"9").localeCompare(b.start||"9"));
  const up=list.map(t=>[t,status(t)]).filter(x=>x[1].k==="live"||x[1].k==="soon").sort((a,b)=>(a[1].k==="live"?-1:a[1].n)-(b[1].k==="live"?-1:b[1].n))[0];
  let lastBk="";try{lastBk=localStorage.getItem("tripbook.backup")||""}catch(e){}
  app.innerHTML=`<div class="row between"><div><h1>我的旅程</h1><p class="sub">每一趟旅行一張登機證。點進去排路線、看天氣、記帳、打包行李。</p></div>
  <div class="row"><button class="btn" data-a="backup">${ico("save")}備份</button><button class="btn" data-a="import">${ico("copy")}匯入</button><button class="btn pri" data-a="newtrip">${ico("plus")}新增旅程</button></div></div>
  ${up?`<button class="cover home-hero" style="--tc:${hue(up[0])}" data-a="open" data-id="${esc(up[0].id)}">${land(up[0])}<div class="tx"><span class="chip ${up[1].k==="live"?"live":""}" style="justify-self:start">${up[1].k==="live"?"旅行中":"下一趟旅程"}</span>
  <div class="big">${up[1].k==="live"?"Day "+(up[1].d+1):up[1].n+'<span style="font-size:.4em"> 天後</span>'}</div><div style="font-size:clamp(22px,3vw,30px);font-weight:900;line-height:1.2">${esc(up[0].title)}</div><div>${esc(up[0].place||"")} · ${esc(up[0].start||"")} 出發 · ${up[0].days.length} 天</div></div></button>`:""}
  ${list.length?`<div class="passes">${list.map(t=>{const st=status(t),n=t.days.reduce((a,d)=>a+d.stops.length,0);return`<button class="pass" style="--tc:${hue(t)}" data-a="open" data-id="${esc(t.id)}"><div class="cover">${land(t)}</div><div class="body"><div class="m"><div class="note">${esc(t.place||"未填目的地")}${t.example?" · 範例":""}</div><div class="dest">${esc(t.title||"未命名旅程")}</div><div class="row" style="gap:6px;margin-top:6px"><span class="chip ${st.k==="live"?"live":""}">${esc(st.txt)}</span><span class="chip">${n} 個地點</span></div></div><div class="s"><b>${t.days.length}</b><span class="note">天</span></div></div></button>`}).join("")}</div>`
  :`<div class="empty" style="margin-top:20px"><p style="font-size:18px;color:var(--ink);margin:0 0 6px">還沒有旅程</p><p style="margin:0">按「新增旅程」建立第一趟，或匯入備份檔。</p></div>`}
  <p class="note" style="margin-top:24px">資料只存在這支手機的瀏覽器裡。${lastBk?"上次備份："+esc(lastBk)+"。":"建議出發前按「備份」存一份檔案。"}換手機或清除瀏覽器資料前，記得先備份。</p>`;
}
function renderTrip(t){
  if(day>=t.days.length)day=Math.max(0,t.days.length-1);
  const st=status(t),nStops=t.days.reduce((a,d)=>a+d.stops.length,0),budget=t.days.reduce((a,d)=>a+d.stops.reduce((b,s)=>b+num(s.cost),0),0);
  const endD=dayDate(t,t.days.length-1),loc=tripLoc(t);
  let strip="";if(loc&&t.start){const ws=t.days.map((d,i)=>{const w=wxDay(tripLoc(t,i)||loc,dayDate(t,i));return w&&!w.none?`<span>D${i+1} ${WMO(w.code)[0]} ${Math.round(w.lo)}–${Math.round(w.hi)}°</span>`:""}).join("");if(ws)strip=`<div class="wx-strip">${ws}</div>`}
  const head=`<div class="cover thero" style="--tc:${hue(t)}">${land(t)}<div class="tx"><div class="row between"><button class="btn sm" data-a="back">← 所有旅程</button><button class="btn sm" data-a="tripedit">${ico("edit")}編輯</button></div>
  <div style="margin-top:20px"><span class="chip ${st.k==="live"?"live":""}">${esc(st.txt)}</span></div><h1>${esc(t.title||"未命名旅程")}</h1>
  <div>${esc(t.place||"")}${t.start?" · "+esc(t.start)+(endD?" – "+ymd(endD):""):""}${t.example?" · 範例行程，可直接修改或刪除":""}</div>
  <div class="stats"><div><b>${t.days.length}</b><span>天</span></div><div><b>${nStops}</b><span>個地點</span></div><div><b>${esc(money(budget,""))}</b><span>預算（${esc(t.currency)}）</span></div><div><b>${t.members.length}</b><span>位旅伴</span></div></div>${strip}</div></div>
  <nav class="tabs" role="tablist">${TABS.map(([k,v])=>`<button class="tab" role="tab" aria-selected="${tab===k}" data-a="tab" data-k="${k}">${ico(k)}${v}</button>`).join("")}</nav>`;
  const body={plan:vPlan,map:vMap,near:vNear,wish:vWish,money:vMoney,pack:vPack,info:vInfo,book:vBook}[tab]||vPlan;
  app.innerHTML=head+body(t);
}
function dayStrip(t){const st=status(t);return`<div class="days" role="group" aria-label="選擇日期">${t.days.map((x,i)=>`<button class="day" aria-pressed="${i===day}" data-a="day" data-i="${i}">${st.k==="live"&&st.d===i?"<i>今天</i>":""}<b>Day ${i+1}</b><span>${esc(dayLabel(t,i)||x.title||"")}</span></button>`).join("")}<button class="day" data-a="addday"><b>＋</b><span>加一天</span></button></div>`}
function wxBox(t){
  const loc=tripLoc(t,day),date=dayDate(t,day);
  if(!loc)return`<div class="box"><h3>天氣</h3><p class="note" style="margin:0">在「編輯」幫旅程找到目的地位置，或替地點加上座標，就會顯示天氣。</p></div>`;
  const w=wxDay(loc,date),st=status(t),c=w&&w.c;
  let main;
  if(!c)main=`<p class="note" style="margin:0">${online()?"正在取得天氣…":"離線中，連上網路後會更新天氣"}</p>`;
  else if(!date)main=`<p class="note" style="margin:0">設定出發日後，會顯示每天的預報。</p>`;
  else if(w.none)main=`<p class="note" style="margin:0">預報只到 16 天內，出發前兩週左右會出現這天的天氣。</p>`;
  else{const x=WMO(w.code);main=`<div class="wx"><div class="ic">${ico(x[1])}</div><div><b>${Math.round(w.lo)}–${Math.round(w.hi)}°</b><div class="note">${x[0]} · 降雨機率 ${w.rain??"—"}%</div></div></div>`}
  const now=st.k==="live"&&st.d===day&&c&&c.j.current?`<div class="note">現在 ${Math.round(c.j.current.temperature_2m)}° ${WMO(c.j.current.weather_code)[0]}</div>`:"";
  return`<div class="box"><div class="row between"><h3>Day ${day+1} 天氣</h3>${c?`<span class="note">更新於 ${ago(c.t)}</span>`:""}</div>${main}${now}</div>`;
}
function vPlan(t){
  const d=t.days[day],rows=plan(t,d),st=status(t),live=st.k==="live"&&st.d===day,nextI=live?d.stops.findIndex(s=>!s.done):-1;
  const dk=dayKm(d),cost=d.stops.reduce((a,s)=>a+num(s.cost),0),endT=rows.length?rows[rows.length-1].e:null;
  const li=rows.map((r,i)=>{const s=r.s,c=CATS[s.cat]||CATS.sight,nx=d.stops[i+1],mv=MOVES[r.mode]||MOVES.walk;
    return`<li class="stop${i===rows.length-1?" last":""}${s.done?" done":""}${i===nextI?" next":""}" style="--cc:${c[1]}"><div class="t">${fmt(r.a)}<small>${r.e!=null&&num(s.dur)?"至 "+fmt(r.e):""}</small></div>
    <div class="rail"><button class="pin" data-a="done" data-i="${i}" aria-label="${s.done?"取消已去":"標記已去"}">${ico(s.done?"check":s.cat||"sight")}</button></div>
    <div class="card"><div class="row between" style="gap:6px;flex-wrap:nowrap;align-items:start"><button class="nm" data-a="edit" data-i="${i}">${esc(s.name||"未命名地點")}</button>${i===nextI?'<span class="chip live">下一站</span>':""}</div>
    <div class="meta"><span class="chip" style="background:${c[1]};color:#fff">${c[0]}</span>${num(s.dur)?`<span class="chip">停留 ${dur(num(s.dur))}</span>`:""}${num(s.cost)?`<span class="chip num">${esc(money(num(s.cost),t.currency))}</span>`:""}${s.time?`<span class="chip">指定 ${esc(s.time)}</span>`:""}${!hasXY(s)?'<span class="chip">沒有座標</span>':""}</div>
    ${s.note?`<div class="memo">${esc(s.note)}</div>`:""}${s.addr?`<div class="note">${esc(s.addr)}</div>`:""}
    <div class="acts">${i===nextI?`<a class="btn sm pri" href="${esc(navUrl(null,s,"transit"))}" target="_blank" rel="noopener">${ico("nav")}從這裡導航過去</a>`:""}<a class="btn sm" href="${esc(mapUrl(s))}" target="_blank" rel="noopener">${ico("pin")}地圖</a><button class="btn sm" data-a="up" data-i="${i}" aria-label="上移">${ico("up")}</button><button class="btn sm" data-a="down" data-i="${i}" aria-label="下移">${ico("down")}</button></div></div>
    ${nx?`<div style="grid-column:1/3"></div><div class="seg"><button data-a="seg" data-i="${i}">${ico(r.mode)}${mv[0]}${s.move.mode?"":"（預設）"}${r.mm!=null?" · "+dur(r.mm)+(r.est?"（估）":""):" · 設定交通"}${r.dist!=null?" · "+fmtKm(r.dist):""}</button><a href="${esc(navUrl(s,nx,r.mode))}" target="_blank" rel="noopener">導航</a>${s.move.note?`<span>${esc(s.move.note)}</span>`:""}</div>`:""}</li>`}).join("");
  return dayStrip(t)+`<div class="grid"><section><div class="dayhead"><div><h2>Day ${day+1}${d.title?"・"+esc(d.title):""}</h2><div class="note">${esc(dayLabel(t,day))} · ${esc(d.startTime||"09:00")} 出發${endT!=null&&rows.length?" · 約 "+fmt(endT)+" 結束":""} · ${d.stops.length} 站${dk?" · "+fmtKm(dk):""}</div></div>
  <div class="row"><button class="btn" data-a="opt">${ico("magic")}最順路線</button><button class="btn" data-a="dayedit">本日設定</button><button class="btn pri" data-a="add">${ico("plus")}新增地點</button></div></div>
  ${d.stops.length?`<ol class="route">${li}</ol>`:`<div class="empty" style="margin-top:12px">這天還沒有安排。按「新增地點」搜尋，或到「附近探索」、「口袋清單」挑幾個加進來。</div>`}</section>
  <aside class="side">${wxBox(t)}<div class="box"><div class="row between"><h3>Day ${day+1} 路線</h3><div class="row" style="gap:6px"><button class="btn sm" data-a="locate">${ico("near")}我在哪</button><button class="btn sm ghost" data-a="tab" data-k="map">看整趟</button></div></div><div class="fig" data-map="day"></div></div>
  <div class="box"><h3>今日花費（預計）</h3><div class="total">${esc(money(cost,t.currency))}</div>${t.currency!==t.home&&t.rate!==1?`<div class="note">約 ${esc(money(cost*t.rate,t.home))}</div>`:""}</div>
  ${t.wish.length?`<div class="box"><h3>口袋清單還有 ${t.wish.length} 個地點</h3><button class="btn" data-a="tab" data-k="wish">${ico("wish")}去挑幾個加進來</button></div>`:""}</aside></div>`;
}
function vMap(t){
  const miss=t.days.flatMap((d,i)=>d.stops.filter(s=>!hasXY(s)).map(s=>"Day "+(i+1)+" "+s.name));
  return`<div class="box"><div class="row between"><h2>整趟路線</h2><div class="row"><div class="legend">${t.days.map((d,i)=>`<span style="--cc:${DAYC[i%DAYC.length]}"><i></i>Day ${i+1}</span>`).join("")}</div><button class="btn sm" data-a="locate">${ico("near")}我在哪</button></div></div>
  <div class="fig tall" data-map="all"></div>
  <p class="note" style="margin:0">看過的地圖區域會存在手機裡，離線時也看得到；沒看過的區域離線時會是灰色。出發前可以先把每天的範圍放大看一遍。</p>
  <div class="cols">${t.days.map((d,i)=>`<div><h3 style="color:${DAYC[i%DAYC.length]}">Day ${i+1}${d.title?" "+esc(d.title):""} <span class="note">${fmtKm(dayKm(d))}</span></h3><div class="note">${d.stops.map((s,k)=>(k+1)+". "+esc(s.name)).join("　")||"尚未安排"}</div></div>`).join("")}</div>
  ${miss.length?`<p class="note" style="margin:0">這些地點還沒有座標，不會畫在圖上：${esc(miss.join("、"))}。編輯地點時用搜尋找到它即可。</p>`:""}</div>`;
}
function vNear(t){
  const tgt=status(t).k==="live"?status(t).d:day;
  return`<div class="grid"><section><div style="margin-bottom:12px"><h2>附近探索</h2><p class="sub">找周邊的餐廳、景點、便利商店，直接加進行程。資料來自 OpenStreetMap，需要網路。</p></div>
  <div class="row" style="margin-bottom:12px"><button class="btn pri" data-a="nearme">${ico("near")}用我現在的位置</button><button class="btn" data-a="neartrip">${ico("pin")}用 Day ${day+1} 的位置</button></div>
  <div class="chips" role="group" aria-label="類別">${Object.entries(NEAR).map(([k,v])=>`<button aria-pressed="${near.cat===k}" data-a="nearcat" data-k="${k}">${v[0]}</button>`).join("")}</div>
  <form id="nearform" class="row" style="margin:12px 0;flex-wrap:nowrap"><input type="search" id="nearq" placeholder="或直接搜尋名稱，例如：一蘭拉麵" value="${esc(near.q)}"><button class="btn">${ico("search")}搜尋</button></form>
  ${near.busy?`<p class="note">搜尋中…</p>`:near.res?(near.res.length?`<p class="note">${esc(near.src)}，共 ${near.res.length} 個，加入的地點會放到 Day ${tgt+1}</p><div class="list">${near.res.map((r,i)=>{const c=CATS[r.cat]||CATS.sight;return`<div class="item" style="--cc:${c[1]}"><div class="ico" style="font:700 13px var(--num)">${i+1}</div><div><div class="nm">${esc(r.name)}</div><div class="note">${r.d!=null?esc(fmtKm(r.d))+" · ":""}${esc(r.orig||r.kind||r.addr||"")}${r.hours?" · "+esc(r.hours):""}</div></div>
  <div class="row" style="gap:6px;justify-content:flex-end"><button class="btn sm pri" data-a="nearadd" data-i="${i}" data-d="${tgt}">加到 Day ${tgt+1}</button><button class="btn sm" data-a="nearwish" data-i="${i}" aria-label="放進口袋清單">${ico("wish")}</button></div></div>`}).join("")}</div>`:`<div class="empty">附近找不到這類地點，換個類別或擴大範圍試試。</div>`):`<div class="empty">先選「用我現在的位置」或「用 Day ${day+1} 的位置」，再選類別。</div>`}</section>
  <aside class="side"><div class="box"><h3>地圖</h3><div class="fig" data-map="near"></div></div></aside></div>`;
}
function bestDay(t,s){
  if(!hasXY(s)){let b=0;t.days.forEach((d,i)=>{if(d.stops.length<t.days[b].stops.length)b=i});return b}
  let b=-1,bd=1e9;t.days.forEach((d,i)=>d.stops.forEach(x=>{if(hasXY(x)){const k=km(s,x);if(k<bd){bd=k;b=i}}}));
  return b<0?0:b;
}
function vWish(t){
  return`<div class="row between" style="margin-bottom:12px"><div><h2>口袋清單</h2><p class="sub">還沒決定哪天去的地點先放這裡。有座標的會建議最順路的那一天。</p></div><button class="btn pri" data-a="wishadd">${ico("plus")}加入地點</button></div>
  ${t.wish.length?`<div class="list">${t.wish.map((s,i)=>{const c=CATS[s.cat]||CATS.sight,b=bestDay(t,s);return`<div class="item" style="--cc:${c[1]}"><div class="ico">${ico(s.cat||"sight")}</div><div><div class="nm">${esc(s.name)}</div><div class="note">${c[0]}${s.note?" · "+esc(s.note):""}${hasXY(s)?"":" · 沒有座標"}</div></div>
  <div class="row" style="gap:6px;justify-content:flex-end"><button class="btn sm pri" data-a="wishto" data-i="${i}" data-d="${b}">加到 Day ${b+1}${hasXY(s)?"（最順）":""}</button><button class="btn sm" data-a="wishedit" data-i="${i}" aria-label="編輯">${ico("edit")}</button></div></div>`}).join("")}</div>`
  :`<div class="empty">口袋清單是空的。看到想去的店、景點，先丟進來再排。</div>`}`;
}
function vMoney(t){
  const {bal,tr}=settle(t),tot=t.expenses.reduce((a,x)=>a+num(x.amt)*(x.cur==="home"?1:t.rate),0),pl=t.days.reduce((a,d)=>a+d.stops.reduce((b,s)=>b+num(s.cost),0),0)*t.rate;
  const by={};t.expenses.forEach(x=>{by[x.cat||"etc"]=(by[x.cat||"etc"]||0)+num(x.amt)*(x.cur==="home"?1:t.rate)});const mx=Math.max(1,...Object.values(by));
  const ex=t.expenses.map((x,i)=>[x,i]).sort((a,b)=>(b[0].date||"").localeCompare(a[0].date||""));
  return`<div class="grid"><section><div class="row between" style="margin-bottom:12px"><h2>支出紀錄</h2><button class="btn pri" data-a="expadd">${ico("plus")}記一筆</button></div>
  ${ex.length?`<div class="list">${ex.map(([x,i])=>{const c=ECATS[x.cat]||ECATS.etc;return`<button class="item" style="--cc:${c[1]}" data-a="expedit" data-i="${i}"><div class="ico">${ico(x.cat||"etc")}</div><div><div class="nm">${esc(x.title||c[0])}</div><div class="note">${esc(x.date||"")} · ${esc(x.payer)} 付 · ${(x.split||[]).length===t.members.length?"全員分":"分給 "+esc((x.split||[]).join("、"))}</div></div><div style="text-align:right"><b class="num">${esc(money(num(x.amt),x.cur==="home"?t.home:t.currency))}</b>${x.cur!=="home"&&t.rate!==1?`<div class="note num">≈ ${esc(money(num(x.amt)*t.rate,t.home))}</div>`:""}</div></button>`}).join("")}</div>`:`<div class="empty">還沒有支出。旅途中隨手記，最後自動算好誰該給誰多少。</div>`}</section>
  <aside class="side"><div class="box"><h3>總支出</h3><div class="total">${esc(money(tot,t.home))}</div><div class="note">行程中預計花費 ${esc(money(pl,t.home))}${pl?" · 已用 "+Math.round(tot/pl*100)+"%":""}</div>
  ${Object.entries(by).map(([k,v])=>`<div class="bar" style="--cc:${(ECATS[k]||ECATS.etc)[1]}"><span>${(ECATS[k]||ECATS.etc)[0]}</span><i style="width:${(v/mx*100).toFixed(1)}%"></i><em>${esc(Math.round(v).toLocaleString())}</em></div>`).join("")}</div>
  <div class="box"><h3>結算（最少轉帳次數）</h3>${tr.length?tr.map(([a,b,v])=>`<div class="settle"><span>${esc(a)}</span><span class="note">要給</span><span>${esc(b)}</span><b style="margin-left:auto">${esc(money(v,t.home))}</b></div>`).join(""):`<p class="note" style="margin:0">${t.members.length>1?"目前大家都打平了。":"加入旅伴後就能分帳。"}</p>`}
  <div class="note">${t.members.map(m=>esc(m)+" "+(bal[m]>=0?"+":"")+Math.round(bal[m]).toLocaleString()).join("　")}</div></div>
  <div class="box"><h3>旅伴與匯率</h3><div class="note">旅伴：${esc(t.members.join("、"))}</div><div class="note">1 ${esc(t.currency)} = ${esc(t.rate)} ${esc(t.home)}</div><button class="btn" data-a="moneyset">設定</button></div></aside></div>`;
}
function vPack(t){
  const groups={};t.packing.forEach((p,i)=>{(groups[p.cat||"其他"]=groups[p.cat||"其他"]||[]).push([p,i])});
  const done=t.packing.filter(p=>p.done).length,n=t.packing.length;
  return`<div class="row between" style="margin-bottom:12px"><div><h2>行李清單 <span class="num note">${done}/${n}</span></h2><div class="prog" style="width:220px;max-width:100%;margin-top:6px"><i style="width:${n?done/n*100:0}%"></i></div></div>
  <div class="row"><button class="btn" data-a="packtpl">套用常用清單</button><button class="btn" data-a="packreset">全部取消勾選</button></div></div>
  <form class="row" id="pkform" style="margin-bottom:16px;flex-wrap:nowrap"><select id="pkcat" style="width:auto">${Object.keys(PACK).map(k=>`<option>${k}</option>`).join("")}</select><input type="text" id="pknew" placeholder="新增物品，例如：轉接頭"><button class="btn pri">加入</button></form>
  ${n?`<div class="cols">${Object.entries(groups).map(([g,its])=>`<div class="box"><div class="row between"><h3>${esc(g)}</h3><span class="note num">${its.filter(x=>x[0].done).length}/${its.length}</span></div><div>${its.map(([p,i])=>`<div class="chk${p.done?" done":""}"><input type="checkbox" id="pk${i}" data-a="pk" data-i="${i}" ${p.done?"checked":""}><label for="pk${i}">${esc(p.t)}</label><button class="x" data-a="pkdel" data-i="${i}" aria-label="刪除">${ico("x")}</button></div>`).join("")}</div></div>`).join("")}</div>`:`<div class="empty">清單是空的。按「套用常用清單」先放入基本項目。</div>`}`;
}
function vInfo(t){
  const ios=/iphone|ipad|ipod/i.test(navigator.userAgent),standalone=matchMedia("(display-mode: standalone)").matches||navigator.standalone;
  return`<div class="grid"><section><div class="row between" style="margin-bottom:12px"><div><h2>票券與訂位資料</h2><p class="sub">航班、住宿、車票的時間和確認碼集中在這裡，離線也看得到。</p></div><button class="btn pri" data-a="bkadd">${ico("plus")}新增</button></div>
  ${t.bookings.length?`<div class="list">${t.bookings.map((b,i)=>[b,i]).sort((a,b)=>(a[0].when||"").localeCompare(b[0].when||"")).map(([b,i])=>{const ty=BTYPES[b.type]||BTYPES.other;return`<div class="ticket"><div class="m"><div class="row" style="gap:8px">${ico(ty[1])}<span class="note">${ty[0]}</span>${b.when?`<span class="chip">${esc(b.when.replace("T"," "))}</span>`:""}</div><div style="font-weight:700;font-size:18px;overflow-wrap:anywhere">${esc(b.title)}</div>${b.note?`<div class="memo note">${esc(b.note)}</div>`:""}<div><button class="btn sm" data-a="bkedit" data-i="${i}">${ico("edit")}編輯</button></div></div>
  <div class="code"><span class="note">確認碼</span><b>${esc(b.code||"—")}</b>${b.code?`<button class="btn sm" data-a="copy" data-v="${esc(b.code)}">${ico("copy")}複製</button>`:""}</div></div>`}).join("")}</div>`:`<div class="empty">還沒有資料。加入航班、飯店或車票，旅途中一點就看到確認碼。</div>`}</section>
  <aside class="side"><div class="box"><h3>旅行備忘</h3><textarea id="memo" placeholder="緊急聯絡、保險、注意事項…">${esc(t.notes||"")}</textarea><p class="note" style="margin:0">離開欄位時自動儲存</p></div>
  <div class="box"><h3>分享與備份</h3><div class="row"><button class="btn" data-a="share">${ico("copy")}分享文字行程</button><button class="btn" data-a="exportone">${ico("save")}下載這趟的檔案</button></div><p class="note" style="margin:0">旅伴也裝了這個 App 的話，把檔案傳給他，按首頁「匯入」就能看到同一份行程。</p></div>
  ${standalone?"":`<div class="box"><h3>安裝到手機，離線也能用</h3><p class="note" style="margin:0">${ios?"在 Safari 按下方的分享按鈕，選「加入主畫面」。":"在 Chrome 選單選「安裝應用程式」或「加到主畫面」。"}裝好後從桌面圖示打開，沒網路也能看行程、記帳、勾行李。</p></div>`}</aside></div>`;
}
function vBook(t){
  return`<div class="row between" style="margin-bottom:16px"><div><h2>旅遊小書</h2><p class="sub">一頁看完整趟行程，適合出發前最後確認，或旅途中快速查看。</p></div><button class="btn" data-a="share">${ico("copy")}分享成文字（LINE 可用）</button></div>
  <div class="book">${t.days.map((d,i)=>`<section><h3 style="color:${DAYC[i%DAYC.length]}">Day ${i+1}　${esc(dayLabel(t,i))}${d.title?"　"+esc(d.title):""}</h3>${plan(t,d).map((r,k)=>`<div class="bl"><span class="num">${fmt(r.a)}</span><div><b>${esc(r.s.name)}</b>${r.s.note?`<div class="note">${esc(r.s.note)}</div>`:""}${r.mm!=null&&k<d.stops.length-1?`<div class="note">→ ${esc((MOVES[r.mode]||MOVES.walk)[0])} ${dur(r.mm)}</div>`:""}</div></div>`).join("")||'<p class="note">尚未安排</p>'}</section>`).join("")}
  ${t.bookings.length?`<section><h3>票券</h3>${t.bookings.map(b=>`<div class="bl"><span class="note">${esc((BTYPES[b.type]||BTYPES.other)[0])}</span><div><b>${esc(b.title)}</b> <span class="num">${esc(b.code||"")}</span><div class="note">${esc((b.when||"").replace("T"," "))}</div></div></div>`).join("")}</section>`:""}</div>`;
}
function textTrip(t){
  let s=`【${t.title}】${t.place||""}\n${t.start||""} 起 ${t.days.length} 天\n`;
  t.days.forEach((d,i)=>{s+=`\nDay ${i+1} ${dayLabel(t,i)} ${d.title||""}\n`;plan(t,d).forEach((r,k)=>{s+=`${fmt(r.a)||"--:--"} ${r.s.name}${r.s.note?"（"+r.s.note+"）":""}\n`;if(r.mm!=null&&k<d.stops.length-1)s+=`   ↓ ${(MOVES[r.mode]||MOVES.walk)[0]} ${dur(r.mm)}\n`})});
  return s;
}

/* ---------- sheet forms ---------- */
function open(html,onSave){panel.innerHTML=html;sheet.hidden=false;panel.onsubmit=e=>{e.preventDefault();const r=onSave(new FormData(panel));if(r!==false)close()};const f=panel.querySelector("input:not([type=checkbox]),select");if(f&&matchMedia("(hover:hover)").matches)f.focus()}
function close(){sheet.hidden=true;panel.innerHTML="";draft=null}
const foot=del=>`<div class="row between" style="margin-top:6px">${del?`<button type="button" class="btn warn" data-s="del">${del}</button>`:"<span></span>"}<div class="row"><button type="button" class="btn" data-s="cancel">取消</button><button class="btn pri">儲存</button></div></div>`;
const onDel=fn=>{const b=panel.querySelector("[data-s=del]");if(b)b.onclick=fn};
function resultsUI(list,box,pick){
  box.innerHTML=list.length?list.map((r,i)=>`<button type="button" data-r="${i}"><b>${esc(r.name)}</b><span class="note">${esc(r.addr||r.kind||"")}</span></button>`).join(""):`<p class="note" style="margin:0">找不到，換個關鍵字（英文或當地語言常常比較準）。</p>`;
  box.querySelectorAll("[data-r]").forEach(b=>b.onclick=()=>pick(list[+b.dataset.r]));
}
function tripForm(t){
  const isNew=!t;t=t||{title:"",place:"",start:"",currency:"NT$",color:"--c1"};
  draft=hasXY(t)?{lat:t.lat,lng:t.lng}:{};
  open(`<h2>${isNew?"新增旅程":"編輯旅程"}</h2><label class="f">旅程名稱<input type="text" id="f-title" name="title" value="${esc(t.title)}" placeholder="例如：京都賞楓五日"></label>
  <label class="f">目的地（用來顯示天氣、搜尋附近）<div class="row" style="flex-wrap:nowrap"><input type="text" id="f-place" name="place" value="${esc(t.place)}" placeholder="例如：京都"><button type="button" class="btn" id="f-find">${ico("search")}找位置</button></div></label>
  <div id="f-msg" class="note">${hasXY(t)?"已有目的地位置":"按「找位置」選出目的地，天氣才會準。"}</div><div class="results" id="f-res"></div>
  <div class="two"><label class="f">出發日<input type="date" id="f-start" name="start" value="${esc(t.start)}"></label>${isNew?`<label class="f">天數<input type="number" id="f-n" name="n" min="1" max="60" value="3"></label>`:`<label class="f">當地幣別<input type="text" id="f-cur" name="currency" value="${esc(t.currency)}"></label>`}</div>
  ${isNew?`<label class="f">當地幣別（例如 ¥、₩、US$）<input type="text" id="f-cur" name="currency" value="NT$"></label>`:""}
  <label class="f">封面顏色<select id="f-color" name="color">${Object.keys(HUES).map(c=>`<option value="${c}" ${t.color===c?"selected":""}>${HNAME[c]}</option>`).join("")}</select></label>
  ${isNew?"":`<button type="button" class="btn" data-s="dup">${ico("copy")}複製成新旅程</button>`}${foot(isNew?"":"刪除此旅程")}`,fd=>{
    const v=Object.fromEntries(fd);if(!v.title.trim()){$("#f-title").focus();return false}
    const geo=hasXY(draft)?{lat:draft.lat,lng:draft.lng}:{lat:null,lng:null};
    if(isNew){const id=uid();save(norm({id,title:v.title.trim(),place:v.place,start:v.start,currency:v.currency||"NT$",color:v.color,...geo,days:Array.from({length:Math.min(60,Math.max(1,num(v.n)||1))},()=>({stops:[],startTime:"09:00"}))}));tab="plan";location.hash="t-"+id}
    else mut(x=>Object.assign(x,{title:v.title.trim(),place:v.place,start:v.start,currency:v.currency||x.currency,color:v.color,...geo}))});
  $("#f-find").onclick=async()=>{const q=$("#f-place").value.trim(),msg=$("#f-msg");if(!q){msg.textContent="先輸入目的地";return}
    msg.className="note";msg.textContent="搜尋中…";try{const r=await searchPlace(q);msg.textContent="選一個最符合的：";resultsUI(r,$("#f-res"),p=>{draft={lat:p.lat,lng:p.lng};$("#f-res").innerHTML="";msg.className="hint";msg.textContent="已設定位置："+p.name+(p.addr?"（"+p.addr+"）":"")})}
    catch(e){msg.className="err";msg.textContent=online()?"搜尋失敗，稍後再試":"離線中，連上網路才能搜尋"}};
  if(!isNew){onDel(()=>confirmBox(`確定刪除「${esc(t.title)}」？所有行程、記帳、清單都會一起刪除。`,()=>{const b=clone(t);remove(t.id);location.hash="";toast("已刪除旅程",()=>save(norm(b)))}));
    panel.querySelector("[data-s=dup]").onclick=()=>{const c=clone(t),id=uid();c.id=id;c.title=t.title+"（副本）";delete c.example;c.expenses=[];save(norm(c));close();location.hash="t-"+id;toast("已複製成新旅程")}}
}
function stopForm(src,i,preset){
  const t=cur,list=src==="w"?t.wish:t.days[day].stops,s=i==null?{cat:"sight",dur:60,move:{},...(preset||{})}:list[i];
  draft={lat:s.lat,lng:s.lng};
  const where=src==="w"?"w":String(day);
  open(`<h2>${i==null?"新增地點":"編輯地點"}</h2>
  <label class="f">搜尋地點<div class="row" style="flex-wrap:nowrap"><input type="search" id="s-q" placeholder="例如：清水寺、Kiyomizu-dera"><button type="button" class="btn" id="s-find">${ico("search")}搜尋</button></div></label>
  <div class="results" id="s-res"></div>
  <div class="row" style="gap:8px"><button type="button" class="btn sm" id="s-here">${ico("near")}用我現在的位置</button><button type="button" class="btn sm" id="s-paste">貼 Google 地圖連結</button></div>
  <input type="text" id="s-loc" placeholder="貼上 Google 地圖網址或座標，例如 35.0116, 135.7681" hidden>
  <div id="s-loc-msg" class="${hasXY(s)?"hint":"note"}">${hasXY(s)?"已有座標 "+(+s.lat).toFixed(5)+", "+(+s.lng).toFixed(5):"有座標才能畫地圖、估交通時間、排最順路線。"}</div>
  <label class="f">名稱<input type="text" id="s-name" name="name" value="${esc(s.name)}" placeholder="例如：清水寺"></label>
  <div class="two"><label class="f">類別<select id="s-cat" name="cat">${Object.entries(CATS).map(([k,v])=>`<option value="${k}" ${s.cat===k?"selected":""}>${v[0]}</option>`).join("")}</select></label>
  <label class="f">放在<select id="s-where" name="where"><option value="w" ${where==="w"?"selected":""}>口袋清單</option>${t.days.map((d,k)=>`<option value="${k}" ${where===String(k)?"selected":""}>Day ${k+1} ${esc(dayLabel(t,k))}</option>`).join("")}</select></label></div>
  <div class="two"><label class="f">指定抵達時間（留空自動接續）<input type="time" id="s-time" name="time" value="${esc(s.time)}"></label><label class="f">停留（分鐘）<input type="number" id="s-dur" name="dur" min="0" step="5" value="${esc(s.dur)}"></label></div>
  <div class="two"><label class="f">預計花費（${esc(t.currency)}）<input type="number" id="s-cost" name="cost" min="0" value="${esc(s.cost)}"></label><label class="f">地址（選填）<input type="text" id="s-addr" name="addr" value="${esc(s.addr)}"></label></div>
  <label class="f">備註（必吃、營業時間、要預約…）<textarea id="s-note" name="note">${esc(s.note)}</textarea></label>
  ${foot(i==null?"":"刪除地點")}`,fd=>{
    const v=Object.fromEntries(fd);if(!v.name.trim()){$("#s-name").focus();return false}
    const n={...s,id:s.id||uid(),name:v.name.trim(),cat:v.cat,time:v.time,dur:num(v.dur),cost:num(v.cost),addr:v.addr,note:v.note,lat:hasXY(draft)?draft.lat:null,lng:hasXY(draft)?draft.lng:null,move:s.move||{}};
    if(v.where!==where&&i!=null)delete n.done;
    mut(x=>{const from=src==="w"?x.wish:x.days[day].stops,to=v.where==="w"?x.wish:x.days[+v.where].stops;
      if(i!=null&&v.where===where)from.splice(i,1,n);else{if(i!=null)from.splice(i,1);to.push(n)}});
    if(v.where!==where)toast(v.where==="w"?"已放進口袋清單":"已放到 Day "+(+v.where+1));
  });
  const msg=$("#s-loc-msg"),setXY=(p,label)=>{draft={lat:p.lat,lng:p.lng};msg.className="hint";msg.textContent=label+" "+(+p.lat).toFixed(5)+", "+(+p.lng).toFixed(5)};
  const find=async()=>{const q=$("#s-q").value.trim();if(!q)return;msg.className="note";msg.textContent="搜尋中…";
    try{const r=await searchPlace(q,myPos||tripLoc(t,day));msg.textContent="點選結果帶入：";resultsUI(r,$("#s-res"),p=>{setXY(p,"已帶入");$("#s-name").value=p.name;if(p.addr)$("#s-addr").value=p.addr;$("#s-res").innerHTML=""})}
    catch(e){msg.className="err";msg.textContent=online()?"搜尋失敗，稍後再試":"離線中，連上網路才能搜尋。可以先只填名稱。"}};
  $("#s-find").onclick=find;$("#s-q").addEventListener("keydown",e=>{if(e.key==="Enter"){e.preventDefault();find()}});
  $("#s-here").onclick=async()=>{msg.className="note";msg.textContent="定位中…";try{const p=await locate();setXY(p,"已用目前位置")}catch(e){msg.className="err";msg.textContent=e.message}};
  $("#s-paste").onclick=()=>{$("#s-loc").hidden=false;$("#s-loc").focus()};
  $("#s-loc").addEventListener("input",e=>{const p=parseLoc(e.target.value);
    if(p&&p.short){msg.className="err";msg.textContent="短網址讀不到位置。用瀏覽器打開後複製完整網址，或改用上面的搜尋。";return}
    if(!p){msg.className="err";msg.textContent="看不懂這個連結，可以直接貼座標，例如 35.0116, 135.7681";return}
    setXY(p,"已讀到座標");if(p.name&&!$("#s-name").value)$("#s-name").value=p.name});
  if(i!=null)onDel(()=>{close();mut(x=>{(src==="w"?x.wish:x.days[day].stops).splice(i,1)},"已刪除「"+s.name+"」")});
}
function segForm(i){
  const t=cur,s=t.days[day].stops[i],nx=t.days[day].stops[i+1],d=hasXY(s)&&hasXY(nx)?km(s,nx):null;
  open(`<h2>${esc(s.name)} → ${esc(nx.name)}</h2>${d!=null?`<p class="note" style="margin:0">直線距離 ${fmtKm(d)}。不填時間就依交通方式自動估算。</p>`:`<p class="note" style="margin:0">兩站都有座標時會自動估算時間。</p>`}
  <label class="f">交通方式<select id="g-mode" name="mode">${Object.entries(MOVES).map(([k,v])=>`<option value="${k}" ${modeOf(s,d)===k?"selected":""}>${v[0]}${d!=null?"　約 "+dur(estMin(k,d)):""}</option>`).join("")}</select></label>
  <label class="f">實際交通時間（分鐘，留空＝自動估）<input type="number" id="g-min" name="min" min="0" step="1" value="${s.move.min??""}"></label>
  <label class="f">交通備註（路線、月台、票價）<input type="text" id="g-note" name="mnote" value="${esc(s.move.note)}"></label>
  <a class="btn" href="${esc(navUrl(s,nx,modeOf(s,d)))}" target="_blank" rel="noopener">${ico("nav")}在 Google 地圖查實際路線</a>${foot("")}`,fd=>{
    const v=Object.fromEntries(fd);mut(x=>{x.days[day].stops[i].move={mode:v.mode,min:v.min===""?null:num(v.min),note:v.mnote}})});
}
function dayForm(){
  const t=cur,d=t.days[day];
  open(`<h2>Day ${day+1} 設定</h2><label class="f">這天的標題<input type="text" id="d-title" name="title" value="${esc(d.title)}" placeholder="例如：嵐山一日"></label>
  <label class="f">出發時間<input type="time" id="d-start" name="startTime" value="${esc(d.startTime||"09:00")}"></label>
  <div class="row"><button type="button" class="btn" data-s="ins">在這天之前插入一天</button></div>${foot(t.days.length>1?"刪除這一天":"")}`,fd=>{const v=Object.fromEntries(fd);mut(x=>{x.days[day].title=v.title;x.days[day].startTime=v.startTime||"09:00"})});
  panel.querySelector("[data-s=ins]").onclick=()=>{close();mut(x=>x.days.splice(day,0,{stops:[],startTime:"09:00"}))};
  onDel(()=>{close();const n=day+1;mut(x=>{x.days.splice(day,1);day=Math.max(0,day-1)},"已刪除 Day "+n)});
}
function expForm(i){
  const t=cur,x=i==null?{cur:"trip",payer:t.members[0],split:[...t.members],cat:"food",date:ymd(today())}:t.expenses[i];
  open(`<h2>${i==null?"記一筆":"編輯支出"}</h2><label class="f">項目<input type="text" id="e-title" name="title" value="${esc(x.title)}" placeholder="例如：拉麵"></label>
  <div class="two"><label class="f">金額<input type="number" id="e-amt" name="amt" min="0" step="any" inputmode="decimal" value="${esc(x.amt)}"></label><label class="f">幣別<select id="e-cur" name="cur"><option value="trip" ${x.cur!=="home"?"selected":""}>${esc(t.currency)}</option><option value="home" ${x.cur==="home"?"selected":""}>${esc(t.home)}</option></select></label></div>
  <div class="two"><label class="f">類別<select id="e-cat" name="cat">${Object.entries(ECATS).map(([k,v])=>`<option value="${k}" ${x.cat===k?"selected":""}>${v[0]}</option>`).join("")}</select></label><label class="f">日期<input type="date" id="e-date" name="date" value="${esc(x.date)}"></label></div>
  <label class="f">誰付的<select id="e-payer" name="payer">${t.members.map(m=>`<option ${x.payer===m?"selected":""}>${esc(m)}</option>`).join("")}</select></label>
  <div class="note">分給誰（平均分攤）</div><div class="who">${t.members.map((m,k)=>`<label><input type="checkbox" id="e-sp${k}" name="split" value="${esc(m)}" ${(x.split||[]).includes(m)?"checked":""}>${esc(m)}</label>`).join("")}</div>
  <div id="e-err" class="err"></div>${foot(i==null?"":"刪除這筆")}`,fd=>{
    const v=Object.fromEntries(fd),sp=fd.getAll("split");if(!num(v.amt)){$("#e-err").textContent="請填金額";return false}if(!sp.length){$("#e-err").textContent="至少選一位分攤的人";return false}
    const n={id:x.id||uid(),title:v.title,amt:num(v.amt),cur:v.cur,cat:v.cat,date:v.date,payer:v.payer,split:sp};
    mut(y=>{i==null?y.expenses.push(n):y.expenses.splice(i,1,n)})});
  onDel(()=>{close();mut(y=>y.expenses.splice(i,1),"已刪除這筆支出")});
}
function moneyForm(){
  const t=cur;
  open(`<h2>旅伴與匯率</h2><label class="f">旅伴（用逗號或空白分隔）<input type="text" id="m-mem" name="mem" value="${esc(t.members.join("、"))}"></label>
  <div class="two"><label class="f">本國幣別<input type="text" id="m-home" name="home" value="${esc(t.home)}"></label><label class="f">1 ${esc(t.currency)} 等於多少 ${esc(t.home)}<input type="number" id="m-rate" name="rate" step="any" min="0" value="${esc(t.rate)}"></label></div>
  <p class="note" style="margin:0">匯率請自行填入當天匯率。改名的旅伴，舊支出裡的名字不會跟著改。</p>${foot("")}`,fd=>{
    const v=Object.fromEntries(fd),mem=[...new Set(v.mem.split(/[,，、\s]+/).map(s=>s.trim()).filter(Boolean))];
    mut(x=>{x.members=mem.length?mem:["我"];x.home=v.home||"NT$";x.rate=num(v.rate)||1})});
}
function bkForm(i){
  const t=cur,b=i==null?{type:"flight"}:t.bookings[i];
  open(`<h2>${i==null?"新增票券資料":"編輯票券資料"}</h2><label class="f">種類<select id="b-type" name="type">${Object.entries(BTYPES).map(([k,v])=>`<option value="${k}" ${b.type===k?"selected":""}>${v[0]}</option>`).join("")}</select></label>
  <label class="f">名稱<input type="text" id="b-title" name="title" value="${esc(b.title)}" placeholder="例如：BR132 桃園 → 關西 / 京都車站飯店"></label>
  <div class="two"><label class="f">日期時間<input type="datetime-local" id="b-when" name="when" value="${esc(b.when)}"></label><label class="f">確認碼／訂位代號<input type="text" id="b-code" name="code" value="${esc(b.code)}"></label></div>
  <label class="f">備註（航廈、行李額度、入住時間…）<textarea id="b-note" name="note">${esc(b.note)}</textarea></label>${foot(i==null?"":"刪除")}`,fd=>{
    const v=Object.fromEntries(fd);if(!v.title.trim()){$("#b-title").focus();return false}const n={id:b.id||uid(),...v};mut(x=>{i==null?x.bookings.push(n):x.bookings.splice(i,1,n)})});
  onDel(()=>{close();mut(x=>x.bookings.splice(i,1),"已刪除")});
}
function confirmBox(msg,yes){open(`<h2>請確認</h2><p style="margin:0">${msg}</p><div class="row" style="justify-content:flex-end"><button type="button" class="btn" data-s="cancel">取消</button><button type="button" class="btn pri" data-s="yes" style="background:var(--coral);border-color:var(--coral);color:#fff">確定刪除</button></div>`,()=>{});panel.querySelector("[data-s=yes]").onclick=()=>{close();yes()}}
function addTrips(arr){
  let last=null,n=0;arr.forEach(x=>{if(!x||!Array.isArray(x.days))return;const id=x.id&&!trips[x.id]?x.id:uid();save(norm({...clone(x),id,title:String(x.title||"匯入的旅程")}));last=id;n++});
  return{last,n};
}
function importForm(){
  open(`<h2>匯入行程</h2><p class="note" style="margin:0">選擇備份檔（.json），或把 JSON 文字貼在下面。舊版網頁可用「複製 JSON」取得。</p>
  <label class="f">備份檔<input type="file" id="imp-file" accept="application/json,.json"></label>
  <label class="f">或貼上 JSON<textarea id="imp" name="json" style="min-height:160px"></textarea></label><p class="err" id="imperr" style="margin:0"></p>${foot("")}`,fd=>{
    const go=txt=>{try{const o=JSON.parse(txt),arr=Array.isArray(o)?o:o&&o.trips?Object.values(o.trips):[o];const r=addTrips(arr);if(!r.n)throw 0;close();toast("已匯入 "+r.n+" 趟旅程");if(r.n===1){tab="plan";location.hash="t-"+r.last}}catch(e){$("#imperr").textContent="格式不對：需要旅程手帳的備份檔或 JSON。"}};
    const f=$("#imp-file").files[0];if(f){f.text().then(go);return false}go(fd.get("json"));return false});
}
function download(name,obj){
  const a=document.createElement("a");a.href=URL.createObjectURL(new Blob([JSON.stringify(obj,null,1)],{type:"application/json"}));a.download=name;document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},1000);
}
function copy(txt,label){
  const fb=()=>{open(`<h2>複製內容</h2><textarea id="exp" style="min-height:280px" readonly>${esc(txt)}</textarea><div class="row" style="justify-content:flex-end"><button type="button" class="btn" data-s="cancel">關閉</button></div>`,()=>{});$("#exp").select()};
  if(navigator.clipboard)navigator.clipboard.writeText(txt).then(()=>toast(label||"已複製"),fb);else fb();
}

/* ---------- events ---------- */
async function runNear(center,src){
  near.center=center;near.src=src;near.busy=true;render();
  try{near.res=await nearby(near.cat,center);if(near.res.backup)near.src+="（主要資料來源忙線，改用備用來源，結果可能較少）"}catch(e){near.res=null;toast(online()?"附近資料暫時抓不到，稍後再試":"離線中，連上網路才能搜尋附近")}
  near.busy=false;render();
}
sheet.addEventListener("click",e=>{if(e.target===sheet||e.target.closest("[data-s=cancel]"))close()});
document.addEventListener("keydown",e=>{if(e.key==="Escape"&&!sheet.hidden)close()});
$("#home").onclick=()=>{location.hash=""};
addEventListener("hashchange",()=>{day=0;tab="plan";near.res=null;near.center=null;const t=trips[location.hash.slice(3)];if(t){const st=status(t);if(st.k==="live")day=st.d}render();scrollTo(0,0)});
app.addEventListener("click",e=>{
  const b=e.target.closest("[data-a]");if(!b)return;const a=b.dataset.a,i=b.dataset.i==null?null:+b.dataset.i,t=cur;
  const go={
    newtrip:()=>tripForm(),import:importForm,back:()=>{location.hash=""},
    backup:()=>{const d=ymd(new Date());download("旅程手帳備份-"+d+".json",{app:"tripbook",version:1,saved:d,trips});try{localStorage.setItem("tripbook.backup",d)}catch(e){}render()},
    open:()=>{location.hash="t-"+b.dataset.id},
    tab:()=>{tab=b.dataset.k;render();$(".tabs").scrollIntoView({block:"nearest"})},
    day:()=>{day=i;render()},addday:()=>{mut(x=>x.days.push({stops:[],startTime:"09:00"}));day=t.days.length-1;render()},
    tripedit:()=>tripForm(t),dayedit:dayForm,add:()=>stopForm("d",null),edit:()=>stopForm("d",i),seg:()=>segForm(i),
    done:()=>mut(x=>{const s=x.days[day].stops[i];s.done=!s.done}),
    up:()=>{if(i>0)mut(x=>{const s=x.days[day].stops;[s[i-1],s[i]]=[s[i],s[i-1]]})},
    down:()=>{if(i<t.days[day].stops.length-1)mut(x=>{const s=x.days[day].stops;[s[i+1],s[i]]=[s[i],s[i+1]]})},
    opt:()=>{const d=t.days[day],before=dayKm(d),r=optimize(d.stops);if(!r){toast("需要第一站和至少 2 個其他地點有座標才能排");return}
      if(r.map(s=>s.id).join()===d.stops.map(s=>s.id).join()){toast("目前已經是最順的順序");return}
      mut(x=>{const m=Object.fromEntries(x.days[day].stops.map(s=>[s.id,s]));x.days[day].stops=r.map(s=>m[s.id]);x.days[day].stops.forEach(s=>{if(s.move&&s.move.min!=null&&s.move.min!=="")s.move={...s.move,min:null}})},"路線已重排："+fmtKm(before)+" → "+fmtKm(dayKm({stops:r})))},
    locate:async()=>{toast("定位中…");try{await locate();render();toast("已在地圖上標出你的位置")}catch(err){toast(err.message)}},
    nearme:async()=>{toast("定位中…");try{const p=await locate();toastEl.hidden=true;runNear(p,"你目前位置附近")}catch(err){toast(err.message)}},
    neartrip:()=>{const l=tripLoc(t,day);if(!l){toast("Day "+(day+1)+" 還沒有座標，先替旅程設定目的地位置");return}runNear({lat:+l.lat,lng:+l.lng},"Day "+(day+1)+"「"+(l.name||t.place||"")+"」附近")},
    nearcat:()=>{near.cat=b.dataset.k;if(near.center)runNear(near.center,near.src);else render()},
    nearadd:()=>{const r=near.res[i],k=+b.dataset.d;mut(x=>x.days[k].stops.push({id:uid(),name:r.name,cat:r.cat,dur:60,lat:r.lat,lng:r.lng,addr:r.addr||"",note:r.hours?"營業時間："+r.hours:"",move:{}}),"已加到 Day "+(k+1)+"："+r.name)},
    nearwish:()=>{const r=near.res[i];mut(x=>x.wish.push({id:uid(),name:r.name,cat:r.cat,dur:60,lat:r.lat,lng:r.lng,addr:r.addr||"",note:r.hours?"營業時間："+r.hours:"",move:{}}),"已放進口袋清單："+r.name)},
    wishadd:()=>stopForm("w",null),wishedit:()=>stopForm("w",i),
    wishto:()=>{const k=+b.dataset.d,s=t.wish[i];mut(x=>{x.wish.splice(i,1);x.days[k].stops.push(s)},"已加到 Day "+(k+1))},
    expadd:()=>expForm(null),expedit:()=>expForm(i),moneyset:moneyForm,
    pkdel:()=>mut(x=>x.packing.splice(i,1)),
    packtpl:()=>{let n=0;mut(x=>{const have=new Set(x.packing.map(p=>p.t));Object.entries(PACK).forEach(([c,its])=>its.forEach(s=>{if(!have.has(s)){x.packing.push({t:s,done:false,cat:c});n++}}))});toast(n?"已加入 "+n+" 項常用物品":"常用物品都已經在清單裡")},
    packreset:()=>mut(x=>x.packing.forEach(p=>p.done=false),"已全部取消勾選"),
    bkadd:()=>bkForm(null),bkedit:()=>bkForm(i),
    copy:()=>copy(b.dataset.v,"已複製確認碼"),
    share:()=>{const txt=textTrip(t);if(navigator.share)navigator.share({title:t.title,text:txt}).catch(()=>{});else copy(txt,"已複製文字行程")},
    exportone:()=>{const o=clone(t);delete o.id;download((t.title||"旅程")+".json",o)}
  };
  if(go[a]){e.preventDefault();go[a]()}
});
app.addEventListener("change",e=>{const b=e.target;if(b.dataset.a==="pk"){const i=+b.dataset.i;mut(x=>{x.packing[i].done=b.checked})}});
app.addEventListener("focusout",e=>{if(e.target.id==="memo"&&cur&&e.target.value!==(cur.notes||"")){const v=e.target.value;mut(x=>{x.notes=v});toast("備忘已儲存")}});
app.addEventListener("submit",e=>{
  if(e.target.id==="pkform"){e.preventDefault();const v=$("#pknew").value.trim(),c=$("#pkcat").value;if(!v)return;mut(x=>x.packing.push({t:v,done:false,cat:c}));setTimeout(()=>{const n=$("#pknew");if(n){n.focus();$("#pkcat").value=c}})}
  if(e.target.id==="nearform"){e.preventDefault();const q=$("#nearq").value.trim();near.q=q;if(!q)return;const c=near.center||myPos||tripLoc(cur,day);
    near.busy=true;render();searchPlace(q,c).then(r=>{near.res=r.map(x=>({...x,cat:"sight",d:c?km(c,x):null}));near.src="「"+q+"」的搜尋結果";if(!near.center&&c)near.center={lat:+c.lat,lng:+c.lng}}).catch(()=>{near.res=null;toast(online()?"搜尋失敗，稍後再試":"離線中，連上網路才能搜尋")}).finally(()=>{near.busy=false;render()})}
});
addEventListener("online",()=>{netState();render()});addEventListener("offline",netState);
addEventListener("beforeinstallprompt",e=>{e.preventDefault();installEvt=e;$("#install").hidden=false});
$("#install").onclick=async()=>{if(!installEvt)return;installEvt.prompt();await installEvt.userChoice.catch(()=>{});installEvt=null;$("#install").hidden=true};
addEventListener("storage",e=>{if(e.key===KEY){load();render()}});

/* ---------- boot ---------- */
const SAMPLE={id:"sample-kyoto",title:"京都三日（範例）",place:"日本 京都",lat:35.0116,lng:135.7681,start:"",currency:"¥",home:"NT$",rate:0.21,members:["我","旅伴A"],color:"--c2",example:true,notes:"範例行程，可直接修改或刪除。座標為大約位置。",
  packing:[{t:"護照",done:true,cat:"證件"},{t:"日幣現金",done:false,cat:"證件"},{t:"轉接頭",done:false,cat:"電子"},{t:"好走的鞋",done:false,cat:"衣物"}],
  bookings:[{id:"bk1",type:"flight",title:"範例航班 台北 → 關西",when:"",code:"ABC123",note:"範例資料"}],
  expenses:[{id:"ex1",title:"湯豆腐午餐（範例）",amt:5000,cur:"trip",cat:"food",date:"",payer:"我",split:["我","旅伴A"]}],
  wish:[{id:"w1",name:"錦市場",cat:"food",dur:60,lat:35.005,lng:135.765,move:{}}],
  days:[{title:"東山散步",startTime:"09:00",stops:[{id:"a1",name:"清水寺",cat:"sight",dur:90,cost:500,note:"早點到人比較少",lat:34.9949,lng:135.785,move:{mode:"walk"}},{id:"a2",name:"二年坂・三年坂",cat:"shop",dur:60,cost:1500,lat:34.9982,lng:135.7808,move:{mode:"walk"}},{id:"a3",name:"湯豆腐午餐",cat:"food",dur:60,cost:2500,move:{mode:"walk",min:10}},{id:"a4",name:"八坂神社・祇園",cat:"sight",dur:90,lat:35.0037,lng:135.7788,move:{mode:"bus"}},{id:"a5",name:"京都車站附近飯店",cat:"stay",time:"19:00",dur:0,cost:12000,lat:34.9858,lng:135.7588,move:{}}]},
   {title:"嵐山一日",startTime:"08:30",stops:[{id:"b1",name:"JR 嵯峨嵐山站",cat:"move",dur:0,cost:240,lat:35.0187,lng:135.6815,move:{mode:"walk"}},{id:"b2",name:"竹林小徑",cat:"sight",dur:45,lat:35.017,lng:135.6713,move:{mode:"walk"}},{id:"b3",name:"天龍寺",cat:"sight",dur:60,cost:800,lat:35.0158,lng:135.6738,move:{mode:"walk"}},{id:"b4",name:"渡月橋",cat:"sight",dur:40,lat:35.0127,lng:135.6778,move:{}}]},
   {title:"伏見稻荷與回程",startTime:"08:00",stops:[{id:"c1",name:"伏見稻荷大社",cat:"sight",dur:120,lat:34.9671,lng:135.7727,move:{mode:"train"}},{id:"c2",name:"京都車站",cat:"move",dur:30,lat:34.9858,lng:135.7588,move:{mode:"train",min:80}},{id:"c3",name:"關西機場",cat:"move",time:"14:30",dur:0,cost:3600,lat:34.4347,lng:135.244,move:{}}]}]};
if(!load()){const d=new Date();d.setDate(d.getDate()+30);SAMPLE.start=ymd(d);SAMPLE.expenses[0].date=ymd(d);trips={[SAMPLE.id]:norm(clone(SAMPLE))};persist()}
{const t=trips[location.hash.slice(3)];if(t){const st=status(t);if(st.k==="live")day=st.d}}
netState();render();
if(navigator.storage&&navigator.storage.persist)navigator.storage.persist().catch(()=>{});
if("serviceWorker" in navigator&&location.protocol!=="file:")navigator.serviceWorker.register("sw.js").catch(()=>{});
}
