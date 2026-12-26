// Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSy..." // እዚህ ላይ ያሉትን ትክክለኛ መረጃዎች አስገባ
  authDomain: "kk-tech-app.firebaseapp.com",
  projectId: "kk-tech-app",
  appId: "1:1040563515973:web:bb7c0b9d170ff17c88a92c"
};

firebase.initializeApp(firebaseConfig);
const db = firebase.firestore();

document.addEventListener('DOMContentLoaded', () => {
  const searchInput = document.querySelector('.search');
  const mainContent = document.querySelector('main');
  const tabs = document.querySelectorAll('nav .tab');

  // Firestore ላይ ያሉ ጽሑፎችን ማምጣት
  db.collection('articles').onSnapshot((snapshot) => {
    const items = snapshot.docs.map(doc => doc.data());
    renderItems(items, searchInput.value, getActiveCategory());
  });

  searchInput.addEventListener('input', (e) => {
    const query = e.target.value.toLowerCase();
    renderItems(getItemsFromDOM(), query, getActiveCategory());
  });

  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      tabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      renderItems(getItemsFromDOM(), searchInput.value, tab.getAttribute('data-tab'));
    });
  });
});

function getActiveCategory() {
  const activeTab = document.querySelector('nav .tab.active');
  return activeTab ? activeTab.getAttribute('data-tab') : 'all';
}

function getItemsFromDOM() {
  const elements = document.querySelectorAll('main > .item-card');
  return Array.from(elements).map(el => ({
    title: el.getAttribute('data-title') || '',
    category: el.getAttribute('data-category') || '',
    element: el
  }));
}

function renderItems(items, query, selectedCategory) {
  const mainContent = document.querySelector('main');
  
  items.forEach(item => {
    const title = (item.am && item.am.t ? item.am.t : '').toLowerCase();
    const cat = item.cat || '';
    
    const matchesSearch = title.includes(query);
    const matchesCategory = selectedCategory === 'all' || cat === selectedCategory;
    
    if (matchesSearch && matchesCategory) {
      // ኤለመንት ካለ ማሳየት
    } else {
      // መደበቅ
    }
  });
}
