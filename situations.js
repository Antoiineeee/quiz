/* Situations réelles : mission « Vous êtes le président de la République ».
   Barème : 5 points = décision la plus adaptée ; 3 points = acceptable mais limitée ;
   -2 points = décision qui menace les libertés ou ne répond pas au problème.
   points : valeur attribuée à chaque réponse (A, B, C, D). */
const THEMES_SITUATIONS = {
  "Démocratie et fonctionnement des institutions": "Démocratie et institutions",
  "Laïcité et liberté de conscience": "Laïcité et liberté de conscience",
  "Liberté d’expression et liberté de la presse": "Liberté d’expression et presse",
  "Désinformation et réseaux sociaux": "Désinformation et réseaux sociaux"
};

const SITUATIONS = [

  /* THÈME 1 — DÉMOCRATIE ET FONCTIONNEMENT DES INSTITUTIONS */
  { id: 1, theme: "Démocratie et fonctionnement des institutions", titre: "Une élection contestée",
    contexte: "Vous venez d’être élu président de la République. Cependant, votre adversaire, arrivé deuxième, affirme publiquement que l’élection a été truquée. Plusieurs vidéos circulent sur les réseaux sociaux et prétendent montrer des irrégularités dans certains bureaux de vote. Une partie de la population commence à douter de la légitimité du résultat. Des manifestations sont organisées dans plusieurs grandes villes.",
    question: "En tant que président, quelle décision prenez-vous ?",
    choix: [
      { texte: "Vous demandez aux médias de ne plus évoquer les accusations afin de ne pas alimenter la polémique.", points: -2, correction: "Empêcher les médias de parler d’un sujet politique porte atteinte à la liberté de la presse." },
      { texte: "Vous rappelez publiquement que le résultat doit être respecté, tout en encourageant les contestations à être examinées par les autorités compétentes et en rendant les informations vérifiées accessibles.", points: 5, correction: "Il faut défendre la légitimité démocratique tout en permettant les recours légaux et les vérifications." },
      { texte: "Vous demandez à votre gouvernement d’organiser un nouveau vote immédiatement, sans attendre les vérifications officielles.", points: 3, correction: "Un nouveau vote peut sembler être une solution, mais il ne doit pas être organisé sans raison juridique établie." },
      { texte: "Vous accusez publiquement votre adversaire de vouloir détruire la République et demandez à ses soutiens de cesser toute contestation.", points: -2, correction: "Le président ne doit pas chercher à faire taire l’opposition. La contestation pacifique fait partie de la démocratie." }
    ] },
  { id: 2, theme: "Démocratie et fonctionnement des institutions", titre: "Une opposition de plus en plus forte",
    contexte: "Votre gouvernement souhaite mettre en place une réforme importante. Cependant, une grande partie de l’opposition politique s’y oppose et organise des débats publics pour convaincre les citoyens. Sur les réseaux sociaux, certains soutiens de votre majorité demandent que les partis d’opposition soient interdits, car ils empêcheraient le pays d’avancer.",
    question: "Quelle décision prenez-vous ?",
    choix: [
      { texte: "Vous demandez au Parlement d’étudier la réforme et vous acceptez que l’opposition puisse la critiquer et proposer des modifications.", points: 5, correction: "Le débat parlementaire et le pluralisme politique sont essentiels au fonctionnement démocratique." },
      { texte: "Vous proposez de supprimer les financements publics des partis qui s’opposent systématiquement à votre politique.", points: -2, correction: "Retirer des financements à des partis en raison de leurs opinions menacerait le pluralisme politique." },
      { texte: "Vous organisez une consultation citoyenne et des débats publics afin de mieux comprendre les désaccords et d’améliorer éventuellement la réforme.", points: 5, correction: "La participation citoyenne permet d’enrichir le débat et de mieux prendre en compte les différentes opinions." },
      { texte: "Vous demandez à votre majorité de faire adopter la réforme le plus rapidement possible, sans laisser de place au débat.", points: -2, correction: "Une démocratie ne se limite pas à la décision de la majorité : elle doit également garantir le débat et les droits de l’opposition." }
    ] },
  { id: 3, theme: "Démocratie et fonctionnement des institutions", titre: "Une abstention record",
    contexte: "Lors des dernières élections législatives, près de la moitié des électeurs ne se sont pas déplacés. De nombreux jeunes déclarent ne plus avoir confiance dans les responsables politiques et estiment que leur vote ne change rien. Certains citoyens demandent même que les élections soient remplacées par des décisions prises directement par le président.",
    question: "Comment réagissez-vous ?",
    choix: [
      { texte: "Vous proposez de rendre le vote obligatoire, sans mettre en place d’autres mesures pour répondre à la défiance.", points: 3, correction: "Le vote obligatoire peut être débattu, mais il ne règle pas à lui seul le manque de confiance." },
      { texte: "Vous lancez une grande consultation citoyenne, notamment auprès des jeunes, pour comprendre les raisons de l’abstention et proposer des solutions.", points: 5, correction: "Écouter les citoyens permet de comprendre les causes de la crise démocratique et de rechercher des réponses adaptées." },
      { texte: "Vous demandez au gouvernement de renforcer l’éducation civique et de faciliter l’accès à l’information sur les élections et les institutions.", points: 5, correction: "Une meilleure compréhension des institutions et des enjeux politiques favorise la participation démocratique." },
      { texte: "Vous considérez que les citoyens qui ne votent pas ne doivent pas se plaindre des décisions politiques.", points: -2, correction: "Le président doit chercher à rassembler les citoyens, y compris ceux qui se sentent éloignés de la politique." }
    ] },
  { id: 4, theme: "Démocratie et fonctionnement des institutions", titre: "Une crise entre le président et le Parlement",
    contexte: "Votre gouvernement souhaite faire adopter une loi importante, mais l’Assemblée nationale la rejette à plusieurs reprises. Votre majorité vous conseille de contourner le Parlement pour imposer votre réforme. Dans le même temps, les oppositions dénoncent une dérive autoritaire et demandent le respect du débat parlementaire.",
    question: "Quelle est votre réaction ?",
    choix: [
      { texte: "Vous demandez au gouvernement de rechercher un compromis avec les groupes parlementaires afin de trouver une majorité.", points: 5, correction: "Le compromis et la négociation sont des éléments essentiels de la vie parlementaire." },
      { texte: "Vous décidez de ne plus consulter le Parlement et annoncez que les décisions seront prises directement par la présidence.", points: -2, correction: "Le président ne peut pas remplacer les institutions et gouverner seul." },
      { texte: "Vous envisagez, dans le respect des conditions constitutionnelles, une dissolution de l’Assemblée nationale afin de redonner la parole aux électeurs.", points: 3, correction: "La dissolution est un pouvoir constitutionnel, mais elle comporte des risques politiques et ne garantit pas de résoudre la crise." },
      { texte: "Vous demandez aux parlementaires de votre majorité de ne plus participer aux débats pour empêcher l’opposition de s’exprimer.", points: -2, correction: "Empêcher le débat parlementaire porte atteinte au pluralisme démocratique." }
    ] },
  { id: 5, theme: "Démocratie et fonctionnement des institutions", titre: "Une réforme réclamée par les citoyens",
    contexte: "Une pétition réunissant plusieurs millions de signatures demande une réforme importante du système politique. Les citoyens réclament davantage de participation dans les décisions nationales. Cependant, votre gouvernement estime que certaines propositions sont difficiles à mettre en œuvre et qu’elles pourraient fragiliser les institutions.",
    question: "Que décidez-vous ?",
    choix: [
      { texte: "Vous ignorez la pétition, car les citoyens ont déjà élu leurs représentants.", points: -2, correction: "L’élection des représentants ne signifie pas que les citoyens doivent être privés de toute participation entre deux élections." },
      { texte: "Vous organisez des consultations publiques et demandez au Parlement d’étudier les propositions les plus importantes.", points: 5, correction: "Cette démarche permet de prendre en compte les demandes populaires tout en respectant le rôle du Parlement." },
      { texte: "Vous annoncez que toutes les propositions seront appliquées immédiatement, sans étude préalable.", points: -2, correction: "Une réforme doit être étudiée, organisée et respecter les règles juridiques." },
      { texte: "Vous proposez, lorsque les conditions constitutionnelles sont réunies, un référendum sur une question clairement définie.", points: 5, correction: "Le référendum est un outil de démocratie directe, à condition que son utilisation respecte la Constitution et que la question soit compréhensible." }
    ] },

  /* THÈME 2 — LAÏCITÉ ET LIBERTÉ DE CONSCIENCE */
  { id: 6, theme: "Laïcité et liberté de conscience", titre: "Une polémique dans un établissement scolaire",
    contexte: "Dans un lycée public, une polémique éclate après qu’un élève a souhaité porter un signe religieux. Certains parents dénoncent une atteinte à la laïcité, tandis que d’autres estiment que l’État doit respecter la liberté religieuse de chacun. Les réseaux sociaux s’emparent de l’affaire et des personnalités politiques commencent à s’exprimer.",
    question: "Quelle décision prenez-vous ?",
    choix: [
      { texte: "Vous annoncez que tous les signes religieux seront interdits dans l’ensemble de l’espace public français.", points: -2, correction: "La laïcité ne signifie pas l’interdiction générale de toute expression religieuse dans l’espace public." },
      { texte: "Vous rappelez que la laïcité garantit la liberté de conscience, mais que des règles particulières s’appliquent aux élèves des établissements scolaires publics. Vous demandez aux autorités compétentes de vérifier la situation au regard de la loi.", points: 5, correction: "Il faut appliquer le cadre légal avec précision et respecter les droits de chacun." },
      { texte: "Vous laissez chaque établissement décider librement de ses propres règles concernant les signes religieux.", points: -2, correction: "Les établissements publics ne peuvent pas inventer librement leurs propres règles en dehors de la loi." },
      { texte: "Vous organisez une campagne nationale d’information sur la laïcité afin de rappeler les droits et les obligations de chacun.", points: 5, correction: "Expliquer la laïcité permet de lutter contre les incompréhensions et les interprétations abusives." }
    ] },
  { id: 7, theme: "Laïcité et liberté de conscience", titre: "Une religion au cœur d’un débat national",
    contexte: "Une personnalité politique affirme qu’une religion particulière serait incompatible avec les valeurs de la République. Ses propos provoquent de nombreuses réactions. Certains citoyens dénoncent une stigmatisation religieuse, tandis que d’autres défendent son droit à exprimer cette opinion. Des rassemblements sont organisés dans plusieurs villes.",
    question: "Comment réagissez-vous ?",
    choix: [
      { texte: "Vous interdisez toute critique publique des religions afin d’éviter les tensions.", points: -2, correction: "La liberté d’expression comprend également le droit de critiquer les religions." },
      { texte: "Vous condamnez les discriminations et les discours de haine, tout en rappelant que chacun peut critiquer une religion ou une idée dans les limites de la loi.", points: 5, correction: "Il faut distinguer la critique des idées et la discrimination ou l’appel à la haine envers des personnes." },
      { texte: "Vous demandez aux médias de ne plus inviter cette personnalité politique.", points: -2, correction: "Le président ne doit pas imposer aux médias les personnes qu’ils peuvent inviter." },
      { texte: "Vous organisez un débat public sur la laïcité, la liberté de conscience et le respect des citoyens quelles que soient leurs convictions.", points: 5, correction: "Un débat ouvert et encadré permet de faire comprendre les principes républicains sans interdire les opinions." }
    ] },
  { id: 8, theme: "Laïcité et liberté de conscience", titre: "Une demande de financement religieux",
    contexte: "Une association souhaite construire un lieu de culte et demande une aide financière aux pouvoirs publics. Certains citoyens estiment que l’État doit soutenir les lieux de culte pour garantir l’égalité entre les religions. D’autres rappellent que la France est un État laïque et que l’argent public ne doit pas financer les religions.",
    question: "Quelle décision prenez-vous ?",
    choix: [
      { texte: "Vous acceptez de financer directement tous les lieux de culte du pays afin de garantir une égalité entre les religions.", points: -2, correction: "Le principe de laïcité encadre strictement le financement public des cultes, sous réserve d’exceptions prévues par la loi." },
      { texte: "Vous refusez toute activité religieuse sur le territoire français.", points: -2, correction: "La liberté de religion est protégée par la République." },
      { texte: "Vous demandez au gouvernement d’examiner le projet au regard du droit applicable, notamment les règles de séparation entre les Églises et l’État et les éventuelles exceptions légales.", points: 5, correction: "La décision doit respecter les règles juridiques et traiter les associations selon les mêmes principes." },
      { texte: "Vous accordez une aide uniquement aux religions les plus représentées dans la population française.", points: -2, correction: "Favoriser certaines religions en fonction de leur nombre de fidèles serait contraire à l’égalité et à la neutralité de l’État." }
    ] },
  { id: 9, theme: "Laïcité et liberté de conscience", titre: "Une crise autour d’un événement culturel",
    contexte: "Un festival financé en partie par des fonds publics prévoit une exposition artistique contenant des caricatures de plusieurs religions. Une association religieuse demande l’annulation de l’exposition, qu’elle considère comme offensante. Les organisateurs défendent la liberté artistique et refusent de céder à la pression.",
    question: "Quelle est votre décision ?",
    choix: [
      { texte: "Vous demandez l’annulation de l’exposition pour éviter toute polémique.", points: -2, correction: "Une œuvre ne doit pas être interdite simplement parce qu’elle choque certaines personnes." },
      { texte: "Vous soutenez le maintien de l’exposition, tout en rappelant que les expressions artistiques doivent respecter les limites fixées par la loi.", points: 5, correction: "La liberté artistique doit être protégée dans le respect du cadre légal." },
      { texte: "Vous laissez les associations religieuses décider des œuvres qui peuvent être présentées.", points: -2, correction: "Une association ne peut pas décider à elle seule de ce qui peut être exposé dans un événement culturel." },
      { texte: "Vous demandez au gouvernement de garantir la sécurité du festival et de rappeler publiquement la protection de la liberté artistique et les limites légales de l’expression.", points: 5, correction: "L’État doit garantir la sécurité et protéger les libertés sans imposer une opinion religieuse ou politique." }
    ] },
  { id: 10, theme: "Laïcité et liberté de conscience", titre: "Des discriminations liées aux convictions",
    contexte: "Une enquête nationale révèle que plusieurs citoyens ont subi des discriminations lors de recherches d’emploi en raison de leur religion réelle ou supposée. Les témoignages se multiplient sur les réseaux sociaux. Certains responsables politiques demandent de renforcer les contrôles sur les pratiques religieuses, tandis que des associations réclament une meilleure protection des victimes.",
    question: "Comment réagissez-vous ?",
    choix: [
      { texte: "Vous demandez au gouvernement de renforcer la lutte contre les discriminations et de faciliter les signalements et les recours des victimes.", points: 5, correction: "L’État doit protéger les citoyens contre les discriminations et garantir l’égalité des droits." },
      { texte: "Vous annoncez que les entreprises pourront désormais refuser librement certains candidats en fonction de leurs convictions.", points: -2, correction: "La discrimination fondée sur la religion est interdite dans l’accès à l’emploi." },
      { texte: "Vous lancez une campagne nationale rappelant que la liberté de conscience et l’égalité devant la loi sont des principes fondamentaux.", points: 5, correction: "Une campagne de sensibilisation permet de rappeler les principes républicains." },
      { texte: "Vous demandez aux médias de ne plus évoquer les discriminations religieuses pour éviter de diviser la population.", points: -2, correction: "Empêcher les médias de traiter un problème de société ne le fait pas disparaître." }
    ] },

  /* THÈME 3 — LIBERTÉ D’EXPRESSION ET LIBERTÉ DE LA PRESSE */
  { id: 11, theme: "Liberté d’expression et liberté de la presse", titre: "Des journalistes critiquent votre gouvernement",
    contexte: "Un grand média national publie une enquête très critique sur votre gouvernement. L’article révèle plusieurs décisions contestées et met en cause la gestion de certains ministres. Votre majorité considère que le média cherche à déstabiliser le pouvoir et vous demande d’intervenir.",
    question: "Quelle décision prenez-vous ?",
    choix: [
      { texte: "Vous demandez au média de retirer son enquête avant qu’elle ne soit davantage diffusée.", points: -2, correction: "Le pouvoir politique ne doit pas censurer une enquête simplement parce qu’elle le critique." },
      { texte: "Vous répondez publiquement aux accusations et laissez les journalistes poursuivre leur travail, tout en utilisant les voies légales si des informations sont fausses ou diffamatoires.", points: 5, correction: "La liberté de la presse doit être protégée et le gouvernement doit pouvoir répondre aux critiques." },
      { texte: "Vous supprimez les aides publiques dont bénéficie ce média.", points: -2, correction: "Utiliser les financements publics pour sanctionner un média critique menacerait son indépendance." },
      { texte: "Vous demandez à vos ministres de ne plus répondre aux journalistes de cette rédaction.", points: 3, correction: "Un responsable politique peut choisir ses interventions médiatiques, mais une stratégie visant à punir une rédaction est problématique." }
    ] },
  { id: 12, theme: "Liberté d’expression et liberté de la presse", titre: "Une manifestation contre votre politique",
    contexte: "Une réforme de votre gouvernement provoque une forte opposition. Des milliers de citoyens manifestent dans les rues. Certains slogans sont très critiques envers vous et plusieurs manifestants réclament votre démission. Les autorités signalent toutefois que des débordements ont eu lieu dans certains endroits.",
    question: "Que décidez-vous ?",
    choix: [
      { texte: "Vous interdisez toutes les manifestations contre votre gouvernement pendant les prochains mois.", points: -2, correction: "Le droit de manifester est une liberté fondamentale qui ne peut pas être supprimé simplement parce que le gouvernement est contesté." },
      { texte: "Vous garantissez le droit de manifester pacifiquement et demandez aux autorités de prévenir les troubles, en intervenant de manière proportionnée lorsque la loi est enfreinte.", points: 5, correction: "Il faut concilier maintien de l’ordre public et respect des libertés." },
      { texte: "Vous refusez de rencontrer les représentants des manifestants, car ils ne soutiennent pas votre politique.", points: -2, correction: "Le président doit pouvoir entendre les citoyens qui expriment un désaccord." },
      { texte: "Vous organisez une rencontre avec les représentants du mouvement afin d’écouter leurs revendications et d’examiner les possibilités de dialogue.", points: 5, correction: "Le dialogue peut permettre de réduire les tensions et de trouver des solutions." }
    ] },
  { id: 13, theme: "Liberté d’expression et liberté de la presse", titre: "Une polémique autour d’une caricature",
    contexte: "Un journal publie une caricature satirique visant votre personne et votre politique. Certains citoyens la trouvent drôle, d’autres la jugent insultante. Plusieurs responsables politiques demandent que le journal soit sanctionné. Vous recevez également de nombreuses insultes sur les réseaux sociaux.",
    question: "Quelle est votre réaction ?",
    choix: [
      { texte: "Vous demandez l’interdiction du journal pour atteinte à l’image de la présidence.", points: -2, correction: "La fonction présidentielle ne donne pas le droit d’échapper à la satire politique." },
      { texte: "Vous rappelez que la satire et la critique politique sont protégées par la liberté d’expression, tout en distinguant celles-ci des propos qui peuvent être sanctionnés par la loi.", points: 5, correction: "La liberté d’expression protège particulièrement le débat politique, tout en ayant des limites légales." },
      { texte: "Vous engagez systématiquement des poursuites contre toutes les personnes qui critiquent votre politique.", points: -2, correction: "Critiquer une politique n’est pas en soi une infraction." },
      { texte: "Vous répondez avec humour à la caricature et invitez les citoyens à débattre de votre politique plutôt que de chercher à faire taire les critiques.", points: 5, correction: "Répondre par le débat plutôt que par la censure est une attitude démocratique." }
    ] },
  { id: 14, theme: "Liberté d’expression et liberté de la presse", titre: "Une information confidentielle révélée par la presse",
    contexte: "Un journal publie des documents concernant une décision importante de votre gouvernement. Ces documents révèlent des désaccords internes et des erreurs possibles dans la préparation d’une réforme. Votre gouvernement affirme que leur publication nuit à l’intérêt national. Les journalistes répondent qu’ils ont le devoir d’informer les citoyens.",
    question: "Que faites-vous ?",
    choix: [
      { texte: "Vous demandez l’interdiction immédiate du journal et la suppression de tous les articles concernés.", points: -2, correction: "Une publication gênante pour le gouvernement ne justifie pas automatiquement la censure." },
      { texte: "Vous demandez une enquête pour déterminer si des règles ont été enfreintes, tout en respectant la liberté de la presse et la protection des sources journalistiques dans le cadre légal.", points: 5, correction: "Il faut distinguer le droit d’informer, les éventuelles infractions et les règles de protection des sources." },
      { texte: "Vous publiez les éléments vérifiables qui permettent de répondre aux accusations et de mieux informer les citoyens.", points: 5, correction: "La transparence permet de répondre aux interrogations et de renforcer la confiance." },
      { texte: "Vous faites arrêter les journalistes afin d’éviter de nouvelles révélations.", points: -2, correction: "Arrêter des journalistes pour avoir publié une enquête serait une grave atteinte aux libertés." }
    ] },
  { id: 15, theme: "Liberté d’expression et liberté de la presse", titre: "Des propos haineux diffusés en ligne",
    contexte: "Une personnalité très suivie sur les réseaux sociaux publie régulièrement des messages appelant à rejeter une partie de la population en raison de son origine ou de sa religion. Ses publications provoquent de nombreuses réactions. Certains citoyens réclament la suppression immédiate de son compte, tandis que d’autres dénoncent une atteinte à la liberté d’expression.",
    question: "Quelle décision prenez-vous ?",
    choix: [
      { texte: "Vous demandez la suppression de tous les comptes qui publient des opinions politiques radicales.", points: -2, correction: "Une opinion radicale n’est pas automatiquement illégale. Il faut éviter la censure arbitraire." },
      { texte: "Vous rappelez que la liberté d’expression est protégée, mais qu’elle ne permet pas de tenir impunément des propos constituant des infractions. Vous laissez les autorités compétentes examiner les faits.", points: 5, correction: "Il faut protéger la liberté d’expression tout en faisant respecter la loi." },
      { texte: "Vous demandez aux plateformes de supprimer les contenus manifestement illégaux conformément à la loi, avec des possibilités de recours.", points: 5, correction: "La modération des contenus illégaux doit s’inscrire dans un cadre légal et prévoir des garanties." },
      { texte: "Vous laissez les plateformes décider seules, sans aucune règle ni contrôle, de ce qui peut être publié.", points: -2, correction: "L’absence totale de règles peut favoriser la diffusion de contenus illégaux et les abus." }
    ] },

  /* THÈME 4 — DÉSINFORMATION ET RÉSEAUX SOCIAUX */
  { id: 16, theme: "Désinformation et réseaux sociaux", titre: "Une fausse vidéo du président",
    contexte: "Une vidéo truquée, créée grâce à l’intelligence artificielle, circule massivement sur les réseaux sociaux. On vous y voit annoncer une décision politique que vous n’avez jamais prise. La vidéo est partagée par des millions de personnes et certains citoyens commencent à manifester contre cette annonce. Plusieurs médias demandent une réaction officielle.",
    question: "Quelle est votre décision ?",
    choix: [
      { texte: "Vous demandez aux plateformes de supprimer tous les contenus politiques publiés pendant les prochaines semaines.", points: -2, correction: "Une suppression générale des contenus politiques porterait une atteinte disproportionnée à la liberté d’expression." },
      { texte: "Vous publiez une déclaration officielle, fournissez les éléments permettant de vérifier que la vidéo est truquée et demandez aux plateformes de signaler clairement les contenus manipulés.", points: 5, correction: "Informer rapidement, apporter des preuves et améliorer la transparence est la meilleure réponse." },
      { texte: "Vous ne réagissez pas, car les citoyens doivent apprendre à vérifier les informations par eux-mêmes.", points: 3, correction: "L’esprit critique est important, mais le silence des institutions peut laisser la désinformation se propager." },
      { texte: "Vous demandez aux médias de diffuser uniquement la version officielle de votre gouvernement.", points: -2, correction: "Les médias doivent rester libres de vérifier et de commenter les informations." }
    ] },
  { id: 17, theme: "Désinformation et réseaux sociaux", titre: "Une campagne électorale manipulée",
    contexte: "À quelques jours d’une élection importante, plusieurs comptes anonymes diffusent de fausses informations sur les candidats. Certaines publications prétendent qu’un candidat souhaite supprimer des droits fondamentaux, sans fournir de preuves. Une enquête révèle que plusieurs comptes ont été créés récemment et diffusent des messages identiques. La population commence à douter de la sincérité de la campagne.",
    question: "Comment réagissez-vous ?",
    choix: [
      { texte: "Vous demandez aux plateformes et aux autorités compétentes d’examiner les éventuelles manipulations, tout en protégeant le débat politique légitime.", points: 5, correction: "Il faut identifier les manipulations sans empêcher les citoyens et les candidats de débattre librement." },
      { texte: "Vous interdisez aux candidats de publier sur les réseaux sociaux jusqu’à la fin des élections.", points: -2, correction: "Une interdiction générale empêcherait une partie importante du débat démocratique." },
      { texte: "Vous lancez une campagne d’information expliquant comment reconnaître les fausses informations et vérifier les sources.", points: 5, correction: "L’éducation aux médias aide les citoyens à se forger leur propre opinion." },
      { texte: "Vous demandez à votre parti de répondre en diffusant à son tour des informations négatives non vérifiées sur les autres candidats.", points: -2, correction: "Répondre à la désinformation par une autre désinformation aggrave la crise démocratique." }
    ] },
  { id: 18, theme: "Désinformation et réseaux sociaux", titre: "Les algorithmes influencent l’opinion",
    contexte: "Une étude révèle que certains réseaux sociaux recommandent principalement aux utilisateurs des contenus qui correspondent à leurs opinions. Les citoyens sont donc parfois exposés à des informations très similaires et rencontrent moins d’idées contradictoires. Des chercheurs estiment que ce phénomène peut renforcer les divisions politiques et favoriser la désinformation.",
    question: "Quelle décision prenez-vous ?",
    choix: [
      { texte: "Vous demandez aux plateformes de rendre leurs systèmes de recommandation plus transparents et de permettre aux utilisateurs de mieux contrôler leurs contenus recommandés.", points: 5, correction: "La transparence des algorithmes et le contrôle des utilisateurs peuvent limiter les risques de manipulation." },
      { texte: "Vous imposez aux réseaux sociaux de présenter uniquement des informations provenant des médias publics.", points: -2, correction: "Limiter l’information à une seule catégorie de médias réduirait le pluralisme." },
      { texte: "Vous demandez au gouvernement de renforcer l’éducation aux médias et de soutenir la recherche sur les effets des algorithmes.", points: 5, correction: "Comprendre les mécanismes numériques permet de développer l’esprit critique." },
      { texte: "Vous interdisez les réseaux sociaux aux personnes qui partagent trop souvent des contenus politiques.", points: -2, correction: "Une telle interdiction serait disproportionnée et porterait atteinte aux libertés." }
    ] },
  { id: 19, theme: "Désinformation et réseaux sociaux", titre: "Une rumeur provoque une crise nationale",
    contexte: "Une rumeur affirme qu’une décision secrète du gouvernement va entraîner une grave pénurie d’un produit essentiel. Des milliers de personnes se précipitent dans les magasins. Les images des rayons vides circulent sur les réseaux sociaux et renforcent la panique. Les autorités affirment que la situation est sous contrôle, mais une partie de la population ne leur fait plus confiance.",
    question: "Que décidez-vous ?",
    choix: [
      { texte: "Vous demandez aux médias de ne plus parler de cette rumeur afin d’éviter la panique.", points: -2, correction: "Le silence peut renforcer les soupçons et laisser les fausses informations se diffuser." },
      { texte: "Vous organisez une communication officielle régulière avec des données vérifiables et des explications précises sur la situation.", points: 5, correction: "Une communication transparente et régulière est essentielle pour restaurer la confiance." },
      { texte: "Vous demandez à des experts indépendants de prendre la parole afin de confirmer ou de contredire les informations du gouvernement.", points: 5, correction: "Faire intervenir des experts indépendants renforce la crédibilité des informations." },
      { texte: "Vous annoncez que toute personne qui partage cette rumeur sera automatiquement sanctionnée.", points: -2, correction: "Partager une information fausse n’est pas automatiquement une infraction : les sanctions doivent respecter la loi et les circonstances." }
    ] },
  { id: 20, theme: "Désinformation et réseaux sociaux", titre: "Une démocratie face à une opération de désinformation étrangère",
    contexte: "À quelques semaines d’une élection nationale, les services compétents signalent une campagne coordonnée de désinformation provenant de l’étranger. Des milliers de faux comptes diffusent des messages destinés à opposer les citoyens les uns aux autres et à faire croire que les institutions françaises sont corrompues. Certaines publications utilisent de véritables images sorties de leur contexte, tandis que d’autres sont entièrement inventées. La population s’inquiète et certains responsables politiques demandent des mesures radicales pour empêcher toute nouvelle publication suspecte.",
    question: "Quelle décision prenez-vous ?",
    choix: [
      { texte: "Vous demandez la fermeture de tous les réseaux sociaux jusqu’à la fin des élections.", points: -2, correction: "Fermer tous les réseaux sociaux serait une mesure disproportionnée qui limiterait fortement la liberté d’expression et l’accès à l’information." },
      { texte: "Vous renforcez la coopération entre les autorités compétentes, les organismes indépendants et les plateformes pour identifier les opérations coordonnées et informer les citoyens.", points: 5, correction: "La coopération permet de lutter contre les manipulations tout en conservant des garanties démocratiques." },
      { texte: "Vous demandez aux médias publics de publier uniquement les informations validées par le gouvernement.", points: -2, correction: "Le gouvernement ne doit pas devenir l’unique source autorisée d’information." },
      { texte: "Vous organisez une communication nationale pour présenter les faits vérifiés, expliquer les méthodes de manipulation et rappeler l’importance de vérifier les sources avant de partager une publication.", points: 5, correction: "Informer les citoyens et développer leur esprit critique permet de renforcer la résistance de la démocratie à la désinformation." }
    ] }
];

const MESSAGE_FINAL = "Gouverner une démocratie ne consiste pas simplement à prendre les décisions qui plaisent au plus grand nombre. Il faut également protéger les droits des minorités, accepter les critiques, garantir la liberté de la presse, respecter la laïcité et permettre aux citoyens d’accéder à une information fiable. La démocratie ne se mesure donc pas uniquement aux décisions prises par un président, mais aussi à la manière dont il exerce le pouvoir et respecte les libertés de tous les citoyens.";
