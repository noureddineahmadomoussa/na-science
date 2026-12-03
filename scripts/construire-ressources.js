/* NA SCIENCE — génère data/ressources.js à partir des fiches de content/ressources/*.json
   (une fiche = une ressource, créée depuis /admin).
   Lancé automatiquement par Netlify à chaque publication (voir netlify.toml).
   Pour le lancer sur un ordinateur : node scripts/construire-ressources.js */
'use strict';
const fs = require('fs');
const path = require('path');
const { blocs } = require('./mise-en-forme');

const RACINE = path.join(__dirname, '..');
const DOSSIER = path.join(RACINE, 'content', 'ressources');
const SORTIE = path.join(RACINE, 'data', 'ressources.js');
const CONFIG = path.join(RACINE, 'data', 'niveaux-et-types.js');

const NIVEAUX = ['tc', '1bac', '2bac'], MATIERES = ['physique', 'chimie'];
const TYPES = ['cours', 'resume', 'fiche', 'exercice', 'devoir', 'examen', 'video'];
const contexte = process.env.CONTEXT || 'local'; // production | branch-deploy | deploy-preview | local

function idYoutube(v) {
  if (!v) return '';
  v = String(v).trim();
  const m = /(?:youtu\.be\/|v=|embed\/|shorts\/)([A-Za-z0-9_-]{11})/.exec(v);
  return m ? m[1] : (/^[A-Za-z0-9_-]{11}$/.test(v) ? v : '');
}
function cheminFichier(p) {
  if (!p) return '';
  p = String(p).trim();
  if (/^https?:\/\//.test(p)) return p;
  return encodeURI(p.replace(/^\/+/, ''));
}

const avertissements = [];
const ressources = [];
const fichiers = fs.existsSync(DOSSIER) ? fs.readdirSync(DOSSIER).filter(f => f.endsWith('.json')).sort() : [];

for (const f of fichiers) {
  const id = f.replace(/\.json$/, '');
  let d;
  try { d = JSON.parse(fs.readFileSync(path.join(DOSSIER, f), 'utf8')); }
  catch (e) { avertissements.push(`${f} : fichier illisible, ignoré (${e.message})`); continue; }
  if (d.visible === false) continue;
  if (!d.titre) { avertissements.push(`${f} : titre manquant, ignoré`); continue; }
  const r = {
    id,
    titre: String(d.titre).trim(),
    niveau: NIVEAUX.includes(d.niveau) ? d.niveau : (avertissements.push(`${f} : niveau inconnu « ${d.niveau} »`), 'tc'),
    matiere: MATIERES.includes(d.matiere) ? d.matiere : 'physique',
    chapitre: String(d.chapitre || 'Autre').trim(),
    type: TYPES.includes(d.type) ? d.type : 'cours',
    date: String(d.date || '').slice(0, 10),
    description: String(d.description || '').trim(),
    demo: !!d.demo
  };
  const pdf = cheminFichier(d.pdf); if (pdf) r.pdf = pdf;
  const video = idYoutube(d.video); if (video) r.video = video;
  if (d.video && !video) avertissements.push(`${f} : lien YouTube non reconnu`);
  if (d.contenu && String(d.contenu).trim()) r.contenu = blocs(d.contenu);
  const exos = (Array.isArray(d.exercices) ? d.exercices : []).filter(x => x && (x.enonce || x.correction || x.titre));
  if (exos.length) r.exercices = exos.map((x, k) => ({
    titre: String(x.titre || `Exercice ${k + 1}`),
    donnees: x.donnees ? blocs(x.donnees).replace(/^<p>([\s\S]*)<\/p>$/, '$1') : '',
    enonce: blocs(x.enonce || ''),
    correction: blocs(x.correction || '')
  }));
  ressources.push(r);
}

ressources.sort((a, b) => (b.date || '').localeCompare(a.date || ''));
const entete = `/* FICHIER GÉNÉRÉ AUTOMATIQUEMENT — ne pas modifier à la main.
   Source : content/ressources/*.json (modifiable depuis /admin). */\n`;
const sortie = entete + fs.readFileSync(CONFIG, 'utf8') +
  `\nwindow.NA_CONTEXTE = ${JSON.stringify(contexte)};\nwindow.NA_RESSOURCES = ${JSON.stringify(ressources, null, 1)};\n`;
fs.writeFileSync(SORTIE, sortie);

console.log(`NA SCIENCE : ${ressources.length} ressource(s) générée(s) dans data/ressources.js (contexte : ${contexte}).`);
avertissements.forEach(a => console.warn('  ⚠ ' + a));
