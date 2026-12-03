/* NA SCIENCE — conversion du texte écrit dans /admin en HTML pour le site.
   Aucune dépendance : fonctionne avec Node.js seul (Netlify) et reste testable.

   Syntaxe acceptée (voir admin/aide.html) :
     ## Titre        ### Sous-titre
     - élément de liste        1. élément numéroté
     **gras**   *italique*
     $ formule $                    formule dans le texte (syntaxe LaTeX simplifiée)
     $$ formule $$                  formule encadrée ; une ligne suivante commençant par « > » = légende
     :::definition … :::            encadré « définition »
     :::attention … :::             encadré « erreur à éviter »
     :::donnees … :::               encadré jaune « Données »
     | a | b |  (tableau ; la 1re ligne = en-tête)
*/
'use strict';

const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

/* ---------------------------------------------------------------- Formules */
const SYMBOLES = {
  times: '×', cdot: '·', div: '÷', pm: '±', mp: '∓', approx: '≈', simeq: '≃', neq: '≠', ne: '≠',
  leq: '≤', le: '≤', geq: '≥', ge: '≥', ll: '≪', gg: '≫', propto: '∝', infty: '∞', to: '→',
  rightarrow: '→', leftarrow: '←', Rightarrow: '⇒', Leftarrow: '⇐', Leftrightarrow: '⇔', iff: '⇔',
  rightleftharpoons: '⇌', longrightarrow: '⟶', degree: '°', circ: '°', ell: 'ℓ', partial: '∂',
  sum: '∑', int: '∫', perp: '⊥', parallel: '∥', angle: '∠', in: '∈', forall: '∀', exists: '∃',
  alpha: 'α', beta: 'β', gamma: 'γ', delta: 'δ', epsilon: 'ε', varepsilon: 'ε', zeta: 'ζ', eta: 'η',
  theta: 'θ', vartheta: 'ϑ', iota: 'ι', kappa: 'κ', lambda: 'λ', mu: 'μ', nu: 'ν', xi: 'ξ', pi: 'π',
  rho: 'ρ', sigma: 'σ', tau: 'τ', upsilon: 'υ', phi: 'φ', varphi: 'φ', chi: 'χ', psi: 'ψ', omega: 'ω',
  Gamma: 'Γ', Delta: 'Δ', Theta: 'Θ', Lambda: 'Λ', Xi: 'Ξ', Pi: 'Π', Sigma: 'Σ', Phi: 'Φ', Psi: 'Ψ', Omega: 'Ω',
  ',': ' ', ';': ' ', ':': ' ', '!': '', quad: ' ', qquad: '  ', ' ': ' ',
  '%': '%', '{': '{', '}': '}', '$': '$', '_': '_', '#': '#', '&': '&amp;',
  left: '', right: '', big: '', Big: '', displaystyle: '', limits: ''
};
const FONCTIONS = ['ln', 'log', 'exp', 'sin', 'cos', 'tan', 'lim', 'max', 'min'];

// Lit un argument à la position i : {groupe}, \commande ou un caractère
function lireArgument(s, i) {
  while (s[i] === ' ') i++;
  if (s[i] === '{') {
    let niveau = 1, j = i + 1;
    for (; j < s.length && niveau; j++) {
      if (s[j] === '\\') { j++; continue; }
      if (s[j] === '{') niveau++;
      else if (s[j] === '}') niveau--;
    }
    return { texte: s.slice(i + 1, j - 1), suite: j };
  }
  if (s[i] === '\\') {
    const m = /^\\([A-Za-z]+|.)/.exec(s.slice(i));
    return { texte: m ? m[0] : '\\', suite: i + (m ? m[0].length : 1) };
  }
  return { texte: s[i] || '', suite: i + 1 };
}

