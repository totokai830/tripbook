/* 旅程手帳 v2 — 可離線的旅行規劃 PWA
   資料存在這台裝置（localStorage）。地圖 OpenStreetMap；搜尋 Photon；附近 Overpass（備用 Photon）；
   天氣 Open-Meteo；步行/單車/開車路線 FOSSGIS OSRM；大眾運輸 Transitous。查過的路線存在行程裡，離線可看。 */
"use strict";
{
/* ---------- icons & constants ---------- */
const P={note:"M6 3h9l4 4v14H6z M14 3v5h5 M9 12h7 M9 16h5",alert:"M12 3 2 20h20z M12 10v4 M12 17v.5",sight:"M4 8h3l2-3h6l2 3h3v11H4z M12 16.5a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7",food:"M7 3v18 M4.5 3v5a2.5 2.5 0 0 0 5 0V3 M17 21V3c-2.5 1.5-3 6-3 9h3",stay:"M3 19V6 M3 15h18v4 M21 15v-2.5a3 3 0 0 0-3-3h-7V15 M7 12.5a1.5 1.5 0 1 0 0-.01",move:"M4 7h16v3.5a1.8 1.8 0 0 0 0 3.6V18H4v-3.9a1.8 1.8 0 0 0 0-3.6z M14 7v11",shop:"M5 8h14l-1 13H6z M9 8V6a3 3 0 0 1 6 0v2",act:"M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z",etc:"M5 12h.01 M12 12h.01 M19 12h.01",
walk:"M13 4.5a1.5 1.5 0 1 0 0-.01 M10 21l2-6 3 3v3 M12 15l-1-5 4 2 2 3 M11 10l-3 2v3",train:"M6 3h12v12a3 3 0 0 1-3 3H9a3 3 0 0 1-3-3z M6 10h12 M9 14h.01 M15 14h.01 M8 21l2-3 M16 21l-2-3",bus:"M5 4h14v13H5z M5 11h14 M8 17v3 M16 17v3 M8 14h.01 M16 14h.01",car:"M4 16v-4l2-5h12l2 5v4z M4 16v3 M20 16v3 M7.5 13h.01 M16.5 13h.01",plane:"M2 13l20-8-6 16-4-6z M12 15l4-6",boat:"M3 16l2 5h14l2-5z M12 3v13 M12 4l6 9h-6",bike:"M6 18a3 3 0 1 0 0-.01 M18 18a3 3 0 1 0 0-.01 M6 18l4-8h6l2 8 M10 10L9 7H7 M12 18l3-8",transit:"M6 3h12v12a3 3 0 0 1-3 3H9a3 3 0 0 1-3-3z M6 10h12 M9 14h.01 M15 14h.01 M8 21l2-3 M16 21l-2-3",
plan:"M9 6h11 M9 12h11 M9 18h11 M4.5 6h.01 M4.5 12h.01 M4.5 18h.01",map:"M9 4L3 6v14l6-2 6 2 6-2V4l-6 2z M9 4v14 M15 6v14",near:"M12 2v3 M12 19v3 M2 12h3 M19 12h3 M12 17a5 5 0 1 0 0-10 5 5 0 0 0 0 10 M12 13a1 1 0 1 0 0-2",wish:"M12 20s-8-5-8-11a4.5 4.5 0 0 1 8-2.6A4.5 4.5 0 0 1 20 9c0 6-8 11-8 11z",money:"M3 6h18v12H3z M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6",pack:"M4 8h16v12H4z M9 8V5h6v3 M9 12v4 M15 12v4",info:"M6 3h9l4 4v14H6z M14 3v5h5 M9 13h7 M9 17h5",book:"M4 19.5V5a2 2 0 0 1 2-2h14v14H6a2 2 0 0 0-2 2.5 2 2 0 0 0 2 2.5h14 M8 7h8",more:"M4 6h16 M4 12h16 M4 18h16",wallet:"M3 8a2 2 0 0 1 2-2h14v13H5a2 2 0 0 1-2-2z M3 8l13-4v2 M15 12.5h3",folder:"M3 6a1 1 0 0 1 1-1h5l2 2h9a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1z",img:"M4 5h16v14H4z M4 16l5-5 4 4 2-2 5 5 M15 9.5a1 1 0 1 0 0-.01",pdf:"M6 3h9l4 4v14H6z M14 3v5h5 M9 14h1.5a1.5 1.5 0 0 0 0-3H9v6",share:"M12 15V3 M8 7l4-4 4 4 M5 12v8h14v-8",
pin:"M12 21s7-6 7-12a7 7 0 0 0-14 0c0 6 7 12 7 12z M12 11a2 2 0 1 0 0-.01",check:"M5 12l5 5 9-10",x:"M6 6l12 12 M18 6L6 18",plus:"M12 5v14 M5 12h14",magic:"M4 20L15 9 M14 4v3 M19 9h3 M17.5 5.5l2-2 M12.5 6.5L11 5 M17.5 12.5l1.5 1.5",copy:"M8 8h12v12H8z M4 16V4h12",edit:"M4 20h4L19 9l-4-4L4 16z",search:"M10.5 17a6.5 6.5 0 1 0 0-13 6.5 6.5 0 0 0 0 13 M15.5 15.5L21 21",save:"M12 3v12 M7 10l5 5 5-5 M4 20h16",nav:"M3 11l18-8-8 18-2-8z",chev:"M9 6l6 6-6 6",back:"M15 6l-6 6 6 6",gear:"M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6 M19 12a7 7 0 0 0-.1-1.2l2-1.6-2-3.4-2.4 1a7 7 0 0 0-2-1.2L14 3h-4l-.5 2.6a7 7 0 0 0-2 1.2l-2.4-1-2 3.4 2 1.6A7 7 0 0 0 5 12c0 .4 0 .8.1 1.2l-2 1.6 2 3.4 2.4-1a7 7 0 0 0 2 1.2L10 21h4l.5-2.6a7 7 0 0 0 2-1.2l2.4 1 2-3.4-2-1.6c.1-.4.1-.8.1-1.2",offline:"M12 3v12 M7 10l5 5 5-5 M5 21h14",
sun:"M12 7a5 5 0 1 0 0 10 5 5 0 0 0 0-10 M12 1.5v2 M12 20.5v2 M4.6 4.6l1.4 1.4 M18 18l1.4 1.4 M1.5 12h2 M20.5 12h2 M4.6 19.4l1.4-1.4 M18 6l1.4-1.4",partly:"M8 2.5v1.5 M3.2 6.2l1 1 M1.5 11h1.5 M8 6.5a3.5 3.5 0 0 0-3.2 5 M9 20h8a3.5 3.5 0 0 0 0-7 5 5 0 0 0-9.6 1.4A2.8 2.8 0 0 0 9 20z",cloud:"M7 18h10a4 4 0 0 0 0-8 6 6 0 0 0-11.5 1.5A3.3 3.3 0 0 0 7 18z",rain:"M7 15h10a4 4 0 0 0 0-8 6 6 0 0 0-11.5 1.5A3.3 3.3 0 0 0 7 15z M8 21l1-3 M12 21l1-3 M16 21l1-3",snow:"M7 15h10a4 4 0 0 0 0-8 6 6 0 0 0-11.5 1.5A3.3 3.3 0 0 0 7 15z M8 19.5h.01 M12 21h.01 M16 19.5h.01",storm:"M7 15h10a4 4 0 0 0 0-8 6 6 0 0 0-11.5 1.5A3.3 3.3 0 0 0 7 15z M13 15l-2 3h3l-2 3",fog:"M4 9h16 M4 13h16 M6 17h12"};
const ico=(n,c="")=>`<svg class="i ${c}" viewBox="0 0 24 24" aria-hidden="true"><path d="${P[n]||P.etc}"/></svg>`;
const CATS={sight:["景點","#2348d8"],food:["美食","#d9462a"],stay:["住宿","#7a3fd0"],move:["交通","#4b5873"],shop:["購物","#b0620c"],act:["活動","#0e7c66"]};
const ECATS={...CATS,etc:["其他","#68738f"]};
const MOVES={walk:["步行",4.5,0],train:["電車/捷運",32,8],bus:["公車",18,6],car:["開車/計程車",28,3],bike:["單車",13,0],boat:["船",22,15],plane:["飛機",550,90]};
const TABMODE={transit:["大眾運輸","transit"],walk:["步行","walk"],bike:["單車","bike"],car:["開車","car"]};
const TK={all:"transit",rail:"transit_rail",bus:"transit_bus"},TFM={rail:"RAIL,SUBWAY,METRO,TRAM",bus:"BUS"},TFN={all:"全部（最快）",rail:"電車・地鐵",bus:"公車"};
const rkey=(tab,tf)=>tab==="transit"?TK[tf||"all"]:tab;
const tabOf=m=>m==="walk"||m==="bike"||m==="car"?m:"transit";
const HUES={"--c1":"#2348d8","--c2":"#e0502e","--c3":"#0e7c66","--c4":"#7a3fd0","--c5":"#b5650a"};
const HNAME={"--c1":"群青","--c2":"夕陽","--c3":"海綠","--c4":"紫藤","--c5":"琥珀"};
const DAYC=["#2348d8","#e0502e","#0e7c66","#7a3fd0","#b5650a","#0a7ea4","#c0306f","#4b5873"];
const PACK={證件:["護照","簽證/入境資料","身分證","駕照/國際駕照","信用卡","外幣現金"],電子:["手機充電器","行動電源","轉接頭","耳機","網卡/漫遊設定"],衣物:["換洗衣物","睡衣","外套","好走的鞋","帽子"],盥洗:["牙刷牙膏","保養品","防曬","毛巾"],藥品:["個人常備藥","腸胃藥","OK 繃","暈車藥"],其他:["雨傘","購物袋","筆","水壺"]};
const BTYPES={flight:["航班","plane"],stay:["住宿","stay"],train:["車票","train"],ticket:["門票/活動","act"],other:["其他","info"]};
const NEAR={food:["餐廳",'nwr["amenity"~"^(restaurant|fast_food|food_court)$"]',"food"],cafe:["咖啡甜點",'nwr["amenity"~"^(cafe|ice_cream)$"];nwr["shop"~"^(bakery|confectionery|pastry)$"]',"food"],sight:["景點",'nwr["tourism"~"^(attraction|museum|viewpoint|gallery|zoo|theme_park|aquarium)$"];nwr["historic"~"^(castle|monument|memorial|temple|shrine|ruins)$"]',"sight"],shop:["逛街",'nwr["shop"~"^(mall|department_store|gift|books|clothes|variety_store)$"]',"shop"],conv:["便利商店",'nwr["shop"~"^(convenience|supermarket)$"]',"shop"],station:["車站",'nwr["railway"~"^(station|halt)$"];nwr["amenity"="bus_station"]',"move"],util:["藥局/ATM/廁所",'nwr["amenity"~"^(pharmacy|atm|toilets|bank|bureau_de_change)$"]',"act"]};
const PH={food:["restaurant",["amenity:restaurant","amenity:fast_food"]],cafe:["cafe",["amenity:cafe","shop:bakery","shop:confectionery"]],sight:["attraction",["tourism:attraction","tourism:museum","tourism:viewpoint","historic:temple","historic:castle"]],shop:["mall",["shop:mall","shop:department_store","shop:gift"]],conv:["convenience",["shop:convenience","shop:supermarket"]],station:["station",["railway:station","amenity:bus_station"]],util:["pharmacy",["amenity:pharmacy","amenity:atm","amenity:toilets"]]};
const LM={BUS:["公車","bus"],COACH:["客運","bus"],TRAM:["路面電車","train"],SUBWAY:["地鐵/捷運","train"],METRO:["地鐵/捷運","train"],RAIL:["電車","train"],REGIONAL_RAIL:["電車","train"],REGIONAL_FAST_RAIL:["快速列車","train"],HIGHSPEED_RAIL:["高鐵/新幹線","train"],LONG_DISTANCE:["長途列車","train"],NIGHT_RAIL:["夜車","train"],SUBURBAN:["通勤電車","train"],FERRY:["渡輪","boat"],AIRPLANE:["飛機","plane"],FUNICULAR:["登山纜車","train"],AERIAL_LIFT:["空中纜車","train"],CABLE_CAR:["纜車","train"],ODM:["接駁","car"],WALK:["步行","walk"]};
const WMO=c=>c===0?["晴","sun"]:c<=2?["晴時多雲","partly"]:c===3?["陰","cloud"]:c<=48?["霧","fog"]:c<=57?["毛毛雨","rain"]:c<=67?["雨","rain"]:c<=77?["雪","snow"]:c<=82?["陣雨","rain"]:c<=86?["陣雪","snow"]:["雷雨","storm"];
const KEY="tripbook.v1",WXKEY="tripbook.wx";

/* ---------- state ---------- */
let trips={},cur=null,R={v:"home"},day=0,toastT=null,draft=null,maps=[],myPos=null,installEvt=null,watchId=null,mapDay=-1;
let near={cat:"food",center:null,src:"",res:null,busy:false,q:""};
let rs={key:"",tab:null,busy:false,err:"",open:0,when:"plan"};
const $=s=>document.querySelector(s),app=$("#app"),sheet=$("#sheet"),panel=$("#panel"),sync=$("#sync"),toastEl=$("#toast"),topl=$("#topl"),bnav=$("#bnav");

/* ---------- utils ---------- */
const esc=v=>String(v??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const uid=()=>Math.random().toString(36).slice(2,10);
const num=v=>{const n=Number(v);return isFinite(n)?n:0};
const clone=o=>JSON.parse(JSON.stringify(o));
const toMin=t=>{const m=/^(\d{1,2}):(\d{2})$/.exec(t||"");return m?(+m[1])*60+(+m[2]):null};
const fmt=m=>m==null?"":String(Math.floor(m/60)%24).padStart(2,"0")+":"+String(Math.round(m)%60).padStart(2,"0");
const dur=m=>{m=Math.round(m);return m>=60?Math.floor(m/60)+" 小時"+(m%60?" "+m%60+" 分":""):m+" 分"};
const parseD=s=>{const m=/^(\d{4})-(\d{2})-(\d{2})$/.exec(s||"");return m?new Date(+m[1],m[2]-1,+m[3]):null};
const today=()=>{const d=new Date();d.setHours(0,0,0,0);return d};
const ymd=d=>d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0");
const wk="日一二三四五六";
const dayDate=(t,i)=>{const d=parseD(t.start);if(!d)return null;d.setDate(d.getDate()+i);return d};
const dayLabel=(t,i)=>{const d=dayDate(t,i);return d?(d.getMonth()+1)+"/"+d.getDate()+"（"+wk[d.getDay()]+"）":""};
const money=(n,c)=>(c?c+" ":"")+Math.round(n).toLocaleString();
const hue=t=>HUES[t.color]||HUES["--c1"];
const hasXY=s=>!!s&&s.lat!==null&&s.lng!==null&&s.lat!==""&&s.lng!==""&&s.lat!==undefined&&isFinite(s.lat)&&isFinite(s.lng);
const km=(a,b)=>{const R=6371,r=Math.PI/180,dl=(b.lat-a.lat)*r,dn=(b.lng-a.lng)*r,x=Math.sin(dl/2)**2+Math.cos(a.lat*r)*Math.cos(b.lat*r)*Math.sin(dn/2)**2;return 2*R*Math.asin(Math.sqrt(x))};
const fmtKm=k=>k<1?Math.round(k*1000)+" m":k.toFixed(1)+" km";
const fmtM=m=>fmtKm(m/1000);
const estMin=(mode,d)=>{const m=MOVES[mode]||MOVES.walk;return Math.max(1,Math.round(d*1.3/m[1]*60+m[2]))};
const modeOf=(s,d)=>s.move&&s.move.mode||(d!=null&&d>1.5?"train":"walk");
const online=()=>navigator.onLine!==false;
const placeQ=s=>(s.name||"")+(s.addr?" "+s.addr:cur&&cur.place?" "+cur.place:"");
const gmPlace=s=>hasXY(s)?`https://www.google.com/maps/search/${encodeURIComponent(s.name||"")}/@${(+s.lat).toFixed(6)},${(+s.lng).toFixed(6)},17z`:"https://www.google.com/maps/search/?api=1&query="+encodeURIComponent(placeQ(s));
const gmNav=(a,b,mode)=>{const tm={walk:"walking",bike:"bicycling",car:"driving"}[mode]||"transit";return"https://www.google.com/maps/dir/?api=1"+(a?"&origin="+encodeURIComponent(placeQ(a)):"")+"&destination="+encodeURIComponent(placeQ(b))+"&travelmode="+tm};
const go=p=>{location.hash="#/"+p};
const tpath=(v,...x)=>"#/t/"+encodeURIComponent(cur.id)+"/"+[v,...x].join("/");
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
  t.days.forEach(d=>{d.stops=Array.isArray(d.stops)?d.stops:[];d.stops.forEach(s=>{s.id=s.id||uid();s.move=s.move||{}});if(!Array.isArray(d.notes))d.notes=[]});
  ["wish","packing","expenses","bookings"].forEach(k=>{if(!Array.isArray(t[k]))t[k]=[]});
  t.wish.forEach(s=>{s.id=s.id||uid();s.move=s.move||{}});
  t.members=Array.isArray(t.members)&&t.members.length?t.members:["我"];
  t.currency=t.currency||"NT$";t.home=t.home||"NT$";t.rate=num(t.rate)||1;
  if(!Array.isArray(t.folders))t.folders=[{id:"f-fly",name:"機票"},{id:"f-tix",name:"票券"},{id:"f-doc",name:"證件"},{id:"f-etc",name:"其他"}];
  if(!t.flyF){t.flyF=1;if(!t.folders.some(f=>f.id==="f-fly"))t.folders.unshift({id:"f-fly",name:"機票"})}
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

/* ---------- storage ---------- */
function load(){try{const o=JSON.parse(localStorage.getItem(KEY)||"null");if(o&&typeof o==="object"){trips={};Object.values(o).forEach(t=>{if(t&&t.id)trips[t.id]=norm(t)});return true}}catch(e){}return false}
function persist(){try{localStorage.setItem(KEY,JSON.stringify(trips));return true}catch(e){toast("儲存失敗：手機空間不足或瀏覽器禁止儲存");return false}}
function save(t,quiet){t.updated=Date.now();trips[t.id]=t;persist();if(!quiet)render(true)}
function remove(id){delete trips[id];persist();render();setTimeout(()=>{if(!trips[id])fsAll(id).then(fs=>Promise.all(fs.map(f=>fsDel(f.id)))).catch(()=>{})},8000)}
function mut(fn,undoMsg){const t=cur,before=clone(t);fn(t);save(t);if(undoMsg)toast(undoMsg,()=>save(norm(before)))}
function toast(msg,undo){clearTimeout(toastT);toastEl.innerHTML=`<span>${esc(msg)}</span>${undo?'<button type="button">復原</button>':""}`;toastEl.hidden=false;if(undo)toastEl.querySelector("button").onclick=()=>{undo();toastEl.hidden=true};toastT=setTimeout(()=>toastEl.hidden=true,5000)}
function netState(){sync.className="sync"+(online()?"":" off");sync.innerHTML=online()?"":"<i></i>離線中";sync.title=online()?"":"離線中，照常可用"}

/* ---------- network ---------- */
async function getJSON(url,opt={},ms=15000){
  if(!online())throw new Error("offline");
  const c=new AbortController(),tm=setTimeout(()=>c.abort(),ms);
  try{const r=await fetch(url,{...opt,signal:c.signal});if(!r.ok)throw new Error("HTTP "+r.status);return await r.json()}finally{clearTimeout(tm)}
}
async function searchPlace(q,nearP){
  const u="https://photon.komoot.io/api/?limit=10&q="+encodeURIComponent(q)+(nearP?"&lat="+(+nearP.lat).toFixed(4)+"&lon="+(+nearP.lng).toFixed(4):"");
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
function startWatch(){
  if(watchId!=null||!navigator.geolocation)return;
  watchId=navigator.geolocation.watchPosition(p=>{myPos={lat:p.coords.latitude,lng:p.coords.longitude,acc:p.coords.accuracy,t:Date.now()};updateMe()},
    e=>{toast(e.code===1?"沒有定位權限，請到手機設定允許這個網站使用位置":"暫時抓不到位置");stopWatch();softRender()},{enableHighAccuracy:true,maximumAge:5000,timeout:20000});
}
function stopWatch(){if(watchId!=null){navigator.geolocation.clearWatch(watchId);watchId=null}}
/* weather */
let wxStore={};try{wxStore=JSON.parse(localStorage.getItem(WXKEY)||"{}")||{}}catch(e){}
const wxBusy={};
const wxKey=loc=>(+loc.lat).toFixed(2)+","+(+loc.lng).toFixed(2);
function wxFetch(loc){
  const k=wxKey(loc);if(wxBusy[k])return wxBusy[k];
  wxBusy[k]=getJSON(`https://api.open-meteo.com/v1/forecast?latitude=${(+loc.lat).toFixed(3)}&longitude=${(+loc.lng).toFixed(3)}&daily=weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max&current=temperature_2m,weather_code&timezone=auto&forecast_days=16`)
    .then(j=>{wxStore[k]={t:Date.now(),j};try{localStorage.setItem(WXKEY,JSON.stringify(wxStore))}catch(e){}return wxStore[k]}).finally(()=>{delete wxBusy[k]});
  return wxBusy[k];
}
function wxFor(loc){
  if(!hasXY(loc))return null;const k=wxKey(loc),c=wxStore[k];
  if((!c||Date.now()-c.t>3*36e5)&&online()&&!wxBusy[k])wxFetch(loc).then(softRender,()=>{});
  return c||null;
}
async function ensureTz(t){const l=tripLoc(t);if(!l)return undefined;let c=wxStore[wxKey(l)];if(!c&&online()){try{c=await wxFetch(l)}catch(e){}}return c&&c.j&&c.j.timezone||undefined}
function wxDay(loc,date){
  const c=wxFor(loc);if(!c||!date)return null;const dd=c.j.daily,i=dd.time.indexOf(ymd(date));if(i<0)return{none:true,c};
  return{code:dd.weather_code[i],hi:dd.temperature_2m_max[i],lo:dd.temperature_2m_min[i],rain:dd.precipitation_probability_max[i],c};
}
const ago=t=>{const m=Math.round((Date.now()-t)/6e4);return m<1?"剛剛":m<60?m+" 分鐘前":m<1440?Math.round(m/60)+" 小時前":Math.round(m/1440)+" 天前"};
/* time zones: the destination's zone (from the weather service) so train times match local clocks */
function tripTz(t){const l=tripLoc(t);if(l)wxFor(l);const c=l&&wxStore[wxKey(l)];return c&&c.j&&c.j.timezone||undefined}
function hm(iso,tz){if(!iso)return"";try{return new Intl.DateTimeFormat("zh-TW",{hour:"2-digit",minute:"2-digit",hourCycle:"h23",timeZone:tz}).format(new Date(iso))}catch(e){const d=new Date(iso);return fmt(d.getHours()*60+d.getMinutes())}}
function tzOff(date,tz){const p=new Intl.DateTimeFormat("en-US",{timeZone:tz,hourCycle:"h23",year:"numeric",month:"2-digit",day:"2-digit",hour:"2-digit",minute:"2-digit"}).formatToParts(date),g=k=>+p.find(x=>x.type===k).value;return(Date.UTC(g("year"),g("month")-1,g("day"),g("hour"),g("minute"))-date.getTime())/6e4}
function zoned(date,min,tz){const y=date.getFullYear(),m=date.getMonth(),d=date.getDate();if(!tz)return new Date(y,m,d,0,min);try{const g=Date.UTC(y,m,d,0,min);return new Date(g-tzOff(new Date(g),tz)*6e4)}catch(e){return new Date(y,m,d,0,min)}}

/* ---------- routing (saved into the trip for offline use) ---------- */
function decodePoly(str,prec){
  const f=Math.pow(10,prec||5),out=[];let i=0,lat=0,lng=0;
  while(i<str.length){let b,s=0,r=0;do{b=str.charCodeAt(i++)-63;r|=(b&31)<<s;s+=5}while(b>=32&&i<str.length);lat+=r&1?~(r>>1):r>>1;s=0;r=0;do{b=str.charCodeAt(i++)-63;r|=(b&31)<<s;s+=5}while(b>=32&&i<str.length);lng+=r&1?~(r>>1):r>>1;out.push([lat/f,lng/f])}
  return out;
}
const thin=(pts,max=160)=>{if(pts.length<=max)return pts.map(p=>[+p[0].toFixed(5),+p[1].toFixed(5)]);const k=Math.ceil(pts.length/max),o=[];for(let i=0;i<pts.length;i+=k)o.push(pts[i]);o.push(pts[pts.length-1]);return o.map(p=>[+p[0].toFixed(5),+p[1].toFixed(5)])};
const ARW={left:"←",right:"→","slight left":"↖","slight right":"↗",straight:"↑",uturn:"↩","sharp left":"↙","sharp right":"↘"};
const DIRZ={left:"左轉",right:"右轉","slight left":"稍微靠左","slight right":"稍微靠右","sharp left":"向左急轉","sharp right":"向右急轉",straight:"直走",uturn:"迴轉"};
function osrmStep(s){
  const m=s.maneuver||{},mod=m.modifier||"",nm=s.name?"「"+s.name+"」":"",dir=DIRZ[mod]||"";let t,a=ARW[mod]||"↑";
  switch(m.type){case"depart":t="出發"+(nm?"，沿"+nm:"");a="●";break;case"arrive":t="抵達目的地";a="◎";break;
    case"roundabout":case"rotary":t="進入圓環"+(m.exit?"，從第 "+m.exit+" 個出口出去":"");a="⟳";break;
    case"exit roundabout":case"exit rotary":t="離開圓環"+(nm?"，接"+nm:"");break;
    case"fork":t=(dir||"")+"走岔路"+(nm?"，接"+nm:"");break;case"merge":t="匯入"+(nm||"道路");break;
    case"end of road":t="走到路底"+(dir||"轉彎")+(nm?"，接"+nm:"");break;
    case"new name":case"continue":t=(dir&&dir!=="直走"?dir:"繼續直走")+(nm?"，沿"+nm:"");break;
    default:t=(dir||"繼續")+(nm?"，接"+nm:"")}
  return{a,t,d:Math.round(s.distance||0)};
}
async function fetchStreet(mode,a,b){
  const prof={walk:"routed-foot",bike:"routed-bike",car:"routed-car"}[mode];
  const j=await getJSON(`https://routing.openstreetmap.de/${prof}/route/v1/driving/${(+a.lng).toFixed(6)},${(+a.lat).toFixed(6)};${(+b.lng).toFixed(6)},${(+b.lat).toFixed(6)}?steps=true&overview=full&geometries=geojson`,{},20000);
  const r=j.routes&&j.routes[0];if(!r)return{none:true,at:Date.now()};
  const steps=r.legs[0].steps.filter((s,i,arr)=>s.distance>0||i===0||i===arr.length-1).map(osrmStep);
  return{at:Date.now(),dur:r.duration,dist:r.distance,g:thin(r.geometry.coordinates.map(c=>[c[1],c[0]]),220),steps};
}
const REL={DEPART:["●","出發"],LEFT:["←","左轉"],RIGHT:["→","右轉"],SLIGHTLY_LEFT:["↖","稍微靠左"],SLIGHTLY_RIGHT:["↗","稍微靠右"],HARD_LEFT:["↙","向左急轉"],HARD_RIGHT:["↘","向右急轉"],CONTINUE:["↑","繼續直走"],UTURN_LEFT:["↩","迴轉"],UTURN_RIGHT:["↪","迴轉"],CIRCLE_CLOCKWISE:["⟳","進入圓環"],CIRCLE_COUNTERCLOCKWISE:["⟲","進入圓環"],ELEVATOR:["⇅","搭電梯"],STAIRS:["⇵","走樓梯"],ENTER_STATION:["⤓","進站"],EXIT_STATION:["⤒","出站"],FOLLOW_SIGNS:["⚑","照指標走"]};
const rname=l=>{const ok=x=>x&&!/^\d{4,}$/.test(x);const c=[l.routeShortName,l.routeLongName,l.displayName,l.tripShortName].find(ok);return c||((l.agencyName||"")+" "+(LM[l.mode]||["交通"])[0]).trim()};
async function fetchTransit(a,b,when,tf){
  const j=await getJSON(`https://api.transitous.org/api/v1/plan?fromPlace=${(+a.lat).toFixed(6)},${(+a.lng).toFixed(6)}&toPlace=${(+b.lat).toFixed(6)},${(+b.lng).toFixed(6)}&time=${encodeURIComponent(when.toISOString())}${TFM[tf]?"&transitModes="+TFM[tf]:""}`,{},25000);
  const opts=(j.itineraries||[]).slice(0,6).map(it=>({dur:it.duration,st:it.startTime,et:it.endTime,tr:it.transfers||0,legs:it.legs.map(l=>({m:l.mode,name:l.mode==="WALK"?"":rname(l),long:l.routeLongName&&l.routeLongName!==rname(l)?l.routeLongName:"",head:l.headsign||"",ag:l.agencyName||"",
    c:l.routeColor?"#"+l.routeColor:null,tc:l.routeTextColor?"#"+l.routeTextColor:null,
    from:{n:l.from.name==="START"?a.name:l.from.name,tr:l.from.track||l.from.scheduledTrack||""},to:{n:l.to.name==="END"?b.name:l.to.name,tr:l.to.track||l.to.scheduledTrack||""},
    st:l.startTime,et:l.endTime,dur:l.duration,dist:Math.round(l.distance||0),stops:(l.intermediateStops||[]).map(x=>x.name),
    steps:(l.steps||[]).filter(x=>x.distance>3||x.relativeDirection!=="CONTINUE").map(x=>{const r=REL[x.relativeDirection]||["↑","繼續"];return{a:r[0],t:r[1]+(x.streetName?"，沿「"+x.streetName+"」":""),d:Math.round(x.distance||0)}}),
    g:l.legGeometry&&l.legGeometry.points?thin(decodePoly(l.legGeometry.points,l.legGeometry.precision||5),80):[]}))}));
  opts.sort((x,y)=>new Date(x.et)-new Date(y.et));
  return{at:Date.now(),when:when.toISOString(),opts,pick:0};
}
const mainLeg=o=>o.legs.filter(l=>l.m!=="WALK").sort((x,y)=>y.dur-x.dur)[0];
const lineBadge=l=>{const lm=LM[l.m]||["交通","transit"];return`<span class="line" style="--lc:${esc(l.c||"#4b5873")};--lt:${esc(l.tc||"#fff")}">${ico(lm[1])}${esc(l.name||lm[0])}</span>`};
function segInfo(t,d,i,r){
  const s=t.days[d].stops[i],tab=tabOf(r.mode),rt=s.move.routes&&s.move.routes[rkey(tab,s.move.tf)];
  if(tab==="transit"&&rt&&rt.opts&&rt.opts.length){const o=rt.opts[rt.pick||0]||rt.opts[0],tl=o.legs.filter(l=>l.m!=="WALK");
    return{saved:true,icon:(LM[(mainLeg(o)||{}).m]||["","transit"])[1],main:esc(tl.map(l=>`${l.name||(LM[l.m]||["交通"])[0]} 坐 ${l.stops.length+1} 站`).join(" → ")||"步行"),sub:dur(o.dur/60)+(o.tr?" · 轉乘 "+o.tr+" 次":"")+" · 已存"}}
  if(tab!=="transit"&&rt&&!rt.none)return{saved:true,icon:tab,main:TABMODE[tab][0]+" "+dur(rt.dur/60),sub:fmtM(rt.dist)+" · 已存走法"};
  if(r.noLoc){const miss=[s,t.days[d].stops[i+1]].filter(x=>!hasXY(x)).map(x=>"「"+x.name+"」").join("、");return{saved:false,warn:true,icon:"pin",main:"缺少位置，查不到路線",sub:miss+" 還沒有位置，點這裡補上"}}
  const mv=MOVES[r.mode]||MOVES.walk;
  return{saved:false,icon:r.mode,main:mv[0]+(s.move.mode?"":"（預設）")+(r.mm!=null?" · "+dur(r.mm)+(r.est?"（估）":""):""),sub:(r.dist!=null?fmtKm(r.dist)+" · ":"")+"看怎麼走"};
}

/* ---------- schedule math ---------- */
function plan(t,d){
  let clock=toMin(d.startTime||"09:00");const st=d.stops,out=[];
  st.forEach((s,i)=>{
    const nat=clock,a=toMin(s.time)??clock,lv=toMin(s.leave),e=a==null?null:(lv!=null&&lv>=a?lv:a+num(s.dur)),late=s.time&&nat!=null&&a!=null&&nat>a?nat-a:0,nx=st[i+1];let mm=null,est=false,dist=null;
    if(nx){if(hasXY(s)&&hasXY(nx))dist=km(s,nx);if(s.move.min!==undefined&&s.move.min!==null&&s.move.min!=="")mm=num(s.move.min);else if(dist!=null){mm=estMin(modeOf(s,dist),dist);est=true}}
    out.push({s,a,e,mm,est,dist,late,stay:a!=null&&e!=null?e-a:num(s.dur),mode:modeOf(s,dist),noLoc:nx?!(hasXY(s)&&hasXY(nx)):false});clock=e==null?null:e+(mm||0);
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
async function departAt(t,d,i,mode){
  const date=dayDate(t,d),r=plan(t,t.days[d])[i],now=new Date();
  if(mode==="now"||!date||!r||r.e==null)return now;
  const w=zoned(date,r.e,await ensureTz(t));return w<now?now:w;
}

/* ---------- maps ---------- */
function unmountMaps(){maps.forEach(m=>{try{m.remove()}catch(e){}});maps=[]}
const pinIcon=(n,c,cls="")=>L.divIcon({className:"",html:`<div class="mk ${cls}" style="background:${c}">${esc(n)}</div>`,iconSize:cls?[22,22]:[28,28],iconAnchor:cls?[11,11]:[14,14]});
const meIcon=()=>L.divIcon({className:"",html:'<div class="me"></div>',iconSize:[18,18],iconAnchor:[9,9]});
function updateMe(){
  if(!myPos)return;
  maps.forEach(m=>{if(!m._wantMe)return;const ll=[myPos.lat,myPos.lng];if(m._me)m._me.setLatLng(ll);else{m._me=L.marker(ll,{icon:meIcon(),zIndexOffset:1000}).bindPopup("你在這裡").addTo(m);m.setView(ll,Math.max(m.getZoom(),15))}});
  const el=$("#livetxt");if(el&&el.dataset.lat){const k=km(myPos,{lat:+el.dataset.lat,lng:+el.dataset.lng});el.textContent="藍點是你。距離「"+el.dataset.name+"」直線 "+fmtKm(k)+"（誤差約 "+Math.round(myPos.acc||0)+" m）"}
}
function mountMaps(){
  document.querySelectorAll("div[data-map]").forEach(el=>{
    if(!window.L){el.innerHTML=`<div class="empty" style="height:100%;display:grid;place-items:center">地圖元件還沒載入。連上網路開一次這個 App，之後離線也能用。</div>`;return}
    const m=L.map(el,{zoomControl:true,attributionControl:true});maps.push(m);
    L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png",{maxZoom:19,crossOrigin:"anonymous",attribution:'&copy; <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap</a>'}).addTo(m);
    const kind=el.dataset.map,b=[];
    const mark=(s,n,c,cls)=>{const ll=[+s.lat,+s.lng];b.push(ll);L.marker(ll,{icon:pinIcon(n,c,cls)}).bindPopup(`<b>${esc(s.name)}</b><br><a href="${esc(gmPlace(s))}" target="_blank" rel="noopener">在 Google 地圖查看</a>`).addTo(m)};
    const addStops=(stops,color,dash)=>{const pts=[];stops.forEach((s,k)=>{if(!hasXY(s))return;pts.push([+s.lat,+s.lng]);mark(s,k+1,color||(CATS[s.cat]||CATS.sight)[1])});
      if(pts.length>1)L.polyline(pts,{color:color||"#2348d8",weight:4,opacity:.75,dashArray:dash?"8 8":null}).addTo(m)};
    m._wantMe=kind!=="day";
    if(kind==="day")addStops(cur.days[day].stops,null,true);
    else if(kind==="all")cur.days.forEach((d,i)=>{if(mapDay<0||mapDay===i)addStops(d.stops,DAYC[i%DAYC.length],false)});
    else if(kind==="stop"){const d=+el.dataset.d,i=+el.dataset.i,st=cur.days[d].stops;[i-1,i,i+1].forEach(k=>{const s=st[k];if(hasXY(s))mark(s,k+1,k===i?(CATS[s.cat]||CATS.sight)[1]:"#8a94ad")})}
    else if(kind==="route"){const d=+el.dataset.d,i=+el.dataset.i,a0=cur.days[d].stops[i],a=routeA(a0),z=cur.days[d].stops[i+1];if(hasXY(a))mark(a,"A","#2348d8");if(hasXY(z))mark(z,"B","#d9462a");
      const tab=rs.tab,rt=routeRt(a0);
      if(tab==="transit"&&rt&&rt.opts&&rt.opts[rs.open]){rt.opts[rs.open].legs.forEach(l=>{if(l.g.length>1){L.polyline(l.g,{color:l.m==="WALK"?"#5a6684":(l.c||"#2348d8"),weight:l.m==="WALK"?4:6,opacity:.9,dashArray:l.m==="WALK"?"2 8":null}).addTo(m);l.g.forEach(p=>b.push(p))}})}
      else if(tab!=="transit"&&rt&&rt.g&&rt.g.length>1){L.polyline(rt.g,{color:"#2348d8",weight:6,opacity:.85}).addTo(m);rt.g.forEach(p=>b.push(p))}
      else if(hasXY(a)&&hasXY(z))L.polyline([[+a.lat,+a.lng],[+z.lat,+z.lng]],{color:"#8a94ad",weight:3,dashArray:"6 8"}).addTo(m)}
    else if(kind==="near"){if(near.center){const c=[near.center.lat,near.center.lng];b.push(c);L.circle(c,{radius:900,color:"#2348d8",weight:1,fillOpacity:.04}).addTo(m)}
      (near.res||[]).forEach((r,k)=>{const ll=[r.lat,r.lng];b.push(ll);L.marker(ll,{icon:pinIcon(k+1,(CATS[r.cat]||CATS.sight)[1],"poi")}).bindPopup(`<b>${esc(r.name)}</b><br>${r.d!=null?esc(fmtKm(r.d)):""}`).addTo(m)})}
    if(m._wantMe&&myPos){m._me=L.marker([myPos.lat,myPos.lng],{icon:meIcon(),zIndexOffset:1000}).bindPopup("你在這裡").addTo(m);if(kind==="near")b.push([myPos.lat,myPos.lng])}
    if(b.length>1)m.fitBounds(b,{padding:[34,34],maxZoom:17});else if(b.length)m.setView(b[0],16);
    else{const l=tripLoc(cur);m.setView(l?[+l.lat,+l.lng]:[25.04,121.56],l?12:10)}
    setTimeout(()=>{if(maps.includes(m))try{m.invalidateSize()}catch(e){}},60);
  });
  updateMe();
}

/* ---------- router ---------- */
function parseHash(){
  const p=location.hash.replace(/^#\/?/,"").split("/").map(x=>{try{return decodeURIComponent(x)}catch(e){return x}});
  if(p[0]==="t"&&trips[p[1]])return{v:p[2]||"plan",id:p[1],d:p[3]!=null&&p[3]!==""?+p[3]:null,i:p[4]!=null&&p[4]!==""?+p[4]:null};
  return{v:"home"};
}
const NAV=[["plan","行程","plan"],["map","地圖","map"],["near","探索","near"],["wallet","票夾","wallet"],["money","記帳","money"],["more","更多","more"]];
const NAVOF={stop:"plan",route:"plan",wish:"more",pack:"more",info:"more",book:"more"};
const TITLES={wallet:"票夾",map:"地圖",near:"附近探索",money:"記帳分帳",more:"更多",wish:"口袋清單",pack:"行李清單",info:"票券與備忘",book:"旅遊小書",stop:"地點",route:"怎麼去"};
function softRender(){if(!sheet.hidden)return;const ae=document.activeElement;if(ae&&app.contains(ae)&&/^(INPUT|TEXTAREA|SELECT)$/.test(ae.tagName))return;render(true)}
function render(keepScroll){
  unmountMaps();
  const prevKey=R.v+"|"+R.id+"|"+R.d+"|"+R.i;R=parseHash();cur=R.id?trips[R.id]:null;
  if(!(R.v==="route"||R.v==="map"||R.v==="stop"))stopWatch();
  if(cur&&(R.v==="route"||R.v==="stop")){const dd=cur.days[R.d];if(!dd||!dd.stops[R.i]||(R.v==="route"&&!dd.stops[R.i+1])){location.replace("#/t/"+encodeURIComponent(cur.id)+"/plan");return}day=R.d}
  if(cur&&day>=cur.days.length)day=Math.max(0,cur.days.length-1);
  if(!cur)topl.innerHTML=`<button class="brand" type="button" data-a="home">${ico("plane")}旅程手帳</button>`;
  else{const top=["plan","map","near","money","more"].includes(R.v);
    topl.innerHTML=`<button class="back" type="button" data-a="${top?"home":"up"}" aria-label="${top?"回到所有旅程":"返回"}">${ico("back")}</button><div class="ttl">${R.v==="plan"?esc(cur.title):TITLES[R.v]||""}${R.v==="plan"?"":`<small>${esc(cur.title)}</small>`}</div>`}
  if(cur){const act=NAVOF[R.v]||R.v;bnav.innerHTML=NAV.map(([k,v,ic])=>`<a href="#/t/${encodeURIComponent(cur.id)}/${k}" ${act===k?'aria-current="page"':""}>${ico(ic)}${v}</a>`).join("");bnav.hidden=false;document.body.classList.add("has-nav")}
  else{bnav.hidden=true;document.body.classList.remove("has-nav")}
  const V={wallet:vWallet,plan:vPlan,map:vMap,near:vNear,money:vMoney,more:vMore,wish:vWish,pack:vPack,info:vInfo,book:vBook,stop:vStop,route:vRoute};
  app.innerHTML=cur?(V[R.v]||vPlan)(cur):vHome();
  mountMaps();
  if(R.v==="route")autoRoute();
  if(R.v==="wallet")fillWallet();
  if(!keepScroll&&prevKey!==R.v+"|"+R.id+"|"+R.d+"|"+R.i)scrollTo(0,0);
}

/* ---------- views ---------- */
function vHome(){
  const list=Object.values(trips).sort((a,b)=>(a.start||"9").localeCompare(b.start||"9"));
  const up=list.map(t=>[t,status(t)]).filter(x=>x[1].k==="live"||x[1].k==="soon").sort((a,b)=>(a[1].k==="live"?-1:a[1].n)-(b[1].k==="live"?-1:b[1].n))[0];
  let lastBk="";try{lastBk=localStorage.getItem("tripbook.backup")||""}catch(e){}
  const hr=new Date().getHours(),hi=hr<11?"早安":hr<18?"午安":"晚安";
  return`<div class="row between"><div><p class="sub">${hi}，準備去哪裡？</p><h1>我的旅程</h1></div><button class="btn pri" data-a="newtrip">${ico("plus")}新增</button></div>
  ${up?`<a class="cover home-hero" style="--tc:${hue(up[0])};text-decoration:none" href="#/t/${encodeURIComponent(up[0].id)}/plan">${land(up[0])}<div class="tx"><span class="chip ${up[1].k==="live"?"live":""}" style="justify-self:start">${up[1].k==="live"?"旅行中":"下一趟旅程"}</span>
  <div class="big">${up[1].k==="live"?"Day "+(up[1].d+1):up[1].n+'<span style="font-size:.4em"> 天後</span>'}</div><div style="font-size:clamp(22px,3vw,30px);font-weight:900;line-height:1.2">${esc(up[0].title)}</div><div>${esc(up[0].place||"")} · ${esc(up[0].start||"")} 出發 · ${up[0].days.length} 天</div></div></a>`:""}
  ${list.length?`<div class="sect"><h3>所有旅程 <span class="note">${list.length}</span></h3><div class="list">${list.map(t=>{const st=status(t),n=t.days.reduce((a,d)=>a+d.stops.length,0),ed=dayDate(t,t.days.length-1);return`<div class="trow"><a class="cover thumb" style="--tc:${hue(t)}" href="#/t/${encodeURIComponent(t.id)}/plan" aria-hidden="true" tabindex="-1">${land(t)}</a>
  <a class="tinfo" href="#/t/${encodeURIComponent(t.id)}/plan"><span class="nm">${esc(t.title||"未命名旅程")}${t.example?' <span class="chip">範例</span>':""}</span><span class="note">${esc(t.place||"未填目的地")}${t.start?" · "+esc(t.start.slice(5).replace("-","/"))+(ed?"–"+(ed.getMonth()+1)+"/"+ed.getDate():""):""} · ${t.days.length} 天 · ${n} 個地點</span><span><span class="chip ${st.k==="live"?"live":st.k==="past"?"":"soon"}">${esc(st.txt)}</span></span></a>
  <button class="more-btn" data-a="tmenu" data-id="${esc(t.id)}" aria-label="${esc(t.title)} 的選項">${ico("etc")}</button></div>`}).join("")}</div></div>`
  :`<div class="empty"><p style="font-size:18px;color:var(--ink);margin:0 0 6px">還沒有旅程</p><p style="margin:0">按「新增旅程」建立第一趟，或匯入備份檔。</p></div>`}
  <div class="card"><h3>備份與匯入</h3><p class="note" style="margin:0">資料只存在這支手機。${lastBk?"上次備份："+esc(lastBk)+"。":"建議出發前備份一次。"}換手機或清除瀏覽器資料前，記得先備份。</p><div class="row"><button class="btn" data-a="backup">${ico("save")}下載備份檔</button><button class="btn" data-a="import">${ico("copy")}匯入</button></div></div>`;
}
function dayStrip(t){const st=status(t);return`<div class="days" role="group" aria-label="選擇日期">${t.days.map((x,i)=>`<button class="day" aria-pressed="${i===day}" data-a="day" data-i="${i}">${st.k==="live"&&st.d===i?"<i>今天</i>":""}<b>Day ${i+1}</b><span>${esc(dayLabel(t,i)||x.title||"")}</span></button>`).join("")}<button class="day" data-a="addday"><b>＋</b><span>加一天</span></button></div>`}
function wxLine(t){
  const loc=tripLoc(t,day),date=dayDate(t,day);if(!loc||!date)return"";
  const w=wxDay(loc,date);if(!w||w.none)return"";const x=WMO(w.code);
  return`<span class="chip">${ico(x[1])}${x[0]} ${Math.round(w.lo)}–${Math.round(w.hi)}° · 降雨 ${w.rain??"—"}%</span>`;
}
function vPlan(t){
  const st=status(t),nStops=t.days.reduce((a,d)=>a+d.stops.length,0),budget=t.days.reduce((a,d)=>a+d.stops.reduce((b,s)=>b+num(s.cost),0),0),endD=dayDate(t,t.days.length-1),loc=tripLoc(t);
  let strip="";if(loc&&t.start){const ws=t.days.map((d,i)=>{const w=wxDay(tripLoc(t,i)||loc,dayDate(t,i));return w&&!w.none?`<span>D${i+1} ${WMO(w.code)[0]} ${Math.round(w.lo)}–${Math.round(w.hi)}°</span>`:""}).join("");if(ws)strip=`<div class="wx-strip">${ws}</div>`}
  const d=t.days[day],rows=plan(t,d),live=st.k==="live"&&st.d===day,nextI=live?d.stops.findIndex(s=>!s.done):-1;
  const dk=dayKm(d),endT=rows.length?rows[rows.length-1].e:null,cost=d.stops.reduce((a,s)=>a+num(s.cost),0);
  const segIdx=rows.map((r,i)=>i).filter(i=>i<rows.length-1&&rows[i].dist!=null),savedN=segIdx.filter(i=>segInfo(t,day,i,rows[i]).saved).length;
  const li=rows.map((r,i)=>{const s=r.s,c=CATS[s.cat]||CATS.sight,nx=d.stops[i+1];
    let seg="";if(nx){const sg=segInfo(t,day,i,r);seg=`<div style="grid-column:1/3"></div><div class="seg"><a href="${tpath("route",day,i)}" class="${sg.saved?"saved":sg.warn?"warn":""}"><span class="si">${ico(sg.icon)}</span><span class="sx"><span>${sg.main}</span><small>${esc(sg.sub)}</small></span>${sg.saved?ico("check","ok"):ico("chev")}</a></div>`}
    return`<li class="stop${i===rows.length-1?" last":""}${s.done?" done":""}${i===nextI?" next":""}" style="--cc:${c[1]}"><div class="t">${fmt(r.a)}<small>${r.e!=null&&r.stay?"至 "+fmt(r.e):""}</small></div>
    <div class="rail"><button class="pin" data-a="done" data-i="${i}" aria-label="${s.done?"取消已去":"標記已去"}">${ico(s.done?"check":s.cat||"sight")}</button></div>
    <a class="scard" href="${tpath("stop",day,i)}" style="text-decoration:none"><span class="nm"><span>${esc(s.name||"未命名地點")}</span>${i===nextI?'<span class="chip live">下一站</span>':ico("chev")}</span>
    <span class="meta"><b style="color:${c[1]}">${c[0]}</b>${r.stay?`<span>停留 ${dur(r.stay)}</span>`:""}${num(s.cost)?`<span class="num">${esc(money(num(s.cost),t.currency))}</span>`:""}</span>${s.time||s.leave||r.late||!hasXY(s)?`<span class="flags">${s.time?`<span class="chip">固定 ${esc(s.time)} 抵達</span>`:""}${s.leave?`<span class="chip">固定 ${esc(s.leave)} 出發</span>`:""}${r.late?`<span class="chip warn">時間太趕，可能晚到 ${dur(r.late)}</span>`:""}${!hasXY(s)?'<span class="chip warn">沒有位置，點進去補上</span>':""}</span>`:""}
    ${s.note?`<span class="memo ${s.imp?"imp":"note"}">${s.imp?ico("alert"):""}${esc(s.note)}</span>`:""}</a>${seg}</li>`}).join("");
  const notes=[...(d.notes||[])].map((n,k)=>({...n,k})).sort((x,y)=>(y.imp?1:0)-(x.imp?1:0));
  const nb=notes.length?`<div class="dnotes">${notes.map(n=>`<button class="dnote${n.imp?" imp":""}" data-a="dnote" data-i="${n.k}">${ico(n.imp?"alert":"note")}<span>${n.imp?"<b>重要</b>":""}${esc(n.text)}</span></button>`).join("")}</div>`:"";
  return`<div class="cover thero" style="--tc:${hue(t)}">${land(t)}<div class="tx"><div class="row between"><span class="chip ${st.k==="live"?"live":""}">${esc(st.txt)}</span><button class="btn sm" data-a="tripedit" style="background:rgba(255,255,255,.2);border-color:rgba(255,255,255,.35);color:#fff">${ico("edit")}編輯</button></div>
  <h1>${esc(t.title||"未命名旅程")}</h1><div>${esc(t.place||"")}${t.start?" · "+esc(t.start)+(endD?" – "+ymd(endD):""):""}</div>
  <div class="stats"><span><b>${t.days.length}</b>天</span><span><b>${nStops}</b>個地點</span><span><b>${esc(money(budget,""))}</b>預算 ${esc(t.currency)}</span></div>${strip}</div></div>
  ${dayStrip(t)}
  <div class="dayhead"><div><h2>Day ${day+1}${d.title?"・"+esc(d.title):""}</h2><div class="note">${esc(dayLabel(t,day))} · ${esc(d.startTime||"09:00")} 出發${endT!=null&&rows.length?" · 約 "+fmt(endT)+" 結束":""} · ${d.stops.length} 站${dk?" · "+fmtKm(dk):""}${cost?" · "+esc(money(cost,t.currency)):""}</div></div>
  <div class="row" style="gap:6px">${wxLine(t)}${segIdx.length?`<span class="chip ${savedN===segIdx.length?"ok":""}">${ico("offline")}路線已存 ${savedN}/${segIdx.length}</span>`:""}</div>
  <div class="tools"><button class="btn sm pri" data-a="add">${ico("plus")}新增地點</button>${segIdx.length&&savedN<segIdx.length?`<button class="btn sm" data-a="prep">${ico("offline")}存下今天的路線</button>`:""}<button class="btn sm" data-a="opt">${ico("magic")}最順路線</button><button class="btn sm" data-a="dnote">${ico("note")}加筆記</button><button class="btn sm" data-a="dayedit">${ico("gear")}本日設定</button></div></div>
  ${nb}
  ${d.stops.length?`<ol class="route">${li}</ol>`:`<div class="empty">這天還沒有安排。按「新增地點」搜尋，或到「探索」、「口袋清單」挑幾個加進來。</div>`}
  <div class="card"><div class="row between"><h3>Day ${day+1} 路線圖</h3><a class="btn sm ghost" href="${tpath("map")}">看大地圖</a></div><div class="fig" data-map="day"></div></div>`;
}
function vStop(t){
  const d=R.d,i=R.i,s=t.days[d].stops[i],rows=plan(t,t.days[d]),r=rows[i],c=CATS[s.cat]||CATS.sight,st=t.days[d].stops;
  const segCard=(k,label)=>{const sg=segInfo(t,d,k,rows[k]);return`<a class="item" href="${tpath("route",d,k)}" style="--cc:${sg.warn?"#d9462a":"#4b5873"}"><div class="ico">${ico(sg.icon)}</div><div><div class="nm">${label}</div><div class="note">${sg.main} · ${esc(sg.sub)}</div></div>${ico("chev")}</a>`};
  return`<div class="shero" style="--cc:${c[1]}"><div class="row" style="gap:6px"><span class="chip">${ico(s.cat||"sight")}${c[0]}</span><span class="chip">Day ${d+1}${dayLabel(t,d)?" · "+esc(dayLabel(t,d)):""}</span>${s.done?'<span class="chip">已去過</span>':""}</div>
  <h1>${esc(s.name)}</h1><div class="num" style="font-size:18px">${fmt(r.a)}${r.e!=null&&r.stay?" – "+fmt(r.e):""}${r.stay?`<span style="font-size:14px;opacity:.85">　停留 ${dur(r.stay)}</span>`:""}</div>${s.addr?`<div style="opacity:.9">${esc(s.addr)}</div>`:""}</div>
  <div class="acts4"><a href="${esc(gmNav(null,s,"transit"))}" target="_blank" rel="noopener">${ico("nav")}導航過去</a><a href="${esc(gmPlace(s))}" target="_blank" rel="noopener">${ico("pin")}看地圖</a><button data-a="donehere">${ico("check")}${s.done?"取消已去":"標記已去"}</button><button data-a="editstop">${ico("edit")}編輯</button></div>
  ${hasXY(s)?`<div class="card"><div class="row between"><h3>位置</h3><button class="btn sm" data-a="livetoggle">${ico("near")}${watchId!=null?"停止定位":"顯示我的位置"}</button></div><div class="fig mid" data-map="stop" data-d="${d}" data-i="${i}"></div>${watchId!=null?`<div class="live"><i></i><span id="livetxt" data-lat="${s.lat}" data-lng="${s.lng}" data-name="${esc(s.name)}">定位中…</span></div>`:""}</div>`:`<div class="card"><h3>還沒有位置</h3><p class="note" style="margin:0">按「編輯」搜尋這個地點，就能看地圖、查怎麼去。</p></div>`}
  <div class="card"><div class="row between"><h3>時間安排</h3><button class="btn sm" data-a="stoptime">${ico("edit")}調整時間</button></div>
  <div class="tgrid"><div><span class="note">抵達</span><b class="num">${fmt(r.a)||"—"}</b><span class="note">${s.time?"固定時間":"接續上一站"}</span></div><div><span class="note">停留</span><b class="num">${r.stay?dur(r.stay):"—"}</b><span class="note">${s.leave?"依出發時間算":"自訂長度"}</span></div><div><span class="note">出發</span><b class="num">${fmt(r.e)||"—"}</b><span class="note">${s.leave?"固定時間":"抵達＋停留"}</span></div></div>
  ${r.late?`<div class="chip warn" style="justify-self:start;white-space:normal">照前面的行程，預計 ${fmt(r.a+r.late)} 才到，比設定的 ${esc(s.time)} 晚 ${dur(r.late)}</div>`:""}</div>
  <div class="card"><h3>資訊</h3><dl class="kv" style="margin:0">${num(s.cost)?`<dt>花費</dt><dd class="num">${esc(money(num(s.cost),t.currency))}</dd>`:""}<dt>備註</dt><dd style="white-space:pre-wrap"${s.imp&&s.note?' class="memo imp"':""}>${s.imp&&s.note?ico("alert"):""}${esc(s.note||"—")}</dd></dl></div>
  ${i>0?`<div class="sect"><h3>怎麼過來</h3><div class="list">${segCard(i-1,"從上一站「"+esc(st[i-1].name)+"」過來")}</div></div>`:""}`;
}
const curTabX=(a,r)=>tabOf(modeOf(a,r.dist));
const meStop=()=>rs.me?{name:"我現在的位置",lat:rs.me.lat,lng:rs.me.lng,me:1}:null;
const routeA=a=>rs.from==="me"&&rs.me?meStop():a;
const routeRt=a=>rs.from==="me"?rs.live[rkey(rs.tab,rs.tf)]:a.move.routes&&a.move.routes[rkey(rs.tab,rs.tf)];
function vRoute(t){
  const d=R.d,i=R.i,a0=t.days[d].stops[i],b=t.days[d].stops[i+1],rows=plan(t,t.days[d]),r0=rows[i];
  const key=t.id+"|"+a0.id+"|"+b.id;if(rs.key!==key){const tf=a0.move.tf||"all",x=a0.move.routes&&a0.move.routes[TK[tf]];rs={key,tab:tabOf(r0.mode),tf,busy:false,err:"",open:x&&x.pick||0,when:"plan",from:"prev",me:null,live:{}}}
  const me=rs.from==="me",a=routeA(a0),r=me?{...r0,dist:hasXY(b)?km(a,b):null,e:null,mm:null}:r0;
  const tab=rs.tab,rt=routeRt(a0),usingThis=!me&&(tab==="transit"?(curTabX(a0,r0)==="transit"&&(a0.move.tf||"all")===rs.tf):curTabX(a0,r0)===tab),both=hasXY(a)&&hasXY(b),tz=tripTz(t);
  let body="";
  if(me&&!rs.me)body=`<div class="empty">${rs.busy?"定位中…":esc(rs.err||"按上面「我現在的位置」開始定位。")}</div>`;
  else if(!both)body=`<div class="card"><h3>${[a,b].filter(x=>!hasXY(x)).map(x=>"「"+esc(x.name)+"」").join("、")}還沒有位置</h3><p class="note" style="margin:0">兩個地點都要有位置才能查路線，跟距離遠近無關。補上位置後，大眾運輸、步行、單車、開車都能查。</p><div class="row">${[[a,i],[b,i+1]].filter(x=>!hasXY(x[0])).map(x=>`<button class="btn pri" data-a="fixloc" data-i="${x[1]}">${ico("search")}替「${esc(x[0].name)}」找位置</button>`).join("")}</div></div>`;
  else if(rs.busy)body=`<div class="empty">正在查詢路線…</div>`;
  else if(rs.err&&!rt)body=`<div class="empty">${esc(rs.err)}<div class="row" style="justify-content:center;margin-top:10px"><button class="btn" data-a="rfetch">再試一次</button></div></div>`;
  else if(!rt)body=`<div class="empty">${online()?"還沒查過這段路線。":"離線中，這段路線還沒存下來。連上網路後再查。"}${online()?`<div class="row" style="justify-content:center;margin-top:10px"><button class="btn pri" data-a="rfetch">查詢路線</button></div>`:""}</div>`;
  else if(tab==="transit"){
    if(!rt.opts.length)body=`<div class="empty">${rs.tf==="bus"?"找不到只搭公車的路線。這個城市的公車時刻表可能還沒公開。":rs.tf==="rail"?"找不到只搭電車・地鐵的路線。這個城市的鐵路時刻表可能還沒公開（例如台北捷運目前沒有）。":"這段找不到大眾運輸資料。這個城市可能還沒有公開時刻表（例如台北捷運目前沒有）。"}<br>請按下面「在 Google 地圖查」。</div>`;
    else{if(!rt.opts[rs.open])rs.open=0;const o=rt.opts[rs.open];
      body=`<div class="list">${rt.opts.map((x,k)=>`<button class="opt" aria-pressed="${k===rs.open}" data-a="ropen" data-i="${k}"><div class="row between"><span class="big">${dur(x.dur/60)}</span><span class="num">${hm(x.st,tz)} → ${hm(x.et,tz)}</span></div>
      <div class="chain">${x.legs.map(l=>l.m==="WALK"?`<span class="note">${ico("walk")}${Math.max(1,Math.round(l.dur/60))}</span>`:lineBadge(l)).join('<span class="note">›</span>')}</div>
      <div class="note">${x.tr?"轉乘 "+x.tr+" 次":"不用轉乘"} · 步行 ${dur(x.legs.filter(l=>l.m==="WALK").reduce((s,l)=>s+l.dur,0)/60)}${k===(rt.pick||0)&&usingThis?' · <b style="color:var(--sky)">目前使用</b>':""}</div></button>`).join("")}</div>
      <div class="card"><div class="row between"><h3>方案 ${rs.open+1} 怎麼搭</h3>${me?"":(rt.pick||0)!==rs.open||!usingThis?`<button class="btn sm pri" data-a="ruse">使用這個方案</button>`:'<span class="chip ok">目前使用</span>'}</div>
      <ol class="legs">${o.legs.map(l=>{
        if(l.m==="WALK")return`<li class="leg walk"><span class="lt">${hm(l.st,tz)}</span><span class="lr"><span class="dot"></span></span><div class="lb"><b>${esc(l.from.n)}</b><span class="note">${ico("walk")} 步行 ${dur(Math.max(1,l.dur/60))}${l.dist?"（"+fmtM(l.dist)+"）":""}，到「${esc(l.to.n)}」</span>${l.steps.length?`<details><summary>看走法（${l.steps.length} 步）</summary><ol>${l.steps.map(x=>`<li>${esc(x.t)}${x.d?" "+fmtM(x.d):""}</li>`).join("")}</ol></details>`:""}</div></li>`;
        const lm=LM[l.m]||["交通","transit"];
        return`<li class="leg" style="--lc:${esc(l.c||"#4b5873")}"><span class="lt">${hm(l.st,tz)}</span><span class="lr"><span class="dot"></span></span><div class="lb"><b>${esc(l.from.n)}</b>${l.from.tr?`<span class="note">${esc(l.from.tr)} 號月台／站牌</span>`:""}
        <div class="row" style="gap:6px">${lineBadge(l)}${l.head?`<span class="note">往 ${esc(l.head)}</span>`:""}</div>${(()=>{const x=[l.long,l.ag&&!(l.name||"").includes(l.ag)?l.ag:""].filter(Boolean).join(" · ");return x?`<span class="note">${esc(x)}</span>`:""})()}
        <span>${lm[0]}・坐 <b>${l.stops.length+1}</b> 站 · ${dur(Math.max(1,l.dur/60))}</span>
        ${l.stops.length?`<details><summary>經過的 ${l.stops.length} 站</summary><ol>${l.stops.map(x=>`<li>${esc(x)}</li>`).join("")}</ol></details>`:""}
        <span class="note">在「${esc(l.to.n)}」下車（${hm(l.et,tz)}）${l.to.tr?"，"+esc(l.to.tr)+" 號月台":""}</span></div></li>`}).join("")}
      <li class="leg"><span class="lt">${hm(o.et,tz)}</span><span class="lr"><span class="dot" style="border-color:var(--coral)"></span></span><div class="lb"><b>抵達 ${esc(b.name)}</b></div></li></ol></div>`}
  } else {
    if(rt.none)body=`<div class="empty">找不到${TABMODE[tab][0]}路線，請用 Google 地圖查。</div>`;
    else body=`<div class="card"><div class="row between"><div><div class="total">${dur(rt.dur/60)}</div><div class="note">${TABMODE[tab][0]} · ${fmtM(rt.dist)}</div></div>${me?"":!usingThis||num(a0.move.min)!==Math.round(rt.dur/60)?`<button class="btn sm pri" data-a="ruse">使用這個方式</button>`:'<span class="chip ok">目前使用</span>'}</div>
    <ol class="steps">${rt.steps.map(x=>`<li><span class="ar">${esc(x.a)}</span><span>${esc(x.t)}</span><em>${x.d?fmtM(x.d):""}</em></li>`).join("")}</ol></div>`;
  }
  const date=dayDate(t,d),whenTxt=date&&r.e!=null?dayLabel(t,d)+" "+fmt(r.e):"現在";
  const arr=r.mm!=null&&r.e!=null?r.e+r.mm:null,plus=arr!=null&&Math.floor(arr/1440)>Math.floor(r.e/1440)?"（隔天）":"";
  return`<div class="chips sm" role="group" aria-label="從哪裡出發"><span class="note" style="align-self:center;flex:none">從哪出發</span><button aria-pressed="${!me}" data-a="rfrom" data-k="prev">上一站「${esc(a0.name)}」</button><button aria-pressed="${me}" data-a="rfrom" data-k="me">${ico("near")}我現在的位置</button></div>
  <div class="card"><div class="row" style="gap:8px;flex-wrap:nowrap"><span class="chip" style="background:#2348d8;color:#fff">A</span><b style="flex:1">${esc(a.name)}</b>${me&&rs.me?`<button class="btn sm ghost" data-a="rfrom" data-k="me">重新定位</button>`:""}</div><div class="row" style="gap:8px;flex-wrap:nowrap"><span class="chip" style="background:#d9462a;color:#fff">B</span><b style="flex:1">${esc(b.name)}</b></div>
  <div class="note">${r.dist!=null?"直線 "+fmtKm(r.dist)+" · ":""}${r.e!=null?"預計 "+fmt(r.e)+" 出發":""}${arr!=null?"，約 "+fmt(arr)+plus+" 到":""}${me&&rs.me?"從你剛剛定位的地方出發（誤差約 "+Math.round(rs.me.acc||0)+" m）":""}</div>${me&&r.dist>300?`<div class="chip warn" style="white-space:normal">你現在離「${esc(b.name)}」很遠，大概還沒到當地。到了當地再用這個選項比較準。</div>`:""}</div>
  <div class="modes" role="group" aria-label="交通方式">${Object.entries(TABMODE).map(([k,v])=>`<button aria-pressed="${tab===k}" data-a="rtab" data-k="${k}">${ico(v[1])}${v[0]}</button>`).join("")}</div>
  ${tab==="transit"&&both?`<div class="seg3" role="group" aria-label="大眾運輸種類">${Object.entries(TFN).map(([k,v])=>`<button aria-pressed="${rs.tf===k}" data-a="rtf" data-k="${k}">${v}</button>`).join("")}</div>`:""}
  ${tab==="transit"&&both&&online()&&!me?`<div class="chips sm"><span class="note" style="align-self:center;flex:none">出發時間</span><button aria-pressed="${rs.when==="plan"}" data-a="rwhen" data-k="plan">依行程時間（${esc(whenTxt)}）</button><button aria-pressed="${rs.when==="now"}" data-a="rwhen" data-k="now">現在出發</button></div>`:""}
  ${body}
  ${both?`<div class="card"><div class="row between"><h3>路線地圖</h3><button class="btn sm" data-a="livetoggle">${ico("near")}${watchId!=null?"停止定位":"顯示我的位置"}</button></div><div class="fig mid" data-map="route" data-d="${d}" data-i="${i}"></div>${watchId!=null?`<div class="live"><i></i><span id="livetxt" data-lat="${b.lat}" data-lng="${b.lng}" data-name="${esc(b.name)}">定位中…</span></div>`:""}
  <p class="note" style="margin:0">沒網路時，存下來的路線和你的位置（藍點）照樣會顯示。看過的地圖區域會存在手機裡，出發前把這段地圖放大看一遍最保險。</p></div>`:""}
  <div class="row"><a class="btn" href="${esc(gmNav(me?null:a,b,tab==="transit"?"transit":tab))}" target="_blank" rel="noopener">${ico("nav")}在 Google 地圖查</a>${rt&&online()?`<button class="btn ghost" data-a="rfetch">重新查詢</button>`:""}</div>
  <p class="note" style="margin:0">${me?"從目前位置查的路線只是臨時查看，不會存進行程。":rt?"這段路線存於 "+ago(rt.at)+"，離線也能看。":""}${tab==="transit"?"大眾運輸資料來自 Transitous（社群維護的開放時刻表，部分城市沒有資料）。時間是當地時間。":"路線資料來自 OpenStreetMap（FOSSGIS 路線服務）。"}</p>`;
}
function autoRoute(){
  const a0=cur.days[R.d].stops[R.i],a=routeA(a0),b=cur.days[R.d].stops[R.i+1];
  if(rs.busy||rs.err||(rs.from==="me"&&!rs.me)||!hasXY(a)||!hasXY(b)||!online())return;
  if(routeRt(a0))return;
  fetchRoute();
}
async function fetchRoute(){
  const t=cur,d=R.d,i=R.i,a0=t.days[d].stops[i],me=rs.from==="me",a=routeA(a0),b=t.days[d].stops[i+1],tab=rs.tab,tf=rs.tf,key=rs.key,when=me?"now":rs.when;
  rs.busy=true;rs.err="";render(true);
  try{const data=tab==="transit"?await fetchTransit(a,b,await departAt(t,d,i,when),tf):await fetchStreet(tab,a,b);
    if(me){if(rs.key===key){rs.live[rkey(tab,tf)]=data;rs.open=0;rs.busy=false;if(R.v==="route")render(true)}return}
    const tt=trips[t.id],s=tt&&tt.days[d]&&tt.days[d].stops.find(x=>x.id===a0.id);
    if(s){s.move.routes={...(s.move.routes||{}),[rkey(tab,tf)]:data};if(rs.key===key)rs.open=0;save(tt,true)}}
  catch(e){if(rs.key===key)rs.err=online()?"路線服務暫時沒有回應，稍後再試，或用 Google 地圖查。":"離線中，連上網路才能查新路線。"}
  if(rs.key===key){rs.busy=false;if(R.v==="route")render(true)}
}
async function prepDay(){
  const t=cur,d=day,st=t.days[d].stops;let n=0,f=0,none=0;
  if(!online()){toast("離線中，連上網路才能存路線");return}
  for(let i=0;i<st.length-1;i++){
    const a=st[i],b=st[i+1];if(!hasXY(a)||!hasXY(b))continue;
    const r=plan(t,t.days[d])[i],tab=tabOf(r.mode),tf=a.move.tf||"all",rk=rkey(tab,tf);if(a.move.routes&&a.move.routes[rk])continue;
    toast("正在存第 "+(i+1)+" 段路線…");
    try{const data=tab==="transit"?await fetchTransit(a,b,await departAt(t,d,i,"plan"),tf):await fetchStreet(tab,a,b);
      a.move.routes={...(a.move.routes||{}),[rk]:data};
      if(tab==="transit"){if(data.opts.length){const o=data.opts[0];a.move.mode=(mainLeg(o)||{}).m==="BUS"?"bus":"train";a.move.min=Math.round(o.dur/60)}else none++}
      else if(!data.none){a.move.mode=tab;a.move.min=Math.round(data.dur/60)}
      save(t,true);n++}catch(e){f++}
    await new Promise(r=>setTimeout(r,400));
  }
  render(true);toast((f?"存好 "+n+" 段，"+f+" 段沒成功，可以再按一次":"已存好 "+n+" 段路線，離線也能看")+(none?"；"+none+" 段沒有大眾運輸資料":""));
}
function vMap(t){
  const miss=t.days.flatMap((d,i)=>d.stops.filter(s=>!hasXY(s)).map(s=>"Day "+(i+1)+" "+s.name));
  return`<div class="chips"><button aria-pressed="${mapDay<0}" data-a="mapday" data-i="-1">全部</button>${t.days.map((d,i)=>`<button aria-pressed="${mapDay===i}" data-a="mapday" data-i="${i}"><span style="width:10px;height:10px;border-radius:50%;background:${DAYC[i%DAYC.length]}"></span>Day ${i+1}</button>`).join("")}<button data-a="livetoggle" aria-pressed="${watchId!=null}">${ico("near")}${watchId!=null?"定位中":"我在哪"}</button></div>
  <div class="fig full" data-map="all"></div>
  ${miss.length?`<p class="note" style="margin:0">沒有位置、不會畫在圖上：${esc(miss.join("、"))}</p>`:""}
  <p class="note" style="margin:0">看過的地圖區域會存在手機裡，離線也看得到。</p>`;
}
function vNear(t){
  const tgt=status(t).k==="live"?status(t).d:day;
  return`<p class="sub">找周邊的餐廳、景點、便利商店，直接加進行程。需要網路。</p>
  <div class="row"><button class="btn pri" data-a="nearme">${ico("near")}用我現在的位置</button><button class="btn" data-a="neartrip">${ico("pin")}用 Day ${day+1} 的位置</button></div>
  <div class="chips" role="group" aria-label="類別">${Object.entries(NEAR).map(([k,v])=>`<button aria-pressed="${near.cat===k}" data-a="nearcat" data-k="${k}">${v[0]}</button>`).join("")}</div>
  <form id="nearform" class="row" style="flex-wrap:nowrap"><input type="search" id="nearq" placeholder="或直接搜尋名稱，例如：一蘭拉麵" value="${esc(near.q)}"><button class="btn" aria-label="搜尋">${ico("search")}</button></form>
  ${near.center||near.res?`<div class="fig mid" data-map="near"></div>`:""}
  ${near.busy?`<div class="empty">搜尋中…</div>`:near.res?(near.res.length?`<p class="note" style="margin:0">${esc(near.src)}，共 ${near.res.length} 個，加入的地點會放到 Day ${tgt+1}</p><div class="list">${near.res.map((r,i)=>{const c=CATS[r.cat]||CATS.sight;return`<div class="item" style="--cc:${c[1]}"><div class="ico" style="font:700 13px var(--num)">${i+1}</div><div><div class="nm">${esc(r.name)}</div><div class="note">${r.d!=null?esc(fmtKm(r.d))+" · ":""}${esc(r.orig||r.kind||r.addr||"")}${r.hours?" · "+esc(r.hours):""}</div></div>
  <div class="row" style="gap:6px;justify-content:flex-end;flex-wrap:nowrap"><button class="btn sm pri" data-a="nearadd" data-i="${i}" data-d="${tgt}">加到 D${tgt+1}</button><button class="btn sm" data-a="nearwish" data-i="${i}" aria-label="放進口袋清單">${ico("wish")}</button></div></div>`}).join("")}</div>`:`<div class="empty">附近找不到這類地點，換個類別試試。</div>`):`<div class="empty">先選「用我現在的位置」或「用 Day ${day+1} 的位置」，再選類別。</div>`}`;
}
function vMore(t){
  const done=t.packing.filter(p=>p.done).length,ios=/iphone|ipad|ipod/i.test(navigator.userAgent),standalone=matchMedia("(display-mode: standalone)").matches||navigator.standalone;
  const it=(href,ic,cc,name,sub,a)=>`<${a?"button":"a"} class="item" ${a?`data-a="${a}"`:`href="${href}"`} style="--cc:${cc}"><div class="ico">${ico(ic)}</div><div><div class="nm">${name}</div><div class="note">${sub}</div></div>${ico("chev")}</${a?"button":"a"}>`;
  return`<div class="list menu">${it(tpath("wish"),"wish","#d9462a","口袋清單",t.wish.length+" 個還沒排進行程的地點")}${it(tpath("pack"),"pack","#0e7c66","行李清單",done+"/"+t.packing.length+" 已打包")}${it(tpath("info"),"info","#7a3fd0","票券與備忘",t.bookings.length+" 筆訂位資料")}${it(tpath("book"),"book","#b0620c","旅遊小書","一頁看完整趟行程")}</div>
  <div class="list menu">${it("","edit","#2348d8","編輯旅程","名稱、日期、目的地、封面顏色","tripedit")}${it("","copy","#4b5873","分享文字行程","可貼到 LINE","share")}${it("","save","#4b5873","下載這趟的檔案","傳給旅伴匯入","exportone")}</div>
  ${standalone?"":`<div class="card"><h3>安裝到手機，離線也能用</h3><p class="note" style="margin:0">${ios?"在 Safari 按下方的分享按鈕，選「加入主畫面」。":"在 Chrome 選單選「安裝應用程式」或「加到主畫面」。"}</p></div>`}`;
}
function bestDay(t,s){
  if(!hasXY(s)){let b=0;t.days.forEach((d,i)=>{if(d.stops.length<t.days[b].stops.length)b=i});return b}
  let b=-1,bd=1e9;t.days.forEach((d,i)=>d.stops.forEach(x=>{if(hasXY(x)){const k=km(s,x);if(k<bd){bd=k;b=i}}}));
  return b<0?0:b;
}
function vWish(t){
  return`<div class="row between"><p class="sub" style="flex:1">還沒決定哪天去的地點先放這裡，會建議最順路的那一天。</p><button class="btn pri" data-a="wishadd">${ico("plus")}加入</button></div>
  ${t.wish.length?`<div class="list">${t.wish.map((s,i)=>{const c=CATS[s.cat]||CATS.sight,b=bestDay(t,s);return`<div class="item" style="--cc:${c[1]}"><div class="ico">${ico(s.cat||"sight")}</div><div><div class="nm">${esc(s.name)}</div><div class="note">${c[0]}${s.note?" · "+esc(s.note):""}${hasXY(s)?"":" · 沒有位置"}</div></div>
  <div class="row" style="gap:6px;justify-content:flex-end;flex-wrap:nowrap"><button class="btn sm pri" data-a="wishto" data-i="${i}" data-d="${b}">加到 D${b+1}</button><button class="btn sm" data-a="wishedit" data-i="${i}" aria-label="編輯">${ico("edit")}</button></div></div>`}).join("")}</div>`
  :`<div class="empty">口袋清單是空的。看到想去的店、景點，先丟進來再排。</div>`}`;
}
function vMoney(t){
  const {bal,tr}=settle(t),tot=t.expenses.reduce((a,x)=>a+num(x.amt)*(x.cur==="home"?1:t.rate),0),pl=t.days.reduce((a,d)=>a+d.stops.reduce((b,s)=>b+num(s.cost),0),0)*t.rate;
  const by={};t.expenses.forEach(x=>{by[x.cat||"etc"]=(by[x.cat||"etc"]||0)+num(x.amt)*(x.cur==="home"?1:t.rate)});const mx=Math.max(1,...Object.values(by));
  const ex=t.expenses.map((x,i)=>[x,i]).sort((a,b)=>(b[0].date||"").localeCompare(a[0].date||""));
  return`<div class="card"><div class="row between"><div><div class="note">總支出</div><div class="total">${esc(money(tot,t.home))}</div><div class="note">預計 ${esc(money(pl,t.home))}${pl?" · 已用 "+Math.round(tot/pl*100)+"%":""}</div></div><button class="btn pri" data-a="expadd">${ico("plus")}記一筆</button></div>
  ${Object.entries(by).map(([k,v])=>`<div class="bar" style="--cc:${(ECATS[k]||ECATS.etc)[1]}"><span>${(ECATS[k]||ECATS.etc)[0]}</span><i style="width:${(v/mx*100).toFixed(1)}%"></i><em>${esc(Math.round(v).toLocaleString())}</em></div>`).join("")}</div>
  <div class="card"><div class="row between"><h3>結算（最少轉帳次數）</h3><button class="btn sm" data-a="moneyset">旅伴與匯率</button></div>${tr.length?tr.map(([a,b,v])=>`<div class="settle"><span>${esc(a)}</span><span class="note">要給</span><span>${esc(b)}</span><b style="margin-left:auto">${esc(money(v,t.home))}</b></div>`).join(""):`<p class="note" style="margin:0">${t.members.length>1?"目前大家都打平了。":"在「旅伴與匯率」加入旅伴後就能分帳。"}</p>`}
  <div class="note">${t.members.map(m=>esc(m)+" "+(bal[m]>=0?"+":"")+Math.round(bal[m]).toLocaleString()).join("　")} · 1 ${esc(t.currency)} = ${esc(t.rate)} ${esc(t.home)}</div></div>
  <div class="sect"><h3>支出紀錄</h3>${ex.length?`<div class="list">${ex.map(([x,i])=>{const c=ECATS[x.cat]||ECATS.etc;return`<button class="item" style="--cc:${c[1]}" data-a="expedit" data-i="${i}"><div class="ico">${ico(x.cat||"etc")}</div><div><div class="nm">${esc(x.title||c[0])}</div><div class="note">${esc(x.date||"")} · ${esc(x.payer)} 付 · ${(x.split||[]).length===t.members.length?"全員分":"分給 "+esc((x.split||[]).join("、"))}</div></div><div style="text-align:right"><b class="num">${esc(money(num(x.amt),x.cur==="home"?t.home:t.currency))}</b>${x.cur!=="home"&&t.rate!==1?`<div class="note num">≈ ${esc(money(num(x.amt)*t.rate,t.home))}</div>`:""}</div></button>`}).join("")}</div>`:`<div class="empty">還沒有支出。旅途中隨手記，最後自動算好誰該給誰多少。</div>`}</div>`;
}
function vPack(t){
  const groups={};t.packing.forEach((p,i)=>{(groups[p.cat||"其他"]=groups[p.cat||"其他"]||[]).push([p,i])});
  const done=t.packing.filter(p=>p.done).length,n=t.packing.length;
  return`<div class="card"><div class="row between"><h2 class="num">${done}/${n}</h2><div class="row" style="gap:6px"><button class="btn sm" data-a="packtpl">套用常用清單</button><button class="btn sm" data-a="packreset">全部取消勾選</button></div></div><div class="prog"><i style="width:${n?done/n*100:0}%"></i></div>
  <form class="row" id="pkform" style="flex-wrap:nowrap"><select id="pkcat" style="width:auto">${Object.keys(PACK).map(k=>`<option>${k}</option>`).join("")}</select><input type="text" id="pknew" placeholder="新增物品"><button class="btn pri">加入</button></form></div>
  ${n?Object.entries(groups).map(([g,its])=>`<div class="card"><div class="row between"><h3>${esc(g)}</h3><span class="note num">${its.filter(x=>x[0].done).length}/${its.length}</span></div><div>${its.map(([p,i])=>`<div class="chk${p.done?" done":""}"><input type="checkbox" id="pk${i}" data-a="pk" data-i="${i}" ${p.done?"checked":""}><label for="pk${i}">${esc(p.t)}</label><button class="x" data-a="pkdel" data-i="${i}" aria-label="刪除">${ico("x")}</button></div>`).join("")}</div></div>`).join(""):`<div class="empty">清單是空的。按「套用常用清單」先放入基本項目。</div>`}`;
}
function vInfo(t){
  return`<div class="row between"><p class="sub" style="flex:1">航班、住宿、車票的確認碼集中在這裡，離線也看得到。</p><button class="btn pri" data-a="bkadd">${ico("plus")}新增</button></div>
  ${t.bookings.length?`<div class="list">${t.bookings.map((b,i)=>[b,i]).sort((a,b)=>(a[0].when||"").localeCompare(b[0].when||"")).map(([b,i])=>{const ty=BTYPES[b.type]||BTYPES.other;return`<div class="ticket"><div class="m"><div class="row" style="gap:8px">${ico(ty[1])}<span class="note">${ty[0]}</span>${b.when?`<span class="chip">${esc(b.when.replace("T"," "))}</span>`:""}</div><div style="font-weight:700;font-size:18px;overflow-wrap:anywhere">${esc(b.title)}</div>${b.note?`<div class="memo note">${esc(b.note)}</div>`:""}<div><button class="btn sm" data-a="bkedit" data-i="${i}">${ico("edit")}編輯</button></div></div>
  <div class="code"><span class="note">確認碼</span><b>${esc(b.code||"—")}</b>${b.code?`<button class="btn sm" data-a="copy" data-v="${esc(b.code)}">${ico("copy")}複製</button>`:""}</div></div>`}).join("")}</div>`:`<div class="empty">還沒有資料。加入航班、飯店或車票，旅途中一點就看到確認碼。</div>`}
  <div class="card"><h3>旅行備忘</h3><textarea id="memo" placeholder="緊急聯絡、保險、注意事項…">${esc(t.notes||"")}</textarea><p class="note" style="margin:0">離開欄位時自動儲存</p></div>`;
}
function vBook(t){
  return`<div class="row between"><p class="sub" style="flex:1">一頁看完整趟行程。</p><button class="btn" data-a="share">${ico("copy")}分享成文字</button></div>
  <div class="book">${t.days.map((d,i)=>`<div class="card"><h3 style="color:${DAYC[i%DAYC.length]}">Day ${i+1}　${esc(dayLabel(t,i))}${d.title?"　"+esc(d.title):""}</h3>${(d.notes||[]).map(n=>`<div class="note"${n.imp?' style="color:var(--coral);font-weight:700"':""}>${n.imp?"【重要】":"・"}${esc(n.text)}</div>`).join("")}${plan(t,d).map((r,k)=>`<div class="bl"><span class="num">${fmt(r.a)}</span><div><b>${esc(r.s.name)}</b>${r.s.note?`<div class="note">${esc(r.s.note)}</div>`:""}${k<d.stops.length-1?`<div class="note">→ ${segInfo(t,i,k,r).main}</div>`:""}</div></div>`).join("")||'<p class="note">尚未安排</p>'}</div>`).join("")}
  ${t.bookings.length?`<div class="card"><h3>票券</h3>${t.bookings.map(b=>`<div class="bl"><span class="note">${esc((BTYPES[b.type]||BTYPES.other)[0])}</span><div><b>${esc(b.title)}</b> <span class="num">${esc(b.code||"")}</span><div class="note">${esc((b.when||"").replace("T"," "))}</div></div></div>`).join("")}</div>`:""}</div>`;
}
const unesc=s=>String(s).replace(/&lt;/g,"<").replace(/&gt;/g,">").replace(/&quot;/g,'"').replace(/&#39;/g,"'").replace(/&amp;/g,"&");
function textTrip(t){
  let s=`【${t.title}】${t.place||""}\n${t.start||""} 起 ${t.days.length} 天\n`;
  t.days.forEach((d,i)=>{s+=`\nDay ${i+1} ${dayLabel(t,i)} ${d.title||""}\n`;(d.notes||[]).forEach(n=>{s+=(n.imp?"【重要】":"・")+n.text+"\n"});plan(t,d).forEach((r,k)=>{s+=`${fmt(r.a)||"--:--"} ${r.s.name}${r.s.note?"（"+r.s.note+"）":""}\n`;if(k<d.stops.length-1)s+=`   ↓ ${unesc(segInfo(t,i,k,r).main)}\n`})});
  return s;
}

/* ---------- wallet: photos & PDFs kept on this phone (IndexedDB), works offline ---------- */
let idbP=null,wal={folder:"all",urls:[],files:[]};
function idb(){if(!idbP)idbP=new Promise((ok,no)=>{const r=indexedDB.open("tripbook-files",1);r.onupgradeneeded=()=>{r.result.createObjectStore("files",{keyPath:"id"}).createIndex("trip","trip")};r.onsuccess=()=>ok(r.result);r.onerror=()=>no(r.error)});return idbP}
const reqP=r=>new Promise((ok,no)=>{r.onsuccess=()=>ok(r.result);r.onerror=()=>no(r.error)});
async function fsAll(trip){const d=await idb();return reqP(d.transaction("files").objectStore("files").index("trip").getAll(trip))}
async function fsGet(id){const d=await idb();return reqP(d.transaction("files").objectStore("files").get(id))}
async function fsPut(o){const d=await idb();return reqP(d.transaction("files","readwrite").objectStore("files").put(o))}
async function fsDel(id){const d=await idb();return reqP(d.transaction("files","readwrite").objectStore("files").delete(id))}
async function shrink(file,max,q){
  const bmp=await createImageBitmap(file),k=Math.min(1,max/Math.max(bmp.width,bmp.height)),c=document.createElement("canvas");
  c.width=Math.round(bmp.width*k);c.height=Math.round(bmp.height*k);c.getContext("2d").drawImage(bmp,0,0,c.width,c.height);bmp.close&&bmp.close();
  return new Promise((ok,no)=>c.toBlob(b=>b?ok(b):no(new Error("toBlob")),"image/jpeg",q));
}
const fsize=n=>n>1048576?(n/1048576).toFixed(1)+" MB":Math.max(1,Math.round(n/1024))+" KB";
function freeUrls(){wal.urls.forEach(u=>URL.revokeObjectURL(u));wal.urls=[]}
const objUrl=b=>{const u=URL.createObjectURL(b);wal.urls.push(u);return u};
function vWallet(t){
  if(wal.folder!=="all"&&!t.folders.some(f=>f.id===wal.folder))wal.folder="all";
  const fo=t.folders.find(f=>f.id===wal.folder);
  return`<p class="sub">Klook、KKday 票券、訂房確認、證件照片…存在這支手機，沒網路也能打開。</p>
  <div class="chips" role="group" aria-label="資料夾"><button aria-pressed="${wal.folder==="all"}" data-a="wfolder" data-k="all">全部 <span class="note" data-cnt="all"></span></button>${t.folders.map(f=>`<button aria-pressed="${wal.folder===f.id}" data-a="wfolder" data-k="${esc(f.id)}">${ico(f.id==="f-fly"?"plane":"folder")}${esc(f.name)} <span class="note" data-cnt="${esc(f.id)}"></span></button>`).join("")}<button data-a="wnewf">${ico("plus")}新資料夾</button></div>
  <div class="row"><label class="btn pri" for="wal-in">${ico("plus")}加入照片或 PDF${fo?"到「"+esc(fo.name)+"」":""}</label><input type="file" id="wal-in" class="vh" accept="image/*,application/pdf" multiple>${fo?`<button class="btn" data-a="wfset">${ico("gear")}資料夾設定</button>`:""}</div>
  <div class="wgrid" id="wgrid"><p class="note">載入中…</p></div>
  <p class="note" style="margin:0" id="wuse"></p>`;
}
async function fillWallet(){
  const t=cur,g=$("#wgrid");if(!t||!g)return;freeUrls();
  let fs=[];try{fs=await fsAll(t.id)}catch(e){g.innerHTML=`<div class="empty">這個瀏覽器不能存檔案（可能是無痕模式）。</div>`;return}
  if(R.v!=="wallet"||cur!==t)return;
  fs.sort((a,b)=>b.added-a.added);wal.files=fs;
  const valid=new Set(t.folders.map(f=>f.id));
  document.querySelectorAll("[data-cnt]").forEach(el=>{const k=el.dataset.cnt;el.textContent=k==="all"?fs.length:fs.filter(f=>f.folder===k).length});
  const show=wal.folder==="all"?fs:fs.filter(f=>f.folder===wal.folder);
  const fname=id=>{const f=t.folders.find(x=>x.id===id);return f?f.name:"未分類"};
  g.innerHTML=show.length?show.map(f=>`<button class="wtile" data-a="wview" data-id="${esc(f.id)}">${f.type==="application/pdf"?`<span class="wpdf">${ico("pdf")}PDF</span>`:`<img alt="" src="${objUrl(f.thumb||f.blob)}">`}<span class="wcap"><b>${esc(f.name)}</b>${wal.folder==="all"?`<small>${esc(valid.has(f.folder)?fname(f.folder):"未分類")}</small>`:""}</span></button>`).join("")
    :`<div class="empty" style="grid-column:1/-1">${wal.folder==="all"?"票夾是空的。按「加入照片或 PDF」，把票券截圖、QR code、訂房確認放進來。":"這個資料夾還沒有檔案。"}</div>`;
  const tot=fs.reduce((a,f)=>a+(f.size||0),0);$("#wuse").textContent=fs.length?`共 ${fs.length} 個檔案，${fsize(tot)}。票夾只存在這支手機，不會放進「備份檔」，重要的請另外保存原檔。`:"";
}
async function addFiles(list){
  const t=cur,folder=wal.folder!=="all"?wal.folder:(t.folders[0]||{}).id||"";let n=0,fail=0;
  for(const f of list){
    toast("處理中 "+(n+fail+1)+"/"+list.length+"…");
    try{let blob=f,thumb=null,type=f.type||"";
      if(type.startsWith("image/")){try{blob=await shrink(f,2400,.9);type="image/jpeg";thumb=await shrink(f,420,.75)}catch(e){blob=f;thumb=null}}
      else if(type!=="application/pdf"){fail++;continue}
      await fsPut({id:uid()+uid(),trip:t.id,folder,name:(f.name||"檔案").replace(/\.[^.]+$/,""),type,blob,thumb,size:blob.size,added:Date.now()});n++}catch(e){fail++}
  }
  toast(fail?"已加入 "+n+" 個，"+fail+" 個無法加入（只支援照片和 PDF，或手機空間不足）":"已加入 "+n+" 個檔案");fillWallet();
}
async function viewFile(id){
  const f=await fsGet(id);if(!f)return;const t=cur,url=URL.createObjectURL(f.blob),isPdf=f.type==="application/pdf";
  const v=document.createElement("div");v.className="viewer";v.setAttribute("role","dialog");v.setAttribute("aria-label",f.name);
  v.innerHTML=`<div class="vtop"><button class="back" data-v="close" aria-label="關閉">${ico("x")}</button><b class="ttl" style="color:#fff">${esc(f.name)}</b></div>
  <div class="vbody">${isPdf?`<div class="vpdf">${ico("pdf")}<p>PDF 文件</p><a class="btn pri" href="${url}" target="_blank" rel="noopener">打開 PDF</a></div>`:`<img src="${url}" alt="${esc(f.name)}">`}</div>
  ${isPdf?"":`<p class="vtip">出示 QR code 時，記得把螢幕亮度調高。可以用兩指放大。</p>`}
  <div class="vbar"><button data-v="share">${ico("share")}分享／存到手機</button><button data-v="move">${ico("folder")}換資料夾</button><button data-v="rename">${ico("edit")}改名</button><button data-v="del">${ico("x")}刪除</button></div>`;
  document.body.appendChild(v);document.body.style.overflow="hidden";
  const closeV=()=>{v.remove();URL.revokeObjectURL(url);document.body.style.overflow=""};
  const esc2=e=>{if(e.key==="Escape"){closeV();removeEventListener("keydown",esc2)}};addEventListener("keydown",esc2);
  v.addEventListener("click",async e=>{const b=e.target.closest("[data-v]");if(!b)return;const k=b.dataset.v;
    if(k==="close")closeV();
    else if(k==="share"){const ext=isPdf?".pdf":".jpg",file=new File([f.blob],f.name+ext,{type:f.type});
      if(navigator.canShare&&navigator.canShare({files:[file]}))navigator.share({files:[file],title:f.name}).catch(()=>{});
      else{const a=document.createElement("a");a.href=url;a.download=f.name+ext;document.body.appendChild(a);a.click();a.remove()}}
    else if(k==="move"){closeV();open(`<h2>移到哪個資料夾？</h2><div class="list menu">${t.folders.map(x=>`<button type="button" class="item" data-f="${esc(x.id)}"><div class="ico" style="--cc:#2348d8">${ico("folder")}</div><div class="nm">${esc(x.name)}${x.id===f.folder?"（目前）":""}</div>${ico("chev")}</button>`).join("")}</div><button type="button" class="btn wide" data-s="cancel">取消</button>`,()=>{});
      panel.querySelectorAll("[data-f]").forEach(x=>x.onclick=async()=>{f.folder=x.dataset.f;await fsPut(f);close();toast("已移動");fillWallet()})}
    else if(k==="rename"){closeV();open(`<h2>改名</h2><label class="f">名稱<input type="text" id="wf-n" name="n" value="${esc(f.name)}"></label>${foot("")}`,fd=>{const n=String(fd.get("n")||"").trim();if(!n)return false;f.name=n;fsPut(f).then(fillWallet)})}
    else if(k==="del"){closeV();confirmBox(`確定刪除「${esc(f.name)}」？刪除後無法復原。`,async()=>{await fsDel(f.id);toast("已刪除");fillWallet()})}
  });
}
function folderForm(f){
  const t=cur,isNew=!f;
  open(`<h2>${isNew?"新資料夾":"資料夾設定"}</h2><label class="f">名稱<input type="text" id="wf-name" name="name" value="${esc(f?f.name:"")}" placeholder="例如：KKday 票券、兵役體檢、保險"></label>
  ${isNew?`<div class="chips">${["Klook／KKday","交通票券","訂房確認","兵役體檢","保險","證件"].map(x=>`<button type="button" data-q="${x}">${x}</button>`).join("")}</div>`:""}${foot(isNew?"":"刪除資料夾")}`,fd=>{
    const n=String(fd.get("name")||"").trim();if(!n){$("#wf-name").focus();return false}
    if(isNew){const id="f-"+uid();mut(x=>x.folders.push({id,name:n}));wal.folder=id;render(true)}else mut(x=>{const z=x.folders.find(y=>y.id===f.id);if(z)z.name=n})});
  panel.querySelectorAll("[data-q]").forEach(b=>b.onclick=()=>{$("#wf-name").value=b.dataset.q});
  if(!isNew)onDel(()=>{close();const cnt=wal.files.filter(x=>x.folder===f.id).length;confirmBox(`刪除資料夾「${esc(f.name)}」？${cnt?"裡面的 "+cnt+" 個檔案會一起刪除，無法復原。":"資料夾是空的。"}`,async()=>{for(const x of wal.files.filter(x=>x.folder===f.id))await fsDel(x.id);wal.folder="all";mut(x=>{x.folders=x.folders.filter(y=>y.id!==f.id)});toast("已刪除資料夾")})});
}

/* ---------- forms ---------- */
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
  <div id="f-msg" class="${hasXY(t)?"hint":"note"}">${hasXY(t)?"已有目的地位置":"按「找位置」選出目的地，天氣才會準。"}</div><div class="results" id="f-res"></div>
  <div class="two"><label class="f">出發日<input type="date" id="f-start" name="start" value="${esc(t.start)}"></label>${isNew?`<label class="f">天數<input type="number" id="f-n" name="n" min="1" max="60" value="3"></label>`:`<label class="f">當地幣別<input type="text" id="f-cur" name="currency" value="${esc(t.currency)}"></label>`}</div>
  ${isNew?`<label class="f">當地幣別（例如 ¥、₩、US$）<input type="text" id="f-cur" name="currency" value="NT$"></label>`:""}
  <label class="f">封面顏色<select id="f-color" name="color">${Object.keys(HUES).map(c=>`<option value="${c}" ${t.color===c?"selected":""}>${HNAME[c]}</option>`).join("")}</select></label>
  ${isNew?"":`<button type="button" class="btn" data-s="dup">${ico("copy")}複製成新旅程</button>`}${foot(isNew?"":"刪除此旅程")}`,fd=>{
    const v=Object.fromEntries(fd);if(!v.title.trim()){$("#f-title").focus();return false}
    const geo=hasXY(draft)?{lat:draft.lat,lng:draft.lng}:{lat:null,lng:null};
    if(isNew){const id=uid();save(norm({id,title:v.title.trim(),place:v.place,start:v.start,currency:v.currency||"NT$",color:v.color,...geo,days:Array.from({length:Math.min(60,Math.max(1,num(v.n)||1))},()=>({stops:[],startTime:"09:00"}))}),true);day=0;go("t/"+id+"/plan")}
    else{const x=trips[t.id];Object.assign(x,{title:v.title.trim(),place:v.place,start:v.start,currency:v.currency||x.currency,color:v.color,...geo});save(x);toast("已儲存")}});
  $("#f-find").onclick=async()=>{const q=$("#f-place").value.trim(),msg=$("#f-msg");if(!q){msg.textContent="先輸入目的地";return}
    msg.className="note";msg.textContent="搜尋中…";try{const r=await searchPlace(q);msg.textContent="選一個最符合的：";resultsUI(r,$("#f-res"),p=>{draft={lat:p.lat,lng:p.lng};$("#f-res").innerHTML="";msg.className="hint";msg.textContent="已設定位置："+p.name+(p.addr?"（"+p.addr+"）":"")})}
    catch(e){msg.className="err";msg.textContent=online()?"搜尋失敗，稍後再試":"離線中，連上網路才能搜尋"}};
  if(!isNew){onDel(()=>confirmBox(`確定刪除「${esc(t.title)}」？所有行程、記帳、清單都會一起刪除。`,()=>{const b=clone(t);go("");remove(t.id);toast("已刪除旅程",()=>save(norm(b)))}));
    panel.querySelector("[data-s=dup]").onclick=()=>{const c=clone(t),id=uid();c.id=id;c.title=t.title+"（副本）";delete c.example;c.expenses=[];save(norm(c),true);close();go("t/"+id+"/plan");toast("已複製成新旅程")}}
}
function stopForm(src,i,dayIdx){
  const t=cur,dd=dayIdx??day,list=src==="w"?t.wish:t.days[dd].stops,s=i==null?{cat:"sight",dur:60,move:{}}:list[i];
  draft={lat:s.lat,lng:s.lng};
  const where=src==="w"?"w":String(dd);
  open(`<h2>${i==null?"新增地點":"編輯地點"}</h2>
  <label class="f">搜尋地點<div class="row" style="flex-wrap:nowrap"><input type="search" id="s-q" placeholder="打兩個字就會跳出選項，例如：清水"><button type="button" class="btn" id="s-find">${ico("search")}搜尋</button></div></label>
  <div class="results" id="s-res"></div>
  <div class="row" style="gap:8px"><button type="button" class="btn sm" id="s-here">${ico("near")}用我現在的位置</button><button type="button" class="btn sm" id="s-paste">貼 Google 地圖連結</button></div>
  <input type="text" id="s-loc" placeholder="貼上 Google 地圖網址或座標" hidden>
  <div id="s-loc-msg" class="${hasXY(s)?"hint":"note"}">${hasXY(s)?"已有位置":"有位置才能畫地圖、查怎麼去、排最順路線。"}</div>
  <label class="f">名稱<input type="text" id="s-name" name="name" value="${esc(s.name)}" placeholder="例如：清水寺"></label>
  <div class="two"><label class="f">類別<select id="s-cat" name="cat">${Object.entries(CATS).map(([k,v])=>`<option value="${k}" ${s.cat===k?"selected":""}>${v[0]}</option>`).join("")}</select></label>
  <label class="f">放在<select id="s-where" name="where"><option value="w" ${where==="w"?"selected":""}>口袋清單</option>${t.days.map((d,k)=>`<option value="${k}" ${where===String(k)?"selected":""}>Day ${k+1} ${esc(dayLabel(t,k))}</option>`).join("")}</select></label></div>
  <div class="three"><label class="f">幾點到<input type="time" id="s-time" name="time" value="${esc(s.time)}"></label><label class="f">待多久（分）<input type="number" id="s-dur" name="dur" min="0" step="5" value="${esc(s.dur)}"></label><label class="f">幾點走<input type="time" id="s-leave" name="leave" value="${esc(s.leave)}"></label></div>
  <p class="note" style="margin:-4px 0 0">時間留空會依上一站自動接續；填了「幾點走」就以它為準。</p>
  <div class="two"><label class="f">預計花費（${esc(t.currency)}）<input type="number" id="s-cost" name="cost" min="0" value="${esc(s.cost)}"></label><label class="f">地址（選填）<input type="text" id="s-addr" name="addr" value="${esc(s.addr)}"></label></div>
  <label class="f">備註（必吃、營業時間、要預約…）<textarea id="s-note" name="note">${esc(s.note)}</textarea></label>
  <label class="ck"><input type="checkbox" name="imp" ${s.imp?"checked":""}> 標為重要（行程上用紅色醒目顯示）</label>
  ${foot(i==null?"":"刪除地點")}`,fd=>{
    const v=Object.fromEntries(fd);if(!v.name.trim()){$("#s-name").focus();return false}
    const moved=hasXY(draft)!==hasXY(s)||(hasXY(s)&&hasXY(draft)&&(Math.abs(s.lat-draft.lat)>1e-5||Math.abs(s.lng-draft.lng)>1e-5));
    const ta=toMin(v.time),tl=toMin(v.leave);
    const n={...s,id:s.id||uid(),name:v.name.trim(),cat:v.cat,time:v.time,leave:v.leave,dur:ta!=null&&tl!=null&&tl>=ta?tl-ta:num(v.dur),cost:num(v.cost),addr:v.addr,note:v.note,imp:!!v.imp,lat:hasXY(draft)?draft.lat:null,lng:hasXY(draft)?draft.lng:null,move:{...(s.move||{})}};
    if(moved)delete n.move.routes;
    if(v.where!==where&&i!=null){delete n.done;delete n.move.routes}
    mut(x=>{const from=src==="w"?x.wish:x.days[dd].stops,to=v.where==="w"?x.wish:x.days[+v.where].stops;
      if(moved&&src!=="w"&&i>0){const p=from[i-1];if(p&&p.move)delete p.move.routes}
      if(i!=null&&v.where===where)from.splice(i,1,n);else{if(i!=null)from.splice(i,1);to.push(n)}});
    if(v.where!==where){toast(v.where==="w"?"已放進口袋清單":"已放到 Day "+(+v.where+1));if(R.v==="stop")go("t/"+t.id+"/plan")}
  });
  const nb=(()=>{const st=src!=="w"&&t.days[dd]?t.days[dd].stops:[];return(i!=null?[st[i-1],st[i+1]]:[st[st.length-1]]).find(hasXY)||tripLoc(t,dd)})();
  const msg=$("#s-loc-msg"),setXY=(p,label)=>{draft={lat:p.lat,lng:p.lng};const far=nb&&km(p,nb)>150;msg.className=far?"err":"hint";msg.textContent=label+(far?`（注意：離這趟旅程其他地點約 ${fmtKm(km(p,nb))}，確定是這裡嗎？）`:"")};
  let seq=0,tmr=null;
  const find=async(auto)=>{const q=$("#s-q").value.trim(),my=++seq;clearTimeout(tmr);if(!q){$("#s-res").innerHTML="";msg.textContent="";return}
    if(auto&&!online())return;msg.className="note";msg.textContent="搜尋中…";
    try{const r=await searchPlace(q,myPos&&(!nb||km(myPos,nb)<100)?myPos:nb);if(my!==seq||!$("#s-q"))return;msg.textContent=r.length?"點選結果帶入：":"";if(!r.some(x=>(x.name||"").includes(q)))msg.textContent=(r.length?"沒有完全符合的，上面是相近的。":"")+"找不到想去的店？在 Google 地圖找到後按「分享 → 複製連結」，再按「貼 Google 地圖連結」。";resultsUI(r,$("#s-res"),p=>{setXY(p,"已帶入「"+p.name+"」的位置");$("#s-name").value=p.name;if(p.addr)$("#s-addr").value=p.addr;$("#s-res").innerHTML=""})}
    catch(e){if(my!==seq)return;msg.className="err";msg.textContent=online()?"搜尋失敗，稍後再試":"離線中，連上網路才能搜尋。可以先只填名稱。"}};
  const later=()=>{clearTimeout(tmr);const q=$("#s-q").value.trim();if(!q){find();return}if([...q].length<2)return;tmr=setTimeout(()=>find(true),400)};
  $("#s-find").onclick=()=>find();$("#s-q").addEventListener("keydown",e=>{if(e.key==="Enter"&&!e.isComposing){e.preventDefault();find()}});
  $("#s-q").addEventListener("input",e=>{if(!e.isComposing)later()});$("#s-q").addEventListener("compositionend",later);
  $("#s-here").onclick=async()=>{msg.className="note";msg.textContent="定位中…";try{await locate();setXY(myPos,"已用你目前的位置")}catch(e){msg.className="err";msg.textContent=e.message}};
  $("#s-paste").onclick=()=>{$("#s-loc").hidden=false;$("#s-loc").focus()};
  $("#s-loc").addEventListener("input",e=>{const p=parseLoc(e.target.value);
    if(p&&p.short){msg.className="err";msg.textContent="短網址讀不到位置。用瀏覽器打開後複製完整網址，或改用上面的搜尋。";return}
    if(!p){msg.className="err";msg.textContent="看不懂這個連結，改用上面的搜尋比較快。";return}
    setXY(p,"已讀到位置");if(p.name&&!$("#s-name").value)$("#s-name").value=p.name});
  if(i!=null)onDel(()=>{close();if(R.v==="stop")go("t/"+t.id+"/plan");mut(x=>{(src==="w"?x.wish:x.days[dd].stops).splice(i,1)},"已刪除「"+s.name+"」")});
}
function timeForm(d,i){
  const t=cur,s=t.days[d].stops[i],r=plan(t,t.days[d])[i],prevEnd=i>0?(()=>{const p=plan(t,t.days[d])[i-1];return p.e!=null?p.e+(p.mm||0):null})():toMin(t.days[d].startTime||"09:00");
  open(`<h2>${esc(s.name)} 的時間</h2>
  <p class="note" style="margin:0">照前面的行程，大約 <b class="num">${fmt(prevEnd)||"—"}</b> 會到這裡。不想固定時間的欄位留空，就會自動接續。</p>
  <label class="f">幾點到（留空＝接續上一站）<input type="time" id="tm-a" name="time" value="${esc(s.time)}"></label>
  <label class="f">待多久（分鐘）<input type="number" id="tm-d" name="dur" min="0" step="5" value="${esc(r.stay||s.dur||"")}"></label>
  <div class="chips">${[15,30,45,60,90,120,180].map(m=>`<button type="button" data-q="${m}">${dur(m)}</button>`).join("")}</div>
  <label class="f">幾點走（填了就以它為準）<input type="time" id="tm-l" name="leave" value="${esc(s.leave)}"></label>
  <div id="tm-sum" class="hint"></div>${foot("")}`,fd=>{
    const v=Object.fromEntries(fd),ta=toMin(v.time),tl=toMin(v.leave);
    const a0=ta??prevEnd;if(tl!=null&&a0!=null&&tl<a0){$("#tm-sum").className="err";$("#tm-sum").textContent="出發時間比抵達還早，請再確認。";return false}
    mut(x=>{const z=x.days[d].stops[i];z.time=v.time;z.leave=v.leave;z.dur=tl!=null&&a0!=null?tl-a0:num(v.dur)});toast("時間已更新，後面的行程跟著調整");});
  const A=$("#tm-a"),D=$("#tm-d"),Lv=$("#tm-l"),sum=$("#tm-sum");
  const show=()=>{const a=toMin(A.value)??prevEnd,l=toMin(Lv.value),dd=num(D.value);sum.className="hint";
    if(a==null){sum.textContent="";return}
    if(l!=null){if(l<a){sum.className="err";sum.textContent="出發時間比抵達還早";return}D.value=l-a;sum.textContent=`${fmt(a)} 到，待 ${dur(l-a)}，${fmt(l)} 走`}
    else sum.textContent=`${fmt(a)} 到，待 ${dur(dd)}，${fmt(a+dd)} 走`};
  [A,Lv].forEach(x=>x.addEventListener("input",show));D.addEventListener("input",()=>{Lv.value="";show()});
  panel.querySelectorAll("[data-q]").forEach(b=>b.onclick=()=>{D.value=b.dataset.q;Lv.value="";show()});show();
}
function noteForm(k){
  const t=cur,n=k==null?{text:"",imp:false}:t.days[day].notes[k];
  open(`<h2>${k==null?"新增":"編輯"} Day ${day+1} 筆記</h2><label class="f">內容<textarea id="n-text" name="text" rows="4" placeholder="例如：記得帶護照、這天要早起、餐廳 18:00 要報到">${esc(n.text)}</textarea></label>
  <label class="ck"><input type="checkbox" name="imp" ${n.imp?"checked":""}> 重要（紅色顯示、排在最上面）</label>${foot(k==null?"":"刪除")}`,fd=>{
    const v=Object.fromEntries(fd),text=(v.text||"").trim();if(!text){$("#n-text").focus();return false}
    mut(x=>{const ns=x.days[day].notes||(x.days[day].notes=[]);if(k==null)ns.push({id:uid(),text,imp:!!v.imp});else Object.assign(ns[k],{text,imp:!!v.imp})})});
  onDel(()=>{close();mut(x=>x.days[day].notes.splice(k,1),"已刪除筆記")});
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
function tripMenu(id){
  const t=trips[id];if(!t)return;
  open(`<div class="row" style="gap:12px;flex-wrap:nowrap"><div class="cover thumb" style="--tc:${hue(t)}">${land(t)}</div><div><h2>${esc(t.title)}</h2><div class="note">${esc(t.place||"")} · ${t.days.length} 天</div></div></div>
  <div class="list menu"><button type="button" class="item" data-m="open"><div class="ico" style="--cc:#2348d8">${ico("plan")}</div><div class="nm">打開行程</div>${ico("chev")}</button>
  <button type="button" class="item" data-m="edit"><div class="ico" style="--cc:#2348d8">${ico("edit")}</div><div class="nm">編輯名稱、日期、目的地</div>${ico("chev")}</button>
  <button type="button" class="item" data-m="dup"><div class="ico" style="--cc:#0e7c66">${ico("copy")}</div><div class="nm">複製一份（例如再去一次）</div>${ico("chev")}</button>
  <button type="button" class="item" data-m="file"><div class="ico" style="--cc:#4b5873">${ico("save")}</div><div class="nm">下載這趟的檔案</div>${ico("chev")}</button>
  <button type="button" class="item" data-m="del"><div class="ico" style="--cc:#d9462a">${ico("x")}</div><div class="nm" style="color:var(--coral)">刪除這趟旅程</div>${ico("chev")}</button></div>
  <button type="button" class="btn wide" data-s="cancel">關閉</button>`,()=>{});
  panel.querySelectorAll("[data-m]").forEach(b=>b.onclick=()=>{const m=b.dataset.m;
    if(m==="open"){close();go("t/"+id+"/plan")}
    else if(m==="edit"){close();tripForm(t)}
    else if(m==="dup"){close();const c=clone(t),nid=uid();c.id=nid;c.title=t.title+"（副本）";delete c.example;c.expenses=[];save(norm(c));toast("已複製成「"+c.title+"」")}
    else if(m==="file"){close();const o=clone(t);delete o.id;download((t.title||"旅程")+".json",o)}
    else if(m==="del"){close();confirmBox(`確定刪除「${esc(t.title)}」？所有行程、記帳、清單都會一起刪除。刪除後 5 秒內可以按「復原」。`,()=>{const bk=clone(t);if(R.id===id)go("");remove(id);toast("已刪除「"+t.title+"」",()=>save(norm(bk)))})}});
}
function confirmBox(msg,yes){open(`<h2>請確認</h2><p style="margin:0">${msg}</p><div class="row" style="justify-content:flex-end"><button type="button" class="btn" data-s="cancel">取消</button><button type="button" class="btn pri" data-s="yes" style="background:var(--coral);border-color:var(--coral);color:#fff">確定刪除</button></div>`,()=>{});panel.querySelector("[data-s=yes]").onclick=()=>{close();yes()}}
function addTrips(arr){let last=null,n=0;arr.forEach(x=>{if(!x||!Array.isArray(x.days))return;const id=x.id&&!trips[x.id]?x.id:uid();save(norm({...clone(x),id,title:String(x.title||"匯入的旅程")}),true);last=id;n++});return{last,n}}
function importForm(){
  open(`<h2>匯入行程</h2><p class="note" style="margin:0">選擇備份檔（.json），或把 JSON 文字貼在下面。</p>
  <label class="f">備份檔<input type="file" id="imp-file" accept="application/json,.json"></label>
  <label class="f">或貼上 JSON<textarea id="imp" name="json" style="min-height:160px"></textarea></label><p class="err" id="imperr" style="margin:0"></p>${foot("")}`,fd=>{
    const goImp=txt=>{try{const o=JSON.parse(txt),arr=Array.isArray(o)?o:o&&o.trips?Object.values(o.trips):[o];const r=addTrips(arr);if(!r.n)throw 0;close();toast("已匯入 "+r.n+" 趟旅程");if(r.n===1)go("t/"+r.last+"/plan");else render()}catch(e){$("#imperr").textContent="格式不對：需要旅程手帳的備份檔或 JSON。"}};
    const f=$("#imp-file").files[0];if(f){f.text().then(goImp);return false}goImp(fd.get("json"));return false});
}
function download(name,obj){const a=document.createElement("a");a.href=URL.createObjectURL(new Blob([JSON.stringify(obj,null,1)],{type:"application/json"}));a.download=name;document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},1000)}
function copy(txt,label){
  const fb=()=>{open(`<h2>複製內容</h2><textarea id="exp" style="min-height:280px" readonly>${esc(txt)}</textarea><div class="row" style="justify-content:flex-end"><button type="button" class="btn" data-s="cancel">關閉</button></div>`,()=>{});$("#exp").select()};
  if(navigator.clipboard)navigator.clipboard.writeText(txt).then(()=>toast(label||"已複製"),fb);else fb();
}

/* ---------- events ---------- */
async function runNear(center,src){
  near.center=center;near.src=src;near.busy=true;render(true);
  try{near.res=await nearby(near.cat,center);if(near.res.backup)near.src+="（主要資料來源忙線，改用備用來源，結果可能較少）"}catch(e){near.res=null;toast(online()?"附近資料暫時抓不到，稍後再試":"離線中，連上網路才能搜尋附近")}
  near.busy=false;render(true);
}
sheet.addEventListener("click",e=>{if(e.target===sheet||e.target.closest("[data-s=cancel]"))close()});
document.addEventListener("keydown",e=>{if(e.key==="Escape"&&!sheet.hidden)close()});
addEventListener("hashchange",()=>{const p=parseHash();if(p.id!==R.id){wal.folder="all";near.res=null;near.center=null;mapDay=-1;const t=trips[p.id];day=0;if(t){const st=status(t);if(st.k==="live")day=st.d}}render()});
document.addEventListener("click",e=>{
  const b=e.target.closest("[data-a]");if(!b||!(app.contains(b)||topl.contains(b)))return;const a=b.dataset.a,i=b.dataset.i==null?null:+b.dataset.i,t=cur;
  const A={
    home:()=>go(""),up:()=>{if(history.length>1)history.back();else go("t/"+t.id+"/plan")},
    newtrip:()=>tripForm(),import:importForm,
    backup:()=>{const d=ymd(new Date());download("旅程手帳備份-"+d+".json",{app:"tripbook",version:2,saved:d,trips});try{localStorage.setItem("tripbook.backup",d)}catch(e){}render(true)},
    day:()=>{day=i;render(true)},addday:()=>{mut(x=>x.days.push({stops:[],startTime:"09:00"}));day=t.days.length-1;render(true)},
    tmenu:()=>tripMenu(b.dataset.id),
    wfolder:()=>{wal.folder=b.dataset.k;render(true)},wnewf:()=>folderForm(null),wfset:()=>folderForm(t.folders.find(f=>f.id===wal.folder)),wview:()=>viewFile(b.dataset.id),
    tripedit:()=>tripForm(t),dayedit:dayForm,dnote:()=>noteForm(b.dataset.i!=null?+b.dataset.i:null),add:()=>stopForm("d",null),
    editstop:()=>stopForm("d",R.i,R.d),stoptime:()=>timeForm(R.d,R.i),fixloc:()=>stopForm("d",i,R.d),donehere:()=>mut(x=>{const s=x.days[R.d].stops[R.i];s.done=!s.done}),
    done:()=>mut(x=>{const s=x.days[day].stops[i];s.done=!s.done}),
    opt:()=>{const d=t.days[day],before=dayKm(d),r=optimize(d.stops);if(!r){toast("需要第一站和至少 2 個其他地點有位置才能排");return}
      if(r.map(s=>s.id).join()===d.stops.map(s=>s.id).join()){toast("目前已經是最順的順序");return}
      mut(x=>{const m=Object.fromEntries(x.days[day].stops.map(s=>[s.id,s]));x.days[day].stops=r.map(s=>m[s.id]);x.days[day].stops.forEach(s=>{s.move=s.move&&s.move.mode?{mode:s.move.mode,tf:s.move.tf}:{}})},"路線已重排："+fmtKm(before)+" → "+fmtKm(dayKm({stops:r}))+"，各段路線要重新查")},
    prep:prepDay,
    livetoggle:()=>{if(watchId!=null){stopWatch();render(true)}else{startWatch();render(true);toast("定位中，藍點是你的位置")}},
    mapday:()=>{mapDay=i;render(true)},
    rtab:()=>{const s=t.days[R.d].stops[R.i];rs.tab=b.dataset.k;rs.err="";const x=s.move.routes&&s.move.routes[rkey(rs.tab,rs.tf)];rs.open=x&&x.pick||0;render(true)},
    rtf:()=>{const s=t.days[R.d].stops[R.i];rs.tf=b.dataset.k;rs.err="";const x=s.move.routes&&s.move.routes[rkey("transit",rs.tf)];rs.open=x&&x.pick||0;render(true)},
    rwhen:()=>{rs.when=b.dataset.k;rs.err="";fetchRoute()},
    rfrom:async()=>{rs.err="";rs.open=0;if(b.dataset.k==="prev"){rs.from="prev";const x=t.days[R.d].stops[R.i];const y=x.move.routes&&x.move.routes[rkey(rs.tab,rs.tf)];rs.open=y&&y.pick||0;render(true);return}
      rs.from="me";rs.busy=true;render(true);const key=rs.key;
      try{const p=await locate();if(rs.key!==key)return;rs.me={...p};rs.live={};rs.busy=false;render(true)}catch(e){if(rs.key!==key)return;rs.busy=false;rs.err=e.message;render(true)}},
    rfetch:()=>{rs.err="";fetchRoute()},
    ropen:()=>{rs.open=i;render(true)},
    ruse:()=>{const tab=rs.tab,k=rs.open,tf=rs.tf;mut(x=>{const s=x.days[R.d].stops[R.i],rt=s.move.routes[rkey(tab,tf)];
      if(tab==="transit"){const o=rt.opts[k];rt.pick=k;s.move.tf=tf;s.move.mode=(mainLeg(o)||{}).m==="BUS"?"bus":"train";s.move.min=Math.round(o.dur/60)}
      else{s.move.mode=tab;s.move.min=Math.round(rt.dur/60)}});toast("已設為這段的交通方式，行程時間已更新")},
    nearme:async()=>{toast("定位中…");try{const p=await locate();toastEl.hidden=true;runNear(p,"你目前位置附近")}catch(err){toast(err.message)}},
    neartrip:()=>{const l=tripLoc(t,day);if(!l){toast("Day "+(day+1)+" 還沒有位置，先替旅程設定目的地");return}runNear({lat:+l.lat,lng:+l.lng},"Day "+(day+1)+"「"+(l.name||t.place||"")+"」附近")},
    nearcat:()=>{near.cat=b.dataset.k;if(near.center)runNear(near.center,near.src.replace(/（.*$/,""));else render(true)},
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
  if(A[a]){e.preventDefault();A[a]()}
});
app.addEventListener("change",e=>{const b=e.target;if(b.dataset.a==="pk"){const i=+b.dataset.i;mut(x=>{x.packing[i].done=b.checked})}
  if(b.id==="wal-in"&&b.files.length){const fl=[...b.files];b.value="";addFiles(fl)}});
app.addEventListener("focusout",e=>{if(e.target.id==="memo"&&cur&&e.target.value!==(cur.notes||"")){const v=e.target.value;mut(x=>{x.notes=v});toast("備忘已儲存")}});
app.addEventListener("submit",e=>{
  if(e.target.id==="pkform"){e.preventDefault();const v=$("#pknew").value.trim(),c=$("#pkcat").value;if(!v)return;mut(x=>x.packing.push({t:v,done:false,cat:c}));setTimeout(()=>{const n=$("#pknew");if(n){n.focus();$("#pkcat").value=c}})}
  if(e.target.id==="nearform"){e.preventDefault();const q=$("#nearq").value.trim();near.q=q;if(!q)return;const c=near.center||myPos||tripLoc(cur,day);
    near.busy=true;render(true);searchPlace(q,c).then(r=>{near.res=r.map(x=>({...x,cat:"sight",d:c?km(c,x):null}));near.src="「"+q+"」的搜尋結果";if(!near.center&&c)near.center={lat:+c.lat,lng:+c.lng}}).catch(()=>{near.res=null;toast(online()?"搜尋失敗，稍後再試":"離線中，連上網路才能搜尋")}).finally(()=>{near.busy=false;render(true)})}
});
addEventListener("online",()=>{netState();softRender()});addEventListener("offline",()=>{netState();softRender()});
addEventListener("beforeinstallprompt",e=>{e.preventDefault();installEvt=e;$("#install").hidden=false});
$("#install").onclick=async()=>{if(!installEvt)return;installEvt.prompt();await installEvt.userChoice.catch(()=>{});installEvt=null;$("#install").hidden=true};
addEventListener("storage",e=>{if(e.key===KEY){load();softRender()}});

/* ---------- boot ---------- */
const SAMPLE={id:"sample-kyoto",title:"京都三日（範例）",place:"日本 京都",lat:35.0116,lng:135.7681,start:"",currency:"¥",home:"NT$",rate:0.21,members:["我","旅伴A"],color:"--c2",example:true,notes:"範例行程，可直接修改或刪除。座標為大約位置。",
  packing:[{t:"護照",done:true,cat:"證件"},{t:"日幣現金",done:false,cat:"證件"},{t:"轉接頭",done:false,cat:"電子"},{t:"好走的鞋",done:false,cat:"衣物"}],
  bookings:[{id:"bk1",type:"flight",title:"範例航班 台北 → 關西",when:"",code:"ABC123",note:"範例資料"}],
  expenses:[{id:"ex1",title:"湯豆腐午餐（範例）",amt:5000,cur:"trip",cat:"food",date:"",payer:"我",split:["我","旅伴A"]}],
  wish:[{id:"w1",name:"錦市場",cat:"food",dur:60,lat:35.005,lng:135.765,move:{}}],
  days:[{title:"東山散步",startTime:"09:00",stops:[{id:"a1",name:"清水寺",cat:"sight",dur:90,cost:500,note:"早點到人比較少",lat:34.9949,lng:135.785,move:{mode:"walk"}},{id:"a2",name:"二年坂・三年坂",cat:"shop",dur:60,cost:1500,lat:34.9982,lng:135.7808,move:{mode:"walk"}},{id:"a3",name:"湯豆腐午餐",cat:"food",dur:60,cost:2500,move:{mode:"walk",min:10}},{id:"a4",name:"八坂神社・祇園",cat:"sight",dur:90,lat:35.0037,lng:135.7788,move:{mode:"bus"}},{id:"a5",name:"京都車站附近飯店",cat:"stay",time:"19:00",dur:0,cost:12000,lat:34.9858,lng:135.7588,move:{}}]},
   {title:"嵐山一日",startTime:"08:30",stops:[{id:"b0",name:"京都車站",cat:"move",dur:10,lat:34.9858,lng:135.7588,move:{mode:"train"}},{id:"b1",name:"JR 嵯峨嵐山站",cat:"move",dur:0,cost:240,lat:35.0187,lng:135.6815,move:{mode:"walk"}},{id:"b2",name:"竹林小徑",cat:"sight",dur:45,lat:35.017,lng:135.6713,move:{mode:"walk"}},{id:"b3",name:"天龍寺",cat:"sight",dur:60,cost:800,lat:35.0158,lng:135.6738,move:{mode:"walk"}},{id:"b4",name:"渡月橋",cat:"sight",dur:40,lat:35.0127,lng:135.6778,move:{}}]},
   {title:"伏見稻荷與回程",startTime:"08:00",stops:[{id:"c1",name:"伏見稻荷大社",cat:"sight",dur:120,lat:34.9671,lng:135.7727,move:{mode:"train"}},{id:"c2",name:"京都車站",cat:"move",dur:30,lat:34.9858,lng:135.7588,move:{mode:"train",min:80}},{id:"c3",name:"關西機場",cat:"move",time:"14:30",dur:0,cost:3600,lat:34.4347,lng:135.244,move:{}}]}]};
if(!load()){const d=new Date();d.setDate(d.getDate()+30);SAMPLE.start=ymd(d);SAMPLE.expenses[0].date=ymd(d);trips={[SAMPLE.id]:norm(clone(SAMPLE))};persist()}
if(/^#t-/.test(location.hash)){const id=location.hash.slice(3);history.replaceState(null,"",trips[id]?"#/t/"+id+"/plan":"#/")}
{const t=trips[parseHash().id];if(t){const st=status(t);if(st.k==="live")day=st.d}}
netState();render();
if(navigator.storage&&navigator.storage.persist)navigator.storage.persist().catch(()=>{});
if("serviceWorker" in navigator&&location.protocol!=="file:")navigator.serviceWorker.register("sw.js").catch(()=>{});
}
