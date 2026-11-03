// Theme toggle (light / dark)
(function () {
    const root = document.documentElement, btn = document.getElementById('theme-toggle');
    let saved = null; try { saved = localStorage.getItem('theme') } catch (e) { }
    const systemDark = matchMedia('(prefers-color-scheme: dark)').matches;
    function apply(t) {
        root.setAttribute('data-theme', t);
        btn.textContent = t === 'dark' ? '☀' : '☾';
        btn.setAttribute('aria-label', t === 'dark' ? 'Switch to light mode' : 'Switch to dark mode');
    }
    apply(saved === 'dark' || saved === 'light' ? saved : (systemDark ? 'dark' : 'light'));
    btn.addEventListener('click', () => {
        const next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
        apply(next);
        try { localStorage.setItem('theme', next) } catch (e) { }
    });
})();

// Preview-only behavior. Replace with your TypeScript logic.
const views = document.querySelectorAll('.view');
function show(name) {
    views.forEach(v => v.hidden = v.id !== 'view-' + name);
    document.querySelectorAll('nav button').forEach(b => b.setAttribute('aria-current', b.dataset.view === name));
}
document.querySelectorAll('[data-view]').forEach(b => b.addEventListener('click', () => show(b.dataset.view)));
document.getElementById('again-btn').addEventListener('click', () => show('test'));
document.getElementById('restart-btn').addEventListener('click', () => show('results'));
document.querySelectorAll('#config .group[data-key]').forEach(g => g.addEventListener('click', e => {
    const c = e.target.closest('.chip'); if (!c) return;
    g.querySelectorAll('.chip').forEach(x => x.setAttribute('aria-pressed', x === c));
}));
document.querySelectorAll('[data-toggle]').forEach(b => b.addEventListener('click', () =>
    b.setAttribute('aria-pressed', b.getAttribute('aria-pressed') !== 'true')));
document.getElementById('clear-history').addEventListener('click', () => {
    document.querySelector('#h-table tbody').innerHTML = ''; document.getElementById('h-empty').hidden = false;
});