function formule(s) {
  let out = '', i = 0;
  while (i < s.length) {
    const c = s[i];
    if (c === '\\') {
      const m = /^\\([A-Za-z]+|.)/.exec(s.slice(i));
      const nom = m ? m[1] : '';
      i += m ? m[0].length : 1;
      if (nom === 'frac' || nom === 'dfrac' || nom === 'tfrac') {
        const a = lireArgument(s, i), b = lireArgument(s, a.suite);
        out += `<span class="frac"><span>${formule(a.texte)}</span><span>${formule(b.texte)}</span></span>`;
        i = b.suite;
      } else if (nom === 'sqrt') {
        const a = lireArgument(s, i);
        out += `√<span class="rac">${formule(a.texte)}</span>`; i = a.suite;
      } else if (nom === 'vec' || nom === 'overrightarrow') {
        const a = lireArgument(s, i);
        out += `<span class="vec">${formule(a.texte)}</span>`; i = a.suite;
      } else if (nom === 'overline' || nom === 'bar') {
        const a = lireArgument(s, i);
        out += `<span class="barre">${formule(a.texte)}</span>`; i = a.suite;
      } else if (nom === 'text' || nom === 'mathrm' || nom === 'textrm' || nom === 'mbox' || nom === 'operatorname') {
        const a = lireArgument(s, i);
        out += esc(a.texte).replace(/^ /, '\u00a0'); i = a.suite; // l'unité reste collée à la valeur
      } else if (nom === 'mathbf' || nom === 'textbf' || nom === 'boldsymbol') {
        const a = lireArgument(s, i);
        out += `<b>${formule(a.texte)}</b>`; i = a.suite;
      } else if (FONCTIONS.includes(nom)) {
        out += nom + (/^[A-Za-z\\]/.test(s[i] || '') ? '\u2009' : '');
      } else if (nom in SYMBOLES) {
        out += SYMBOLES[nom];
      } else {
        out += esc('\\' + nom); // commande inconnue : affichée telle quelle
      }
    } else if (c === '^' || c === '_') {
      const a = lireArgument(s, i + 1);
      const tag = c === '^' ? 'sup' : 'sub';
      const inner = a.texte === '\\circ' ? '' : formule(a.texte);
      out += a.texte === '\\circ' ? '°' : `<${tag}>${inner}</${tag}>`;
      i = a.suite;
    } else if (c === '{' || c === '}') {
      i++; // simples accolades de regroupement
    } else if (c === '-') {
      out += '−'; i++;
    } else if (c === '~') {
      out += ' '; i++;
    } else {
      out += esc(c); i++;
    }
  }
  return out;
}

/* ---------------------------------------------------------- Texte en ligne */
function enLigne(texte) {
  // 1) on met de côté les formules $…$
  const maths = [];
  let t = String(texte).replace(/\$([^$\n]+?)\$/g, (_, f) => { maths.push(formule(f.trim())); return `\u0000${maths.length - 1}\u0000`; });
  // 2) échappement, puis quelques balises autorisées (indices, exposants…)
  t = esc(t).replace(/&lt;(\/?)(sub|sup|b|strong|i|em|u|br)\s*\/?&gt;/gi, '<$1$2>');
  // 3) gras, italique, liens
  t = t.replace(/\*\*(.+?)\*\*/g, '<b>$1</b>')
       .replace(/(^|[^*])\*([^*\s][^*]*?)\*(?!\*)/g, '$1<i>$2</i>')
       .replace(/\[([^\]]+)\]\((https?:\/\/[^)\s]+)\)/g, '<a href="$2" target="_blank" rel="noopener">$1</a>');
  // 4) on remet les formules
  return t.replace(/\u0000(\d+)\u0000/g, (_, n) => maths[+n]);
}

/* ----------------------------------------------------------------- Blocs */
const ENCADRES = { definition: 'def', 'définition': 'def', def: 'def', attention: 'attention', donnees: 'donnees', 'données': 'donnees', formule: 'formule' };

