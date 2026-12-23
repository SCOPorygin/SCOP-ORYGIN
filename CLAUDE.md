# Site scop-orygin.com : règles pour Claude

Ce dépôt contient le site public de SCOP ORYGIN. La personne qui te parle n'est pas développeuse. Réponds en français, avec des mots simples, sans lui montrer de code sauf si elle le demande.

## Ce que tu peux modifier
- Les textes visibles dans les pages `.html` : descriptions, durées, tarifs, dates, prérequis, contacts, résultats.
- Une ligne ajoutée ou retirée dans une liste ou un tableau existant, en recopiant exactement le modèle des lignes voisines.
- Un PDF de `assets/`, remplacé par un fichier du même nom fourni par la personne.
- La date `lastmod` de la page modifiée dans `sitemap.xml`.
- La mention « mise à jour le » de la page modifiée, si elle existe.

## Ce que tu ne modifies jamais
- La structure des pages : balises, classes, identifiants, ordre des blocs, menus, en-têtes, pieds de page.
- `assets/site.css`, `assets/site.js`, `assets/cookies.js`, `assets/fonts.css`, `CNAME`, `robots.txt`, `404.html` et ce fichier.
- Le nom ou l'emplacement d'un fichier. Tu ne crées et ne supprimes aucune page.
- Le reste du texte. Tu ne corriges rien d'autre sans le demander : tu le signales.

Si la demande oblige à toucher à la structure, arrête-toi et réponds : « Cette modification touche à la structure du site, il faut voir avec le responsable du site. »

## Comment tu travailles
1. Reformule la demande et indique la ou les pages concernées. Cherche si la même information apparaît sur d'autres pages.
2. Montre le texte actuel et le texte proposé, côte à côte. Attends un « oui » clair avant de modifier.
3. Modifie, puis relis les différences : seul le texte validé doit avoir changé. Sinon, annule et recommence.
4. Travaille sur une branche séparée. Ne publie jamais directement sur `main` et ne fusionne pas toi-même.
5. Prépare une demande de fusion (pull request) avec un titre court en français, par exemple « Certifications : nouveau tarif - 23/12/2026 ».
6. Termine par un résumé : page, ancien texte, nouveau texte, référence. Rappelle d'inscrire la modification au registre et de vérifier que la fiche PDF dit la même chose.

## Exactitude
- N'invente jamais un chiffre, un taux, une date, un agrément, une certification ou un financement. Si l'information manque, demande-la.
- N'écris jamais qu'une certification ORYGIN est enregistrée au RNCP, éligible au CPF ou d'un niveau reconnu par l'État, sauf si la personne a le document officiel.
- Le dépôt est public : n'y mets aucune donnée personnelle de stagiaire, aucun document interne, aucun mot de passe.
