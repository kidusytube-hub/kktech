/* ===== 1. አዲስ ጽሑፍ ለመጨመር ይህን ዝርዝር ብቻ አስተካክል / Add articles by editing this list only ===== */
const ARTICLES = [
  {id:1, cat:"apps", icon:"📱", date:"2026-12-10",
   am:{t:"ስልክዎን ፈጣን የሚያደርጉ 5 ቀላል ዘዴዎች", s:"አላስፈላጊ አፖችን በማጥፋት እና ካሽ በማጽዳት ስልክዎን ያፍጥኑ።", b:"ስልክዎ ሲዘገይ መጀመሪያ የማይጠቀሙባቸውን አፖች ያጥፉ።\nበመቀጠል በቅንብር ውስጥ ካሽ (cache) ያጽዱ።\nየስልክዎን ሶፍትዌር ወቅታዊ ያድርጉ፣ እንዲሁም አላስፈላጊ ፎቶዎችን እና ቪዲዮዎችን ወደ ደመና ያስተላልፉ።"},
   en:{t:"5 simple ways to speed up your phone", s:"Remove unused apps and clear the cache to make your phone faster.", b:"When your phone slows down, first remove apps you no longer use.\nNext, clear the cache in Settings.\nKeep your software up to date, and move extra photos and videos to cloud storage."}},
  {id:2, cat:"tips", icon:"🔋", date:"2026-12-08",
   am:{t:"የባትሪ እድሜን ለማራዘም የሚረዱ ምክሮች", s:"ባትሪዎን በትክክል በመሙላት ለረጅም ጊዜ ይጠቀሙ።", b:"ባትሪውን ሙሉ በሙሉ ማለቅ ሳይደርስ ይሙሉ።\nየስክሪን ብሩህነትን ይቀንሱ።\nጥቅም ላይ የማይውሉ የጀርባ አፖችን ይዝጉ።"},
   en:{t:"Tips to make your battery last longer", s:"Charge your phone the right way and use it longer.", b:"Charge before the battery runs fully empty.\nLower the screen brightness.\nClose background apps you are not using."}},
  {id:3, cat:"tools", icon:"🛠️", date:"2026-12-05",
   am:{t:"ለተማሪዎች የሚጠቅሙ ነፃ ዲጂታል መሳሪያዎች", s:"ማስታወሻ፣ ትርጉም እና ጥናት ለመስራት የሚረዱ ነፃ መሳሪያዎች።", b:"ማስታወሻ ለመያዝ ነፃ የማስታወሻ አፖችን ይጠቀሙ።\nትርጉም ለማግኘት የትርጉም አፖች ይረዳሉ።\nየጊዜ ሰሌዳ ለማውጣት የካሌንደር አፕ ይጠቀሙ።"},
   en:{t:"Free digital tools that help students", s:"Free tools for taking notes, translating and studying.", b:"Use free note-taking apps to keep your notes.\nTranslation apps help you understand other languages.\nUse a calendar app to plan your study time."}},
  {id:4, cat:"trends", icon:"🤖", date:"2026-12-01",
   am:{t:"ሰው ሰራሽ አስተዋይነት (AI) በየቀኑ ህይወታችን ውስጥ", s:"AI ዛሬ ለስራ እና ለትምህርት እንዴት እንደሚጠቅም ቀላል ማብራሪያ።", b:"AI ጽሑፍ ለመጻፍ እና ለማጠቃለል ይረዳል።\nበትምህርት ውስጥ ጥያቄዎችን ለመመለስ ይጠቅማል።\nሁልጊዜ ከAI የተገኘውን መረጃ ማረጋገጥ ያስፈልጋል።"},
   en:{t:"Artificial intelligence in everyday life", s:"A simple look at how AI helps with work and study today.", b:"AI can help you write and summarize text.\nIt can help answer questions while you study.\nAlways double-check information that comes from AI."}}
];

const CATS = {
  all:{am:"ሁሉም",en:"All"},
  apps:{am:"አፖች",en:"Apps"},
  tools:{am:"መሳሪያዎች",en:"Tools"},
  tips:{am:"ምክሮች",en:"Tips"},
  trends:{am:"አዳዲስ ዜናዎች",en:"Trends"}
};

