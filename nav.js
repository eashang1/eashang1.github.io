// Underline the tab for the section in view, and show the name in the
// header only once the big name at the top has scrolled away.
(function () {
    if (!('IntersectionObserver' in window)) return;
    const links = new Map();
    document.querySelectorAll('.site-header nav a[href^="#"]').forEach(a => {
        const section = document.querySelector(a.getAttribute('href'));
        if (section) links.set(section, a);
    });

    const visible = new Set();
    const sectionObserver = new IntersectionObserver(entries => {
        entries.forEach(e => (e.isIntersecting ? visible.add(e.target) : visible.delete(e.target)));
        let current = null;
        for (const section of links.keys()) if (visible.has(section)) { current = section; break; }
        links.forEach((a, section) => {
            if (section === current) a.setAttribute('aria-current', 'true');
            else a.removeAttribute('aria-current');
        });
    }, { rootMargin: '-45% 0px -50% 0px' });
    links.forEach((_, section) => sectionObserver.observe(section));

    const header = document.querySelector('.site-header');
    const name = document.querySelector('h1');
    if (header && name) {
        header.classList.add('hide-name');
        new IntersectionObserver(([e]) => {
            header.classList.toggle('hide-name', e.isIntersecting);
        }, { rootMargin: '-56px 0px 0px 0px' }).observe(name);
    }
})();
