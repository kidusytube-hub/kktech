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