const UI = {
  am:{app:"Kk tech",search:"ጽሑፍ ፈልግ",home:"አዳዲስ",cat:"ምድብ",fav:"ተወዳጆች",set:"ቅንብር",
      back:"← ተመለስ",save:"አስቀምጥ",saved:"ተቀምጧል ★",share:"አጋራ",
      noFav:"ምንም የተቀመጠ ጽሑፍ የለም።\nጽሑፍ ሲከፍቱ «አስቀምጥ»ን ይንኩ።",noRes:"ምንም ጽሑፍ አልተገኘም። ሌላ ቃል ይሞክሩ።",
      theme:"ገጽታ (ጨለማ/ብርሃን)",font:"የፊደል መጠን",lang:"ቋንቋ",switchTo:"English",
      added:"ወደ ተወዳጆች ተጨመረ",removed:"ከተወዳጆች ተወግዷል",copied:"አገናኝ ተቀድቷል",
      notif:"ማሳወቂያ",notifNote:"ማሳወቂያ ለማግኘት አፑ ወደ አንድሮይድ ሲቀየር Firebase መጨመር ያስፈልጋል።"},
  en:{app:"Kk tech",search:"Search articles",home:"Recent",cat:"Category",fav:"Favorite",set:"Settings",
      back:"← Back",save:"Save",saved:"Saved ★",share:"Share",
      noFav:"No saved articles yet.\nOpen an article and tap “Save”.",noRes:"No articles found. Try another word.",
      theme:"Theme (dark/light)",font:"Font size",lang:"Language",switchTo:"አማርኛ",
      added:"Added to favorites",removed:"Removed from favorites",copied:"Link copied",
      notif:"Notifications",notifNote:"Notifications need Firebase once the app is wrapped for Android."}
};

