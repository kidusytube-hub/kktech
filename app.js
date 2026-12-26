// Firebase configuration
const firebaseConfig = {
  apiKey: "AIza...", // ትክክለኛውን የ Firebase ቁልፍ አስገባ
  authDomain: "kk-tech-app.firebaseapp.com",
  projectId: "kk-tech-app",
  appId: "1:1040563515973:web:bb7c0b9d170ff17c88a92c"
};

if (!firebase.apps.length) {
  firebase.initializeApp(firebaseConfig);
}
const db = firebase.firestore();

document.addEventListener('DOMContentLoaded', () => {
  const searchInput = document.querySelector('.search');
  const tabs = document.querySelectorAll('nav .tab');

  // Firestore ላይ ያሉ ጽሑፎችን ማምጣት
  db.collection('articles').onSnapshot((snapshot) => {
    const items = snapshot.docs.map(doc => ({ ...doc.data(), id: doc.id }));
    cachedItems = items;
    renderItems(items, searchInput ? searchInput.value : '', getActiveCategory());
  });

  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      const query = e.target.value.toLowerCase();
      renderItems(cachedItems || [], query, getActiveCategory());
    });
  }

  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      tabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      renderItems(cachedItems || [], searchInput ? searchInput.value : '', tab.getAttribute('data-tab'));
    });
  });
});

let cachedItems = null;

function getActiveCategory() {
  const activeTab = document.querySelector('nav .tab.active');
  return activeTab ? activeTab.getAttribute('data-tab') : 'all';
}

function renderItems(items, query, selectedCategory) {
  const mainContent = document.querySelector('main');
  if (!mainContent) return;

  mainContent.innerHTML = ''; // የነበረውን ማጽዳት

  const filtered = items.filter(item => {
    const title = (item.am && item.am.t ? item.am.t : '').toLowerCase();
    const cat = item.cat || '';
    
    const matchesSearch = !query || title.includes(query);
    const matchesCategory = selectedCategory === 'all' || !selectedCategory || cat === selectedCategory;

    return matchesSearch && matchesCategory;
  });

  if (filtered.length === 0) {
    mainContent.innerHTML = '<div style="padding:20px; text-align:center; color:#6b7b80;">ምንም ጽሑፍ የለም</div>';
    return;
  }

  filtered.forEach(item => {
    const title = item.am && item.am.t ? item.am.t : '';
    const desc = item.am && item.am.b ? item.am.b : '';
    const cat = item.cat || 'apps';
    const date = item.date || '';
    const icon = item.icon || '📱';
    const img = item.img || '';

    const card = document.createElement('div');
    card.className = 'item-card';
    card.setAttribute('data-title', title.toLowerCase());
    card.setAttribute('data-category', cat);
    card.style.cssText = "background:var(--c); border-radius:14px; padding:16px; margin-bottom:14px; box-shadow:0 2px 5px #0002; display:flex; gap:12px; align-items:start;";

    const mediaHtml = img 
      ? `<img src="${escapeHtml(img)}" style="width:70px; height:70px; object-fit:cover; border-radius:8px; flex-shrink:0;" alt="">` 
      : `<span style="font-size:32px; flex-shrink:0;">${escapeHtml(icon)}</span>`;

    card.innerHTML = `
      ${mediaHtml}
      <div style="flex:1;">
        <h3 style="margin:0 0 4px; font-size:17px; color:var(--t);">${escapeHtml(title)}</h3>
        <p style="margin:0 0 8px; font-size:14px; color:var(--m); line-height:1.4;">${escapeHtml(desc.slice(0, 100))}${desc.length > 100 ? '...' : ''}</p>
        <span style="font-size:12px; color:var(--b); font-weight:500;">${escapeHtml(date)} · ${escapeHtml(cat)}</span>
      </div>
    `;

    mainContent.appendChild(card);
  });
}

function escapeHtml(text) {
  const map = { '&': '&', '<': '&lt;', '>': '&gt;', '"': '"', "'": ''' };
  return String(text).replace(/[&<>"']/g, m => map[m]);
}
