# Information et opinions dans notre démocratie aujourd’hui

Quiz éducatif interactif (inspiré de Kahoot) dans le cadre du projet Samuel Paty.
Thèmes : démocratie, liberté d’expression, laïcité, citoyenneté, désinformation et réseaux sociaux.

## Contenu

- `index.html` : la structure des pages (accueil, thèmes, quiz, résultats, mission président, administration).
- `css/style.css` : tout le style (borne d’arcade, couleurs par thème, rue de Paris).
- `js/app.js` : le quiz (thèmes, questions, scores, résultats) et l’espace administrateur.
- `js/sim.js` : la mission président (bureau de l’Élysée, 20 situations, bilan).
- `js/paris.js` : la rue parisienne animée en fond d’accueil.
- `js/cours.js` : le cours interactif (voyage dans le temps, objets à découvrir, défis).
- `js/fx.js` : police pixel, icônes, anecdotes historiques, feu d’artifice et easter eggs.
- `questions.js` : les 40 questions du quiz.
- `situations.js` : les 20 situations de la mission président.
- `cours-contenu.js` : le texte du cours (6 chapitres, anecdotes, défis, frise).

## Easter eggs

- Cliquer dans la rue de l’accueil sur le café, la mairie, la colonne Morris ou la tour Eiffel.
- Taper une grande date de la République au clavier (1789, 1848, 1905, 1944…).
- Cliquer sur la cocarde pendant le quiz.
- Faire un sans-faute, ou ouvrir le site un 14 juillet.

## Utilisation

Ouvrir `index.html` dans un navigateur, ou publier le dépôt avec GitHub Pages
(Settings → Pages → Deploy from a branch → `main` / `root`).

## Questions

Les questions sont stockées dans le navigateur (`localStorage`) et modifiables via
l’espace administrateur (mot de passe vérifié par son empreinte SHA-256, constante `ADMIN_PASSWORD_HASH` dans `index.html`).
L’export JSON ou CSV se fait depuis cet espace ; il faut ensuite reporter le contenu
dans le code (tableau `DEFAULT_QUESTIONS`) pour qu’il soit visible par tous.

## Points à faire avant diffusion

- Mot de passe administrateur : changé (seule son empreinte figure dans le code).
- Vérifier les questions et les sources.
- Tester sur ordinateur, tablette et smartphone.
