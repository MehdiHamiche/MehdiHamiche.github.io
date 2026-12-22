# Portfolio de Mehdi Hamiche

Site statique (HTML, CSS, JavaScript), sans étape de build. Il fonctionne tel quel sur GitHub Pages.

## Mettre à jour le contenu

Tout le contenu modifiable est dans `assets/js/data.js` :

- `stack` : les compétences du bloc Profil ;
- `timeline` : le parcours ;
- `missions` : les missions 2PACE et leurs démos animées (étapes, légendes, widgets) ;
- `projects` : les projets étudiants et leurs diaporamas ;
- `certs` : les 24 certifications.

Les textes fixes (hero, profil, contact) sont dans `index.html`.

## Ajouter une capture à un projet

1. Déposer l'image en `.webp` dans `assets/img/projects/`.
2. L'ajouter dans `slides` du projet : `["nom-du-fichier", "Légende"]`.

## Mettre en ligne sur GitHub Pages

Copier le contenu de ce dossier à la racine du dépôt `mehdihamiche.github.io`, puis dans
Settings > Pages, choisir la branche `main` et le dossier `/ (root)`.

Le CV téléchargeable est `assets/cv/CV_Mehdi_Hamiche.pdf`.

## Version anglaise

Le bouton FR / EN bascule la langue et mémorise le choix. Le texte anglais est dans `assets/js/data-en.js`
(même structure que `data.js`) ; les textes fixes anglais sont dans `ui.html` de ce même fichier.
Lien direct vers la version anglaise : `https://mehdihamiche.github.io/?lang=en`.

## Compter les visites (facultatif)

1. Créer un compte gratuit sur goatcounter.com et choisir un code, par exemple `mehdihamiche`.
2. Ajouter juste avant `</body>` dans `index.html` :
   `<script data-goatcounter="https://mehdihamiche.goatcounter.com/count" async src="//gc.zgo.at/count.js"></script>`
