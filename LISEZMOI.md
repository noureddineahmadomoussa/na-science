# NA SCIENCE — version 2 (avec interface d'administration)

Site de physique-chimie du **Prof. Noureddine Ahmadoumoussa**. *Comprendre, pratiquer, réussir.*

**Pour mettre en place cette version, suivez le guide d'installation pas à pas (document « Guide NA SCIENCE »).**

## Ce qui change par rapport à la version 1

- **Le design, les pages, la recherche et les filtres ne changent pas.**
- **Les ressources** ne s'écrivent plus dans le code. Elles s'ajoutent depuis `https://votre-site.netlify.app/admin`.
- **Chaque ressource** est un petit fichier dans `content/ressources/`, créé par l'interface.
- **La liste des ressources** (`data/ressources.js`) est **générée automatiquement** par Netlify. Ne la modifiez pas à la main.
- **Le brouillon :** ce que vous enregistrez dans `/admin` apparaît d'abord sur l'aperçu `https://brouillon--votre-site.netlify.app`, avec un bandeau jaune. Les élèves ne le voient pas.
- **La publication :** sur GitHub, ouvrez l'onglet **Actions**, puis lancez **Publier le site** avec **Run workflow**.

## Fichiers

```
admin/index.html           Interface d'administration (Sveltia CMS)
admin/config.yml           Réglages de l'interface (2 lignes à compléter une fois)
admin/aide.html            Aide-mémoire : titres, listes, formules, encadrés
content/ressources/*.json  Vos ressources (une par fichier)
assets/docs/               PDF envoyés depuis l'interface
data/niveaux-et-types.js   Noms des niveaux et des types (rarement modifié)
data/ressources.js         GÉNÉRÉ automatiquement — ne pas modifier
scripts/                   Génération de data/ressources.js (Node.js, sans installation)
netlify.toml               Réglages Netlify
.github/workflows/publier.yml   Bouton « Publier le site »
```

## Écrire les formules

- **Dans une phrase :** `$n = \frac{m}{M}$`.
- **Formule encadrée :** `$$ … $$` sur une ligne seule.

Tous les exemples se trouvent sur la page `/admin/aide.html`.

## Voir le site sur un ordinateur

Double-cliquez sur `index.html`. Si vous avez modifié des fichiers dans `content/ressources/`, régénérez d'abord la liste avec `node scripts/construire-ressources.js`. Cette commande nécessite Node.js.

## Évolutions possibles

- **Version arabe :** ajouter des champs `titre_ar` et `contenu_ar`, puis des pages en `dir="rtl"`.
- **Quiz :** ajouter une liste « questions » dans `admin/config.yml`.
- **Espace élèves :** passer par un service externe gratuit au départ, comme Supabase.
