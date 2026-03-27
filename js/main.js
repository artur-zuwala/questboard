import { register, start, navigate } from './router.js';
import { api } from './api.js';
import { questsView }     from './views/quests.js';
import { questDetailView } from './views/questDetail.js';
import { profileView }    from './views/profile.js';
import { shopView }       from './views/shop.js';
import { regionsView }    from './views/regions.js';
import { rankingView }    from './views/ranking.js';
import { adminView }      from './views/admin.js';

// ── Rejestracja tras ──────────────────────────────────────────
register('#quests',  ()   => questsView());
register('#quest',   (id) => questDetailView(id));
register('#profile', ()   => profileView());
register('#shop',    ()   => shopView());
register('#regions', ()   => regionsView());
register('#ranking', ()   => rankingView());
register('#admin',   ()   => adminView());

// ── Nawigacja z nagłówka ──────────────────────────────────────
document.querySelectorAll('[data-link]').forEach(el => {
    el.addEventListener('click', () => navigate(el.dataset.link));
});

// ── Dane bohatera w nagłówku ──────────────────────────────────
async function updateHeader() {
    const me = await api.getMe();
    if (!me) return;
    document.getElementById('header-hero-icon').textContent  = me.icon;
    document.getElementById('header-hero-name').textContent  = me.name;
    document.getElementById('header-hero-gold').textContent  = `💰 ${me.gold}`;
}

// ── Start ─────────────────────────────────────────────────────
updateHeader();
start();
