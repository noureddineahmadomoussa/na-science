/* FICHIER GÉNÉRÉ AUTOMATIQUEMENT — ne pas modifier à la main.
   Source : content/ressources/*.json (modifiable depuis /admin). */
/* NA SCIENCE — niveaux scolaires et types de ressources.
   Ce fichier change rarement. Il est recopié automatiquement en tête de data/ressources.js
   par scripts/construire-ressources.js. */
(function () {
  window.NA_NIVEAUX = {
    tc:   { nom: "Tronc Commun Scientifique", court: "TCS",     page: "tronc-commun.html",
            sections: [["cours","Cours"],["resume","Résumés de cours"],["exercice","Exercices corrigés"],["devoir","Devoirs et corrections"]] },
    "1bac": { nom: "1ère Bac Sciences",       court: "1ère Bac", page: "premiere-bac.html",
            sections: [["cours","Cours"],["resume","Résumés PDF et fiches"],["exercice","Séries d'exercices corrigés"],["devoir","Devoirs surveillés et corrections"]] },
    "2bac": { nom: "2ème Bac Sciences",       court: "2ème Bac", page: "deuxieme-bac.html",
            sections: [["cours","Cours"],["resume","Résumés"],["exercice","Exercices corrigés"],["examen","Examens nationaux et corrigés"]] }
  };

  window.NA_TYPES = {
    cours:    "Cours",
    resume:   "Résumé",
    fiche:    "Fiche de révision",
    exercice: "Exercices corrigés",
    devoir:   "Devoir et correction",
    examen:   "Examen national",
    video:    "Vidéo"
  };
})();

