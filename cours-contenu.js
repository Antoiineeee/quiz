/* =========================================================
   Contenu du cours « La démocratie, toute une histoire ».
   Chaque chapitre contient des blocs (étapes datées, encadrés…),
   des objets cliquables (anecdotes) et un défi vrai/faux.
   Pour modifier le cours, il suffit de modifier ce fichier.
   ========================================================= */
const COURS = [
  {
    court: 'C’est quoi ?',
    titre: 'La démocratie, c’est quoi ?',
    ecran: { haut: 'DEMOS + KRATOS', bas: 'LE POUVOIR DU PEUPLE' },
    accroche: 'En grec ancien, « demos » veut dire le peuple et « kratos » le pouvoir. La démocratie, c’est donc le pouvoir du peuple : les citoyens décident, eux-mêmes ou par des représentants élus.',
    blocs: [
      { type: 'principes', titre: 'Ses 6 piliers (clique pour retourner les cartes)', items: [
        ['Souveraineté populaire', 'Le pouvoir appartient aux citoyens.'],
        ['Suffrage universel', 'Les citoyens ont le droit de vote, dans les conditions prévues par la loi.'],
        ['Liberté d’expression', 'Chacun peut donner son opinion, dans le respect de la loi.'],
        ['Pluralisme', 'Plusieurs partis et plusieurs opinions peuvent s’exprimer.'],
        ['Séparation des pouvoirs', 'Faire les lois, les appliquer et juger : trois pouvoirs séparés pour éviter les abus.'],
        ['État de droit', 'Citoyens comme dirigeants doivent respecter la loi.']
      ] },
      { type: 'retenir', texte: 'La démocratie ne s’est pas construite en un jour : c’est le fruit de siècles de luttes, de révolutions et de droits conquis. Embarque dans la machine à remonter le temps !' }
    ],
    objets: [],
    defi: { q: 'Le mot « démocratie » vient du grec et signifie « le pouvoir du peuple ».', vrai: true, exp: 'Demos = le peuple, kratos = le pouvoir.' }
  },
  {
    court: 'Les origines',
    titre: 'Aux origines : d’Athènes aux Lumières',
    ecran: { de: -508, a: 1787 },
    accroche: 'Avant de devenir le régime de dizaines de pays, la démocratie a d’abord été une idée neuve… et très incomplète.',
    blocs: [
      { type: 'etape', date: '-508', titre: 'Athènes invente la démocratie directe', texte: 'Grâce aux réformes de Clisthène, les citoyens se réunissent à l’Ecclésia pour débattre et voter eux-mêmes les lois.', attention: 'Les femmes, les esclaves et les étrangers sont exclus : seule une partie des hommes participe.' },
      { type: 'etape', date: '1215', titre: 'Magna Carta : le roi n’est pas au-dessus des règles', texte: 'En Angleterre, les barons imposent au roi Jean sans Terre une « Grande Charte ». Une idée est née : même le roi doit respecter la loi.' },
      { type: 'etape', date: '1689', titre: 'Le Bill of Rights renforce le Parlement', texte: 'Le roi d’Angleterre ne peut plus suspendre les lois ni lever certains impôts sans l’accord du Parlement.' },
      { type: 'etape', date: 'XVIIIe', titre: 'Les Lumières allument la mèche', texte: 'Montesquieu défend la séparation des pouvoirs, Rousseau la souveraineté du peuple, Voltaire la tolérance et la liberté de pensée.' },
      { type: 'etape', date: '1776', titre: 'Les États-Unis proclament leur indépendance', texte: 'En 1787, leur Constitution sépare les pouvoirs : un président, un Congrès, une justice fédérale.', attention: 'Pourtant, l’esclavage continue et les femmes ne votent pas.' },
      { type: 'retenir', texte: 'La démocratie moderne avance quand on limite le pouvoir des dirigeants et qu’on donne de la place à des assemblées élues.' }
    ],
    objets: [
      { icon: 'temple', titre: 'Le hasard au pouvoir', date: '-508', texte: 'À Athènes, de nombreuses fonctions politiques étaient attribuées par tirage au sort plutôt que par élection. Les Athéniens pensaient que c’était le meilleur moyen de faire participer un maximum de citoyens.' },
      { icon: 'parchemin', titre: 'Une charte… pour les barons', date: '1215', texte: 'La Magna Carta protégeait d’abord les droits des barons, pas ceux du peuple. Elle est pourtant devenue, au fil des siècles, le symbole de la limitation du pouvoir des rois.' }
    ],
    defi: { q: 'À Athènes, les femmes pouvaient voter à l’Ecclésia.', vrai: false, exp: 'Seule une partie des hommes, les citoyens, pouvait participer. Femmes, esclaves et étrangers étaient exclus.' }
  },
  {
    court: '1789',
    titre: '1789 : la Révolution française',
    ecran: { de: 1788, a: 1848 },
    accroche: 'Un roi tout-puissant, des privilèges, du pain trop cher… En quelques mois, tout bascule.',
    blocs: [
      { type: 'note', titre: 'Avant 1789', texte: 'Le roi tient son pouvoir « de Dieu ». La société est divisée en trois ordres : le clergé, la noblesse et le tiers état. Le tiers état, l’immense majorité, paie l’essentiel des impôts. Crise financière, pain cher et idées des Lumières font monter la colère.' },
      { type: 'etape', date: '17 juin', titre: 'Le tiers état devient l’Assemblée nationale', texte: 'Ses députés affirment représenter la nation. Le 20 juin, au Jeu de paume, ils jurent de donner une Constitution à la France.' },
      { type: 'etape', date: '14 juil.', titre: 'La prise de la Bastille', texte: 'Le peuple de Paris s’empare de cette prison, symbole du pouvoir royal.' },
      { type: 'etape', date: '4 août', titre: 'Fin des privilèges', texte: 'L’Assemblée vote l’abolition des privilèges féodaux.' },
      { type: 'etape', date: '26 août', titre: 'La Déclaration des droits de l’homme et du citoyen', texte: 'Les hommes naissent libres et égaux en droits, la loi est la même pour tous, la souveraineté appartient à la nation, la liberté d’expression est protégée.', attention: 'Malgré son titre, les femmes n’obtiennent pas le droit de vote.' },
      { type: 'etape', date: '1792', titre: 'La Ire République', texte: 'La monarchie tombe. Commencent alors des montagnes russes politiques : Empire de Napoléon en 1804, retour des rois en 1815, révolution en 1830… jusqu’à la IIe République en 1848.' },
      { type: 'retenir', texte: '1789 est la date fondatrice de la démocratie française, mais il faudra encore des décennies pour qu’elle s’installe vraiment.' }
    ],
    objets: [
      { icon: 'tables', titre: 'L’article 16', date: '1789', texte: 'La Déclaration compte 17 articles. L’article 16 est redoutable : une société où les droits ne sont pas garantis et où les pouvoirs ne sont pas séparés n’a pas de véritable Constitution !' },
      { icon: 'plume', titre: 'Olympe de Gouges', date: '1791', texte: 'Pour dénoncer l’exclusion des femmes, Olympe de Gouges publie en 1791 la Déclaration des droits de la femme et de la citoyenne.' },
      { icon: 'urne', titre: 'Un premier essai… sans lendemain', date: '1792', texte: 'En 1792, la France tente le suffrage universel masculin. L’expérience ne dure pas, et les femmes restent exclues.' }
    ],
    defi: { q: 'La Déclaration de 1789 donne le droit de vote aux femmes.', vrai: false, exp: 'Il faudra attendre 1944 pour que les Françaises obtiennent le droit de vote.' }
  },
  {
    court: 'La République',
    titre: 'La République s’installe',
    ecran: { de: 1848, a: 1974 },
    accroche: 'Voter, s’informer, apprendre, croire ou ne pas croire : la République construit nos libertés pièce par pièce. Avec une grande panne au milieu.',
    blocs: [
      { type: 'etape', date: '1848', titre: 'Le suffrage universel masculin', texte: 'Tous les hommes de 21 ans et plus peuvent voter, riches ou pauvres. La même année, l’esclavage est définitivement aboli.', attention: 'En 1851, un coup d’État met fin à cette République : Louis-Napoléon Bonaparte devient empereur.' },
      { type: 'etape', date: '1870', titre: 'La IIIe République, enfin durable', texte: 'Elle bâtit nos grandes libertés : liberté de la presse (1881), école gratuite, laïque et obligatoire (1881-1882), syndicats (1884), séparation des Églises et de l’État (1905).' },
      { type: 'etape', date: '1940', titre: 'La démocratie en panne', texte: 'Pendant la Seconde Guerre mondiale, le régime de Vichy remplace la République. Libertés supprimées, opposants réprimés. La France libre et la Résistance continuent le combat.' },
      { type: 'etape', date: '1944', titre: 'Les femmes votent enfin', texte: 'Le 21 avril 1944, les Françaises obtiennent le droit de vote et d’être élues. Elles votent pour la première fois le 29 avril 1945.' },
      { type: 'etape', date: '1958', titre: 'La Ve République, toujours en place', texte: 'Exécutif (président et gouvernement), législatif (Assemblée nationale et Sénat), judiciaire (tribunaux). Depuis 1962, le président est élu directement par les citoyens ; depuis 1974, on vote dès 18 ans.' },
      { type: 'retenir', texte: 'Une démocratie ne repose pas seulement sur le vote : il faut aussi des libertés pour s’informer, s’exprimer et débattre. Et elle n’est jamais acquise définitivement : 1940 le rappelle.' }
    ],
    objets: [
      { icon: 'journal', titre: 'L’explosion des journaux', date: '1881', texte: 'La loi de 1881 sur la liberté de la presse fait naître de nombreux journaux. Les citoyens peuvent davantage s’informer, débattre et critiquer le pouvoir.' },
      { icon: 'bulle', titre: 'Jeanne Deroin', date: '1849', texte: 'Aux élections législatives de 1849, Jeanne Deroin tente de faire entendre la revendication des femmes à être candidates… alors qu’elles n’ont même pas le droit de voter.' },
      { icon: 'hemicycle', titre: '33 pionnières', date: '1945', texte: 'En 1945, 33 femmes sont élues députées. Elles entrent enfin dans une institution dont elles avaient toujours été exclues.' }
    ],
    defi: { q: 'Depuis 1958, le président de la République a toujours été élu directement par les citoyens.', vrai: false, exp: 'L’élection du président au suffrage universel direct date de la réforme de 1962.' }
  },
  {
    court: 'Le monde',
    titre: 'La démocratie fait le tour du monde',
    ecran: { de: 1893, a: 1994 },
    accroche: 'Au XXe siècle, le droit de vote s’élargit, les colonies s’émancipent et des dictatures tombent… parfois avec des fleurs.',
    blocs: [
      { type: 'etape', date: '1893', titre: 'La Nouvelle-Zélande ouvre la voie', texte: 'Premier pays autonome à donner le droit de vote aux femmes. Suivent la Finlande (1906), le Royaume-Uni (1918), les États-Unis (1920), la France (1944).' },
      { type: 'etape', date: '1948', titre: 'La Déclaration universelle des droits de l’homme', texte: 'Après la guerre et la création de l’ONU (1945), des droits sont affirmés pour tous les humains : liberté d’expression (article 19), droit de participer au gouvernement de son pays (article 21).' },
      { type: 'etape', date: '1960', titre: 'Le temps des indépendances', texte: 'L’Inde devient indépendante en 1947. En 1960, 17 pays d’Afrique deviennent indépendants.', attention: 'Indépendance ne veut pas dire démocratie : certains nouveaux États connaissent ensuite des régimes autoritaires.' },
      { type: 'etape', date: '1974', titre: 'La révolution des Œillets', texte: 'Au Portugal, un mouvement militaire renverse une dictature vieille de plusieurs décennies et ouvre la voie à la démocratie.' },
      { type: 'etape', date: '1989', titre: 'Le mur de Berlin tombe', texte: 'Le 9 novembre 1989, le mur qui coupait Berlin en deux depuis 1961 s’effondre. Plusieurs régimes communistes d’Europe de l’Est suivent.' },
      { type: 'etape', date: '1994', titre: 'Fin de l’apartheid en Afrique du Sud', texte: 'Premières élections ouvertes à tous, sans distinction de couleur de peau. Nelson Mandela, ancien prisonnier politique, devient président.' },
      { type: 'retenir', texte: 'La démocratie progresse grâce aux combats pour l’égalité : droit de vote des femmes, fin des colonies, chute des dictatures.' }
    ],
    objets: [
      { icon: 'parchemin', titre: 'La pétition géante', date: '1893', texte: 'La militante Kate Sheppard mène une immense campagne de pétitions. En 1893, elles réunissent les signatures d’environ un quart des femmes adultes du pays !' },
      { icon: 'globe', titre: 'Signée à Paris', date: '1948', texte: 'La Déclaration universelle des droits de l’homme est adoptée à Paris, au palais de Chaillot, le 10 décembre 1948.' },
      { icon: 'oeillet', titre: 'Des fleurs dans les fusils', date: '1974', texte: 'Les habitants glissent des œillets rouges dans les fusils des soldats pour montrer que la révolution est pacifique. D’où son nom !' },
      { icon: 'file', titre: 'Des heures de queue', date: '1994', texte: 'Près de 20 millions de Sud-Africains votent, beaucoup pour la première fois de leur vie, parfois après des heures d’attente. Le 27 avril est devenu le « Freedom Day », le jour de la liberté.' }
    ],
    defi: { q: 'La Nouvelle-Zélande a été le premier pays autonome à accorder le droit de vote aux femmes.', vrai: true, exp: 'C’était en 1893, plus de 50 ans avant la France.' }
  },
  {
    court: 'Aujourd’hui',
    titre: 'Aujourd’hui : une démocratie à protéger',
    ecran: { haut: 'AUJOURD’HUI', bas: 'À TOI DE JOUER' },
    accroche: 'Organiser des élections ne suffit pas. Un pays peut voter tout en muselant la presse, en empêchant les opposants de parler ou en contrôlant la justice.',
    blocs: [
      { type: 'principes', titre: 'Les 5 grands défis (clique pour retourner les cartes)', items: [
        ['Désinformation', 'Les fausses informations manipulent l’opinion et peuvent perturber les élections.'],
        ['Liberté d’expression', 'Elle permet de critiquer et de débattre, dans les limites de la loi : pas de menaces ni de haine.'],
        ['Abstention', 'Quand beaucoup ne votent plus, c’est la confiance dans les institutions qui vacille.'],
        ['Inégalités', 'Mêmes droits sur le papier, mais pas toujours les mêmes moyens de participer.'],
        ['Protection des institutions', 'Justice indépendante, droits des minorités, pluralisme : à défendre en permanence.']
      ] },
      { type: 'frise', titre: 'La frise à retenir (clique sur une date)' },
      { type: 'retenir', texte: 'La démocratie n’est jamais définitivement acquise. Elle doit être protégée et entretenue par les citoyens, les institutions et le respect des libertés. Démocratie, laïcité, liberté d’expression et lutte contre la désinformation : les quatre thèmes du quiz sont les pièces d’un même puzzle.' },
      { type: 'fin' }
    ],
    objets: [],
    defi: { q: 'Organiser des élections suffit pour qu’un pays soit une démocratie.', vrai: false, exp: 'Il faut aussi une presse libre, des opposants qui peuvent s’exprimer et une justice indépendante.' }
  }
];

