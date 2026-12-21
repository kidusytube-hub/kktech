// ጽሑፎችን ከ Firebase የሚያመጣ። ከ app.js በኋላ ይጫናል።
(function(){
  try{
    firebase.initializeApp(firebaseConfig);
    const db = firebase.firestore();
    const KEY = "cloudArticles";
    function apply(list){
      if(!list || !list.length) return;
      list.sort((a,b)=> (b.date||"").localeCompare(a.date||"") || b.id-a.id);
      ARTICLES.splice(0, ARTICLES.length, ...list);
      render();
    }
    try{ apply(JSON.parse(localStorage.getItem(KEY)||"[]")); }catch(e){}
    db.collection("articles").onSnapshot(snap=>{
      const list = snap.docs.map(d=>d.data()).filter(a=>a && a.am && a.en);
      try{ localStorage.setItem(KEY, JSON.stringify(list)); }catch(e){}
      apply(list);
    }, e=>console.warn("Firebase:", e));
  }catch(e){ console.warn("Firebase init failed", e); }
})();
/* ===== የጽሑፍ ማንበቢያ ንድፍ: 16:9 ፎቶ፣ ጽሑፍ፣ ሊንክ ቁልፍ ===== */
(function(){
  const st=document.createElement("style");
  st.textContent=`
  .rimg{width:calc(100% - 24px);margin:10px 12px;aspect-ratio:16/9;object-fit:cover;border-radius:18px;display:block}
  .rlink{display:inline-block;margin:22px 0 10px;padding:14px 28px;border:2px solid #2f6fed;color:#2f6fed;border-radius:30px;font-weight:700;text-decoration:none}
  .thumb img{width:100%;height:100%;object-fit:cover}`;
  document.head.appendChild(st);
  const safe=u=>/^https?:\/\//i.test(u||"")?u:"";

  window.itemHTML=function(a){
    const c=a[S.lang], im=safe(a.img);
    const th=im?`<img src="${esc(im)}" alt="">`:Array.from(a.icon||"📄")[0];
    return `<div class="item" onclick="openArticle(${a.id})"><div class="thumb" style="overflow:hidden">${th}</div><div><h2>${esc(c.t)}</h2><p>${esc(c.s)}</p><div class="meta">${a.date}</div></div></div>`;
  };

  window.paintReader=function(){
    const c=current[S.lang], fav=S.favs.includes(current.id);
    const im=safe(current.img), u=safe(current.link);
    $("read").innerHTML=`
      <div class="bar">
        <button class="ib" onclick="closeArticle()">${L().back}</button>
        <span><button class="ib" onclick="favClick()">${fav?L().saved:L().save}</button><button class="ib" onclick="shareArticle()">${L().share}</button></span>
      </div>
      ${im?`<img class="rimg" src="${esc(im)}" alt="">`:""}
      <article class="doc"><h2>${esc(c.t)}</h2><div class="meta">🕒 ${current.date}</div>
      <div class="body">${c.b.split("\n").map(p=>`<p>${esc(p)}</p>`).join("")}</div>
      ${u?`<a class="rlink" href="${esc(u)}" target="_blank" rel="noopener">↗ ${esc(current.linkText||"OPEN")}</a>`:""}</article>`;
  };
  render();
})();