window.NA_CONTEXTE = "local";
window.NA_RESSOURCES = [
 {
  "id": "2bac-radioactivite-exercices",
  "titre": "Décroissance radioactive — exercice corrigé",
  "niveau": "2bac",
  "matiere": "physique",
  "chapitre": "Décroissance radioactive",
  "type": "exercice",
  "date": "2026-11-30",
  "description": "Loi de décroissance radioactive appliquée à l'iode 131 : constante radioactive, fraction restante, durée de décroissance.",
  "demo": true,
  "exercices": [
   {
    "titre": "Exercice — L'iode 131",
    "donnees": "L'iode 131 est un noyau radioactif de demi-vie t<sub>1/2</sub> = 8,0 jours. On note N<sub>0</sub> le nombre de noyaux à t = 0. ln 2 ≈ 0,693 ; ln 100 ≈ 4,61.",
    "enonce": "<ol><li>Rappeler la loi de décroissance radioactive.</li><li>Calculer la constante radioactive λ (en j<sup>−1</sup>).</li><li>Quel pourcentage des noyaux initiaux reste-t-il après 24 jours ?</li><li>Au bout de combien de temps ne reste-t-il que 1 % des noyaux initiaux ?</li></ol>",
    "correction": "<p><b>1.</b> N(t) = N<sub>0</sub> · e<sup>−λ t</sup></p>\n<p><b>2.</b> λ = <span class=\"frac\"><span>ln 2</span><span>t<sub>1/2</sub></span></span> = <span class=\"frac\"><span>0,693</span><span>8,0</span></span> ≈ <b>8,7 × 10<sup>−2</sup> j<sup>−1</sup></b></p>\n<p><b>3.</b> 24 jours = 3 demi-vies, donc <span class=\"frac\"><span>N</span><span>N<sub>0</sub></span></span> = (<span class=\"frac\"><span>1</span><span>2</span></span>)<sup>3</sup> = <span class=\"frac\"><span>1</span><span>8</span></span> = <b>12,5 %</b>.</p>\n<p><b>4.</b> <span class=\"frac\"><span>N</span><span>N<sub>0</sub></span></span> = 0,01 ⇒ e<sup>−λ t</sup> = 0,01 ⇒ t = <span class=\"frac\"><span>ln 100</span><span>λ</span></span> = t<sub>1/2</sub> · <span class=\"frac\"><span>ln 100</span><span>ln 2</span></span> = 8,0 × <span class=\"frac\"><span>4,61</span><span>0,693</span></span> ≈ <b>53 jours</b>.</p>"
   }
  ]
 },
 {
  "id": "1bac-travail-exercices",
  "titre": "Travail et puissance d'une force — exercice corrigé",
  "niveau": "1bac",
  "matiere": "physique",
  "chapitre": "Travail et puissance d'une force",
  "type": "exercice",
  "date": "2026-11-28",
  "description": "Un skieur descend une piste inclinée : travail du poids, de la réaction normale et des frottements, puis puissance moyenne.",
  "demo": true,
  "exercices": [
   {
    "titre": "Exercice — Le skieur sur une piste inclinée",
    "donnees": "Un skieur de masse m = 60 kg glisse de A vers B sur une piste rectiligne inclinée d'un angle α = 20° par rapport à l'horizontale. AB = 50 m ; g = 9,8 N/kg. Les frottements sont modélisés par une force f constante, opposée au mouvement, d'intensité f = 40 N. Le trajet AB dure Δt = 10 s.",
    "enonce": "<ol><li>Faire le bilan des forces exercées sur le skieur.</li><li>Calculer le travail du poids W<sub>AB</sub>(P). Est-il moteur ou résistant ?</li><li>Que vaut le travail de la réaction normale R<sub>N</sub> ? Justifier.</li><li>Calculer le travail de la force de frottement W<sub>AB</sub>(f).</li><li>Calculer la puissance moyenne du poids pendant ce trajet.</li></ol>",
    "correction": "<p><b>1.</b> Le skieur est soumis à son poids P, à la réaction normale R<sub>N</sub> de la piste et à la force de frottement f.</p>\n<p><b>2.</b> Le skieur descend d'une hauteur h = AB·sin α :</p>\n<div class=\"formule\">W<sub>AB</sub>(P) = m · g · AB · sin α = 60 × 9,8 × 50 × sin 20° ≈ 1,01 × 10<sup>4</sup>  J</div>\n<p>W<sub>AB</sub>(P) &gt; 0 : le travail du poids est <b>moteur</b>.</p>\n<p><b>3.</b> R<sub>N</sub> est perpendiculaire au déplacement : W<sub>AB</sub>(R<sub>N</sub>) = R<sub>N</sub> · AB · cos 90° = <b>0 J</b>.</p>\n<p><b>4.</b> f est opposée au déplacement : W<sub>AB</sub>(f) = f · AB · cos 180° = −40 × 50 = <b>−2,0 × 10<sup>3</sup> J</b> (travail résistant).</p>\n<p><b>5.</b> P<sub>m</sub> = <span class=\"frac\"><span>W<sub>AB</sub>(P)</span><span>Δ t</span></span> = <span class=\"frac\"><span>1,01 × 10<sup>4</sup></span><span>10</span></span> ≈ <b>1,0 × 10<sup>3</sup> W</b>.</p>\n<div class=\"attention\"><b>À éviter :</b> écrire W(P) = m·g·AB. Seule la <b>dénivellation</b> h = AB·sin α compte pour le travail du poids.</div>"
   }
  ]
 },
 {
  "id": "1bac-concentration-resume",
  "titre": "La concentration et les solutions électrolytiques — résumé",
  "niveau": "1bac",
  "matiere": "chimie",
  "chapitre": "La concentration et les solutions électrolytiques",
  "type": "resume",
  "date": "2026-11-26",
  "description": "Concentrations molaire et massique, dilution, dissolution d'un solide ionique et concentrations effectives des ions.",
  "demo": true,
  "pdf": "assets/docs/1bac-concentration-solutions-electrolytiques-resume.pdf",
  "contenu": "<h2>1. Concentrations d'une solution</h2>\n<div class=\"formule\">C = <span class=\"frac\"><span>n</span><span>V</span></span> &nbsp;&nbsp; C<sub>m</sub> = <span class=\"frac\"><span>m</span><span>V</span></span> &nbsp;&nbsp; C<sub>m</sub> = C · M<small>C en mol/L ; C<sub>m</sub> en g/L ; V : volume de la solution (L) ; M en g/mol</small></div>\n<h2>2. Dilution</h2>\n<p>Lors d'une dilution, la quantité de matière de soluté se conserve :</p>\n<div class=\"formule\">C<sub>0</sub> · V<sub>0</sub> = C<sub>1</sub> · V<sub>1</sub></div>\n<h2>3. Dissolution d'un solide ionique dans l'eau</h2>\n<p>Elle se fait en trois étapes : <b>dissociation</b> du cristal, <b>solvatation</b> (hydratation) des ions par les molécules d'eau polaires, puis <b>dispersion</b> des ions dans la solution.</p>\n<h3>Exemple : le chlorure de calcium</h3>\n<div class=\"formule\">CaCℓ<sub>2</sub>(s) → Ca<sup>2+</sup>(aq) + 2 Cℓ<sup>−</sup>(aq)</div>\n<p>Pour une solution de concentration C en soluté apporté : <b>[Ca<sup>2+</sup>] = C</b> et <b>[Cℓ<sup>−</sup>] = 2C</b>.<br>Si C = 0,10 mol/L, alors [Cℓ<sup>−</sup>] = 0,20 mol/L.</p>\n<div class=\"attention\"><b>À éviter :</b> confondre la concentration C du soluté apporté et la concentration effective d'un ion : il faut tenir compte des coefficients de l'équation de dissolution.</div>"
 },
 {
  "id": "tc-gravitation-exercices",
  "titre": "Gravitation universelle — exercices corrigés",
  "niveau": "tc",
  "matiere": "physique",
  "chapitre": "La gravitation universelle",
  "type": "exercice",
  "date": "2026-11-24",
  "description": "Calculer la force d'attraction Terre–Lune, puis l'intensité de la pesanteur à la surface et en altitude.",
  "demo": true,
  "exercices": [
   {
    "titre": "Exercice 1 — Interaction Terre–Lune",
    "donnees": "M<sub>T</sub> = 5,97 × 10<sup>24</sup> kg ; M<sub>L</sub> = 7,35 × 10<sup>22</sup> kg ; distance entre les centres d = 3,84 × 10<sup>5</sup> km ; G = 6,67 × 10<sup>−11</sup> N·m²·kg<sup>−2</sup>.",
    "enonce": "<ol><li>Calculer l'intensité F de la force d'attraction gravitationnelle exercée par la Terre sur la Lune.</li><li>Donner les caractéristiques de la force F<sub>T/L</sub>.</li></ol>",
    "correction": "<p><b>1.</b> Conversion : d = 3,84 × 10<sup>5</sup> km = 3,84 × 10<sup>8</sup> m.</p>\n<div class=\"formule\">F = G · <span class=\"frac\"><span>M<sub>T</sub> · M<sub>L</sub></span><span>d<sup>2</sup></span></span> = 6,67 × 10<sup>−11</sup> × <span class=\"frac\"><span>5,97 × 10<sup>24</sup> × 7,35 × 10<sup>22</sup></span><span>(3,84 × 10<sup>8</sup>)<sup>2</sup></span></span></div>\n<p><b>F ≈ 1,98 × 10<sup>20</sup> N</b></p>\n<p><b>2.</b> Caractéristiques de F<sub>T/L</sub> :</p>\n<ul><li>point d'application : le centre de la Lune ;</li><li>droite d'action : la droite qui joint les centres de la Terre et de la Lune ;</li><li>sens : de la Lune vers la Terre (force attractive) ;</li><li>intensité : F ≈ 1,98 × 10<sup>20</sup> N.</li></ul>"
   },
   {
    "titre": "Exercice 2 — Intensité de la pesanteur",
    "donnees": "M<sub>T</sub> = 5,97 × 10<sup>24</sup> kg ; R<sub>T</sub> = 6370 km ; G = 6,67 × 10<sup>−11</sup> N·m²·kg<sup>−2</sup>.",
    "enonce": "<ol><li>Calculer g<sub>0</sub>, l'intensité de la pesanteur à la surface de la Terre.</li><li>Calculer g à l'altitude h = R<sub>T</sub>. Comparer avec g<sub>0</sub>.</li><li>Calculer le poids d'un corps de masse m = 2,0 kg à la surface de la Terre.</li></ol>",
    "correction": "<p><b>1.</b> R<sub>T</sub> = 6,37 × 10<sup>6</sup> m.</p>\n<div class=\"formule\">g<sub>0</sub> = G · <span class=\"frac\"><span>M<sub>T</sub></span><span>R<sub>T</sub><sup>2</sup></span></span> = 6,67 × 10<sup>−11</sup> × <span class=\"frac\"><span>5,97 × 10<sup>24</sup></span><span>(6,37 × 10<sup>6</sup>)<sup>2</sup></span></span> ≈ 9,81  N/kg</div>\n<p><b>2.</b> À l'altitude h = R<sub>T</sub> : g = G · <span class=\"frac\"><span>M<sub>T</sub></span><span>(2R<sub>T</sub>)<sup>2</sup></span></span> = <span class=\"frac\"><span>g<sub>0</sub></span><span>4</span></span> ≈ <b>2,45 N/kg</b>. La pesanteur est quatre fois plus faible.</p>\n<p><b>3.</b> P = m·g<sub>0</sub> = 2,0 × 9,81 ≈ <b>19,6 N</b>.</p>"
   }
  ]
 },
 {
  "id": "2bac-ondes-resume",
  "titre": "Les ondes mécaniques progressives — résumé",
  "niveau": "2bac",
  "matiere": "physique",
  "chapitre": "Les ondes mécaniques progressives",
  "type": "resume",
  "date": "2026-11-22",
  "description": "Définition d'une onde mécanique, ondes transversales et longitudinales, célérité et retard temporel.",
  "demo": true,
  "contenu": "<h2>1. Définition</h2>\n<div class=\"def\">Une <b>onde mécanique progressive</b> est le phénomène de propagation d'une perturbation dans un milieu matériel, <b>sans transport de matière</b> mais <b>avec transport d'énergie</b>.</div>\n<h2>2. Ondes transversales et longitudinales</h2>\n<div class=\"table-wrap\"><table><thead><tr><th>Type d'onde</th><th>Direction de la perturbation</th><th>Exemple</th></tr></thead><tbody><tr><td>Transversale</td><td>Perpendiculaire à la direction de propagation</td><td>Onde le long d'une corde</td></tr><tr><td>Longitudinale</td><td>Parallèle à la direction de propagation</td><td>Onde le long d'un ressort, onde sonore</td></tr></tbody></table></div>\n<h2>3. Célérité</h2>\n<div class=\"formule\">v = <span class=\"frac\"><span>d</span><span>Δ t</span></span><small>v en m/s ; d : distance parcourue par l'onde (m) ; Δt : durée (s)</small></div>\n<p>La célérité dépend des propriétés du milieu de propagation.</p>\n<h2>4. Retard temporel</h2>\n<p>Un point M' situé à la distance MM' après M reproduit le mouvement de M avec un retard τ :</p>\n<div class=\"formule\">τ = <span class=\"frac\"><span>MM'</span><span>v</span></span> &nbsp;&nbsp; y<sub>M'</sub>(t) = y<sub>M</sub>(t − τ)</div>"
 },
 {
  "id": "tc-gravitation-resume",
  "titre": "La gravitation universelle — résumé",
  "niveau": "tc",
  "matiere": "physique",
  "chapitre": "La gravitation universelle",
  "type": "resume",
  "date": "2026-11-20",
  "description": "Loi de la gravitation universelle, caractéristiques des forces d'interaction, poids d'un corps et variation de g avec l'altitude.",
  "demo": true,
  "pdf": "assets/docs/tc-gravitation-universelle-resume.pdf",
  "contenu": "<h2>1. Loi de la gravitation universelle</h2>\n<p>Deux corps A et B, de masses m<sub>A</sub> et m<sub>B</sub>, à répartition de masse sphérique et dont les centres sont séparés par la distance d, exercent l'un sur l'autre des forces d'attraction :</p>\n<ul><li>de <b>même droite d'action</b> (la droite AB) ;</li><li>de <b>sens opposés</b> ;</li><li>de <b>même intensité</b> :</li></ul>\n<div class=\"formule\">F<sub>A/B</sub> = F<sub>B/A</sub> = G · <span class=\"frac\"><span>m<sub>A</sub> · m<sub>B</sub></span><span>d<sup>2</sup></span></span><small>G = 6,67 × 10<sup>−11</sup> N·m²·kg<sup>−2</sup> (constante de gravitation) ; m en kg ; d en m ; F en N</small></div>\n<div class=\"attention\"><b>À éviter :</b> d est la distance entre les <b>centres</b> des deux corps, exprimée en <b>mètres</b> (et non en km).</div>\n<h2>2. Poids d'un corps</h2>\n<p>Au voisinage de la Terre, le poids d'un corps est pratiquement égal à la force d'attraction gravitationnelle exercée par la Terre :</p>\n<div class=\"formule\">P = m · g<small>P en N ; m en kg ; g en N/kg</small></div>\n<h3>Intensité de la pesanteur</h3>\n<div class=\"formule\">À la surface :  g<sub>0</sub> = G · <span class=\"frac\"><span>M<sub>T</sub></span><span>R<sub>T</sub><sup>2</sup></span></span> &nbsp;&nbsp; À l'altitude h :  g<sub>h</sub> = G · <span class=\"frac\"><span>M<sub>T</sub></span><span>(R<sub>T</sub> + h)<sup>2</sup></span></span></div>\n<p>L'intensité de la pesanteur <b>diminue quand l'altitude augmente</b>.</p>"
 },
 {
  "id": "tc-quantite-matiere-exercices",
  "titre": "La quantité de matière — exercices corrigés",
  "niveau": "tc",
  "matiere": "chimie",
  "chapitre": "La quantité de matière",
  "type": "exercice",
  "date": "2026-11-18",
  "description": "Utiliser n = N/N_A, n = m/M et n = V/V_m sur des exemples simples (eau, dioxyde de carbone).",
  "demo": true,
  "contenu": "<h2>Rappel</h2>\n<div class=\"formule\">n = <span class=\"frac\"><span>N</span><span>N<sub>A</sub></span></span> &nbsp;&nbsp; n = <span class=\"frac\"><span>m</span><span>M</span></span> &nbsp;&nbsp; n = <span class=\"frac\"><span>V</span><span>V<sub>m</sub></span></span>  (gaz)<small>N<sub>A</sub> = 6,02 × 10<sup>23</sup> mol<sup>−1</sup> ; n en mol ; m en g ; M en g/mol ; V et V<sub>m</sub> en L et L/mol</small></div>",
  "exercices": [
   {
    "titre": "Exercice 1 — Un verre d'eau",
    "donnees": "m(eau) = 9,0 g ; M(H) = 1 g/mol ; M(O) = 16 g/mol ; N<sub>A</sub> = 6,02 × 10<sup>23</sup> mol<sup>−1</sup>.",
    "enonce": "<ol><li>Calculer la masse molaire M(H<sub>2</sub>O).</li><li>Calculer la quantité de matière n d'eau.</li><li>En déduire le nombre N de molécules d'eau.</li></ol>",
    "correction": "<p><b>1.</b> M(H<sub>2</sub>O) = 2×M(H) + M(O) = 2×1 + 16 = <b>18 g/mol</b>.</p>\n<p><b>2.</b> n = <span class=\"frac\"><span>m</span><span>M</span></span> = <span class=\"frac\"><span>9,0</span><span>18</span></span> = <b>0,50 mol</b>.</p>\n<p><b>3.</b> N = n·N<sub>A</sub> = 0,50 × 6,02 × 10<sup>23</sup> = <b>3,01 × 10<sup>23</sup> molécules</b>.</p>"
   },
   {
    "titre": "Exercice 2 — Un gaz : le dioxyde de carbone",
    "donnees": "V(CO<sub>2</sub>) = 6,0 L ; volume molaire dans les conditions de l'expérience : V<sub>m</sub> = 24 L/mol ; M(C) = 12 g/mol ; M(O) = 16 g/mol.",
    "enonce": "<ol><li>Calculer la quantité de matière n de CO<sub>2</sub>.</li><li>Calculer la masse m de ce gaz.</li></ol>",
    "correction": "<p><b>1.</b> n = <span class=\"frac\"><span>V</span><span>V<sub>m</sub></span></span> = <span class=\"frac\"><span>6,0</span><span>24</span></span> = <b>0,25 mol</b>.</p>\n<p><b>2.</b> M(CO<sub>2</sub>) = 12 + 2×16 = 44 g/mol ; m = n·M = 0,25 × 44 = <b>11 g</b>.</p>"
   }
  ]
 },
 {
  "id": "1bac-rotation-fiche",
  "titre": "Rotation d'un solide autour d'un axe fixe — fiche de révision",
  "niveau": "1bac",
  "matiere": "physique",
  "chapitre": "Mouvement de rotation d'un solide",
  "type": "fiche",
  "date": "2026-11-15",
  "description": "Abscisse angulaire, vitesse angulaire, relation v = R·ω, mouvement de rotation uniforme, période et fréquence.",
  "demo": true,
  "contenu": "<h2>1. Définition</h2>\n<div class=\"def\">Un solide est en <b>rotation autour d'un axe fixe</b> lorsque chacun de ses points, hors de l'axe, décrit un cercle centré sur cet axe, dans un plan perpendiculaire à l'axe.</div>\n<h2>2. Repérage d'un point</h2>\n<div class=\"formule\">s = R · θ<small>s : abscisse curviligne (m) ; R : rayon de la trajectoire (m) ; θ : abscisse angulaire (rad)</small></div>\n<h2>3. Vitesse angulaire</h2>\n<div class=\"formule\">ω = <span class=\"frac\"><span>Δθ</span><span>Δ t</span></span> &nbsp;&nbsp; v = R · ω<small>ω en rad/s ; v en m/s</small></div>\n<p>Tous les points du solide ont la <b>même vitesse angulaire</b> ω ; leur vitesse linéaire v augmente avec leur distance R à l'axe.</p>\n<h2>4. Rotation uniforme</h2>\n<div class=\"formule\">θ(t) = ω · t + θ<sub>0</sub> &nbsp;&nbsp; T = <span class=\"frac\"><span>2π</span><span>ω</span></span> &nbsp;&nbsp; f = <span class=\"frac\"><span>1</span><span>T</span></span> &nbsp;&nbsp; ω = 2π · f</div>\n<p>Nombre de tours effectués pendant une rotation d'angle Δθ : n = <span class=\"frac\"><span>Δθ</span><span>2π</span></span>.</p>\n<div class=\"attention\"><b>À éviter :</b> utiliser des tours par minute directement. Pour N en tr/min : ω = <span class=\"frac\"><span>2π · N</span><span>60</span></span> en rad/s. Les angles se calculent en radians.</div>"
 },
 {
  "id": "2bac-cinetique-resume",
  "titre": "Suivi temporel d'une transformation — vitesse de réaction",
  "niveau": "2bac",
  "matiere": "chimie",
  "chapitre": "Suivi temporel d'une transformation chimique",
  "type": "resume",
  "date": "2026-11-12",
  "description": "Méthodes de suivi, vitesse volumique de réaction, temps de demi-réaction et facteurs cinétiques.",
  "demo": true,
  "contenu": "<h2>1. Méthodes de suivi temporel</h2>\n<ul><li>Méthodes chimiques : dosages successifs de prélèvements après trempe ;</li><li>Méthodes physiques : mesure de la conductance, de la pression ou du volume d'un gaz dégagé.</li></ul>\n<h2>2. Vitesse volumique de réaction</h2>\n<div class=\"formule\">v(t) = <span class=\"frac\"><span>1</span><span>V</span></span> · <span class=\"frac\"><span>dx</span><span>dt</span></span><small>v en mol·L<sup>−1</sup>·s<sup>−1</sup> ; x : avancement (mol) ; V : volume du mélange réactionnel (L)</small></div>\n<p>Graphiquement, <span class=\"frac\"><span>dx</span><span>dt</span></span> est le coefficient directeur de la tangente à la courbe x = f(t) à l'instant t. En général, la vitesse <b>diminue</b> au cours du temps car les concentrations des réactifs diminuent.</p>\n<h2>3. Temps de demi-réaction</h2>\n<div class=\"def\">t<sub>1/2</sub> est la durée nécessaire pour que l'avancement atteigne la moitié de sa valeur finale : x(t<sub>1/2</sub>) = <span class=\"frac\"><span>x<sub>f</sub></span><span>2</span></span>.</div>\n<h2>4. Facteurs cinétiques</h2>\n<p>La vitesse de réaction augmente lorsque la <b>température</b> augmente ou lorsque les <b>concentrations initiales des réactifs</b> augmentent.</p>"
 },
 {
  "id": "tc-mouvement-cours",
  "titre": "Le mouvement : référentiel, trajectoire et vitesse",
  "niveau": "tc",
  "matiere": "physique",
  "chapitre": "Le mouvement",
  "type": "cours",
  "date": "2026-11-10",
  "description": "Relativité du mouvement, notion de référentiel, trajectoire, vitesse moyenne et vitesse instantanée, mouvement rectiligne uniforme.",
  "demo": true,
  "contenu": "<h2>1. Relativité du mouvement</h2>\n<p>Un passager assis dans un bus est <b>immobile par rapport au bus</b>, mais <b>en mouvement par rapport à la route</b>. Le mouvement d'un corps dépend donc du corps choisi comme référence.</p>\n<div class=\"def\"><b>Référentiel :</b> corps de référence par rapport auquel on étudie le mouvement, muni d'un repère d'espace et d'un repère de temps (une horloge).</div>\n<p>Exemples : référentiel terrestre (le sol, un bâtiment), référentiel géocentrique (centre de la Terre), référentiel héliocentrique (centre du Soleil).</p>\n<h2>2. Trajectoire</h2>\n<p>La <b>trajectoire</b> d'un point est l'ensemble des positions successives qu'il occupe au cours du temps. Elle peut être rectiligne, circulaire ou curviligne.</p>\n<h2>3. Vitesse moyenne et vitesse instantanée</h2>\n<div class=\"formule\">v<sub>m</sub> = <span class=\"frac\"><span>d</span><span>Δ t</span></span><small>v<sub>m</sub> en m/s ; d : distance parcourue (m) ; Δt : durée du parcours (s)</small></div>\n<p>Sur un enregistrement de positions M<sub>0</sub>, M<sub>1</sub>, M<sub>2</sub>… séparées par la même durée τ, la vitesse instantanée au point M<sub>i</sub> est approchée par :</p>\n<div class=\"formule\">v<sub>i</sub> ≈ <span class=\"frac\"><span>M<sub>i−1</sub>M<sub>i+1</sub></span><span>2τ</span></span></div>\n<div class=\"attention\"><b>À éviter :</b> oublier de convertir. 1 m/s = 3,6 km/h ; pour passer des km/h aux m/s, on divise par 3,6.</div>\n<h2>4. Mouvement rectiligne uniforme</h2>\n<p>Un mouvement est <b>rectiligne uniforme</b> si sa trajectoire est une droite et si sa vitesse reste constante. L'équation horaire s'écrit :</p>\n<div class=\"formule\">x(t) = v · t + x<sub>0</sub><small>x<sub>0</sub> : abscisse à l'instant t = 0</small></div>"
 }
];