/* Frise finale : [date, événement, « fr » pour la France ou « monde »] */
const FRISE = [
  ['-508', 'Athènes : naissance de la démocratie directe', 'monde'],
  ['1215', 'Magna Carta : le roi doit respecter la loi', 'monde'],
  ['1689', 'Bill of Rights : le Parlement anglais renforcé', 'monde'],
  ['1776', 'Indépendance des États-Unis', 'monde'],
  ['1789', 'Révolution française et Déclaration des droits de l’homme et du citoyen', 'fr'],
  ['1792', 'Ire République', 'fr'],
  ['1848', 'Suffrage universel masculin et abolition de l’esclavage', 'fr'],
  ['1881', 'Liberté de la presse', 'fr'],
  ['1893', 'Vote des femmes en Nouvelle-Zélande', 'monde'],
  ['1905', 'Séparation des Églises et de l’État : la laïcité', 'fr'],
  ['1944', 'Droit de vote des femmes en France', 'fr'],
  ['1948', 'Déclaration universelle des droits de l’homme', 'monde'],
  ['1958', 'Ve République', 'fr'],
  ['1962', 'Le président élu au suffrage universel direct', 'fr'],
  ['1974', 'Révolution des Œillets au Portugal', 'monde'],
  ['1989', 'Chute du mur de Berlin', 'monde'],
  ['1994', 'Fin de l’apartheid en Afrique du Sud', 'monde']
];

const SOURCES_COURS = [
  'Assemblée nationale – Deux siècles d’histoire parlementaire',
  'Ministère de l’Intérieur – L’importance du droit de vote',
  'Larousse – La démocratie',
  'ONU – Déclaration universelle des droits de l’homme',
  'Ministère des Femmes de Nouvelle-Zélande – Histoire du droit de vote des femmes'
];
