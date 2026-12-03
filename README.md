# Information et opinions dans notre démocratie aujourd’hui

Quiz éducatif interactif (inspiré de Kahoot) dans le cadre du projet Samuel Paty.
Thèmes : démocratie, liberté d’expression, laïcité, citoyenneté, désinformation et réseaux sociaux.

## Contenu

- `index.html` : le site complet (HTML, CSS et JavaScript, sans dépendance).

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
