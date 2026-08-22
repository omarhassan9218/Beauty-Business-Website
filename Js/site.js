(() => {
  const CART_KEY = 'scyber_cart';

  const updateCartBadge = () => {
    let count = 0;
    try {
      const raw = localStorage.getItem(CART_KEY);
      const items = raw ? JSON.parse(raw) : [];
      count = items.reduce((sum, item) => sum + (item.qty || 0), 0);
    } catch {
      count = 0;
    }
    document.querySelectorAll('.cart-badge').forEach(badge => {
      badge.textContent = count;
    });
  };

  const setActiveNav = () => {
    const path = decodeURIComponent(window.location.pathname.split('/').pop() || 'index.html');
    const links = document.querySelectorAll('.nav-links a');
    if (!links.length) return;

    links.forEach(link => {
      if (link.id === 'active-class') link.removeAttribute('id');
    });

    const match = Array.from(links).find(link => {
      const href = decodeURIComponent(link.getAttribute('href') || '').split('#')[0];
      return href && href.toLowerCase() === path.toLowerCase();
    });

    if (match) match.setAttribute('id', 'active-class');
  };

  const attachMenuHandlers = () => {
    const menuToggle = document.getElementById('menu-toggle');
    const navLinks = document.getElementById('nav-links');
    const dropdowns = document.querySelectorAll('.dropdown');

    if (menuToggle && navLinks) {
      menuToggle.addEventListener('click', () => {
        navLinks.classList.toggle('active');
        menuToggle.textContent = navLinks.classList.contains('active') ? '×' : '☰';
      });
    }

    dropdowns.forEach(drop => {
      drop.addEventListener('click', () => {
        if (window.innerWidth <= 900) {
          drop.classList.toggle('active');
        }
      });
    });
  };

  const loadIncludes = async () => {
    const includeEls = document.querySelectorAll('[data-include]');
    if (!includeEls.length) {
      attachMenuHandlers();
      setActiveNav();
      updateCartBadge();
      return;
    }

    await Promise.all(Array.from(includeEls).map(async el => {
      const url = el.getAttribute('data-include');
      if (!url) return;
      try {
        const res = await fetch(url, { cache: 'no-cache' });
        if (res.ok) {
          el.innerHTML = await res.text();
        }
      } catch {
        // Keep existing fallback markup
      }
    }));

    attachMenuHandlers();
    setActiveNav();
    updateCartBadge();
  };

  window.addEventListener('storage', updateCartBadge);
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', loadIncludes);
  } else {
    loadIncludes();
  }
})();
