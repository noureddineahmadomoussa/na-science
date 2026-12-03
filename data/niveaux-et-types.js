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
