/* ==========================================================
   NYTDC — script.js
   Edit the two lists below to update events and gallery photos.
   ========================================================== */

// Events are defined in events.js (loaded before this file).

// ---------- GALLERY ----------
// Photos for the slideshow (up to 10). Replace with event photos when ready.
const GALLERY = [
    'youth.jpeg',
    'nytdc-project.jpg',
    'nytdc-center.jpg'
];

// ==========================================================
document.documentElement.classList.add('js');

const MONTHS = ['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN', 'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC'];

const currentLang = () => (localStorage.getItem('preferredLanguage') === 'ta' ? 'ta' : 'en');
const pick = (obj) => (obj && obj[currentLang()]) || (obj && obj.en) || '';

/* ---------- Language toggle ---------- */
function setLanguage(lang) {
    document.querySelectorAll('.lang-btn').forEach(btn => {
        const active = btn.dataset.lang === lang;
        btn.classList.toggle('active', active);
        btn.setAttribute('aria-pressed', String(active));
    });

    document.querySelectorAll('[data-en]').forEach(el => {
        el.textContent = lang === 'ta' && el.dataset.ta ? el.dataset.ta : el.dataset.en;
    });

    document.documentElement.lang = lang;
    localStorage.setItem('preferredLanguage', lang);
}

function initLanguage() {
    document.querySelectorAll('.lang-btn').forEach(btn => {
        btn.addEventListener('click', () => setLanguage(btn.dataset.lang));
    });
    if (localStorage.getItem('preferredLanguage') === 'ta') setLanguage('ta');
}

/* ---------- Mobile navigation ---------- */
function initMobileNav() {
    const toggle = document.querySelector('.nav-toggle');
    const menu = document.getElementById('nav-menu');
    if (!toggle || !menu) return;

    const setOpen = (open) => {
        menu.classList.toggle('is-open', open);
        toggle.setAttribute('aria-expanded', String(open));
        toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
        document.body.classList.toggle('menu-open', open);
    };

    toggle.addEventListener('click', () => setOpen(!menu.classList.contains('is-open')));

    menu.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => setOpen(false));
    });

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') setOpen(false);
    });

    window.matchMedia('(min-width: 961px)').addEventListener('change', (e) => {
        if (e.matches) setOpen(false);
    });
}

/* ---------- Header state on scroll ---------- */
function initHeader() {
    const header = document.getElementById('header');
    const onScroll = () => header.classList.toggle('scrolled', window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
}

/* ---------- Scroll reveal ---------- */
let revealObserver = null;

function initReveal() {
    if (!('IntersectionObserver' in window)) {
        document.querySelectorAll('.reveal').forEach(el => el.classList.add('is-visible'));
        return;
    }
    revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');
                revealObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

    observeReveal(document);
}

function observeReveal(root) {
    if (!revealObserver) return;
    root.querySelectorAll('.reveal:not(.is-visible)').forEach(el => revealObserver.observe(el));
}

/* ---------- Stat counters ---------- */
function initCounters() {
    const counters = document.querySelectorAll('.stat-num[data-count]');
    if (!counters.length || !('IntersectionObserver' in window)) return;

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const animate = (el) => {
        const target = Number(el.dataset.count);
        if (reduce) return;
        const duration = 1200;
        const start = performance.now();
        const step = (now) => {
            const progress = Math.min((now - start) / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            el.textContent = Math.round(target * eased);
            if (progress < 1) requestAnimationFrame(step);
        };
        el.textContent = '0';
        requestAnimationFrame(step);
    };

    const io = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animate(entry.target);
                io.unobserve(entry.target);
            }
        });
    }, { threshold: 0.6 });

    counters.forEach(el => io.observe(el));
}