function blocs(texte) {
  const lignes = String(texte || '').replace(/\r\n?/g, '\n').split('\n');
  let html = '', i = 0;
  const vide = l => !l.trim();
  while (i < lignes.length) {
    const l = lignes[i], lt = l.trim();
    if (vide(l)) { i++; continue; }

    // Encadré :::nom … :::
    const enc = /^:::\s*([\p{L}]+)\s*$/u.exec(lt);
    if (enc) {
      const cls = ENCADRES[enc[1].toLowerCase()] || 'def';
      const contenu = [];
      i++;
      while (i < lignes.length && lignes[i].trim() !== ':::') contenu.push(lignes[i++]);
      i++;
      let inner = blocs(contenu.join('\n'));
      if (cls === 'donnees') inner = '<b>Données</b>' + inner.replace(/^<p>|<\/p>$/g, '');
      else if (cls === 'formule') inner = inner.replace(/^<p>|<\/p>$/g, '');
      else inner = inner.replace(/^<p>([\s\S]*)<\/p>$/, '$1');
      html += `<div class="${cls}">${inner}</div>\n`;
      continue;
    }

    // Formule encadrée $$ … $$ (sur une ou plusieurs lignes) + légende « > … »
    if (lt.startsWith('$$')) {
      let f = lt.slice(2);
      while (!/\$\$\s*$/.test(f) && i + 1 < lignes.length) { i++; f += ' ' + lignes[i].trim(); }
      f = f.replace(/\$\$\s*$/, '');
      i++;
      let legende = '';
      while (i < lignes.length && lignes[i].trim().startsWith('>')) { legende += (legende ? ' ' : '') + lignes[i].trim().slice(1).trim(); i++; }
      const parts = f.split(/\s*\\qquad\s*|\s*&&\s*/).map(p => formule(p.trim()));
      html += `<div class="formule">${parts.join(' &nbsp;&nbsp; ')}${legende ? `<small>${enLigne(legende)}</small>` : ''}</div>\n`;
      continue;
    }

    // Titres
    const h = /^(#{2,4})\s+(.*)$/.exec(lt);
    if (h) { const n = Math.min(h[1].length, 3); html += `<h${n}>${enLigne(h[2])}</h${n}>\n`; i++; continue; }

    // Tableau
    if (lt.startsWith('|')) {
      const rows = [];
      while (i < lignes.length && lignes[i].trim().startsWith('|')) {
        const r = lignes[i].trim().replace(/^\||\|$/g, '').split('|').map(x => x.trim());
        if (!r.every(x => /^:?-{2,}:?$/.test(x))) rows.push(r);
        i++;
      }
      const [tete, ...corps] = rows;
      html += `<div class="table-wrap"><table><thead><tr>${tete.map(x => `<th>${enLigne(x)}</th>`).join('')}</tr></thead><tbody>${corps.map(r => `<tr>${r.map(x => `<td>${enLigne(x)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>\n`;
      continue;
    }

    // Listes
    const puce = /^[-*•]\s+/, num = /^\d+[.)]\s+/;
    if (puce.test(lt) || num.test(lt)) {
      const ordonnee = num.test(lt), re = ordonnee ? num : puce, items = [];
      while (i < lignes.length && re.test(lignes[i].trim())) {
        let item = lignes[i].trim().replace(re, ''); i++;
        while (i < lignes.length && !vide(lignes[i]) && /^\s{2,}/.test(lignes[i]) && !re.test(lignes[i].trim())) item += '<br>' + lignes[i++].trim();
        items.push(item);
      }
      const tag = ordonnee ? 'ol' : 'ul';
      html += `<${tag}>${items.map(x => `<li>${x.split('<br>').map(enLigne).join('<br>')}</li>`).join('')}</${tag}>\n`;
      continue;
    }

    // Paragraphe (retours à la ligne conservés)
    const par = [];
    while (i < lignes.length && !vide(lignes[i]) && !/^(#{2,4}\s|\$\$|:::|\||[-*•]\s|\d+[.)]\s)/.test(lignes[i].trim())) par.push(lignes[i++].trim());
    if (!par.length) { par.push(lignes[i++].trim()); }
    html += `<p>${par.map(enLigne).join('<br>')}</p>\n`;
  }
  return html.trim();
}

module.exports = { blocs, enLigne, formule };
