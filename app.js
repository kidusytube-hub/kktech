document.addEventListener('DOMContentLoaded', () => {
    const searchInput = document.querySelector('.search');
    const items = document.querySelectorAll('main > *'); // የሚታዩ ይዘቶች
    const tabs = document.querySelectorAll('nav .tab'); // የዳሰሳ ትሮች

    // የፍለጋ ማጣሪያ
    searchInput.addEventListener('input', (e) => {
        const query = e.target.value.toLowerCase();
        
        items.forEach(item => {
            const text = item.textContent.toLowerCase();
            if (text.includes(query)) {
                item.style.display = 'block';
            } else {
                item.style.display = 'none';
            }
        });
    });

    // የትር መቀያየሪያ
    tabs.forEach(tab => {
        tab.addEventListener('click', () => {
            tabs.forEach(t => t.classList.remove('active'));
            tab.classList.add('active');

            const targetCategory = tab.getAttribute('data-tab');
            items.forEach(item => {
                if (targetCategory === 'all' || item.getAttribute('data-category') === targetCategory) {
                    item.style.display = 'block';
                } else {
                    item.style.display = 'none';
                }
            });
        });
    });
});
