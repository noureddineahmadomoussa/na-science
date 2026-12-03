/* NA SCIENCE — composants communs (en-tête, pied de page, cartes) et logique des pages.
   Les données viennent de data/ressources.js (chargé avant ce fichier). */
{
  const R = window.NA_RESSOURCES || [];
  const NIV = window.NA_NIVEAUX || {};
  const TYPES = window.NA_TYPES || {};
  const $ = (s, el = document) => el.querySelector(s);
  const page = document.body.dataset.page;

  /* ---------- Icônes (traits simples) ---------- */
  const I = {
    cours: '<path d="M4 5a2 2 0 0 1 2-2h12v16H6a2 2 0 0 0-2 2z"/><path d="M4 21V5M8 7h6"/>',
    resume: '<path d="M8 6h12M8 12h12M8 18h12"/><circle cx="4" cy="6" r="1"/><circle cx="4" cy="12" r="1"/><circle cx="4" cy="18" r="1"/>',
    fiche: '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M7 9h10M7 13h6"/>',
    exercice: '<path d="M4 20h4L19 9l-4-4L4 16z"/><path d="M13 7l4 4"/>',
    devoir: '<rect x="5" y="4" width="14" height="17" rx="2"/><path d="M9 4V3h6v1M9 11l2 2 4-4M9 17h6"/>',
    examen: '<circle cx="12" cy="9" r="5"/><path d="M9 13.5 8 21l4-2 4 2-1-7.5"/>',
    video: '<rect x="3" y="5" width="18" height="14" rx="3"/><path d="M10 9v6l5-3z"/>',
    pdf: '<path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5M12 12v6M9 15l3 3 3-3"/>',
    search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/>',
    info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7.5v.5"/>',
    menu: '<path d="M4 7h16M4 12h16M4 17h16"/>',
    close: '<path d="M6 6l12 12M18 6 6 18"/>',
    atom: '<circle cx="12" cy="12" r="1.6"/><ellipse cx="12" cy="12" rx="10" ry="4"/><ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(60 12 12)"/><ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(-60 12 12)"/>'
  };
  const icon = (n, size = 18) => `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${I[n] || ''}</svg>`;
  window.NA_ICON = icon;

  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const norm = s => String(s ?? '').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
  const byDate = (a, b) => (b.date || '').localeCompare(a.date || '');
  const fmtDate = d => { if (!d) return ''; const [y, m, j] = d.split('-').map(Number); return new Date(y, m - 1, j).toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' }); };
  const MAT = { physique: 'Physique', chimie: 'Chimie' };

  /* ---------- Bandeau d'aperçu (version brouillon, invisible pour les élèves) ---------- */
  if (window.NA_CONTEXTE === 'branch-deploy' || window.NA_CONTEXTE === 'deploy-preview') {
    document.body.insertAdjacentHTML('afterbegin', '<div class="apercu-brouillon" role="note">Aperçu du brouillon — cette version n\'est pas encore visible par les élèves.</div>');
  }

  /* ---------- En-tête et pied de page ---------- */
  const links = [
    ['index.html', 'Accueil', 'accueil'], ['tronc-commun.html', 'Tronc Commun', 'tc'],
    ['premiere-bac.html', '1ère Bac', '1bac'], ['deuxieme-bac.html', '2ème Bac', '2bac'],
    ['ressources.html', 'Ressources', 'ressources'], ['a-propos.html', 'À propos', 'apropos']
  ];
  const current = page === 'niveau' ? document.body.dataset.niveau : page;
  const header = document.getElementById('site-header');
  if (header) {
    header.className = 'site-header';
    header.innerHTML = `<div class="wrap">
      <a class="brand" href="index.html" aria-label="NA SCIENCE — accueil">
        <img src="assets/img/icone-na-fond-sombre.svg" alt="" width="40" height="40">
        <span><b>NA <span>SCIENCE</span></b><small>PHYSICS • CHEMISTRY</small></span></a>
      <button class="burger" type="button" aria-expanded="false" aria-controls="nav" aria-label="Ouvrir le menu">${icon('menu', 22)}</button>
      <nav class="nav" id="nav" aria-label="Navigation principale">
        ${links.map(([h, t, k]) => `<a href="${h}"${k === current ? ' aria-current="page"' : ''}>${t}</a>`).join('')}
      </nav></div>`;
    const b = $('.burger', header), n = $('#nav', header);
    b.addEventListener('click', () => {
      const o = n.classList.toggle('open');
      b.setAttribute('aria-expanded', o); b.setAttribute('aria-label', o ? 'Fermer le menu' : 'Ouvrir le menu');
      b.innerHTML = icon(o ? 'close' : 'menu', 22);
    });
  }
  const footer = document.getElementById('site-footer');
  if (footer) {
    footer.className = 'site-footer';
    footer.innerHTML = `<div class="wrap"><div class="foot-grid">
      <div><img class="foot-logo" src="assets/img/logo-na-science-fond-sombre.svg" alt="NA SCIENCE — Physics • Chemistry — By Prof. Noureddine Ahmadoumoussa" width="320" height="78">
        <p>Comprendre, pratiquer, réussir. Cours, résumés et exercices corrigés de physique-chimie pour les élèves marocains du secondaire.</p></div>
      <div><h2>Niveaux</h2><ul>${Object.values(NIV).map(v => `<li><a href="${v.page}">${v.nom}</a></li>`).join('')}</ul></div>
      <div><h2>Le site</h2><ul><li><a href="ressources.html">Toutes les ressources</a></li><li><a href="ressources.html#exercice">Exercices corrigés</a></li><li><a href="ressources.html#video">Vidéos</a></li><li><a href="a-propos.html">À propos</a></li></ul></div>
    </div><div class="foot-bottom"><span>© ${new Date().getFullYear()} NA SCIENCE — Prof. Noureddine Ahmadoumoussa</span><span>Physique-chimie · Maroc</span></div></div>`;
  }

  /* ---------- Carte ressource ---------- */
  const card = r => `<a class="card" href="ressource.html#${encodeURIComponent(r.id)}">
    <div class="card-top">
      <span class="pill ${r.matiere === 'chimie' ? 'chi' : 'phy'}">${esc(MAT[r.matiere] || r.matiere)}</span>
      <span class="pill">${esc(NIV[r.niveau]?.court || r.niveau)}</span>
      ${r.demo ? '<span class="pill demo">Démo</span>' : ''}
    </div>
    <h3>${esc(r.titre)}</h3>
    <p class="chap">${esc(r.chapitre)}</p>
    ${r.description ? `<p class="desc">${esc(r.description)}</p>` : ''}
    <div class="card-foot"><span class="icons"><span>${icon(r.type, 16)} ${esc(TYPES[r.type] || r.type)}</span>${r.pdf ? `<span title="PDF téléchargeable">${icon('pdf', 16)} PDF</span>` : ''}${r.video ? `<span>${icon('video', 16)}</span>` : ''}</span><span aria-hidden="true">Ouvrir →</span></div>
  </a>`;
  const empty = (t, s) => `<div class="empty"><b>${t}</b>${s}</div>`;

  /* ---------- Accueil ---------- */
  if (page === 'accueil') {
    const g = $('#latest');
    if (g) g.innerHTML = R.slice().sort(byDate).slice(0, 6).map(card).join('') || empty('Aucune ressource pour le moment', '');
    for (const [k, v] of Object.entries(NIV)) {
      const el = document.querySelector(`[data-count="${k}"]`);
      if (el) { const n = R.filter(r => r.niveau === k).length; el.textContent = n ? `${n} ressource${n > 1 ? 's' : ''} en ligne` : 'Bientôt disponible'; }
    }
    const f = $('#hero-search');
    if (f) f.addEventListener('submit', e => {
      e.preventDefault();
      const q = $('input', f).value.trim();
      try { sessionStorage.setItem('na-q', q); } catch (_) {}
      location.href = 'ressources.html' + (q ? '?q=' + encodeURIComponent(q) : '');
    });
  }

  /* ---------- Page de niveau ---------- */
  if (page === 'niveau') {
    const k = document.body.dataset.niveau, cfg = NIV[k], root = $('#level-content');
    let mat = 'tout';
    const tabs = $('#tabs');
    const draw = () => {
      const list = R.filter(r => r.niveau === k && (mat === 'tout' || r.matiere === mat)).sort(byDate);
      root.innerHTML = cfg.sections.map(([t, label]) => {
        const types = t === 'resume' ? ['resume', 'fiche'] : [t];
        const items = list.filter(r => types.includes(r.type));
        return `<section class="level-section" id="${t}"><h2>${icon(t, 24)} ${label} <span class="count">${items.length}</span></h2>
          <div class="grid">${items.map(card).join('') || empty('Bientôt disponible', 'Les ressources de cette rubrique seront publiées prochainement.')}</div></section>`;
      }).join('');
      const vids = list.filter(r => r.type === 'video');
      if (vids.length) root.insertAdjacentHTML('beforeend', `<section class="level-section" id="video"><h2>${icon('video', 24)} Vidéos <span class="count">${vids.length}</span></h2><div class="grid">${vids.map(card).join('')}</div></section>`);
    };
    tabs.addEventListener('click', e => {
      const b = e.target.closest('.tab'); if (!b) return;
      mat = b.dataset.m;
      tabs.querySelectorAll('.tab').forEach(x => x.setAttribute('aria-pressed', x === b));
      draw();
    });
    $('#toc').innerHTML = cfg.sections.map(([t, l]) => `<a href="#${t}">${l}</a>`).join('');
    draw();
  }

  /* ---------- Page Ressources : recherche et filtres ---------- */
  if (page === 'ressources') {
    const q = $('#q'), fN = $('#f-niveau'), fM = $('#f-matiere'), fC = $('#f-chapitre'), fP = $('#f-pdf');
    const chips = $('#chips'), out = $('#results'), count = $('#count');
    const typeChips = [['tout', 'Tout', 'atom'], ['cours', 'Cours', 'cours'], ['fiche', 'Fiches de révision', 'fiche'], ['resume', 'Résumés', 'resume'], ['exercice', 'Séries d\'exercices', 'exercice'], ['devoir', 'Devoirs surveillés', 'devoir'], ['examen', 'Examens nationaux', 'examen'], ['video', 'Vidéos', 'video']];
    let type = 'tout';
    chips.innerHTML = typeChips.map(([v, l, ic]) => `<button type="button" class="chip" data-t="${v}" aria-pressed="${v === 'tout'}">${icon(ic, 16)} ${l}</button>`).join('');
    fN.innerHTML = '<option value="">Tous les niveaux</option>' + Object.entries(NIV).map(([k, v]) => `<option value="${k}">${v.nom}</option>`).join('');
    const fillChapters = () => {
      const keep = fC.value;
      const chs = [...new Set(R.filter(r => (!fN.value || r.niveau === fN.value) && (!fM.value || r.matiere === fM.value)).map(r => r.chapitre))].sort((a, b) => a.localeCompare(b, 'fr'));
      fC.innerHTML = '<option value="">Tous les chapitres</option>' + chs.map(c => `<option${c === keep ? ' selected' : ''}>${esc(c)}</option>`).join('');
    };
    const setType = t => { type = t; chips.querySelectorAll('.chip').forEach(c => c.setAttribute('aria-pressed', c.dataset.t === t)); };
    const run = () => {
      const words = norm(q.value).split(/\s+/).filter(Boolean);
      const list = R.filter(r => {
        if (fN.value && r.niveau !== fN.value) return false;
        if (fM.value && r.matiere !== fM.value) return false;
        if (fC.value && r.chapitre !== fC.value) return false;
        if (fP.checked && !r.pdf) return false;
        if (type !== 'tout' && r.type !== type) return false;
        const hay = norm([r.titre, r.chapitre, r.description, MAT[r.matiere], NIV[r.niveau]?.nom, TYPES[r.type]].join(' '));
        return words.every(w => hay.includes(w));
      }).sort(byDate);
      count.textContent = `${list.length} ressource${list.length > 1 ? 's' : ''}`;
      const msg = type === 'video' ? ['Aucune vidéo pour le moment', 'Les vidéos pédagogiques seront ajoutées prochainement.']
        : type === 'examen' ? ['Aucun examen publié pour le moment', 'Les examens nationaux corrigés seront ajoutés prochainement.']
        : type === 'devoir' ? ['Aucun devoir publié pour le moment', 'Les devoirs et leurs corrections seront ajoutés prochainement.']
        : ['Aucun résultat', 'Essayez un autre mot-clé ou réinitialisez les filtres.'];
      out.innerHTML = list.map(card).join('') || empty(...msg);
    };
    chips.addEventListener('click', e => { const c = e.target.closest('.chip'); if (c) { setType(c.dataset.t); run(); } });
    fN.addEventListener('change', () => { fillChapters(); run(); });
    fM.addEventListener('change', () => { fillChapters(); run(); });
    fC.addEventListener('change', run); fP.addEventListener('change', run); q.addEventListener('input', run);
    $('#reset').addEventListener('click', () => { q.value = ''; fN.value = ''; fM.value = ''; fP.checked = false; fillChapters(); fC.value = ''; setType('tout'); run(); });
    $('#filters-toggle').addEventListener('click', e => { const o = $('#filters').classList.toggle('open'); e.currentTarget.setAttribute('aria-expanded', o); });
    // Préremplissage : ?q=mot, #exercice / #video (type) ou #tc / #1bac / #2bac (niveau)
    let pre = new URLSearchParams(location.search).get('q');
    try { if (!pre) pre = sessionStorage.getItem('na-q'); sessionStorage.removeItem('na-q'); } catch (_) {}
    if (pre) q.value = pre;
    const applyHash = () => {
      const h = decodeURIComponent(location.hash.slice(1));
      if (TYPES[h]) setType(h);
      if (NIV[h]) fN.value = h;
      fillChapters(); run();
    };
    window.addEventListener('hashchange', applyHash);
    applyHash();
  }

  /* ---------- Fiche d'une ressource ---------- */
  if (page === 'ressource') {
    const main = $('#res');
    const show = () => {
      const id = decodeURIComponent(location.hash.slice(1));
      const r = R.find(x => x.id === id);
      if (!r) {
        document.title = 'Ressource introuvable — NA SCIENCE';
        $('#res-title').textContent = 'Ressource introuvable';
        $('#res-meta').innerHTML = ''; $('#res-crumbs').innerHTML = '<a href="index.html">Accueil</a> › <a href="ressources.html">Ressources</a>';
        main.innerHTML = `<div class="res-main">${empty('Cette ressource n\'existe pas ou a été déplacée.', ' <a href="ressources.html">Voir toutes les ressources</a>')}</div>`;
        return;
      }
      const n = NIV[r.niveau] || { nom: r.niveau, page: 'ressources.html' };
      document.title = `${r.titre} — ${n.nom} | NA SCIENCE`;
      const md = document.querySelector('meta[name="description"]'); if (md && r.description) md.setAttribute('content', r.description);
      $('#res-crumbs').innerHTML = `<a href="index.html">Accueil</a> › <a href="${n.page}">${esc(n.nom)}</a> › <span>${esc(r.chapitre)}</span>`;
      $('#res-title').textContent = r.titre;
      $('#res-meta').innerHTML = `<span class="pill">${esc(MAT[r.matiere])}</span><span class="pill">${esc(n.nom)}</span><span class="pill">${icon(r.type, 14)} ${esc(TYPES[r.type])}</span>${r.date ? `<span class="pill">Ajouté le ${fmtDate(r.date)}</span>` : ''}`;
      const exos = (r.exercices || []).map((x, i) => `<article class="exo"><h3>${x.titre || 'Exercice ' + (i + 1)}</h3>
        ${x.donnees ? `<div class="donnees"><b>Données</b>${x.donnees}</div>` : ''}${x.enonce || ''}
        ${x.correction ? `<details class="corr"><summary>Afficher la correction</summary><div class="corr-body">${x.correction}</div></details>` : ''}</article>`).join('');
      const related = R.filter(x => x.id !== r.id && x.niveau === r.niveau && (x.chapitre === r.chapitre || x.matiere === r.matiere)).sort(byDate).slice(0, 5);
      main.innerHTML = `<div class="res-main">
        ${r.demo ? `<div class="notice">${icon('info', 22)}<div><b>Contenu de démonstration.</b> Cette ressource illustre la présentation du site ; elle sera remplacée ou complétée par les documents du professeur.</div></div>` : ''}
        ${(r.pdf || (r.exercices && r.exercices.length)) ? `<div class="res-actions">
          ${r.pdf ? `<a class="btn btn-dark" href="${esc(r.pdf)}" download>${icon('pdf', 20)} Télécharger le PDF</a>` : ''}
          ${r.exercices && r.exercices.length ? `<button class="btn btn-line" type="button" id="toggle-all">Afficher toutes les corrections</button>` : ''}</div>` : ''}
        ${r.video ? `<div class="video-frame"><iframe src="https://www.youtube-nocookie.com/embed/${encodeURIComponent(r.video)}" title="${esc(r.titre)}" loading="lazy" allow="accelerometer; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe></div>` : ''}
        <div class="content">${r.contenu || ''}${exos ? (r.contenu ? '<h2>Exercices</h2>' : '') + exos : ''}</div></div>
        <aside class="res-side">
          <div class="side-box"><h2>Dans le même niveau</h2>${related.length ? `<ul>${related.map(x => `<li><a href="ressource.html#${encodeURIComponent(x.id)}">${esc(x.titre)}</a></li>`).join('')}</ul>` : '<p>Bientôt d\'autres ressources.</p>'}</div>
          <a class="btn btn-line" href="${n.page}">← Retour : ${esc(n.nom)}</a>
        </aside>`;
      const t = $('#toggle-all');
      if (t) t.addEventListener('click', () => {
        const all = main.querySelectorAll('.corr'); const open = [...all].some(d => !d.open);
        all.forEach(d => d.open = open); t.textContent = open ? 'Masquer toutes les corrections' : 'Afficher toutes les corrections';
      });
      window.scrollTo(0, 0);
    };
    window.addEventListener('hashchange', show);
    show();
  }
}