/* ---------- Events ---------- */
function initEvents() {
    const list = document.getElementById('events-list');
    const emptyMsg = document.getElementById('events-empty');
    const tabs = document.querySelectorAll('.events-tab');
    if (!list) return;

    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const parsed = EVENTS.map(e => ({ ...e, when: new Date(e.date + 'T00:00:00') }));
    const upcoming = parsed.filter(e => e.when >= today).sort((a, b) => a.when - b.when);
    const past = parsed.filter(e => e.when < today).sort((a, b) => b.when - a.when);

    function bilingual(tag, className, obj) {
        const node = document.createElement(tag);
        if (className) node.className = className;
        if (obj) {
            node.textContent = pick(obj);
            node.dataset.en = obj.en;
            node.dataset.ta = obj.ta || obj.en;
        }
        return node;
    }

    function buildCard(evt, isUpcoming) {
        const card = document.createElement('article');
        card.className = 'ev-card reveal';

        const cover = document.createElement('div');
        cover.className = 'ev-cover';
        if (evt.thumbnail) {
            const img = document.createElement('img');
            img.src = evt.thumbnail;
            img.alt = pick(evt.title);
            img.loading = 'lazy';
            cover.appendChild(img);
        }

        const date = document.createElement('div');
        date.className = 'ev-date';
        const day = document.createElement('b');
        day.textContent = evt.when.getDate();
        const month = document.createElement('span');
        month.textContent = `${MONTHS[evt.when.getMonth()]} ${evt.when.getFullYear()}`;
        date.append(day, month);
        cover.appendChild(date);

        const body = document.createElement('div');
        body.className = 'ev-body';
        body.appendChild(bilingual('span', 'ev-tag', { en: evt.category, ta: evt.category }));
        body.appendChild(bilingual('h3', 'ev-title', evt.title));
        body.appendChild(bilingual('p', 'ev-desc', evt.description));

        const meta = document.createElement('ul');
        meta.className = 'ev-meta';
        [evt.location, evt.time].forEach(text => {
            if (!text) return;
            const li = document.createElement('li');
            li.textContent = text;
            meta.appendChild(li);
        });
        body.appendChild(meta);

        const actions = document.createElement('div');
        actions.className = 'ev-actions';
        if (isUpcoming && evt.formUrl) {
            const a = bilingual('a', 'btn btn-primary btn-sm btn-arrow', { en: 'Register / RSVP', ta: null });
            a.href = evt.formUrl;
            a.target = '_blank';
            a.rel = 'noopener noreferrer';
            actions.appendChild(a);
        }
        if (!isUpcoming && evt.recapUrl) {
            const a = bilingual('a', 'btn btn-ghost btn-sm btn-arrow', { en: 'View recap', ta: null });
            a.href = evt.recapUrl;
            a.target = '_blank';
            a.rel = 'noopener noreferrer';
            actions.appendChild(a);
        }
        body.appendChild(actions);

        card.append(cover, body);
        return card;
    }

    function render(which) {
        const items = which === 'upcoming' ? upcoming : past;
        list.innerHTML = '';
        items.forEach(evt => list.appendChild(buildCard(evt, which === 'upcoming')));
        emptyMsg.hidden = items.length > 0;
        observeReveal(list);

        tabs.forEach(t => {
            const active = t.dataset.tab === which;
            t.classList.toggle('active', active);
            t.setAttribute('aria-selected', String(active));
        });
    }

    tabs.forEach(t => t.addEventListener('click', () => render(t.dataset.tab)));
    render(upcoming.length ? 'upcoming' : 'past');
}

/* ---------- Gallery slideshow ---------- */
function initSlideshow() {
    const root = document.getElementById('slideshow');
    if (!root) return;

    const photos = GALLERY.slice(0, 10);
    if (!photos.length) {
        root.closest('.gallery-section').hidden = true;
        return;
    }

    const slidesEl = document.getElementById('slides');
    const dotsEl = document.getElementById('slide-dots');

    photos.forEach((src, i) => {
        const slide = document.createElement('figure');
        slide.className = 'slide';
        const img = document.createElement('img');
        img.src = src;
        img.alt = `Photo ${i + 1} from a NYTDC event`;
        img.loading = i === 0 ? 'eager' : 'lazy';
        slide.appendChild(img);
        slidesEl.appendChild(slide);

        const dot = document.createElement('button');
        dot.className = 'slide-dot';
        dot.setAttribute('aria-label', `Show photo ${i + 1}`);
        dotsEl.appendChild(dot);
    });

    const slideEls = [...slidesEl.children];
    const dotEls = [...dotsEl.children];
    const prevBtn = root.querySelector('.slide-prev');
    const nextBtn = root.querySelector('.slide-next');

    if (photos.length < 2) {
        prevBtn.hidden = nextBtn.hidden = true;
        dotsEl.hidden = true;
    }

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let index = 0;
    let timer = null;

    function show(n) {
        index = (n + photos.length) % photos.length;
        slideEls.forEach((s, i) => s.classList.toggle('is-active', i === index));
        dotEls.forEach((d, i) => d.classList.toggle('is-active', i === index));
    }

    function stop() {
        clearInterval(timer);
    }

    function start() {
        stop();
        if (reduceMotion || photos.length < 2) return;
        timer = setInterval(() => show(index + 1), 5000);
    }

    nextBtn.addEventListener('click', () => { show(index + 1); start(); });
    prevBtn.addEventListener('click', () => { show(index - 1); start(); });
    dotEls.forEach((d, i) => d.addEventListener('click', () => { show(i); start(); }));

    root.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowRight') { show(index + 1); start(); }
        if (e.key === 'ArrowLeft') { show(index - 1); start(); }
    });

    root.addEventListener('mouseenter', stop);
    root.addEventListener('mouseleave', start);
    root.addEventListener('focusin', stop);
    root.addEventListener('focusout', start);

    show(0);
    start();
}

/* ---------- Init ---------- */
document.addEventListener('DOMContentLoaded', () => {
    initHeader();
    initMobileNav();
    initReveal();
    initCounters();
    initEvents();
    initSlideshow();
    initLanguage(); // after events render, so new cards get translated too
});

console.log('%c NYTDC Website', 'font-size: 18px; font-weight: bold; color: #c71843;');