/* ===== 2. ማከማቻ / storage ===== */
const store = {
  get(k,d){try{const v=localStorage.getItem(k);return v===null?d:JSON.parse(v)}catch(e){return d}},
  set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}
};
let S = {
  lang:store.get("lang","am"), theme:store.get("theme","light"), fs:store.get("fs",17), favs:store.get("favs",[]),
  cat:"all", tab:"home", q:"", sOpen:false
};
const $ = id => document.getElementById(id);
const L = () => UI[S.lang];
const esc = s => String(s).replace(/[&<>"]/g, c => ({"&":"&","<":"&lt;",">":"&gt;",'"':"""}[c]));

function toast(msg){const t=$("toast");t.textContent=msg;t.classList.add("show");setTimeout(()=>t.classList.remove("show"),1600)}
function toggleFav(id){
  S.favs = S.favs.includes(id) ? S.favs.filter(x=>x!==id) : [...S.favs,id];
  store.set("favs",S.favs); return S.favs.includes(id);
}
function setFs(d){S.fs=Math.min(26,Math.max(14,S.fs+d*2));store.set("fs",S.fs);render()}

/* ===== 3. ገጾችን መሳል / render ===== */
function itemHTML(a){
  const c=a[S.lang];
  const im=/^https?:\/\//i.test(a.img||"")?a.img:"";
  const pic=im
    ? `<img src="${esc(im)}" alt="" style="width:100%;aspect-ratio:16/9;object-fit:cover;border-radius:16px;display:block">`
    : `<div style="width:100%;aspect-ratio:16/9;border-radius:16px;background:#dfe5ee;display:flex;align-items:center;justify-content:center;font-size:48px">${Array.from(a.icon||"📄")[0]}</div>`;
  return `<div class="item" onclick="openArticle(${a.id})" style="display:block;padding:12px 0">${pic}<h2 style="margin:10px 4px 4px">${esc(c.t)}</h2><p style="margin:0 4px">${esc(c.s)}</p><div class="meta" style="margin:4px">${a.date}</div></div>`;
}

function render(){
  document.documentElement.dataset.theme = S.theme;
  document.documentElement.lang = S.lang;
  document.documentElement.style.setProperty("--fs", S.fs+"px");
  $("title").textContent = L().app;
  $("q").placeholder = L().search;

  document.querySelectorAll(".tab").forEach(b=>{
    b.querySelector(".lb").textContent = L()[b.dataset.t];
    b.classList.toggle("on", b.dataset.t===S.tab);
  });

  const home = S.tab==="home";
  $("chips").style.display = home ? "" : "none";
  $("sbtn").style.visibility = home ? "visible" : "hidden";
  $("q").classList.toggle("open", home && S.sOpen);
  $("chips").innerHTML = Object.keys(CATS).map(k=>
    `<button class="chip ${S.cat===k?"on":""}" onclick="S.cat='${k}';render()">${CATS[k][S.lang]}</button>`).join("");

  const main = $("list");

  if(S.tab==="set"){
    main.innerHTML = `
      <div class="row"><span>${L().theme}</span><button onclick="S.theme=S.theme==='dark'?'light':'dark';store.set('theme',S.theme);render()">${S.theme==="dark"?"☀️":"🌙"}</button></div>
      <div class="row"><span>${L().font}</span><span><button onclick="setFs(-1)">A−</button> <button onclick="setFs(1)">A+</button></span></div>
      <div class="row"><span>${L().lang}</span><button onclick="S.lang=S.lang==='am'?'en':'am';store.set('lang',S.lang);render()">${L().switchTo}</button></div>
      <div class="row"><span>${L().notif}</span></div>
      <p class="meta" style="line-height:1.6">${L().notifNote}</p>`;
    return;
  }

  if(S.tab==="cat"){
    main.innerHTML = `<div class="cgrid">${
      Object.keys(CATS).filter(k=>k!=="all").map(k=>
        `<button class="cc" onclick="S.cat='${k}';S.tab='home';render()">${CATS[k][S.lang]}</button>`).join("")
    }</div>`;
    return;
  }

  let list = ARTICLES;
  if(S.tab==="fav"){
    list = list.filter(a=>S.favs.includes(a.id));
  } else {
    if(S.cat!=="all") list = list.filter(a=>a.cat===S.cat);
    const q = S.q.trim().toLowerCase();
    if(q) list = list.filter(a=>(a.am.t+a.am.s+a.en.t+a.en.s).toLowerCase().includes(q));
  }
  main.innerHTML = list.length ? list.map(itemHTML).join("")
    : `<div class="empty">${esc(S.tab==="fav"?L().noFav:L().noRes).replace(/\n/g,"<br>")}</div>`;
}

/* ===== 4. የጽሑፍ ማንበቢያ / reader ===== */
let current = null;

function openArticle(id){
  current = ARTICLES.find(a=>a.id===id);
  paintReader();
  $("read").classList.add("open");
  $("read").scrollTop = 0;
  try{history.pushState({r:1},"")}catch(e){}
}
function paintReader(){
  const c=current[S.lang], fav=S.favs.includes(current.id);
  $("read").innerHTML = `
    <div class="bar">
      <button class="ib" onclick="closeArticle()">${L().back}</button>
      <span><button class="ib" onclick="favClick()">${fav?L().saved:L().save}</button><button class="ib" onclick="shareArticle()">${L().share}</button></span>
    </div>
    <article class="doc"><h2>${esc(c.t)}</h2><div class="meta">${current.date}</div>
    <div class="body">${c.b.split("\n").map(p=>`<p>${esc(p)}</p>`).join("")}</div></article>`;
}
function hideReader(){$("read").classList.remove("open");current=null;render()}
function closeArticle(){
  if(history.state && history.state.r){history.back()} else {hideReader()}
}
function favClick(){const on=toggleFav(current.id);toast(on?L().added:L().removed);paintReader()}
async function shareArticle(){
  const c=current[S.lang], text=c.t+"\n"+c.s;
  try{
    if(navigator.share){await navigator.share({title:c.t,text,url:location.href})}
    else{await navigator.clipboard.writeText(text+"\n"+location.href);toast(L().copied)}
  }catch(e){}
}

/* ===== 5. ክስተቶች / events ===== */
document.addEventListener("DOMContentLoaded", () => {
    // ታቦችን እና ምድቦችን ለማያያዝ
    document.querySelectorAll(".tab").forEach(b => {
        b.onclick = () => {
            S.tab = b.dataset.t;
            render();
        };
    });

    // የሎጎ ቁልፍ ወደ ቅንብር እንዲሄድ
    if ($("logo")) {
        $("logo").onclick = () => {
            S.tab = "set";
            render();
        };
    }

    // የጽሑፍ ፍለጋ (search bar) እንዲያጣራ
    if ($("q")) {
        $("q").oninput = e => {
            S.q = e.target.value;
            render();
        };
    }

    // የሰርች ቁልፍ
    if ($("sbtn")) {
        $("sbtn").onclick = () => {
            S.sOpen = !S.sOpen;
            if (!S.sOpen) {
                S.q = "";
                $("q").value = "";
            }
            render();
            if (S.sOpen) $("q").focus();
        };
    }

    window.addEventListener("popstate", () => {
        if (typeof current !== 'undefined' && current) hideReader();
    });

    render();
});
