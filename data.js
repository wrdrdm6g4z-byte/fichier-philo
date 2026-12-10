/* =====================================================================
   FICHIER DE PHILOSOPHIE — données
   Thème de l'année : L'HUMANITÉ (cours de L. Giassi, 2026-2027)
   Source : Google Doc du cours relu par le professeur.

   Pour ajouter une thèse : copier un bloc { t: ..., x: ... } dans le
   tableau "theses" de l'auteur.
     t : titre de la thèse          x : explication
     n : notions (mots-clés)        s : séance (date AAAA-MM-JJ)
     o : œuvre / référence          c : citation (facultatif)
     k : "cours" ou "colle"         a : conseil du prof pour la copie (facultatif)
   ===================================================================== */

const THEME = "L’humanité";

const SEANCES = [
  { d: "2026-09-01", titre: "Introduction : étymologie et définitions de l’humanité" },
  { d: "2026-09-07", titre: "Le troisième homme, problèmes métaphysiques, récits des origines" },
  { d: "2026-09-14", titre: "Fonction fabulatrice, origines, partage des hommes et des dieux, Montaigne" },
  { d: "2026-09-21", titre: "Montaigne : fixité du genre, inhumanité, condition humaine, pluralisme" },
  { d: "2026-09-28", titre: "Kant (1) : le point de vue de la raison pure" },
  { d: "2026-10-05", titre: "Kant (2) : double caractère, antinomies, raison pratique" },
  { d: "2026-10-12", titre: "Kant (3) : formules de l’impératif, devoirs, éducation, culture" },
  { d: "2026-11-02", titre: "Kant (4) : histoire, paix perpétuelle, règne des fins, jugement de goût" },
  { d: "2026-11-09", titre: "Kant (5) : sublime, fin ultime, races ; Comte : la loi des trois états" },
  { d: "2026-11-16", titre: "Comte : ordre et progrès, théorie cérébrale, religion de l’Humanité" },
  { d: "2026-11-23", titre: "Heidegger : Dasein, vérité, angoisse, critique de l’humanisme, technique" },
  { d: "2026-11-30", titre: "Heidegger : le temple ; Lévi-Strauss : structure, inceste, totémisme, Tristes tropiques" },
  { d: "2026-12-07", titre: "Lévi-Strauss : Race et histoire, critiques ; Penser l’humanité : l’âme, l’animal raisonnable" }
];

const AUTEURS_INCONTOURNABLES = [
  "L’humanité et la condition humaine — extraits des Essais de Montaigne",
  "L’humanité et la dignité humaine — la philosophie morale de Kant",
  "Les lois de développement de l’humanité — la sociologie de Comte",
  "Les leçons de l’anthropologie structurale — Lévi-Strauss",
  "La question de l’humanitas et de l’humanisme — Heidegger"
];

const AUTEURS = [

/* ============================ MONTAIGNE ============================ */
{ id: "montaigne", nom: "Montaigne", dates: "1533 – 1592", courant: "Humanisme de la Renaissance", majeur: true,
  intro: "Auteur incontournable du thème. Il part du moi pour penser l’homme, critique la présomption humaine et l’universel figé, dénonce l’inhumanité des hommes et fait de l’humanité le consentement à la condition humaine.",
  theses: [
  { t: "« Chaque homme porte la forme entière de l’humaine condition »", s: "2026-09-14", k: "cours",
    o: "Essais, III, 2, « Du repentir »",
    c: "Qui se connaît, connaît aussi les autres, car chaque homme porte la forme entière de l’humaine condition.",
    x: "La « forme » n’est pas l’apparence extérieure : il s’agit de réaliser, d’incarner la condition humaine. Paradoxe montanien : comment passer du moi à l’homme, du singulier à l’universel ?",
    n: ["condition humaine", "universel", "individu", "moi"] },
  { t: "Le paradoxe montanien : trois manières d’articuler le moi et l’homme", s: "2026-09-14", k: "cours",
    x: "1) Généraliser à partir d’un cas particulier donne un pseudo-universel qui exclut ceux qui ne correspondent pas à la définition. 2) S’enfermer dans sa particularité interdit tout accès à l’universel (reproche de Pascal : « le moi est haïssable », Montaigne se croirait faussement universel). 3) Montaigne remet en cause ce partage : il part de lui, du « skeletos » (vision immanente, méthode quasi chirurgicale qui décompose l’homme, sans introspection) et non du regard divin.",
    n: ["universel", "individu", "moi", "méthode"] },
  { t: "La destruction de l’humaine présomption", s: "2026-09-14", k: "cours", o: "Apologie de Raymond Sebond (Essais, II, 12)",
    x: "Montaigne étudie « l’homme armé seulement de ses armes », sans Dieu. La présomption est une image idéalisée de l’humanité : surestimation de soi, dévalorisation des autres créatures. Il nivelle animalité et humanité en humanisant les animaux, sans détruire l’humanité. Contre l’échelle des êtres (matière > minéral > végétal > animal > homme > anges > Dieu) défendue par Raymond Sebond.",
    n: ["animal", "présomption", "anthropocentrisme", "échelle des êtres", "Dieu"] },
  { t: "La critique de l’anthropocentrisme : l’oison", s: "2026-09-14", k: "cours", o: "Apologie de Raymond Sebond",
    x: "Texte ironique : un oison juge tout à partir de sa propre existence, comme l’homme qui se croit au centre de l’univers, forme l’invisible à son image et croit que l’invisible fait tout pour lui. Vise les stoïciens (Cicéron, De la nature des dieux), pour qui tout est fait pour le bien de l’homme. Montaigne dénonce aussi sans cesse l’anthropomorphisation de Dieu.",
    n: ["anthropocentrisme", "animal", "Dieu", "stoïcisme"] },
  { t: "La remise en cause du propre de l’homme", s: "2026-09-14", k: "cours", o: "Apologie de Raymond Sebond",
    x: "Montaigne détruit les arguments de la bipédie, de l’intelligence, des outils. La station droite est la plus calamiteuse et fait de l’homme une créature fragile. Langage : nous n’avons pas le droit d’exclure les animaux du langage à cause de notre incompréhension (on peut tout dire par les mains). Intelligence : le chien qui raisonne par l’odorat. Technique : l’hirondelle qui choisit l’emplacement et les matériaux du nid.",
    n: ["animal", "propre de l’homme", "langage", "technique", "intelligence", "corps"] },
  { t: "« Il y a plus de distance de tel homme à tel homme que de tel homme à telle bête »", s: "2026-09-21", k: "cours",
    o: "Formule de Plutarque citée deux fois dans les Essais",
    x: "Première occurrence : différence entre grand homme et homme ordinaire. Seconde, dans l’Apologie : sens radical, qui vise l’éclatement de l’espèce. La différence entre l’homme et le meilleur des animaux est faible, celle entre un homme et un autre homme est la plus grande.",
    n: ["animal", "espèce", "individu", "différence"] },
  { t: "L’unité du sujet est fictive", s: "2026-09-21", k: "cours", o: "Essais, III, 9, « De la vanité »",
    c: "Moi à cette heure et moi tantôt, nous sommes bien deux.",
    x: "Il y a de la différence dans l’individu lui-même. Montaigne est plus radical que le nominalisme d’Occam, qui ne conteste pas qu’il y ait des choses communes entre individus malgré l’absence d’essence commune. Pour Montaigne, l’universel est une fiction.",
    n: ["sujet", "moi", "inconstance", "universel", "identité"] },
  { t: "La critique de la fixité du genre : pluralisme cosmologique et ethnologique", s: "2026-09-21", k: "cours",
    x: "Montaigne ouvre la possibilité d’une cosmologie où notre monde n’est pas le seul. Le pluralisme cosmologique va de pair avec le pluralisme ethnologique pour contester la vision médiévale où chaque chose est à sa place. Cette pluralité n’a rien à voir avec le merveilleux médiéval (Le Goff).",
    n: ["pluralité", "genre", "cosmologie", "altérité"] },
  { t: "La cruauté : le vice extrême", s: "2026-09-21", k: "cours",
    c: "Il n’est rien qui appelle mes larmes autant que les larmes.",
    x: "Cruauté vient de crudelitas, cruor (le sang versé). Elle est un manque d’humanité envers les autres, mais aussi envers soi (macérations médiévales). La souffrance d’autrui nous fait souffrir : commisération.",
    n: ["cruauté", "inhumanité", "souffrance", "pitié", "autrui"] },
  { t: "Le rejet de la torture et des souffrances inutiles", s: "2026-09-21", k: "cours",
    x: "La cruauté n’a aucune efficacité préventive ou curative. Exemple de l’exécution de Catena à Rome : on l’étrangle avant de le démembrer. Pour agir sur les autres, il suffit de l’imagination forte, qui permet de s’identifier à autrui. Il faut rendre justice sans être inhumain : Artaxerxès fait fouetter les habits des fautifs (logique du simulacre). Limite : Montaigne ne voit pas qu’il peut y avoir un plaisir à la violence, car il la rend extérieure à l’homme (causes externes : passions), sans germe de violence en l’homme.",
    n: ["cruauté", "justice", "torture", "violence", "châtiment", "imagination"] },
  { t: "« Un devoir général d’humanité » envers les autres créatures", s: "2026-09-21", k: "cours",
    x: "L’homme a un devoir de prise en charge et de réciprocité envers les autres créatures, y compris les animaux (exemple des enterrements d’animaux chez de nombreux peuples).",
    n: ["animal", "devoir", "humanité", "réciprocité"] },
  { t: "La critique des conquêtes", s: "2026-09-21", k: "cours", o: "Essais, « Des coches »",
    x: "Montaigne dénonce les exactions des colons et des conquérants (un des usages du mot « inhumain » chez lui, avec la mort des gladiateurs et la déportation des juifs). Il y voit surtout la soif de l’or ; Todorov nuancera.",
    n: ["colonisation", "inhumanité", "conquête", "violence"] },
  { t: "La tolérance et l’éloge de Julien l’Apostat", s: "2026-09-21", k: "cours", o: "Essais, II, 19, « De la liberté de conscience »",
    c: "Il n’y a pas de bête au monde tant à craindre à l’homme que l’homme.",
    x: "Chapitre placé au centre du livre II, ce qui traduit l’intention de Montaigne. Julien, revenu au paganisme, n’a pas persécuté les chrétiens : l’égale présence des sectes dans l’espace public affaiblit l’intolérance. Les chrétiens incarnent alors l’intolérance, les païens la tolérance. Cet éloge fait partie des reproches de la censure romaine.",
    n: ["tolérance", "religion", "intolérance", "liberté de conscience"] },
  { t: "Les deux niveaux de la foi", s: "2026-09-21", k: "cours", o: "Apologie de Raymond Sebond",
    x: "La « foi vive » vient de la grâce divine ; la « simple croyance » est mêlée aux passions et intérêts humains. Il n’est pas bon de persécuter son semblable pour sa confession, et c’est une erreur de croire que le martyre serait un gage de vérité. La tolérance doit s’étendre aux hérésies et aux accusés de sorcellerie.",
    n: ["foi", "religion", "tolérance", "croyance", "passions"] },
  { t: "La douceur, et son ambivalence", s: "2026-09-21", k: "cours",
    c: "Nature est un doux guide, mais non pas plus doux que prudent et juste.",
    x: "La douceur de la nature s’oppose à la rudesse des mœurs : refus de frapper les enfants (comme Érasme), « douce et muette tranquillité » comme maire de Bordeaux, persuasion plutôt que violence face aux chasseurs de sorcières. Mais la douceur peut masquer la cruauté (César étrangle les pirates avant de les crucifier), servir l’ironie, ou devenir mollesse obséquieuse (II, 31, « De la colère »).",
    n: ["douceur", "éducation", "nature", "cruauté"] },
  { t: "« Chacun appelle barbarie ce qui n’est pas de son usage »", s: "2026-09-21", k: "cours", o: "Essais, I, 31, « Des cannibales »",
    a: "Citation trop connue : le professeur demande de ne pas l’utiliser dans la copie.",
    x: "Montaigne critique l’ethnocentrisme comme il critique l’anthropocentrisme. Les cannibales ne sont pas plus cruels que nous parce qu’ils mangent leurs ennemis. La barbarie est la survalorisation de sa coutume par rapport à celles des autres. C’est au plus loin de soi qu’on se voit : le détour par la pluralité ethnologique sert à penser son identité. Le monde est le livre dans lequel il faut s’instruire.",
    n: ["barbarie", "coutume", "ethnocentrisme", "relativisme", "altérité", "culture"] },
  { t: "Les coutumes sont indispensables", s: "2026-09-21", k: "cours",
    x: "Après 1585, Montaigne reconnaît une valeur positive aux coutumes : on ne peut imaginer une humanité sans coutume. Dans un monde instable, la coutume donne la stabilité au corps social et évite l’anomie (quitte à « abêtir » l’homme pour avoir la paix). Elle efface la conscience de sa genèse et paraît donc universelle. On s’ouvre à la pluralité de l’humanité par la formation du jugement, par l’éducation.",
    a: "Ne pas employer « tradition » pour « coutume » : la tradition naît de la contestation du passé (Hobsbawm).",
    n: ["coutume", "société", "éducation", "jugement", "stabilité"] },
  { t: "L’humanité, c’est accepter la condition humaine", s: "2026-09-21", k: "cours",
    x: "Montaigne se détache progressivement du stoïcisme : l’immuabilité du sage contredit l’inconstance de l’homme. Critique de l’arrogance du sage (Pyrrhon : « le sage dépouille l’humanité ») et du contemptus mundi (paradoxe du taureau de Phalaris : prétendre que le sage ne souffre pas est inhumain et invraisemblable). Causes du changement : la lecture de Plutarque traduit par Amyot, ses épreuves corporelles (accident de cheval en 1573, calculs rénaux en 1578).",
    n: ["condition humaine", "stoïcisme", "sagesse", "corps", "souffrance"] },
  { t: "Contre le dualisme : la jointure de l’âme et du corps", s: "2026-09-21", k: "cours",
    x: "Platon dit que l’homme est l’âme ; Montaigne le rejette. On ne peut pas purifier l’âme en maltraitant le corps, Dieu ne le demande pas : il ne faut pas être inhumain envers soi-même. Contrairement aux stoïciens, il ne faut pas rejeter les passions. Le « terre à terre » refuse la vaporisation du corps : il faut une culture du corps. Dimension anti-ascétique.",
    n: ["corps", "âme", "dualisme", "passions", "ascétisme"] },
  { t: "Le consentement à la vie finie : « j’aime la vie »", s: "2026-09-21", k: "cours",
    x: "L’humanité, c’est consentir au corps, donc au temps, et jouir de vivre avec les infirmités de l’âge. Celui qui dédaigne son être entre en dualité avec lui-même. La nature est « notre bon guide », « notre mère nourrice ». Comparaison possible avec Nietzsche et le dépassement du ressentiment.",
    n: ["finitude", "vie", "corps", "temps", "bonheur", "nature"] },
  { t: "L’image de la boucle : « Quand je danse, je danse »", s: "2026-09-21", k: "cours",
    a: "Référence peu connue, à valoriser dans la copie.",
    x: "Deux façons de représenter la vie : la ligne droite, désir qui ne trouve jamais satisfaction ; la courbe, contentement de ce qu’on a et de ce qu’on est. C’est la pleine présence au moment présent.",
    n: ["bonheur", "désir", "présent", "temps"] },
  { t: "La métaphore pédestre", s: "2026-09-21", k: "cours", o: "Essais, I, 25, « De l’institution des enfants »",
    c: "Nous sommes tous contraints et amoncelés en nous, et avons la vue raccourcie à la longueur de notre nez.",
    a: "Référence à utiliser : elle sera peu présente dans les copies, qui se contentent des formules générales.",
    x: "Sens négatif : on ne regarde que le bout de ses pieds, vue bornée. Sens positif : Socrate a les pieds sur terre, il incarne une vie pleinement humaine et terre à terre. Le Socrate de Xénophon est un Socrate à échelle humaine. En ancien français, « esprit » est « imagination » : il faut un déverrouillement des possibles.",
    n: ["Socrate", "sagesse", "imagination", "ouverture"] },
  { t: "Une humanité ouverte : suspendre le jugement, accueillir le monstre", s: "2026-09-21", k: "cours",
    x: "Les hommes se hâtent de généraliser à partir de ce qu’ils ont vu : il faut garder le plus possible l’indétermination du jugement et ne pas enfermer les gens dans des catégories. Le monstre est une forme de vie inconnue qui ne doit pas être diabolisée. L’humanité se forme par composition et par rencontre.",
    n: ["jugement", "monstre", "altérité", "pluralité", "cosmopolitisme"] },
  { t: "Le voyage : « la plupart ne vont au loin que pour en revenir »", s: "2026-09-21", k: "cours", o: "Essais, III, 9",
    x: "Le voyage ne sert à rien quand les voyageurs évitent de mettre en cause leurs coutumes. La découverte de l’altérité suppose d’accepter d’être déplacé. Une humanité sans coutume reste impossible.",
    n: ["voyage", "altérité", "coutume"] },
  { t: "La censure des Essais à Rome", s: "2026-09-14", k: "cours",
    x: "Reproches : condamnation de la torture, usage du mot « fortune » au lieu de « providence », éloge de Julien l’Apostat, conditions posées à la prière (âme « déchargée de passions »). Réponse de Montaigne : il augmente les occurrences de « fortune » (173 → 349) et distingue théologien et philosophe.",
    n: ["religion", "censure", "Dieu"] }
]},

/* ============================== KANT ============================== */
{ id: "kant", nom: "Kant", dates: "1724 – 1804", courant: "Criticisme", majeur: true,
  intro: "Auteur incontournable du thème : l’humanité et la dignité humaine. La finitude de la connaissance protège l’homme de toute réduction objectivante ; la raison pratique fonde la dignité ; l’humanité se réalise dans l’éducation, la culture et l’histoire.",
  theses: [
  { t: "La révolution copernicienne : l’humanité ne connaît qu’elle-même", s: "2026-09-28", k: "cours", o: "Critique de la raison pure, préface de la 2e édition",
    c: "Nous ne connaissons a priori des choses que ce que nous y mettons nous-mêmes.",
    x: "Kant part du sujet : les conditions de possibilité de l’expérience sont les conditions de possibilité des objets de l’expérience. Image du « voile d’Isis » (Novalis) : en soulevant le voile de la nature, on se voit soi-même.",
    n: ["connaissance", "sujet", "raison"] },
  { t: "« J’ai dû supprimer le savoir pour faire place à la croyance »", s: "2026-09-28", k: "cours", o: "Critique de la raison pure, préface",
    x: "Dieu, la liberté et l’immortalité ne peuvent être connus : il faut repousser les prétentions de la raison pure à des vues transcendantes pour admettre ces idées selon le besoin de la raison pratique. Il est de l’intérêt de l’humanité de résoudre les questions spéculatives relatives à la morale.",
    n: ["croyance", "Dieu", "liberté", "métaphysique", "raison"] },
  { t: "Les quatre questions : tout se ramène à « Qu’est-ce que l’homme ? »", s: "2026-09-28", k: "cours", o: "Logique",
    x: "Que puis-je savoir ? (métaphysique) Que dois-je faire ? (morale) Que m’est-il permis d’espérer ? (religion) Qu’est-ce que l’homme ? (anthropologie). Les trois premières se rapportent à la dernière. Mais la philosophie ne devient pas anthropologie : l’Anthropologie d’un point de vue pragmatique est empirique, la philosophie est rationnelle.",
    n: ["homme", "anthropologie", "morale", "religion", "connaissance"] },
  { t: "« L’homme est à lui-même sa propre et dernière fin »", s: "2026-09-28", k: "cours", o: "Anthropologie d’un point de vue pragmatique, préface",
    a: "Expliquer dans la copie ce que cela veut dire : normalement l’humanité réalise des fins, elle n’est pas sa propre fin.",
    x: "L’objet le plus important auquel l’homme puisse appliquer son expérience, c’est l’homme lui-même.",
    n: ["fin", "homme", "anthropologie"] },
  { t: "Finitude du sujet : on ne connaît que des phénomènes", s: "2026-09-28", k: "cours", o: "Critique de la raison pure, Esthétique transcendantale",
    x: "Connaître = concept + intuition. Il y a une intuition pure a priori (espace et temps) irréductible à l’intelligible. L’intuition intellectuelle, qui crée son objet, est réservée à Dieu. Nous ne connaissons que des phénomènes, jamais les choses en soi (noumènes), que nous pouvons seulement penser. On ne peut donc pas connaître l’âme comme substance simple.",
    n: ["finitude", "connaissance", "âme", "phénomène", "chose en soi"] },
  { t: "La critique de la psychologie rationnelle", s: "2026-10-05", k: "cours",
    x: "Syllogisme : une substance simple est immortelle ; l’âme est une substance simple ; donc l’âme est immortelle. Mais je ne peux pas construire le concept d’âme dans l’intuition, faute d’intuition intellectuelle. Les mathématiques construisent leurs concepts dans l’intuition pure ; la métaphysique ne le peut pas. L’âme devient une idée de la raison, un « programme de recherche » (Lakatos).",
    n: ["âme", "métaphysique", "immortalité", "connaissance"] },
  { t: "Le double caractère remplace le dualisme âme / corps", s: "2026-09-28", k: "cours",
    x: "Caractère empirique : moi comme individu qui ne se distingue pas de la nature (point de vue naturaliste : nous sommes faits des mêmes briques qu’une mouche, François Jacob). Caractère intelligible : ce qui distingue l’individu de la nature, l’humanité. Le point de vue moral préserve ainsi une liberté qui fait la dignité et la responsabilité de l’homme.",
    n: ["liberté", "nature", "dignité", "corps", "âme", "science"] },
  { t: "L’entendement, législateur de la nature", s: "2026-10-05", k: "cours", o: "Critique de la raison pure, Analytique transcendantale",
    x: "L’entendement est la faculté des règles : il fait de la nature un système unifié par des lois nécessaires. La loi de la nature (entendement) n’est pas la loi morale (raison pratique). La finitude de l’individu n’exclut pas l’infini de l’humanité par la succession des générations (contre Montaigne).",
    n: ["nature", "entendement", "loi", "finitude"] },
  { t: "La troisième antinomie : liberté et causalité naturelle", s: "2026-10-05", k: "cours", o: "Critique de la raison pure, Dialectique",
    x: "Thèse (dogmatique, intérêt pratique) : il existe une causalité libre, capable de commencer une série de phénomènes. Antithèse (empiriste) : tout arrive selon les lois de la nature. Solution : le monde n’étant pas connaissable en soi, il n’y a pas d’incompatibilité : l’homme peut être libre comme chose en soi et déterminé comme sujet empirique.",
    n: ["liberté", "déterminisme", "nature", "métaphysique"] },
  { t: "La finité positive : sauver l’homme de la réduction objectivante", s: "2026-10-05", k: "cours",
    x: "Quand la raison théorique prend l’homme pour objet, elle tend à le déshumaniser (Lévi-Strauss veut « dissoudre l’homme » ; Taine : « le vice et la vertu sont des produits, comme le vitriol et le sucre »). La limite de la connaissance protège la personne : le caractère intelligible résiste à toute saisie extérieure et permet de penser un progrès moral.",
    c: "Une science de faits ne donne qu’une humanité de faits. (Husserl)",
    n: ["finitude", "science", "dignité", "personne", "humanité"] },
  { t: "Les postulats de la raison pratique", s: "2026-10-05", k: "cours", o: "Critique de la raison pratique",
    x: "Ce que la raison pure ne peut prouver, la raison pratique le postule : liberté, immortalité de l’âme, Dieu qui proportionne le bonheur à la moralité. Sans eux la vie n’aurait pas plus de sens qu’un tournebroche. Kant remplace l’immortalité de l’âme par la moralisation à l’infini.",
    n: ["liberté", "Dieu", "immortalité", "croyance", "morale"] },
  { t: "La morale ne rend pas heureux, mais digne du bonheur", s: "2026-10-05", k: "cours",
    x: "Le bonheur n’est pas un concept moral : on ne peut forger un concept universel de ce qui plaît. Chercher son propre bonheur n’est pas moral ; mais faire le bonheur d’autrui est un devoir. Le souverain bien est assuré par la médiation de Dieu. Schopenhauer : le bonheur reste de l’égoïsme.",
    n: ["bonheur", "morale", "devoir", "autrui"] },
  { t: "Volonté = raison pratique : la loi morale comme fait de la raison", s: "2026-10-05", k: "cours", o: "Critique de la raison pratique",
    x: "La volonté se détermine par une maxime. Kant rejette la règle d’or, qui vise les conséquences extérieures. La loi morale est un factum rationis, immanent à la volonté. Seule la volonté de Dieu est identique à la loi morale : l’homme n’est pas bon par nature.",
    n: ["volonté", "morale", "raison", "loi"] },
  { t: "« Le bois courbe dont l’homme est fait »", s: "2026-10-12", k: "cours", o: "Idée d’une histoire universelle",
    x: "On ne peut pas redresser l’humanité sans la casser. Idée de l’homo curvus, penché vers la terre (Augustin, Luther). L’homme a besoin d’un maître, mais ne peut pas en trouver un qui ne soit pas lui-même un homme.",
    n: ["mal", "nature humaine", "politique", "éducation"] },
  { t: "Morale anti-conséquentialiste, contre les morales du sentiment", s: "2026-10-05", k: "cours", o: "Observations sur le sentiment du beau et du sublime",
    x: "Agir par devoir, sans tenir compte des conséquences. Rembourser son créancier passe avant donner au mendiant : on combat alors le penchant à l’avarice. Au XVIIIe siècle dominent les morales de la sympathie et de la pitié (Diderot, drame bourgeois) ; pour Kant, la sensibilité est trop changeante.",
    n: ["devoir", "morale", "sensibilité", "pitié"] },
  { t: "1re formule : l’universalité", s: "2026-10-05", k: "cours", o: "Fondements de la métaphysique des mœurs, II",
    c: "Agis uniquement d’après la maxime qui fait que tu puisses vouloir en même temps qu’elle devienne une loi universelle.",
    x: "Seul l’impératif catégorique (« tu dois ») compte pour la morale, pas les impératifs hypothétiques d’habileté et de prudence. L’universalité évite l’introspection (personne ne peut objectiver son intention). Cas de conscience : la cargaison de blé (Cicéron, Des devoirs) ; Antigone et les lois non écrites.",
    n: ["morale", "universel", "impératif", "devoir"] },
  { t: "2e formule : l’humanité comme fin en soi", s: "2026-10-05", k: "cours", o: "Fondements de la métaphysique des mœurs, II",
    c: "Agis de telle sorte que tu traites l’humanité aussi bien dans ta personne que dans la personne de tout autre toujours en même temps comme une fin, et jamais simplement comme un moyen.",
    x: "Principe de dignité : l’homme a une valeur absolue. Mais qu’est-ce que traiter l’humanité ? Elle n’est pas mon corps. Le salarié est un moyen pour l’employeur, mais par un contrat libre. Le personnalisme (Mounier) prolonge ce respect de la personne.",
    n: ["dignité", "personne", "fin", "moyen", "humanité", "travail"] },
  { t: "Paradoxe : aucune définition de l’humanité chez Kant", s: "2026-10-12", k: "cours",
    x: "L’humanité ne se définit que par la fin en soi et la dignité. Il existe des êtres raisonnables non humains (les anges) : l’homme est un être raisonnable incarné, ce qui sort de l’anthropocentrisme. L’humanité ne se manifeste pas par le corps (contrairement à Hegel).",
    n: ["humanité", "définition", "anthropocentrisme", "corps"] },
  { t: "Le suicide, le mariage, le mensonge : une morale inhumaine ?", s: "2026-10-12", k: "cours",
    x: "Le suicide est interdit, non comme interdit divin, mais parce qu’il fait du corps un moyen. Le mariage est pensé comme usage du corps de l’autre (ce qui indigne Hegel). Il ne faut jamais mentir, même pour éviter un crime (controverse avec Constant). La morale kantienne ignore circonstances et exceptions. Critiques : Ogien (la dignité n’est pas opératoire), la greffe (autrui me sert de moyen pour vivre, J.-L. Nancy, L’Intrus).",
    n: ["suicide", "mensonge", "corps", "dignité", "morale"] },
  { t: "3e formule : l’autonomie, chacun co-législateur", s: "2026-10-12", k: "cours", o: "Fondements de la métaphysique des mœurs, II",
    c: "L’idée de la volonté de tout être raisonnable conçue comme volonté instituant une législation universelle.",
    x: "Le singulier communique avec l’universel. Écho de Rousseau : « l’obéissance à la loi qu’on s’est prescrite est liberté ».",
    n: ["autonomie", "liberté", "loi", "universel"] },
  { t: "Le tribunal de la conscience et le sentiment de respect", s: "2026-10-12", k: "cours",
    x: "L’homme nouménal juge l’homme phénoménal : dédoublement qui correspond au double caractère. Le respect médiatise sensibilité (crainte devant la majesté de la loi) et raison (analogie avec l’amour, car la loi vient de nous). C’est la loi qu’on respecte, pas la personne singulière. Dieu juge est une idée forgée par la raison pratique ; la prière est superstition.",
    n: ["conscience", "respect", "Dieu", "dualisme"] },
  { t: "Les devoirs envers soi et envers autrui", s: "2026-10-12", k: "cours", o: "Doctrine de la vertu",
    x: "Envers soi comme être animal : vices qui font du corps un moyen (suicide, excès, souillure). Envers soi comme être moral : mensonge, avarice (vivre indécemment par peur de consommer), fausse humilité. Envers autrui : bienveillance active sans affection (vices : envie, ingratitude, joie maligne) et respect de la dignité. Pas de devoirs directs envers les animaux ni envers Dieu : ce sont des devoirs envers soi.",
    n: ["devoir", "animal", "corps", "autrui", "respect", "Dieu"] },
  { t: "L’éducation : transformer l’animalité en humanité", s: "2026-10-12", k: "cours", o: "Réflexions sur l’éducation",
    x: "Éducation = soins + discipline (limiter les penchants brutaux) + instruction. Il faut éduquer selon « l’idée de l’humanité », en vue du futur et pas de la situation présente. Boucle du progrès : l’art d’éduquer perfectionne l’humanité, qui perfectionne l’art d’éduquer. Après la discipline vient l’autonomie : supprimer les châtiments et les récompenses pour que l’enfant fasse le bien pour le bien.",
    n: ["éducation", "animal", "progrès", "perfectibilité", "enfance", "autonomie"] },
  { t: "Le mal radical : un penchant, pas une nature", s: "2026-10-12", k: "cours", o: "La Religion dans les limites de la simple raison",
    x: "La disposition au bien est originelle, le penchant au mal acquis. Trois degrés : fragilité, impureté (motifs mêlés), méchanceté (mal choisi). L’homme est mauvais par nature en tant qu’il a contracté le mal ; on ne peut l’extirper, mais on doit vouloir le dominer. Cela n’empêche pas la perfectibilité.",
    n: ["mal", "nature humaine", "perfectibilité", "liberté"] },
  { t: "L’insociable sociabilité", s: "2026-10-12", k: "cours", o: "Idée d’une histoire universelle, 4e proposition",
    x: "Application des forces newtoniennes d’attraction et de répulsion : je ne peux vivre seul, mais les autres me heurtent. Le conflit développe les talents ; sans l’aiguillon du besoin, les hommes seraient des « bergers d’Arcadie » oisifs. Rapprochement avec la main invisible de Smith. Contre-image : les hérissons de Schopenhauer.",
    n: ["société", "conflit", "culture", "progrès", "passions"] },
  { t: "L’historicité naît de l’inadéquation entre l’individu et le genre", s: "2026-11-02", k: "cours", o: "Idée d’une histoire universelle",
    x: "Aucun individu ne peut développer seul toutes les dispositions de la raison : elles ne se développent que dans l’espèce, au fil des générations. Kant pense dynamiquement le rapport genre / individu : la Bestimmung (destination) de l’individu.",
    n: ["histoire", "individu", "espèce", "raison", "destination"] },
  { t: "Vers la paix perpétuelle : une confédération d’États", s: "2026-11-02", k: "cours", o: "Vers la paix perpétuelle",
    x: "Ce qui vaut de la société civile vaut des États. Solution : une fédération, pas un État mondial (oppression générale). La paix est un devoir moral (contre Machiavel), mais Kant n’est pas un pacifiste immédiat : la guerre met les peuples en rapport. Il compte sur le dépérissement de la guerre, car les peuples refuseront d’en payer le coût. Moyens : constitution républicaine (liberté, dépendance à une législation unique, égalité), publicité, non-ingérence, fin des armées permanentes et des dettes de guerre.",
    n: ["paix", "guerre", "politique", "cosmopolitisme", "droit", "État"] },
  { t: "Le « peuple de démons »", s: "2026-11-02", k: "cours", o: "Vers la paix perpétuelle",
    x: "Cas-limite : même des êtres égoïstes, pourvu qu’ils soient intelligents, se soumettraient à des lois dont la sanction est immédiate. On n’a pas besoin de supposer que les hommes veulent le bien pour fonder un État de droit. Rapprochement : Nicole, De la charité et de l’amour-propre.",
    n: ["droit", "État", "égoïsme", "politique"] },
  { t: "Moraliste politique contre politique moral", s: "2026-11-02", k: "cours", o: "Vers la paix perpétuelle, appendice",
    x: "Le moraliste politique se fabrique une morale à sa convenance, à court terme : fac et excusa, si fecisti nega, divide et impera. Le politique moral fait passer le droit avant l’intérêt : l’humanité est aussi dialogue.",
    n: ["politique", "morale", "machiavélisme"] },
  { t: "L’humanité progresse-t-elle ? Le signe historique", s: "2026-11-02", k: "cours", o: "Le Conflit des facultés",
    x: "Trois hypothèses rejetées : le « terrorisme moral » (régression continue), l’eudémonisme ou chiliasme (progrès constant, impossible car le bien vient de causes finies), l’abdéritisme (oscillation, rocher de Sisyphe). Un événement prouve la tendance morale de l’humanité : l’enthousiasme désintéressé des spectateurs de la Révolution française, « une sympathie d’aspiration qui frise l’enthousiasme ». Le progrès porte sur la légalité, pas sur la moralité.",
    n: ["histoire", "progrès", "révolution", "enthousiasme"] },
  { t: "L’homme, membre du règne des fins", s: "2026-11-02", k: "cours", o: "Fondements de la métaphysique des mœurs",
    x: "Sécularisation du « règne de la grâce » de Leibniz. L’humanité est pensée comme communauté morale universelle, plus large que toute communauté politique. Elle se réalise dans les interactions avec autrui : le règne des fins est un horizon. Contre les critiques de l’universalisme abstrait (culturalisme, communautariens, pensée décoloniale) : nier la possibilité de se mettre à la place de l’autre enferme chacun dans son identité.",
    n: ["règne des fins", "universel", "communauté", "autrui", "identité"] },
  { t: "Les maximes du sens commun", s: "2026-11-02", k: "cours", o: "Critique de la faculté de juger, § 40",
    x: "Penser par soi-même (sans préjugés), penser en se mettant à la place de l’autre, penser de manière conséquente. Se mettre à la place de l’autre par la réflexion et non par le sentiment, en imaginant les objections qu’on peut se faire (pas seulement « penser contre soi », Sartre). Se mettre à la place de tout autre, c’est aussi comprendre l’autre. Le jugement de goût invite à penser l’humanité comme un horizon, mais il autorise la divergence : nous ne sommes pas obligés de penser comme les autres. Le sens commun est une Idée, un horizon qui permet de ne pas désespérer de l’humanité. L’être humain se caractérise ainsi par la communicabilité (la capacité d’échanger avec autrui), et non par la simple communication.",
    n: ["jugement", "autrui", "sens commun", "intersubjectivité"] },
  { t: "L’homme, fin ultime de la nature", s: "2026-11-02", k: "cours", o: "Critique de la faculté de juger",
    x: "La troisième Critique jette un pont entre nature et liberté. L’homme est fin en soi ; la nature est pensée selon la finalité (organismes, finalité sans fin du beau). L’homme comme fin ultime (Endzweck) de la nature articule les deux. Il faut distinguer la fin dernière (intégrer l’homme aux autres êtres de la nature : conception relative de l’homme) et la fin ultime (viser la totalité) ; ce ne sont pas des fins voulues par l’homme, et la nature est ici une sécularisation de la providence. L’homme travaille pour le bonheur mais n’est pas le favori de la nature (verdict pessimiste de Rousseau sur le progrès). Il est « seigneur de la nature » non pour y établir son hégémonie, mais parce que la fin de la nature est subordonnée à sa fin ultime. Ambiguïté : ce n’est pas l’homme particulier qui est fin ultime, mais ce qui le rend digne, sa moralité. Cette relation exclut toute relation morale avec la nature (contrairement à Hans Jonas, Le Principe responsabilité). La nature de l’homme n’est pas fixée : la seule fin naturelle est qu’il n’y en a pas, c’est l’homme qui réalise les fins. Kant rejette la critique rousseauiste des arts et des sciences, mais il faut tenir compte de Rousseau : se développer ne rend pas l’humanité meilleure.",
    n: ["nature", "liberté", "fin", "finalité", "dignité", "morale"] },
  { t: "« Le beau est le symbole du bien »", s: "2026-11-02", k: "cours", o: "Critique de la faculté de juger",
    x: "Le beau est l’harmonie libre de l’imagination et de l’entendement ; il plaît sans intérêt, prétend à l’universel et suppose un sens commun. Finalité sans fin (critique de l’art engagé). Le sublime (mathématique ou dynamique) est un désaccord : la raison fait violence à l’imagination. Le jugement de goût est dialogique : il se prête à la discussion. Celui qui éprouve le beau a de bonnes dispositions morales. Le lien entre le beau et le bien est le désintérêt : le jugement de goût est désintéressé, et la morale consiste à ne pas favoriser son intérêt particulier. Le jugement désintéressé dans l’art est un indice qu’on peut être un bon sujet moral (reste à savoir si une personne de goût ne peut pas être immorale).",
    n: ["beau", "goût", "jugement", "sublime", "art", "morale"] },
  { t: "Le sublime : le rien physique de l’homme révèle sa destination morale", s: "2026-11-09", k: "cours", o: "Critique de la faculté de juger, Analytique du sublime",
    x: "Dans le beau, il y a harmonie et sentiment d’épanouissement vital ; le sublime est au contraire une violence faite à l’imagination, un désaccord entre la raison et l’imagination. Sublime mathématique : l’absolument grand, qui sature l’imagination (plaisir qui déplaît, la raison n’arrive pas à intégrer ce qu’elle voit). Sublime dynamique : la puissance déchaînée de la nature, éprouvée à condition d’être à l’abri, de l’observer de loin. Par un retour réflexif, l’homme découvre qu’il est le plus grand : ce n’est pas l’homme de chair et d’os qui est sublime, mais quelque chose en lui. Le sublime ne concerne que les idées de la raison, et ce rien physique de l’homme est l’occasion de découvrir sa grandeur, sa destination morale. Le sublime vient du Pseudo-Longin (Du sublime, catégorie du discours ; cf. les maximes de Corneille) et devient une catégorie esthétique au XVIIIe siècle (Burke : ce qui devrait faire peur nous émerveille).",
    n: ["sublime", "raison", "imagination", "nature", "dignité", "morale"] },
  { t: "« Le ciel étoilé au-dessus de moi » et la loi morale en moi", s: "2026-11-09", k: "cours", o: "Critique de la raison pratique, Conclusion",
    c: "Le ciel étoilé au-dessus de moi [et la loi morale en moi].",
    x: "Le ciel n’est pas une absorption cosmique : il renvoie à la capacité de l’homme à comprendre l’immensément grand, et la conscience de la loi morale en moi me donne un sentiment légitime d’exister. Kant absolutise la moralité : on reconnaît à l’homme le pouvoir d’agir et de réaliser des actions morales dans le monde. Question : la moralité n’est-elle pas un lit de Procuste de l’humanité ? À l’inverse, Pascal use dans les Pensées de procédés rhétoriques pour que l’homme prenne conscience de son insignifiance (« que le cœur de l’homme est creux et plein d’ordure »).",
    n: ["morale", "loi", "dignité", "finitude"] },
  { t: "La question des races : une seule souche, aucune race supérieure", s: "2026-11-09", k: "cours", o: "Écrits sur les races (appendice du cours)",
    x: "Au XVIIIe siècle s’opposent monogénisme et polygénisme ; parler de racisme, c’est en fait viser le racialisme, qui déduit des caractères moraux des caractères physiques (Lévi-Strauss préfère parler de xénophobie). Kant s’accorde avec Buffon pour définir la race par l’interfécondité et retient l’hypothèse monogéniste : une seule espèce, une souche commune, qui permet de ne pas se focaliser sur les différences. La couleur de peau permet d’identifier une pluralité de races, produites par le climat, mais ce ne sont pas des dégénérescences : ce sont des substructures de l’universel. Contre Buffon et Blumenbach, il est impossible de remonter à la couleur originelle de la peau : aucune race n’est supérieure. Kant ne fétichise pas l’origine : l’essentiel est ce que l’humanité fait d’elle-même. Le concept d’humanité n’est pas un cache-misère du colonialisme.",
    n: ["race", "universel", "espèce", "origine", "racisme"] }
]},

/* ============================ ARISTOTE ============================ */
{ id: "aristote", nom: "Aristote", dates: "384 – 322 av. J.-C.", courant: "Philosophie antique",
  intro: "L’universel existe, mais seulement dans les individus : l’humanité n’est ni une fiction ni un être séparé.",
  theses: [
  { t: "L’universel existe, mais pas séparément des individus", s: "2026-09-01", k: "cours", o: "Métaphysique ; Catégories",
    x: "Je peux séparer l’universel des individus par la pensée, pas en réalité. Les individus sont substances premières ; l’universel (la forme) est substance seconde. Pour connaître l’universel je pars des individus (dimension gnoséologique), mais c’est l’universel présent en eux qui explique leur nature (dimension ontologique). L’humanité n’est pas une fiction, mais elle n’existe pas comme être séparé.",
    n: ["universel", "individu", "substance", "espèce", "humanité"] },
  { t: "« L’homme engendre l’homme »", s: "2026-09-01", k: "cours",
    x: "La procréation assure la perpétuité de l’humanité : l’homme comme espèce est éternel, mais l’homme en soi n’existe pas séparément des individus. « L’espèce est plus substance que le genre. »",
    n: ["espèce", "reproduction", "éternité"] },
  { t: "L’homme est un animal qui a le logos, un animal politique", s: "2026-09-07", k: "cours", o: "Politiques, I, 2",
    x: "Zôon logon echon : le logos différencie l’homme. « Animal » désigne ici l’être animé, pas la bête sauvage. Aristote donne aussi la définition zoologique, moins citée, d’« animal bipède ».",
    n: ["animal", "langage", "politique", "définition", "raison"] },
  { t: "Le propre et l’essence", s: "2026-09-14", k: "cours", o: "Topiques",
    x: "L’essence (définition) exprime la quiddité. Le propre appartient à la chose sans dire son essence (« seul animal qui rit », « capable d’apprendre la grammaire »). Le genre se dit de sujets qui diffèrent par l’espèce. L’accident peut appartenir ou non à une chose.",
    n: ["essence", "propre de l’homme", "définition", "genre", "rire"] },
  { t: "« L’individu est ineffable » : il n’y a de science que du général", s: "2026-09-14", k: "cours", o: "Seconds Analytiques ; Poétique",
    x: "On peut faire un récit sur Socrate, pas une démonstration. La poésie est plus philosophique que l’histoire : elle dit ce qui pourrait être, l’histoire ce qui a été. Je connais ce qui fait de Socrate un homme, pas sa « socratité ».",
    n: ["individu", "science", "universel", "histoire", "poésie"] },
  { t: "La subordination de la femme", s: "2026-09-21", k: "cours", o: "De la génération des animaux",
    x: "Dans sa théorie de la procréation, la femme apporte la matière passive, l’homme la forme active et l’âme. Elle serait du côté du froid (incapable de « cuire » l’aliment). Quand Aristote parle de l’homme raisonnable, il ne parle pas de la femme. Marie de Gournay subvertira cette théorie.",
    n: ["femme", "procréation", "inégalité", "corps"] },
  { t: "La règle de Lesbos", s: "2026-09-21", k: "cours", o: "Éthique à Nicomaque, V",
    x: "Règle souple des architectes qui épouse les courbes. Montaigne en fait l’image de la raison « molle », soumise à nos préjugés.",
    n: ["raison", "équité", "jugement"] },
  { t: "La colère, sentiment de l’injustice", s: "2026-09-21", k: "cours", o: "Rhétorique",
    x: "Pour les aristotéliciens, la colère est le sentiment de l’injustice et le bon orateur sait susciter les passions ; pour les stoïciens, toute passion est une maladie de l’âme.",
    n: ["passions", "colère", "justice"] },
  { t: "La main, outil universel : la bipédie et la station droite", s: "2026-12-07", k: "cours", o: "Les Parties des animaux ; Métaphysique",
    x: "Bipédie et station droite inscrivent l’homme dans l’univers : il est « l’animal le plus conforme à la nature », peut observer le cours réglé des astres et est fait pour connaître (cf. l’étymologie fantaisiste d’anthrôpos dans le Cratyle : celui qui regarde vers le ciel). Contre Anaxagore (l’homme est intelligent parce qu’il a une main), Aristote soutient qu’il a une main parce qu’il est intelligent : la main est l’outil universel, polyvalente et non spécialisée (pour Descartes, c’est la raison qui est l’instrument universel). Ces définitions feront obstacle quand on voudra réintégrer l’homme dans la chaîne du vivant (découverte des orangs-outans).",
    n: ["corps", "propre de l’homme", "animal", "technique", "raison"] },
  { t: "L’esclave, instrument animé : la forme commune n’implique pas l’égalité", s: "2026-12-07", k: "cours", o: "Politiques, I",
    x: "L’âme est forme du corps et n’en est pas séparable. Mais la forme commune (la substance seconde, le logos en partage) n’implique pas l’égalité politique : l’esclave représente la partie irrationnelle de l’homme, il ne sait pas se gouverner et il est normal qu’un maître le gouverne ; il est un instrument, une extension de la main du maître. L’Antiquité dénigre le travail manuel, qui dégraderait l’intelligence (Descartes voudra au contraire délivrer l’humanité du fardeau du travail). Seuls les sophistes reconnaissaient l’égalité entre hommes libres et esclaves.",
    n: ["esclavage", "inégalité", "âme", "travail", "politique"] }
]},

/* ============================= PLATON ============================= */
{ id: "platon", nom: "Platon", dates: "428 – 348 av. J.-C.", courant: "Philosophie antique",
  intro: "L’homme en soi existe comme Idée intelligible ; l’humanité vulgaire participe de l’éternité par la reproduction, le sage par la contemplation.",
  theses: [
  { t: "L’homme en soi existe même sans l’homme empirique", s: "2026-09-01", k: "cours", o: "République, X (le lit)",
    x: "La définition intelligible du lit est le vrai lit ; de même l’Idée d’homme existe indépendamment des hommes sensibles, qui en participent.",
    n: ["universel", "Idée", "essence", "humanité"] },
  { t: "L’argument du troisième homme", s: "2026-09-07", k: "cours", o: "Parménide",
    x: "Si l’Idée d’homme et les hommes sensibles forment une pluralité, il faut une troisième Idée pour les unifier, puis une quatrième, à l’infini. L’argument feint d’accepter le dualisme platonicien pour mieux le détruire. Réponse platonicienne : l’intelligible et le sensible sont hétérogènes, on ne peut pas les englober dans une Idée supérieure.",
    n: ["universel", "Idée", "participation", "métaphysique"] },
  { t: "Le mythe d’Aristophane : l’amour comme recherche de la moitié perdue", s: "2026-09-07", k: "cours", o: "Banquet",
    x: "Les hommes étaient doubles (HF, HH, FF) ; Zeus les a coupés en deux pour les punir et ils cherchent à se rejoindre. L’humanité s’accomplirait par un retour à l’origine.",
    n: ["amour", "mythe", "origine", "désir"] },
  { t: "Participer de l’éternité : reproduction ou contemplation", s: "2026-09-07", k: "cours", o: "Banquet ; Timée",
    c: "Le temps est l’image mobile de l’éternité. (Timée)",
    x: "L’humanité vulgaire participe indirectement de l’éternité par la reproduction (Aphrodite terrestre) ; le sage y participe en contemplant le beau en soi, au terme de la dialectique ascendante : beaux corps, belles âmes, belles sciences, Idée du beau.",
    n: ["éternité", "beau", "amour", "sagesse", "reproduction"] },
  { t: "Le corps, tombeau de l’âme (sôma / sêma)", s: "2026-12-07", k: "cours", o: "Phédon ; Gorgias (héritage orphique)",
    x: "Définition restrictive : « l’homme, c’est l’âme ». Platon reprend à l’orphisme (mouvement religieux pour qui la vie charnelle est impure et qui veut supprimer tout ce qui rapproche de la mort animale) le jeu de mots entre sôma (le corps) et sêma (le tombeau). Le corps est un obstacle à la saisie des vérités intelligibles. Problème : cette dualité risque de séparer l’homme de lui-même. Mais le mépris du corps n’est pas l’ascétisme chrétien : c’est la gymnastique, ne pas être gouverné par le corps.",
    n: ["âme", "corps", "dualisme", "animal"] },
  { t: "Le mythe de la chute de l’âme", s: "2026-12-07", k: "cours", o: "Phèdre",
    x: "L’âme, attelage qui vivait avec les dieux, a perdu ses ailes et chuté dans un corps. Éros, l’amour, lui redonne des ailes : il lui donne la volonté de s’unir à la beauté, de la beauté des corps à la beauté intelligible. Les quadrupèdes, incapables de voir le ciel, ont une vie misérable. Le mythe a une fonction pédagogique.",
    n: ["âme", "amour", "beau", "mythe", "animal"] },
  { t: "L’âme tripartite, analogue de la cité juste", s: "2026-12-07", k: "cours", o: "République",
    x: "Platon étudie l’humanité par l’analogie de l’âme juste et de la cité juste, unité d’éléments qui s’opposent. La cité se divise en trois classes (artisans, gardiens, chefs), l’âme de l’homme juste en trois parties (désirante, énergique, intellective). Une âme incomplète est symbolisée comme une bête discordante.",
    n: ["âme", "justice", "politique", "animal"] }
]},

/* =========================== LÉVI-STRAUSS =========================== */
{ id: "levi-strauss", nom: "Lévi-Strauss", dates: "1908 – 2009", courant: "Anthropologie structurale", majeur: true,
  intro: "Auteur incontournable du thème (les leçons de l’anthropologie structurale) : l’humanité n’a pas d’essence, elle se déploie dans la pluralité des systèmes de signes et dans l’écart entre les cultures.",
  theses: [
  { t: "Préserver la diversité des cultures", s: "2026-09-21", k: "cours", o: "Race et culture",
    a: "Il vaut mieux citer Race et histoire, moins ambigu, et surtout ne pas parler de la situation politique actuelle.",
    x: "On ne peut pas supprimer les barrières culturelles : on formerait une homogénéité dangereuse. La destruction de l’identité des cultures est un danger. Race et culture bascule vers un jugement de valeur : on ne peut expliquer la culture par la race ; la seule chose naturelle est la faculté de l’homme de se différencier de la nature. Nouveau problème : l’intolérance entre cultures, qui suppose une distance suffisante entre elles. D’où une méfiance redoublée envers la civilisation mondiale, destructrice des « vieux particularismes auxquels revient l’honneur d’avoir créé les valeurs esthétiques et spirituelles qui donnent son prix à la vie ». On ne peut pas jeter ce que les autres nous ont légué.",
    n: ["culture", "diversité", "relativisme", "identité", "tolérance"] },
  { t: "« Dissoudre l’homme »", s: "2026-10-05", k: "cours", o: "La Pensée sauvage",
    x: "L’homme ne doit plus se voir comme supérieur, unité, « maître de soi comme de l’univers ». Kant y répond d’avance : la raison pratique limite la dissolution de l’humanité. « Dissoudre l’homme » ne veut pas dire le détruire, mais l’intégrer dans un tout plus vaste : les structures cognitives du cerveau seraient dans la continuité des structures de la matière, ce qui donne une vision plus compréhensive de l’humanité, attentive aux sciences de la nature. C’est rejeter une indépendance illusoire, non nier l’homme (contresens fréquent ; cf. Foucault, la « mort de l’homme »). Lévi-Strauss veut « étendre l’humanisme à la mesure de l’humanité » et intègre une vision écologique : à rapprocher du « devoir d’humanité » de Montaigne.",
    n: ["science", "humanité", "anthropocentrisme", "sciences humaines", "humanisme", "écologie"] },
  { t: "L’échange fonde la société", s: "2026-09-14", k: "cours", o: "Les Structures élémentaires de la parenté",
    x: "Échange des mots, des biens, des femmes. La prohibition de l’inceste a un volet négatif (interdit) et positif (obligation d’échange). Les cyclopes, sans sacrifice, s’excluent de l’échange. La prohibition de l’inceste noue la nature et la culture : ce n’est pas un interdit parmi d’autres mais la négation de l’endogamie (une espèce qui se reproduit uniquement par endogamie s’affaiblit), et elle ne s’oppose pas forcément à la nature. Face négative : tu ne t’uniras pas avec les membres de ta famille ; face positive : tu t’uniras avec ceux d’une autre famille. Les règles d’alliance, qui ne sont pas créées par l’individu, peuvent être décalées sur plusieurs générations ; l’interdit a été violé dans plusieurs sociétés sans cesser d’exister.",
    n: ["échange", "société", "inceste", "culture"] },
  { t: "La nostalgie des commencements", s: "2026-09-14", k: "cours", o: "Tristes tropiques ; « Leçon d’écriture »",
    x: "Lévi-Strauss parle de « la grandeur des commencements », comme s’il regrettait une humanité primitive dont le mode de vie plus simple aurait beaucoup à nous apprendre. Pour lui le symbolique est déjà préfiguré dans la nature. Dans sa Leçon au Collège de France, il parle de « la grandeur indéfinissable des commencements » et de sa nostalgie de la « vie cristalline » des sociétés. Tension : une approche scientifique qui arase toutes les différences, et quelque chose dans l’origine qui l’attire. Tristes tropiques montre pourtant que la société bororo, complexe et hiérarchisée, est une mystification (sa fraternité est une façade impitoyable) ; chez les Nambikwara (harmonie de l’« éros innocent », cf. Diderot, Supplément au voyage de Bougainville), une déviation est peut-être présente dès les commencements. Lévi-Strauss semble réécrire le second Discours de Rousseau.",
    n: ["origine", "nature", "culture", "primitif"] },
  { t: "Une machine à fabriquer des représentations transcendantes", s: "2026-11-02", k: "cours",
    x: "Paradoxe : Lévi-Strauss adopte une approche culturelle de l’humanité tout en considérant qu’il existe chez l’homme une machine universelle à produire des représentations.",
    n: ["culture", "universel", "culturalisme"] },
  { t: "Le projet d’une science de l’homme : la structure comme modèle", s: "2026-11-30", k: "cours", o: "Anthropologie structurale",
    x: "Les sciences de la nature recourent au langage mathématique ; dans les sciences sociales, le chercheur se situe dans une société déjà constituée et les sociétés sont des expériences toutes faites, qu’il faut simplifier par un modèle. Il y a un dualisme de l’observateur et de son objet : en situation d’interaction, la conscience peut nous faire prendre position. Durkheim considère les faits sociaux comme des choses, mais se réfère aux représentations collectives, donc à la psychologie : c’est ce qui le distingue de Lévi-Strauss, pour qui la structure est un modèle, une position formaliste de l’objet de connaissance.",
    n: ["sciences humaines", "science", "méthode", "société"] },
  { t: "L’humanité se déploie dans les systèmes de signes", s: "2026-11-30", k: "cours", o: "Anthropologie structurale ; Saussure, Cours de linguistique générale",
    x: "L’anthropologie, d’abord physique et née du colonialisme, est redéfinie par l’ethnologie, qui étudie des objets lointains mais concrets ; le fait social est un fait total (Mauss). Avec Saussure, il n’y a pas de société sans système de signes : la vie sociale consiste à communiquer par des signes (échanges de paroles, de biens, de femmes) et l’humanité se déploie dans tous ces systèmes. On étudie en synchronie (la langue à un moment donné) plutôt qu’en diachronie : il y a une structure commune à toutes les variantes d’un mythe. Le propre de l’humanité n’est pas une essence, mais la capacité de l’esprit humain à mettre en forme l’expérience. L’empathie est insuffisante pour comprendre autrui.",
    n: ["langage", "culture", "symbole", "propre de l’homme", "échange"] },
  { t: "La pensée sauvage, science du concret : le bricoleur et l’ingénieur", s: "2026-11-30", k: "cours", o: "La Pensée sauvage",
    c: "L’univers est objet de pensée, au moins autant que moyen de satisfaire des besoins.",
    x: "Contre Lévy-Bruhl (une mentalité « prélogique »), il y a de la pensée dans les sociétés traditionnelles : la pensée sauvage est une science du concret. Rupture avec l’évolutionnisme positiviste, pour lequel la science ne commence qu’une fois l’étape du mythe franchie. Le bricoleur, au savoir modeste, crée des instruments avec ce qu’il a, comme le mythe bricole un récit à partir d’éléments de la nature ; l’ingénieur réalise des choses qui n’existent pas. Le mythe transforme par la pensée symbolique l’infrastructure dont il faut tenir compte. La reconnaissance de règles de généalogie complexes ruine le présupposé que les peuples « primitifs » ne pensaient pas.",
    n: ["mythe", "primitif", "science", "culture"] },
  { t: "Le totémisme, système de différences", s: "2026-11-30", k: "cours", o: "Le Totémisme aujourd’hui",
    x: "Chez les Ojibwa, cinq clans correspondent à cinq espèces (poisson, grue, plongeon, ours, orignal). L’erreur est de chercher une relation entre un clan et une espèce : ce sont les écarts entre les animaux qui s’appliquent aux écarts entre les clans. Le totémisme est un système de différences, à comprendre par la linguistique structurale ; c’est un fait intellectuel (logique du sensible) et sociologique (image de la société au prisme de la nature, cf. les castes). « Penser, c’est classer » (Perec). Lévi-Strauss juge « démente » l’hypothèse de Freud (Totem et tabou), qui fait naître l’humanité du parricide originel.",
    n: ["animal", "mythe", "différence", "religion", "société"] },
  { t: "La « Leçon d’écriture » : l’écriture, instrument d’asservissement", s: "2026-11-30", k: "cours", o: "Tristes tropiques, chap. XXVIII, « Leçon d’écriture »",
    x: "Le chef nambikwara, qui ne supporte pas d’être privé de la technique qu’il voit l’ethnologue utiliser, fait semblant d’écrire pour ne pas affaiblir son pouvoir. L’écriture est à l’origine d’un processus d’asservissement de l’humanité à une norme étatique (violence symbolique). Son introduction crée remous et perfidie : son prestige est à la fois repoussé et admiré, et le mal, venu du dehors, est admiré par les Nambikwara, qui ne sont donc pas insensibles au pouvoir. Cf. Platon, Phèdre : l’écriture est un pharmakon, remède et poison.",
    n: ["langage", "pouvoir", "technique", "primitif"] },
  { t: "Race et histoire : la critique de l’humanisme abstrait et du faux évolutionnisme", s: "2026-11-30", k: "cours", o: "Race et histoire (1952)",
    a: "Ne pas entrer dans les considérations sur le racisme dans une copie. Préférer citer Race et histoire plutôt que Race et culture.",
    x: "Chaque groupe tend à s’identifier à l’humanité (le barbare est celui qui ne parle pas grec, dont le langage ressemble au chant inarticulé des oiseaux). Proclamer l’égalité naturelle des hommes ne la réalise pas : l’humanité est une parce qu’elle est plurielle, et la pluralité n’est pas un moment destiné à converger. Critique du faux évolutionnisme : on ne peut appliquer à l’espèce humaine ce qu’on applique aux espèces animales ; il n’y a pas de série linéaire du progrès, les techniques et les sociétés coexistent. Il faut remplacer le paradigme du temps par celui de l’espace, qui permet de penser plusieurs possibles. Analogie avec la relativité : les sociétés qui vont à notre vitesse nous paraissent en mouvement, les autres immobiles, mais il n’y a pas de société statique. Le progrès procède par sauts, en escalier, comme le cavalier aux échecs : tension entre le hasard (mutations) et l’intention.",
    n: ["progrès", "histoire", "pluralité", "ethnocentrisme", "relativisme", "universel"] },
  { t: "Des critères de jugement sans référence aux valeurs", s: "2026-12-07", k: "cours", o: "Race et histoire",
    x: "Pour juger une société, Lévi-Strauss propose plusieurs critères : l’aptitude à triompher de milieux hostiles (les Eskimos), à réduire les conséquences psychologiques d’un déséquilibre démographique, à théoriser les formes de la solidarité humaine (l’islam). Il ne fait jamais référence aux valeurs : silence signifiant, qui découle du relativisme ethnologique (toutes les sociétés se valent, ce qui interdirait de contester une société qui nie les droits de l’homme). Or l’Occident est la seule civilisation à avoir produit les éléments de sa propre critique, les droits de l’homme (Condorcet contre l’esclavage ; F. Jullien).",
    n: ["relativisme", "morale", "droits de l’homme", "culture"] },
  { t: "La contradiction interne de l’histoire de l’humanité : identité et diversité", s: "2026-12-07", k: "cours", o: "Race et histoire",
    c: "Une humanité confondue dans un genre de vie unique est inconcevable, parce que ce serait une humanité ossifiée.",
    x: "Cercle vicieux différent de celui de Kant : la collaboration entre les cultures ne suffit pas, car en se rapprochant et en s’identifiant elles produisent une homogénéité qui fait disparaître la diversité qui les rendait fécondes. Il ne faut pas dire que nous sommes « riches de nos différences » : au-delà d’une certaine diversité, il y a un risque de guerre. Lévi-Strauss ne parle pas du multiculturalisme. Cf. Marcuse, L’Homme unidimensionnel (uniformisation par la consommation).",
    n: ["diversité", "identité", "culture", "histoire", "pluralité"] },
  { t: "« Les mythes se pensent dans les hommes, et à leur insu »", s: "2026-12-07", k: "cours", o: "Le Cru et le cuit ; Le Regard éloigné",
    c: "Les mythes se pensent dans les hommes, et à leur insu.",
    x: "L’homme structural est un système différentiel du cerveau pour se représenter le monde. Le mythe n’est pas étudié comme rapport de l’homme à la transcendance, mais en totale extériorité, comme un observateur qui reconstitue le système d’une voyante tirant les cartes : les mythes n’ont pas de sens ultime, le secret de l’humanité ne s’y cache pas. La parenté est comme un échiquier. Il n’y a pas de constitution substantielle de l’humanité, seulement des écarts différentiels entre les cultures. Comme Durkheim traite les faits sociaux comme des choses, Lévi-Strauss pose que l’esprit est une chose, pour renaturaliser l’homme et le réintroduire dans le cosmos (cf. Rousseau, 7e promenade : la réconciliation de l’homme et de la nature).",
    n: ["mythe", "sujet", "nature", "structure"] },
  { t: "Les critiques adressées à Lévi-Strauss, et ses réponses", s: "2026-12-07", k: "cours",
    x: "Critique marxiste (Claude Lefort) : mathématisation et chosification des rapports sociaux (l’échange des femmes). Critique phénoménologique (Merleau-Ponty, Signes) : on part toujours de sa société pour faire des variations, alors que Lévi-Strauss suppose qu’on peut échapper à la vision occidentale. Critique herméneutique (Ricœur, Le Conflit des interprétations) : un « kantisme » où le sujet anonyme est remplacé par un système, mélange de formalisme et de matérialisme. Popper : si la structure est partout, elle n’est nulle part. Roger Caillois (Illusions à rebours) : peut-on mettre toutes les sociétés au même niveau ? Réponses : Le Cru et le cuit (étude « anaclastique », on ne peut remonter à l’origine du système), Entretiens (les mythes peuvent ressembler en partie à une idéologie), et la reconnaissance, dans L’Homme nu, d’une « absolue supériorité ».",
    n: ["science", "méthode", "relativisme", "sujet"] }
]},

/* ============================== COMTE ============================== */
{ id: "comte", nom: "Auguste Comte", dates: "1798 – 1857", courant: "Positivisme", majeur: true,
  intro: "Auteur incontournable du thème (les lois de développement de l’humanité) : il fonde la sociologie, fait de l’Humanité le seul véritable individu et l’objet d’une religion, le Grand-Être.",
  theses: [
  { t: "Organiser l’humanité : de Saint-Simon à Comte", s: "2026-11-09", k: "cours",
    c: "Le gouvernement des vivants par les morts.",
    a: "Retenir par cœur les quatre premières citations du polycopié.",
    x: "Disciple de Saint-Simon (l’industrialisme, Le Nouveau Christianisme), Comte lui reproche de minorer le rôle des savants dans la nouvelle société. La Révolution a changé le pouvoir temporel et déstabilisé l’Europe : il reste à changer le pouvoir spirituel. « Il faut organiser » : bâtir des principes après la critique. Saint-Simon : « le gouvernement des principes remplacera celui des hommes » ; Comte : « le gouvernement des vivants par les morts ». Jules Ferry reprendra le projet : « organiser l’humanité sans Dieu et sans roi ».",
    n: ["société", "politique", "science", "religion"] },
  { t: "La sociologie, science du développement de l’humanité", s: "2026-11-09", k: "cours", o: "Cours de philosophie positive",
    c: "Science, d’où prévoyance ; prévoyance, d’où action.",
    x: "La sociologie étudie le développement de l’humanité, non l’homme au sens physique ou anthropologique ; l’histoire n’en fait pas partie. Comme la biologie ne s’explique pas par la chimie, il y a des lois propres de la physique sociale (contesté par Popper) ; la nature est une fatalité extérieure dont l’homme ne peut modifier les lois. La biologie est la science charnière entre sciences de la nature et sciences de l’homme ; la sociologie est la dernière science, qui présuppose toutes les précédentes sans les résumer. Contre Condorcet, Comte refuse de mathématiser l’homme (on ne réduit pas les hommes à des statistiques, même si elles nous apprennent des choses : Emmanuel Todd annonçait la chute de l’URSS par l’effondrement de la natalité). La politique positive est la sociologie appliquée.",
    n: ["science", "sciences humaines", "société", "biologie", "histoire"] },
  { t: "La loi des trois états : le désenchantement du monde", s: "2026-11-09", k: "cours", o: "Cours de philosophie positive",
    x: "L’humanité passe par l’état théologique ou fictif (fétichisme, polythéisme, monothéisme), l’état métaphysique ou abstrait (explication des phénomènes par des entités abstraites, comme la « vertu dormitive » de l’opium) et l’état positif (lois invariables de la nature). L’état métaphysique est un moment nécessaire pour se débarrasser de la vision religieuse du monde, mais « le métaphysique est la maladie chronique de l’humanité ». Le développement de l’humanité suit celui du cerveau humain.",
    n: ["histoire", "science", "religion", "métaphysique", "progrès"] },
  { t: "L’homme n’existe pas en général : il n’a que des devoirs", s: "2026-11-09", k: "cours",
    x: "Les droits de l’homme sont une définition normative et métaphysique de l’humanité : en opposant le contrat à la monarchie de droit divin, on croit qu’il suffit de trouver la bonne structure politique. Les révolutionnaires ont nié le passé pour construire une humanité nouvelle : c’est une erreur (Saint-Just : « le bonheur est une idée neuve en Europe » ; Mona Ozouf : l’idée d’une humanité régénérée ; Jean Clair et Emilio Gentile : fascisme, communisme et nazisme hantés par l’homme nouveau). Pour Comte, l’homme n’a que des devoirs, c’est-à-dire des dettes envers le passé : enchâssé dans des structures sociales, il ne subit pas l’arbitraire d’autrui et n’a pas besoin de droits. Objection : c’est par leur extrême généralité que les droits de l’homme sont féconds, l’humanité étant pensée comme un idéal, un horizon.",
    n: ["droits de l’homme", "devoir", "révolution", "métaphysique", "individu", "dette"] },
  { t: "Ordre et progrès : le progrès n’est que le développement de l’ordre", s: "2026-11-09", k: "cours", o: "Cours de philosophie positive",
    c: "Les vivants sont toujours, et de plus en plus, gouvernés nécessairement par les morts.",
    x: "Comte intègre l’ordre (écoles rétrogrades, contre-révolutionnaires) et le progrès (Lumières, destructeur s’il se prolonge indéfiniment). Point de vue statique : le consensus, toutes les parties de l’organisme concourant au tout (Durkheim : il faut une confiance préalable pour que le contrat fonctionne). Point de vue dynamique : le progrès est continuité et non rupture ; l’erreur de Condorcet est de négliger le passé. Comte préfère « développement » à « perfectionnement », qui supposerait de changer l’ordre. Il s’inspire de Bonald et de Maistre pour l’ordre, mais reste dans l’immanence : notre dette n’est pas envers Dieu mais envers les morts. Fragilité : « l’ordre intellectuel est la base de l’ordre » suppose un système stable de vérités, alors que la science remplace sans cesse ses théories (Popper).",
    n: ["progrès", "ordre", "histoire", "société", "mort"] },
  { t: "L’Humanité, seul véritable individu", s: "2026-11-16", k: "cours",
    x: "Ni individualisme, ni holisme : la famille est plus réelle que l’individu, mais l’humanité est le seul individu véritable, la seule capable de former une unité. Comte rejette par avance l’individualisme méthodologique ; contre Rousseau (Émile : c’est parce que nous sommes faibles que nous sommes sociaux), sans la société nous ne sommes rien. Cf. le solidarisme de Léon Bourgeois : un quasi-contrat nous endette envers nos prédécesseurs. Limite de l’analogie de l’organisme (le polype) : pour ne pas faire de chacun une unité absolue (ce que fait la religion des droits de l’homme selon Durkheim), Comte parle d’organes, ce qui aboutit à une conception conservatrice de la société.",
    n: ["individu", "société", "humanité", "communauté", "dette"] },
  { t: "La théorie cérébrale : le cerveau, organe du lien entre l’individu et l’Humanité", s: "2026-11-16", k: "cours",
    x: "Inspirée de la phrénologie du docteur Gall (succès dû à l’illusion d’une science matérialiste englobante ; Hegel : « l’esprit n’est pas un os »). Comte distingue 18 fonctions du cerveau ; l’action des morts sur les vivants passe par lui. Conséquences : la primauté de l’affectivité (rôle de la femme dans la famille), et le cerveau comme organe du lien de l’individu à l’humanité (« double placenta »). Le langage n’est pas tourné vers le futur (Habermas) : il nous attache au passé et l’empêche de disparaître ; il faut « fixer l’intérieur par l’extérieur », sinon la société devient liquide. En pastichant Schopenhauer : le monde social est ma représentation.",
    n: ["société", "langage", "mémoire", "femme", "corps"] },
  { t: "La religion de l’Humanité : le Grand-Être", s: "2026-11-16", k: "cours", o: "Système de politique positive ; Catéchisme positiviste",
    c: "L’amour pour principe, l’ordre pour base, et le progrès pour but.",
    x: "Comte croyait la religion finie, mais sa rencontre avec Clotilde de Vaux intègre l’amour au positivisme. Double incorporation : du fétichisme au positivisme (on a le droit de se représenter l’univers comme produisant des conditions idéales pour l’humanité) et du sujet individuel à l’humanité. Trinité positiviste, pastiche du catholicisme : le Grand-Être (l’Humanité), le Grand-Fétiche (la Terre), le Grand-Milieu (l’univers). Piège : le Grand-Être est l’humanité au sens qualitatif, non quantitatif ; Comte en retire ceux qui ont fait couler le sang et n’y garde que les êtres dignes d’être commémorés (animaux compris). Les morts « ne cessent pas d’aimer, et même de penser, en nous et par nous ».",
    n: ["religion", "humanité", "mémoire", "mort", "amour"] },
  { t: "Le culte positiviste : la seconde mort est l’oubli", s: "2026-11-16", k: "cours",
    x: "Culte privé, centré sur une personne aimée décédée, sur le modèle de l’Imitation de Jésus-Christ ; sacrements : présentation, initiation, admission, destination, mariage, maturité, retraite, transformation (la mort) et incorporation, sept ans après. La seconde mort est l’oubli : l’humanité se définit comme un culte de la mémoire. Culte public : calendrier dont les mois portent les noms de grands hommes, commençant le 22 septembre. La foi est faite des vérités scientifiques simplifiées pour le peuple. La sociocratie remplace les États-nations, fondés pour la guerre, par des réseaux d’institutions scientifiques et culturelles, dont les prêtres sont indépendants du politique.",
    n: ["religion", "mémoire", "mort", "science"] },
  { t: "Les critiques de la religion positiviste, et le mérite de Comte", s: "2026-11-16", k: "cours",
    a: "Utiliser Comte en dissertation : l’humanité devient d’abord l’objet d’une science (première tentative de sciences humaines), puis, au moment où la religion se défait, l’objet d’une religion (Durkheim : ce sont les athées qui ont le plus défendu la religion comme lien entre les hommes).",
    x: "Un pastiche de l’Église catholique, dont Comte admire l’encadrement de l’individu. Comte croit que la science fournit un corpus de vérités : illusion, car les vérités scientifiques sont seulement corroborées (Popper), et il est vain de fonder sur elles une sociocratie ou épistémocratie (cf. Renan, « organiser scientifiquement l’humanité » ; Pierre Boulle, Les Jeux de l’esprit). Sa nécrophilie repose sur une philosophie statique, alors qu’admettre le progrès, c’est admettre la pluralité des civilisations. Mais son grand mérite est d’avoir compris la désymbolisation à l’œuvre dans nos sociétés.",
    n: ["religion", "science", "progrès", "sciences humaines"] }
]},

/* ============================ HEIDEGGER ============================ */
{ id: "heidegger", nom: "Heidegger", dates: "1889 – 1976", courant: "Phénoménologie, ontologie", majeur: true,
  intro: "Auteur incontournable du thème (la question de l’humanitas et de l’humanisme) : il refuse de partir de l’homme comme centre et pense l’humanité à partir de l’être.",
  theses: [
  { t: "On a oublié l’être, et on a oublié cet oubli", s: "2026-11-23", k: "cours", o: "Être et temps",
    x: "Disciple de Husserl (phénoménologie : « toute conscience est conscience de », épochè, monde de la vie), Heidegger lui reproche de partir du sujet ; il part de l’existence, de l’homme comme être-au-monde. La seule question de la philosophie est : qu’est-ce que l’être ? Il ne faut pas confondre l’être et l’étant, et l’être ne peut être défini sans être chosifié. L’ontothéologie représente Dieu comme un étant suprême, cause de tous les êtres. La philosophie, née avec les présocratiques (Parménide : « l’être est, le non-être n’est pas »), meurt avec Platon et Aristote, quand elle devient scolaire et donne la primauté à la pensée et au regard sur l’être : c’est là la racine de l’humanisme.",
    n: ["être", "métaphysique", "Dieu", "humanisme"] },
  { t: "Le Dasein : l’essence de l’homme réside dans son existence", s: "2026-11-23", k: "cours", o: "Être et temps ; Lettre sur l’humanisme",
    a: "Ne JAMAIS citer L’Existentialisme est un humanisme de Sartre dans une copie.",
    x: "Heidegger récuse le concept d’homme, prisonnier du système traditionnel des catégories : il parle du Dasein, l’être-le-là, privilégié dans son rapport à l’être. Contre Sartre (« l’existence précède l’essence »), on ne quitte pas la métaphysique en renversant un énoncé. L’être-au-monde, défini par des existentiaux (l’affection ou disposibilité, Befindlichkeit, qui renvoie à l’être-jeté, Geworfenheit ; le comprendre ; le discours), remplace la définition universelle de l’humanisme. Une anthropologie philosophique qui situe l’homme dans le continuum du vivant et le distingue par l’esprit n’est pas assez fondamentale.",
    n: ["existence", "essence", "humanisme", "métaphysique"] },
  { t: "La vérité comme dévoilement (alètheia)", s: "2026-11-23", k: "cours", o: "Être et temps ; De l’essence de la vérité",
    x: "La vérité n’est pas d’abord l’adéquation de la pensée à la chose (tradition depuis Platon) : c’est un rapport d’ouverture au monde, la « clairière ». Dire qu’une chose est vraie suppose un comportement du Dasein envers l’étant, donc un monde déjà ouvert : la vérité théorique suppose une vérité ontologique, le « laisser-être », antérieur à toute attitude objectivante. Ce n’est pas l’homme qui fait la vérité, mais son rapport au monde. L’erreur est une errance de l’homme obnubilé par l’étant.",
    n: ["vérité", "connaissance", "être"] },
  { t: "La pierre est sans monde, l’animal pauvre en monde, l’homme être-au-monde", s: "2026-11-23", k: "cours", o: "Les Concepts fondamentaux de la métaphysique",
    x: "Le rapport au monde n’est pas d’abord intellectuel : le bricoleur se comporte avec ses outils, et la conscience n’apparaît que lorsque l’outil se casse. L’animal a un monde réduit (ce n’est pas un jugement de valeur) : son essence est l’accaparement, il est tout entier à ce qu’il fait (Heidegger ne parle pas d’instinct). Le lézard sur la roche n’a pas de rapport au soleil comme soleil ; l’abeille sectionnée continue d’absorber le miel. L’homme, lui, peut laisser être ou non les choses et se rapporter à d’autres étants : il est ouverture au monde.",
    n: ["animal", "propre de l’homme", "monde", "technique"] },
  { t: "« L’homme est la sentinelle du néant » : l’angoisse", s: "2026-11-23", k: "cours", o: "Qu’est-ce que la métaphysique ?",
    c: "L’homme est la sentinelle du néant.",
    x: "Pour que l’homme soit au monde, il faut qu’il ne soit rien au monde : ce n’est pas la conscience qui ouvre un monde, mais le néant (ce n’est pas une définition nihiliste). Dans l’angoisse, sans objet (contrairement à la peur, peur d’un étant particulier), le Dasein découvre qu’il est au monde et qu’il s’y projette (« je suis un être des lointains »). L’ennui profond révèle de même que je suis jeté au monde et dois me projeter dans des possibles propres. Sartre en tire, par une lecture fautive, le pour-soi comme néant ; Bergson objecte que le néant est une pensée seconde.",
    n: ["néant", "angoisse", "liberté", "existence"] },
  { t: "La quotidienneté et le « on » : la déchéance du Dasein", s: "2026-11-23", k: "cours", o: "Être et temps",
    x: "Tout être est là avec les autres (Mitsein). Dans la quotidienneté, obnubilé par l’étant, je me détourne de l’authenticité : le « on » dicte ce qu’il faut faire. Le bavardage (alors qu’un être est honorable par le silence dont il s’entoure) et la curiosité (fausse ouverture qui nous disperse) caractérisent la chute ; le Mitsein authentique est un compagnonnage silencieux. Critique quasi précurseure de la société de masse (cf. Adorno et Horkheimer, La Dialectique de la raison). Mais Bourdieu y voit une critique de la république de Weimar (révolution conservatrice), et la déploration de l’absence de sol, du déracinement, peut cacher une vision antisémite ; il n’y a pas de morale chez Heidegger, qui voit dans le nazisme une alternative à la modernité.",
    n: ["autrui", "société", "authenticité", "politique"] },
  { t: "L’être-pour-la-mort : seul l’homme meurt", s: "2026-11-23", k: "cours", o: "Être et temps",
    x: "Il faut distinguer périr et mourir : seul l’homme meurt, les animaux périssent. L’angoisse arrache à l’inauthenticité et rend la liberté de choisir. Le Dasein se projette toujours vers des possibles, inauthentiques lorsqu’ils sont médiatisés par le « on » ; il faut prendre conscience de la finitude et se projeter vers la possibilité de l’impossibilité, la mort, qui fait partie de l’immanence de l’existence. Contre Sartre, pour qui la mort est irréalisable. La conscience morale (Gewissen) est un appel dont l’appelant n’est déterminable par rien : être en dette envers ce que je devrais être, dette vidée de toute solidarité historique (contrairement à Comte). Celui qui est sourd à cet appel reste prisonnier du « on ».",
    n: ["mort", "finitude", "mortalité", "conscience", "liberté", "dette"] },
  { t: "L’homme, « berger de l’être » : la critique de l’humanisme", s: "2026-11-23", k: "cours", o: "Lettre sur l’humanisme (réponse à Jean Beaufret)",
    c: "L’homme est le berger de l’être.",
    x: "L’homme n’est plus le centre du monde (contre Michelet : « l’homme est son propre Prométhée ») : sa grandeur est de se soumettre à la vérité de l’être, d’exister en se tenant dans l’éclaircie de l’être, qui ne peut être nommé. Décentrement radical qui évite de faire de l’homme un sujet absolu. Les humanistes ont rompu leur promesse : la grandeur de l’homme est devenue énormité, le gigantesque, augmentation du quantitatif dans tous les domaines. Nietzsche est le dernier métaphysicien (« l’animal estimateur »). Heidegger est un philosophe non universaliste : seule la langue allemande pourrait renouer avec la pensée grecque. Toute définition de l’humanité est excluante, puisqu’elle se définit par ce qu’elle n’est pas.",
    n: ["humanisme", "être", "métaphysique", "universel"] },
  { t: "L’essence de la technique n’a rien de technique : le Gestell", s: "2026-11-23", k: "cours", o: "La Question de la technique",
    x: "La technique est le devenir-monde de la métaphysique, de Descartes (« comme maîtres et possesseurs de la nature ») à la modernité : au lieu d’écouter l’être, le sujet cartésien établit des critères de certitude ; « la science ne pense pas ». Dans l’époque de l’objectivité, tout étant devient disponible (fongibilité universelle) : la nature est arraisonnée, forcée à produire (la centrale sur le Rhin, autour de laquelle tout le paysage se redéploie ; dès le Moyen Âge, les moulins). La technique est un moment de l’histoire de l’être : les hommes se croient responsables, mais ne sont que des acteurs de second plan. Il y a ainsi une relation entre la destruction de la planète et la grandeur de l’homme : une lecture intégrable dans l’histoire de l’écologie.",
    n: ["technique", "science", "nature", "écologie", "métaphysique"] },
  { t: "Le dépassement de l’humanitas : la poésie et le temple", s: "2026-11-30", k: "cours", o: "L’Origine de l’œuvre d’art",
    c: "C’est le temple qui donne aux hommes la vue sur eux-mêmes.",
    x: "La philosophie a fait son temps : elle doit devenir une pensée à l’écoute de l’être, par la poésie de Hölderlin (« le désert croît » ; « poétiquement toujours, sur terre habite l’homme ») et le quadriparti. Ce n’est plus le Dasein mais la lumière de la clairière (Lichtung) qui ouvre le monde ; la Dichtung est le dire de l’être. Ce n’est pas l’homme qui crée le temple grec, ni l’humanité qui est le sujet de son histoire : le temple crée un espace qui permet à l’homme d’habiter le monde, il pose la terre et articule terre et ciel ; il remplace le Dasein dans l’ouverture du monde, et tout le savoir humain le suppose. Arendt objecte qu’il faut l’œuvre, mais aussi l’espace public.",
    n: ["art", "poésie", "humanisme", "être"] }
]},

/* ============================ BERGSON ============================ */
{ id: "bergson", nom: "Bergson", dates: "1859 – 1941", courant: "Spiritualisme",
  intro: "La fonction fabulatrice protège les sociétés humaines contre les effets dissolvants de l’intelligence.",
  theses: [
  { t: "La fonction fabulatrice", s: "2026-09-14", k: "cours", o: "Les Deux Sources de la morale et de la religion",
    x: "L’élan vital aboutit à deux types de sociétés : d’insectes (instinct) et humaines (intelligence). Les sociétés humaines ne subsistent que par la fonction fabulatrice, résidu d’instinct, qui protège contre 1) le pouvoir dissolvant de l’intelligence (qui isole et mène à l’égoïsme), 2) la représentation angoissante de la mort, 3) le découragement face à l’échec. Bergson va plus loin que les Lumières, qui ne voyaient dans la religion que superstition et domination.",
    n: ["mythe", "religion", "société", "intelligence", "mort", "instinct"] },
  { t: "Homo faber et homo loquax", s: "2026-09-07", k: "cours",
    x: "L’homme se définit comme fabricant d’outils et comme être bavard.",
    n: ["définition", "technique", "langage"] },
  { t: "Le néant est une pensée seconde", s: "2026-11-23", k: "cours", o: "L’Évolution créatrice",
    x: "L’homme part d’abord de son existence, puis par la pensée nie l’être dans son entier : la pensée du néant ne précède pas l’être, elle lui succède. La vie existe toujours et intègre la mort dans son processus : le néant n’existe pas. Objection à Heidegger et à Sartre (Merleau-Ponty reprend la même critique contre Lévi-Strauss).",
    n: ["néant", "vie", "mort", "existence"] }
]},

/* ========================== SCHOPENHAUER ========================== */
{ id: "schopenhauer", nom: "Schopenhauer", dates: "1788 – 1860", courant: "Pessimisme",
  intro: "L’homme est un animal métaphysique : il s’étonne de l’existence elle-même, surtout devant la souffrance.",
  theses: [
  { t: "L’homme est un animal métaphysique", s: "2026-09-14", k: "cours", o: "Le Monde comme volonté et comme représentation, suppléments",
    x: "Variation sur l’animal politique d’Aristote. Deux étonnements : devant les choses étonnantes (éclipses), qui donne la science ; devant ce qui n’étonne personne, l’existence. Ce qui stimule le plus est l’expérience de la souffrance. Contre le vouloir-vivre aveugle, l’homme dépasse son animalité en pensant.",
    n: ["définition", "métaphysique", "étonnement", "souffrance", "animal"] },
  { t: "Les hérissons", s: "2026-10-12", k: "cours", o: "Parerga et Paralipomena",
    x: "Les hérissons se rapprochent quand ils ont froid, se piquent et s’éloignent. Contre l’optimisme de l’insociable sociabilité kantienne.",
    n: ["société", "autrui", "conflit"] },
  { t: "Critique de la morale kantienne", s: "2026-10-05", k: "cours",
    a: "Ne pas reprendre dans la copie son allusion venimeuse au judaïsme.",
    x: "Il voit dans la morale kantienne un résidu religieux qui ne respecte pas le vivant ; le bonheur reste toujours de l’égoïsme.",
    n: ["morale", "vivant", "bonheur"] }
]},

/* ============================= CASSIRER ============================ */
{ id: "cassirer", nom: "Cassirer", dates: "1874 – 1945", courant: "Néokantisme",
  intro: "L’homme est un animal symbolique.",
  theses: [
  { t: "L’homme est un animal symbolique", s: "2026-09-14", k: "cours", o: "Essai sur l’homme",
    x: "L’homme se définit par la culture, qui externalise l’esprit : il objective son esprit dans des matériaux sensibles auxquels il donne une signification (religion, art, philosophie). Définition de l’homme par la médiation de l’esprit.",
    n: ["définition", "culture", "symbole", "esprit", "art", "religion"] }
]},

/* ============================== HEGEL ============================== */
{ id: "hegel", nom: "Hegel", dates: "1770 – 1831", courant: "Idéalisme allemand",
  intro: "L’homme est un être inquiet qui devient pour soi en transformant le monde.",
  theses: [
  { t: "L’homme, être inquiet (Unruhe)", s: "2026-09-14", k: "cours", o: "Cours d’esthétique ; Philosophie de l’esprit",
    x: "L’homme ne peut s’en tenir au donné : il transforme le monde et se transforme. Il devient pour soi par son activité pratique. L’enfant qui jette des cailloux dans l’eau pour voir les ronds, ou qui casse ses jouets, veut agir.",
    n: ["définition", "conscience de soi", "travail", "enfance", "action"] },
  { t: "La reconnaissance entre consciences", s: "2026-10-12", k: "cours", o: "Phénoménologie de l’esprit",
    x: "Dans la dialectique du maître et du serviteur, l’homme rencontre son semblable et les consciences se reconnaissent comme humaines (chez Kant, la reconnaissance n’est que gratitude).",
    n: ["reconnaissance", "autrui", "conscience"] },
  { t: "La liberté se réalise objectivement", s: "2026-10-05", k: "cours", o: "Principes de la philosophie du droit",
    x: "L’être objectif que je suis se réalise dans la propriété. Hegel s’indigne de la conception kantienne du mariage comme usage du corps d’autrui.",
    n: ["liberté", "droit", "propriété", "mariage"] },
  { t: "La pensée la plus stupide est plus grande que la nature", s: "2026-11-09", k: "cours", o: "Encyclopédie des sciences philosophiques",
    x: "Comme Kant, Hegel affirme que même la pensée de l’homme le plus stupide est plus grande que la nature. Mais, contrairement à Kant, il fait du sublime une forme abstraite de l’art, qui ne renvoie pas à la beauté de l’âme. Contre la phrénologie : on ne peut expliquer l’individu par son apparence, « l’esprit n’est pas un os ».",
    n: ["esprit", "nature", "sublime", "art"] }
]},

/* ============================ NIETZSCHE ============================ */
{ id: "nietzsche", nom: "Nietzsche", dates: "1844 – 1900", courant: "Généalogie",
  intro: "Il déconstruit les illusions morales de l’homme, animal malade de la culpabilité.",
  theses: [
  { t: "Penser l’homme comme une cascade", s: "2026-10-05", k: "cours", o: "Humain, trop humain",
    x: "Chaque goutte d’une cascade obéit aux lois de la nature : pourquoi pas l’homme ? La liberté serait une illusion ; l’homme est un animal malade de la culpabilité.",
    n: ["liberté", "déterminisme", "morale", "culpabilité"] },
  { t: "L’éloge des vertus altruistes, instrument de manipulation", s: "2026-10-12", k: "cours", o: "Le Gai Savoir, § 21",
    x: "Les classes supérieures font l’éloge des vertus de sacrifice pour l’humanité afin de faire de ceux qui les pratiquent des moyens au service d’une fin qui les dépasse.",
    n: ["morale", "devoir", "sacrifice", "domination"] },
  { t: "La cruauté au cœur de la morale", s: "2026-09-21", k: "cours", o: "Généalogie de la morale",
    x: "Il cite Thomas d’Aquin : voir souffrir les damnés serait une des jouissances des bienheureux.",
    n: ["cruauté", "religion", "souffrance"] },
  { t: "L’homme, « l’animal estimateur par excellence »", s: "2026-11-23", k: "cours", o: "Généalogie de la morale ; Humain, trop humain",
    x: "L’homme est l’animal qui évalue et qui mesure (jeu de mots entre Mensch et messen). Pour Heidegger, Nietzsche est ainsi le dernier métaphysicien. Nietzsche voit aussi l’homme comme capable de se priver, de s’imposer des contraintes ; et la science lui enlève tout espoir : la planète n’est qu’une croûte où l’homme est un ver.",
    n: ["animal", "morale", "métaphysique", "propre de l’homme"] }
]},

/* ========================== MARIE DE GOURNAY ========================== */
{ id: "gournay", nom: "Marie de Gournay", dates: "1565 – 1645", courant: "Humanisme",
  intro: "Disciple de Montaigne, elle applique sa critique de la présomption à la hiérarchie des sexes.",
  theses: [
  { t: "Égalité des hommes et des femmes", s: "2026-09-21", k: "cours", o: "Égalité des hommes et des femmes (1622)",
    x: "On ne peut pas exclure la moitié du genre humain. Elle critique la hiérarchie de la nature comme fondement de celle des sexes : s’il n’y a que des individus singuliers, ils sont incommensurables donc égaux. La misogynie démontre le manque de raison de ceux qui reprochent aux femmes d’en manquer. Il suffirait de laisser les femmes aux affaires pour réduire la distance.",
    n: ["femme", "égalité", "présomption", "raison"] },
  { t: "« L’animal humain n’est ni homme ni femme »", s: "2026-09-21", k: "cours",
    x: "L’humanité ne peut pas être séparée en deux ; l’animal humain se définit par la forme de l’âme. Cette définition subvertit la théorie aristotélicienne et redonne raison et âme à la femme. Elle critique aussi la loi salique, loi imaginaire inventée pour justifier une différence imaginaire.",
    n: ["femme", "âme", "genre", "humanité"] }
]},

/* ============================= ROUSSEAU ============================= */
{ id: "rousseau", nom: "Rousseau", dates: "1712 – 1778", courant: "Lumières",
  intro: "Cité dans le cours comme influence de Kant et figure de la singularité moderne.",
  theses: [
  { t: "« L’obéissance à la loi qu’on s’est prescrite est liberté »", s: "2026-10-12", k: "cours", o: "Du contrat social, I, 8",
    x: "Reprise par Kant dans la troisième formule de l’impératif catégorique (autonomie).",
    n: ["liberté", "loi", "autonomie"] },
  { t: "La nature a brisé le moule", s: "2026-11-02", k: "cours", o: "Les Confessions",
    x: "À l’époque moderne seulement, on pense que chaque homme est unique. Au Moyen Âge, l’individu est déficient par rapport au genre (individuation par la matière).",
    n: ["individu", "singularité", "modernité"] },
  { t: "L’homme, « animal dépravé »", k: "colle", col: "animalite-humanite/2/0", o: "Discours sur l’origine de l’inégalité",
    x: "Parti d’un équilibre avec la nature et avec lui-même, l’homme devient, par la propriété et les inégalités, l’ennemi irréconciliable de son semblable. La sauvagerie n’a rien à voir avec la cruauté de l’homme envers l’homme : il y a une animalité propre à l’homme, sans rapport avec celle de l’animal.",
    n: ["animal", "cruauté", "inégalité", "société", "nature"] },
  { t: "L’éducation selon la nature", s: "2026-10-05", k: "cours", o: "Émile",
    x: "Suivre les rythmes de l’enfant. Kant, d’abord empiriste, l’avait lu avant d’élaborer sa propre morale.",
    n: ["éducation", "nature", "enfance"] },
  { t: "L’humanité se définit par la liberté : la réfutation de l’esclavage", s: "2026-12-07", k: "cours", o: "Du contrat social, I, 4",
    x: "Rousseau reproche à Grotius d’avoir justifié l’esclavage. Si l’humanité se définit par la liberté, les justifications des juristes s’effondrent (même les ministres des empereurs sont des esclaves, puisqu’on peut les décapiter). Mais les juristes ne font qu’analyser les pratiques des hommes. M. Finley : l’esclavage a disparu parce qu’il coûtait trop cher.",
    n: ["liberté", "esclavage", "droit", "dignité"] }
]},

/* ============================= FREUD ============================= */
{ id: "freud", nom: "Freud", dates: "1856 – 1939", courant: "Psychanalyse",
  intro: "Les mythes et la religion répondent à la détresse originelle de l’humanité.",
  theses: [
  { t: "L’humanité dans la détresse (Hilflosigkeit)", s: "2026-09-14", k: "cours", o: "L’Avenir d’une illusion",
    x: "Les hommes ont eu besoin de mythes pour combler leur finitude. Freud ironise aussi sur « aimer son prochain comme soi-même » : on en fait un devoir parce qu’on ne s’aime pas.",
    n: ["mythe", "religion", "finitude", "détresse", "amour"] },
  { t: "Le sacrifice, répétition névrotique du parricide", s: "2026-09-14", k: "cours", o: "Totem et tabou",
    x: "L’humanité primitive aurait commis le parricide (les fils contre le père qui monopolisait les femmes). Freud déporte la violence sur les enfants, à contre-courant des mythes grecs. Notre psychisme est un système « pare-excitation » ; le sacrifice serait un « pare-violence ».",
    n: ["sacrifice", "violence", "religion", "origine"] }
]},

/* ============================= GIRARD ============================= */
{ id: "girard", nom: "René Girard", dates: "1923 – 2015", courant: "Anthropologie mimétique",
  intro: "Le sacrifice canalise la violence mimétique qui menace de détruire la société.",
  theses: [
  { t: "Le désir mimétique et le bouc émissaire", s: "2026-09-14", k: "cours", o: "La Violence et le sacré",
    x: "Le désir est triangulaire : je désire ce que l’autre désire. La rivalité peut dégénérer jusqu’à détruire la société. Le sacrifice fixe la violence collective sur une victime expiatoire. Le système ne fonctionne que si tous croient la victime coupable : le christianisme l’enraye, car la victime y est innocente.",
    n: ["sacrifice", "violence", "désir", "société", "religion"] }
]},

/* ============================= VERNANT ============================= */
{ id: "vernant", nom: "Jean-Pierre Vernant", dates: "1914 – 2007", courant: "Anthropologie historique",
  intro: "Le sacrifice remet l’homme à sa place, entre les bêtes et les dieux.",
  theses: [
  { t: "Le sacrifice ramène l’homme à sa condition", s: "2026-09-14", k: "cours", o: "« À la table des hommes » (lecture d’Hésiode)",
    x: "Prométhée dupe Zeus en faisant deux parts (os cachés dans la graisse, chair dans l’estomac). Lien structural : chair cachée dans l’estomac, graine dans la terre, semence dans la femme. Le feu cuit la viande et fait monter l’odeur vers les dieux. Sacrifier, c’est manger, donc reconnaître sa finitude. L’homme entre en contact avec les dieux et chacun est remis à sa place.",
    n: ["sacrifice", "mythe", "finitude", "dieux", "condition humaine"] }
]},

/* ============================= HOMÈRE ============================= */
{ id: "homere", nom: "Homère", dates: "VIIIe s. av. J.-C.", courant: "Épopée grecque",
  intro: "L’Odyssée trace le partage entre l’humain et l’inhumain : être homme, c’est être mortel et inscrit dans la mémoire.",
  theses: [
  { t: "Ulysse refuse l’immortalité", s: "2026-09-14", k: "cours", o: "Odyssée",
    x: "L’humanité est mortalité et historicité. Ulysse refuse l’immortalité offerte : il ne vivrait plus dans la mémoire des hommes et ne reviendrait pas à Ithaque.",
    n: ["mortalité", "mémoire", "condition humaine", "dieux"] },
  { t: "Les espaces de l’inhumain : nature sans mémoire, sans sacrifice", s: "2026-09-14", k: "cours", o: "Odyssée",
    x: "Les hommes sont « mangeurs de pain » (espace cultivé, échange, hospitalité). La mer est stérile ; mourir en mer, c’est être sans tombeau, donc oublié. Les espaces sauvages sont sans mémoire (lotus, drogue de Circé, Sirènes contre-muses) et sans sacrifice. Les cyclopes mangent les hommes et ne sacrifient pas : ils s’excluent de l’échange.",
    n: ["inhumanité", "nature", "mémoire", "sacrifice", "culture", "hospitalité"] }
]},

/* ============================== OVIDE ============================== */
{ id: "ovide", nom: "Ovide", dates: "43 av. – 17 ap. J.-C.", courant: "Poésie latine",
  intro: "Le récit du déluge révèle deux duretés humaines.",
  theses: [
  { t: "Lycaon, Deucalion et Pyrrha : deux formes de dureté", s: "2026-09-07", k: "cours", o: "Métamorphoses, I",
    x: "Lycaon nargue Zeus et veut lui faire manger de la chair humaine (impiété et anthropophagie) : dureté amorale, monstrueuse, punie par la métamorphose en loup et le déluge. Deucalion et Pyrrha recréent l’humanité en jetant des pierres qui deviennent des os : dureté morale (persévérance, courage). Le sacrifice remet l’humanité à sa place.",
    n: ["mythe", "origine", "cannibalisme", "monstre", "courage"] }
]},

/* ============================= CICÉRON ============================= */
{ id: "ciceron", nom: "Cicéron", dates: "106 – 43 av. J.-C.", courant: "Stoïcisme romain, éclectisme",
  intro: "Il résume la morale humaniste : une communauté morale universelle des hommes.",
  theses: [
  { t: "La communauté morale universelle", s: "2026-09-01", k: "cours", o: "Des devoirs ; Des termes extrêmes des biens et des maux",
    x: "La nature de l’individu est bonne et sociable ; on passe du cercle des proches à une cité unique du monde. Contradiction pour nous avec une société esclavagiste ; mais pour les Romains l’esclavage n’empêche pas de reconnaître l’esclave comme homme (Paul Veyne), et cela ne trouble pas la bonne conscience de Cicéron.",
    n: ["morale", "cosmopolitisme", "esclavage", "universel"] },
  { t: "Le cas de la cargaison de blé", s: "2026-10-05", k: "cours", o: "Des devoirs, III",
    x: "Un marchand arrive dans une ville affamée : doit-il dire que d’autres navires arrivent ? Problème de l’asymétrie d’information et de ce que l’humanité exige.",
    n: ["casuistique", "morale", "commerce"] }
]},

/* ========================== AULU-GELLE / ISIDORE ========================== */
{ id: "aulu-gelle", nom: "Aulu-Gelle", dates: "IIe s.", courant: "Érudition latine",
  intro: "Le sens romain d’humanitas : éducation et produit d’une éducation.",
  theses: [
  { t: "Humanitas = paideia", s: "2026-09-01", k: "cours", o: "Nuits attiques, XIII, 17",
    x: "Humanitas désigne les qualités de l’homme contre la bête : culture, douceur, compassion. Elle traduit la paideia : la connaissance des lettres permet la vertu ; l’humanité est l’éducation et son produit. À distinguer de la philanthropia grecque.",
    n: ["éducation", "culture", "étymologie", "animal"] }
]},
{ id: "isidore", nom: "Isidore de Séville", dates: "v. 560 – 636", courant: "Encyclopédisme chrétien",
  intro: "« Homo ab humo » : l’homme vient de la terre.",
  theses: [
  { t: "Homo ab humo", s: "2026-09-01", k: "cours", o: "Étymologies, X et XI",
    x: "Livre X : définition morale, compassion et attention à autrui. Livre XI : homme = âme + corps ; « homo ab humo », l’homme vient de la terre, ce qui dans un monde chrétien dit la vulnérabilité. L’étymologie scientifique renvoie à une racine *man- : la terre (dimension chthonienne) et la pensée.",
    n: ["étymologie", "terre", "corps", "âme", "vulnérabilité"] }
]},

/* ============================== MAUSS ============================== */
{ id: "mauss", nom: "Marcel Mauss", dates: "1872 – 1950", courant: "Sociologie",
  intro: "Le don et le contre-don pour penser la philanthropie.",
  theses: [
  { t: "Don et contre-don", s: "2026-09-01", k: "cours", o: "Essai sur le don",
    x: "Pour penser la philanthropie actuelle : l’évergétisme gréco-romain (devoir moral des riches de financer la cité) ; le philanthrope se sent en dette morale envers la population. La philanthropia antique est-elle sincère ou logique de réciprocité contrainte ?",
    n: ["don", "philanthropie", "réciprocité", "société"] },
  { t: "Le fait social total ; l’intériorisation de la condamnation", s: "2026-11-30", k: "cours",
    x: "Le fait social est un fait total, que reprend Lévi-Strauss. Quand un individu viole un tabou, il intériorise la condamnation de la société, faute de quoi il serait une malédiction pour elle (dimension apotropaïque du tabou).",
    n: ["société", "religion", "culpabilité"] }
]},

/* =========================== HANS JONAS =========================== */
{ id: "jonas", nom: "Hans Jonas", dates: "1903 – 1993", courant: "Éthique de la responsabilité",
  intro: "L’heuristique de la peur : l’humanité a des devoirs envers la nature.",
  theses: [
  { t: "L’heuristique de la peur", s: "2026-09-07", k: "cours", o: "Le Principe responsabilité (contre Le Principe espérance d’Ernst Bloch)",
    x: "L’humanité a des devoirs envers la nature, pas seulement envers autrui ; il faut faire peur pour faire réagir. Objection (Spinoza) : agir par la peur, c’est jouer sur les passions tristes, qui diminuent la puissance d’agir et préparent à toute domination.",
    n: ["écologie", "peur", "responsabilité", "nature", "avenir"] }
]},

/* =========================== MARCEL GAUCHET =========================== */
{ id: "gauchet", nom: "Marcel Gauchet", dates: "né en 1946", courant: "Philosophie politique",
  intro: "L’écologie peut-elle prendre la place du marxisme ?",
  theses: [
  { t: "Écologie et marxisme", s: "2026-09-07", k: "cours",
    x: "Le marxisme repose sur l’espoir de sauver l’humanité, l’écologie sur la peur de sa fin. « Pollution », d’abord terme moral (l’impur), a pris un sens écologique ; les deux sens fusionnent chez des écologistes qui haïssent l’humanité. Incompatibilité théorique des deux.",
    n: ["écologie", "marxisme", "espérance", "peur"] },
  { t: "Les droits de l’homme ne sont pas une politique", s: "2026-12-07", k: "cours", o: "Le Débat",
    x: "Les droits de l’homme, relais de l’universalisme depuis les années 1980 (après la République des lettres, le cosmopolitisme et le marxisme), permettent de protester contre des politiques injustes mais n’ont pas pour fonction de proposer des lois : position de confort. Le cours note que ce relais est en train de s’effondrer.",
    n: ["droits de l’homme", "politique", "universel"] }
]},

/* =========================== RAYMOND ARON =========================== */
{ id: "aron", nom: "Raymond Aron", dates: "1905 – 1983", courant: "Libéralisme",
  intro: "Le marxisme comme religion séculière.",
  theses: [
  { t: "Les religions séculières", s: "2026-09-07", k: "cours", o: "L’Âge des empires et l’avenir de la France ; L’Opium des intellectuels",
    x: "Les religions séculières promettent un salut à l’humanité en sécularisant l’espérance. Le marxisme fournit aux intellectuels une alternative religieuse, avec son Satan (les États-Unis). L’humanité aurait un but à réaliser dans l’histoire.",
    n: ["histoire", "religion", "marxisme", "espérance"] }
]},

/* ============================ SAHLINS ============================ */
{ id: "sahlins", nom: "Marshall Sahlins", dates: "1930 – 2021", courant: "Anthropologie",
  intro: "Les chasseurs-cueilleurs vivaient dans des sociétés d’abondance.",
  theses: [
  { t: "La société d’abondance primitive", s: "2026-09-14", k: "cours", o: "Âge de pierre, âge d’abondance",
    x: "Les chasseurs-cueilleurs avaient trouvé un optimum sans course à la production et à la consommation. La sédentarisation impose lois et impôts. Mais alors, pourquoi ne pas être restés chasseurs-cueilleurs ?",
    n: ["origine", "abondance", "travail", "primitif"] }
]},

/* =========================== STOCZKOWSKI =========================== */
{ id: "stoczkowski", nom: "Wiktor Stoczkowski", dates: "né en 1958", courant: "Anthropologie",
  intro: "Les récits des origines parlent surtout de nous.",
  theses: [
  { t: "Le récit standard des origines", s: "2026-09-14", k: "cours", o: "Anthropologie naïve, anthropologie savante",
    x: "Il existe un récit standard de l’humanité, avec ses modes ; s’interroger sur l’origine, c’est s’interroger sur nous. Présupposés : déterminisme du milieu, matérialisme (Engels, le travail transforme le singe en homme), utilité, rôle actif de l’individu. Exemple : Lucrèce et l’humanité primitive s’élevant laborieusement à la culture.",
    n: ["origine", "récit", "préhistoire", "culture"] }
]},

/* ============================ PASCAL ============================ */
{ id: "pascal", nom: "Pascal", dates: "1623 – 1662", courant: "Jansénisme",
  intro: "« Ni ange ni bête » ; critique de Montaigne.",
  theses: [
  { t: "« Le moi est haïssable »", s: "2026-09-14", k: "cours", o: "Pensées",
    x: "Pascal reproche à Montaigne de se complaire dans sa singularité et de se croire faussement universel.",
    n: ["moi", "universel", "individu"] },
  { t: "L’homme n’est ni ange ni bête", s: "2026-11-02", k: "cours",
    x: "Les anges, sans matière, sont chacun une espèce. L’homme n’est pas une espèce à lui seul : chacun est déficient par rapport au genre.",
    n: ["animal", "ange", "individu", "espèce"] },
  { t: "Progrès du savoir, non des mœurs", s: "2026-10-12", k: "cours", o: "Préface au Traité du vide",
    x: "L’humanité progresse comme un seul homme qui apprend continuellement, mais pas du point de vue des mœurs.",
    n: ["progrès", "science", "histoire"] }
]},

/* ============================ LESSING ============================ */
{ id: "lessing", nom: "Lessing", dates: "1729 – 1781", courant: "Lumières allemandes",
  intro: "La parabole des trois anneaux et l’éducation du genre humain.",
  theses: [
  { t: "La parabole des trois anneaux", s: "2026-10-12", k: "cours", o: "Nathan le Sage",
    x: "Un père fait faire deux copies de son anneau pour ses trois fils. Le juge dit que le vrai anneau produit l’amour : chacun doit vivre le plus vertueusement possible. Le père est Dieu, les anneaux le judaïsme, le christianisme et l’islam. Les religions peuvent-elles s’entendre ?",
    n: ["religion", "tolérance", "vertu"] },
  { t: "L’éducation du genre humain", s: "2026-10-12", k: "cours",
    x: "Les trois monothéismes ont permis à l’homme de devenir maître de lui-même. Être homme, c’est s’éduquer : thème des Lumières (perfectibilité chez Condorcet).",
    n: ["éducation", "religion", "progrès", "perfectibilité"] }
]},

/* ============================ SLOTERDIJK ============================ */
{ id: "sloterdijk", nom: "Peter Sloterdijk", dates: "né en 1947", courant: "Philosophie contemporaine",
  intro: "Les humanités littéraires cèdent la place aux biotechnologies.",
  theses: [
  { t: "Règles pour le parc humain", s: "2026-10-12", k: "cours", o: "Règles pour le parc humain",
    x: "Les humanités ne sont plus nécessaires à l’humanité actuelle ; elles sont remplacées par les biotechnologies. Où commence l’humanité à l’ère de la post-humanité ?",
    n: ["humanisme", "technique", "éducation", "post-humanité"] }
]},

/* ============================ ADAM SMITH ============================ */
{ id: "smith", nom: "Adam Smith", dates: "1723 – 1790", courant: "Lumières écossaises",
  intro: "La sympathie et la main invisible.",
  theses: [
  { t: "Le spectateur impartial", s: "2026-10-12", k: "cours", o: "Théorie des sentiments moraux",
    x: "On peut prendre part à la souffrance d’autrui sans ressentir ce qu’il ressent : je suis donc capable de moralité.",
    n: ["sympathie", "morale", "autrui", "souffrance"] },
  { t: "La main invisible", s: "2026-10-12", k: "cours", o: "Recherches sur la nature et les causes de la richesse des nations",
    x: "Le progrès se fait indépendamment des intentions des agents (rapproché de l’insociable sociabilité). Querelle du luxe : la vanité des riches fait travailler les pauvres (Voltaire pour, Rousseau contre).",
    n: ["progrès", "économie", "luxe", "société"] }
]},

/* ============================ TODOROV ============================ */
{ id: "todorov", nom: "Tzvetan Todorov", dates: "1939 – 2017", courant: "Histoire des idées",
  intro: "La conquête de l’Amérique.",
  theses: [
  { t: "Pourquoi les Aztèques ont perdu", s: "2026-09-21", k: "cours", o: "La Conquête de l’Amérique",
    x: "Motifs religieux, territoriaux et de curiosité, pas seulement l’or (contre Montaigne). Les Espagnols ont joué des rivalités avec les peuples dominés par les Aztèques, incapables d’adapter le nouveau à l’ancien.",
    n: ["colonisation", "altérité", "conquête"] }
]},

/* ============================= AUTRES ============================= */
{ id: "durkheim", nom: "Durkheim", dates: "1858 – 1917", courant: "Sociologie",
  intro: "Adorer les dieux, c’est adorer la société.",
  theses: [
  { t: "La religion, forme transfigurée de la société", s: "2026-09-14", k: "cours", o: "Les Formes élémentaires de la vie religieuse",
    x: "En adorant les dieux, les hommes adorent la société ; ils s’immergent dans le bain social qui donne sens à leur existence.",
    n: ["religion", "société", "sacrifice"] },
  { t: "Considérer les faits sociaux comme des choses", s: "2026-11-30", k: "cours", o: "Les Règles de la méthode sociologique",
    c: "Il faut considérer les faits sociaux comme des choses.",
    x: "Le sociologue doit étudier les faits sociaux de l’extérieur. Mais Durkheim se réfère aux représentations collectives, donc à la psychologie : c’est ce qui le distingue de Lévi-Strauss, qui ira jusqu’à dire que l’esprit est une chose.",
    n: ["société", "science", "méthode", "sciences humaines"] },
  { t: "Les droits de l’homme, une nouvelle religion", s: "2026-11-16", k: "cours",
    x: "Les droits de l’homme sont une religion qui fait de chacun un représentant de l’humanité : chacun mérite le respect et a une valeur absolue. Paradoxe : ce sont les athées qui ont le plus défendu la religion comme lien entre les hommes. Il faut d’abord une confiance entre les individus pour que le contrat fonctionne : le climat moral ne se crée pas artificiellement.",
    n: ["droits de l’homme", "religion", "individu", "respect", "société"] }
]},
{ id: "dumezil", nom: "Georges Dumézil", dates: "1898 – 1986", courant: "Mythologie comparée",
  intro: "Le schéma trifonctionnel indo-européen.",
  theses: [
  { t: "Les trois fonctions", s: "2026-09-14", k: "cours",
    x: "Souveraineté politico-religieuse (Jupiter), force guerrière (Mars), fécondité et travail (Quirinus) : prêtres, guerriers, producteurs. Cette trinité se retrouve dans les trois ordres et jusque dans nos classes sociales.",
    n: ["société", "mythe", "classes sociales"] }
]},
{ id: "teilhard", nom: "Teilhard de Chardin", dates: "1881 – 1955", courant: "Philosophie chrétienne",
  intro: "La noosphère.",
  theses: [
  { t: "La noosphère", s: "2026-09-07", k: "cours",
    x: "La Terre recouverte par la pensée comme un réseau neuronal : réconciliation du darwinisme et du christianisme, l’humanité ayant un rôle dans l’accomplissement de l’univers.",
    n: ["évolution", "religion", "humanité"] }
]},
{ id: "husserl", nom: "Husserl", dates: "1859 – 1938", courant: "Phénoménologie",
  intro: "Contre la réduction objectivante.",
  theses: [
  { t: "« Une science de faits ne donne qu’une humanité de faits »", s: "2026-10-05", k: "cours", o: "La Crise des sciences européennes",
    x: "S’oppose à la dissolution de la spécificité de l’homme dans les sciences.",
    n: ["science", "humanité", "sens"] }
]},
{ id: "jacob", nom: "François Jacob", dates: "1920 – 2013", courant: "Biologie",
  intro: "Le point de vue naturaliste.",
  theses: [
  { t: "La souris, la mouche et l’homme", s: "2026-09-28", k: "cours", o: "La Souris, la mouche et l’homme",
    x: "Nous sommes faits des mêmes briques moléculaires qu’une mouche : l’humanité n’a pas de privilège, ce qui ruine sa prétention. C’est le caractère empirique chez Kant.",
    n: ["science", "animal", "biologie", "nature"] }
]},
{ id: "taine", nom: "Hippolyte Taine", dates: "1828 – 1893", courant: "Déterminisme",
  intro: "La race, le milieu, le moment.",
  theses: [
  { t: "« Le vice et la vertu sont des produits, comme le vitriol et le sucre »", s: "2026-10-05", k: "cours", o: "Histoire de la littérature anglaise",
    x: "Tout s’explique par la race, le milieu et le moment : réduction de l’homme à son caractère empirique.",
    n: ["déterminisme", "morale", "science"] }
]},
{ id: "elias", nom: "Norbert Elias", dates: "1897 – 1990", courant: "Sociologie",
  intro: "Processus de civilisation.",
  theses: [
  { t: "Civilisation et décivilisation", s: "2026-09-21", k: "cours",
    x: "Montre ce que Montaigne ne voit pas : une progression graduelle vers la cruauté est possible, la violence n’est pas seulement extérieure à l’homme.",
    n: ["civilisation", "violence", "cruauté"] }
]},
{ id: "nicole", nom: "Pierre Nicole", dates: "1625 – 1695", courant: "Jansénisme",
  intro: "L’amour-propre police les sociétés.",
  theses: [
  { t: "L’amour-propre éclairé", s: "2026-11-02", k: "cours", o: "De la charité et de l’amour-propre",
    x: "L’amour-propre suffit à rendre les sociétés policées, même vides de charité : ce n’est pas en voulant le bien que les hommes font le bien (rapproché du peuple de démons kantien).",
    n: ["société", "égoïsme", "morale"] }
]},
{ id: "leibniz", nom: "Leibniz", dates: "1646 – 1716", courant: "Rationalisme",
  intro: "Règne de la nature et règne de la grâce.",
  theses: [
  { t: "Le règne de la grâce", s: "2026-11-02", k: "cours", o: "Principes de la nature et de la grâce",
    x: "Cité terrestre (nature) et cité céleste (grâce), où toutes les actions ont des répercussions. Kant sécularise ce règne en règne des fins. Leibniz rêvait aussi d’un langage universel pour résoudre les différends.",
    n: ["règne des fins", "Dieu", "communauté"] }
]},
{ id: "jullien", nom: "François Jullien", dates: "né en 1951", courant: "Philosophie comparée",
  intro: "Des situations où l’humanité se manifeste.",
  theses: [
  { t: "L’enfant qui tombe dans le puits", s: "2026-11-02", k: "cours",
    x: "Il y a des situations où l’humanité se manifeste : on ne peut pas ne pas sauver l’enfant.",
    n: ["humanité", "pitié", "universel"] },
  { t: "La grandeur de l’Occident : les droits de l’homme", s: "2026-12-07", k: "cours",
    x: "La grandeur de l’Occident tient au développement des droits de l’homme : c’est la seule civilisation qui ait produit les éléments de sa propre critique. Jullien distingue aussi l’uniforme et le divers.",
    n: ["droits de l’homme", "culture", "universel", "diversité"] }
]},
{ id: "communautariens", nom: "Les communautariens", dates: "XXe – XXIe s.", courant: "Philosophie politique",
  intro: "Critiques de l’universalisme abstrait.",
  theses: [
  { t: "Contre la vision désincarnée de l’humanité", s: "2026-11-02", k: "cours",
    x: "Contre Rawls (principe de liberté, principe de différence), les libéraux auraient une vision désincarnée de l’humanité. Fragmentation et « archipélisation » (Fourquet). À rapprocher de l’éthique du care.",
    n: ["universel", "identité", "communauté", "politique"] },
  { t: "La pensée décoloniale", s: "2026-11-02", k: "cours",
    x: "La colonisation s’est faite au nom de l’humanité : l’humanisme serait un masque, il faudrait décoloniser la raison. Le cours souligne sa fascination pour l’irrationnel. Si l’on nie la possibilité de se mettre à la place de l’autre, on enferme chacun dans son identité (exemple de Philadelphia).",
    n: ["colonisation", "humanisme", "identité", "universel"] }
]},
{ id: "vilmer", nom: "Jean-Baptiste Jeangène Vilmer", dates: "né en 1975", courant: "Relations internationales",
  intro: "La guerre au nom de l’humanité.",
  theses: [
  { t: "La guerre au nom de l’humanité", s: "2026-11-02", k: "cours", o: "La Guerre au nom de l’humanité",
    x: "Les grandes guerres ont été faites au nom de l’humanité : paradoxe du point de vue kantien. Carl Schmitt critiquait déjà ces guerres (à citer avec prudence).",
    n: ["guerre", "humanité", "humanitaire"] }
]},
{ id: "malherbe", nom: "Jean-François Malherbe", dates: "né en 1950", courant: "Éthique",
  intro: "La disparition de l’humanité dans la maladie.",
  theses: [
  { t: "Alzheimer et la reconnaissance", s: "2026-10-12", k: "cours", o: "Alzheimer, la vie, la mort, la reconnaissance (2015)",
    x: "La disparition de l’humanité n’est pas seulement physique : c’est se vider de sa personnalité et de sa capacité d’être en relation avec autrui.",
    n: ["maladie", "personne", "reconnaissance", "autrui"] }
]},
{ id: "nancy", nom: "Jean-Luc Nancy", dates: "1940 – 2021", courant: "Philosophie contemporaine",
  intro: "Vivre avec le cœur d’un autre.",
  theses: [
  { t: "L’Intrus : la greffe", s: "2026-10-12", k: "cours", o: "L’Intrus",
    x: "La greffe, rendue possible par la mort cérébrale, fait d’autrui un moyen pour vivre : elle oblige à repenser le rapport fin / moyen.",
    n: ["corps", "greffe", "fin", "moyen", "autrui"] }
]},
{ id: "spinoza", nom: "Spinoza", dates: "1632 – 1677", courant: "Rationalisme",
  intro: "Contre la politique des passions tristes.",
  theses: [
  { t: "Les passions tristes", s: "2026-09-07", k: "cours",
    x: "Agir sur la peur, c’est jouer sur les passions tristes, qui réduisent la puissance d’agir et préparent à accepter toute domination. Objection à l’heuristique de la peur de Jonas.",
    n: ["peur", "passions", "domination", "politique"] }
]},
{ id: "de-maistre", nom: "Joseph de Maistre", dates: "1753 – 1821", courant: "Contre-révolution",
  intro: "« L’homme n’existe pas ».",
  theses: [
  { t: "« Je n’ai jamais vu d’homme »", s: "2026-09-01", k: "cours", o: "Considérations sur la France",
    x: "Il n’y a que des Français, des Italiens, etc. : rejet de l’universel abstrait des droits de l’homme.",
    n: ["universel", "droits de l’homme", "nation"] },
  { t: "« L’histoire est la politique expérimentale »", s: "2026-11-16", k: "cours",
    x: "Ce n’est pas à la raison de dire comment former les sociétés. Avec Bonald, de Maistre représente l’école rétrograde : l’humanité ne peut former un ordre stable sans référence à une transcendance religieuse ; la seule ouverture est Dieu, non l’humanité. Comte s’en inspire pour penser l’ordre, mais reste dans l’immanence.",
    n: ["histoire", "politique", "religion", "Dieu"] }
]},
{ id: "lacan", nom: "Lacan", dates: "1901 – 1981", courant: "Psychanalyse",
  intro: "« La femme n’existe pas ».",
  theses: [
  { t: "« La femme n’existe pas »", s: "2026-09-21", k: "cours", o: "Séminaire XX, Encore",
    x: "On ne sait pas si toute femme est castrée, alors que l’homme l’est : il est du côté de l’universel. Les féministes l’ont lu comme « aucune femme n’est pareille », ce qui affadit l’énoncé : Lacan permet aussi de critiquer l’universel.",
    n: ["femme", "universel"] }
]},
{ id: "fourquet", nom: "Jérôme Fourquet", dates: "né en 1973", courant: "Sociologie politique",
  intro: "L’archipel français.",
  theses: [
  { t: "L’archipélisation", s: "2026-11-02", k: "cours",
    x: "Fragmentation du territoire en communautés selon les affinités. Le cours cite aussi Homo occidentalis à propos de la société de consommation où l’on croit que tout est donné.",
    n: ["société", "identité", "communauté", "consommation"] },
  { t: "L’homme sans dette, stade suprême de l’individualisme", s: "2026-11-09", k: "cours", o: "Homo occidentalis (attribution à confirmer)",
    x: "L’homme occidental contemporain est un homme sans dette : tout repose sur lui (« moi, mon chat et mon poisson rouge »). La mort nous renvoie à nous-mêmes : l’augmentation de la crémation traduit la conscience que les hommes ont de leur disparition. À opposer à Comte, pour qui l’individu est toujours endetté envers les morts.",
    n: ["individu", "dette", "mort", "modernité"] }
]},
/* ---------------------- auteurs issus des colles ---------------------- */
{ id: "porphyre", nom: "Porphyre", dates: "v. 234 – 305", courant: "Néoplatonisme",
  intro: "L’arbre de Porphyre hiérarchise genres, espèces et individus.",
  theses: [
  { t: "L’arbre de Porphyre", k: "colle", col: "animalite-humanite/0/0", o: "Isagoge",
    x: "Les concepts s’emboîtent selon leur extension et leur compréhension : tout genre englobe les genres subordonnés et les espèces ; chaque espèce se forme par un genre prochain et une différence spécifique. L’homme est un « animal raisonnable » : « animal » est le genre, « raisonnable » la différence spécifique.",
    n: ["animal", "genre", "espèce", "définition", "universel"] }
]},
{ id: "lucrece", nom: "Lucrèce", dates: "v. 98 – 55 av. J.-C.", courant: "Épicurisme",
  intro: "Le récit de l’hominisation comme humanisation, sans intervention divine.",
  theses: [
  { t: "De l’animalité primitive à la culture", k: "colle", col: "animalite-humanite/1/1", o: "De la nature, V",
    c: "l’usage des cabanes, des peaux et du feu",
    x: "Les premiers hommes, sans feu ni maison, chassent les bêtes féroces qui les chassent. Par les cabanes, les peaux et le feu, les amours deviennent personnelles (la « Vénus domestique »), les corps s’amollissent, la violence est canalisée par l’amitié. L’animalité est dispersion ; l’humanité organise cette dispersion en « série des générations ». Le récit est aussi évoqué en cours comme modèle du récit standard des origines.",
    n: ["animal", "origine", "culture", "nature", "amitié"] }
]},
{ id: "diderot", nom: "Diderot", dates: "1713 – 1784", courant: "Lumières",
  intro: "La gradation de sens entre bête, animal et brute.",
  theses: [
  { t: "Bête, animal, brute", k: "colle", col: "animalite-humanite/1/0", o: "Encyclopédie, article « Bête, animal, brute »",
    c: "Brute est un terme de mépris qu’on n’applique aux bêtes et à l’homme qu’en mauvaise part.",
    x: "Ce n’est pas l’animal qui est connoté négativement, mais la brute : la bête considérée comme affranchie des lois de la raison et de l’honnêteté. La véritable opposition n’est pas entre l’homme et l’animal, mais entre animalité et humanité.",
    n: ["animal", "brutalité", "langage", "raison"] }
]},
{ id: "zola", nom: "Zola", dates: "1840 – 1902", courant: "Naturalisme",
  intro: "Le fonds pulsionnel de la « bête humaine ».",
  theses: [
  { t: "La bête humaine", k: "colle", col: "animalite-humanite/1/0", o: "La Bête humaine",
    x: "La « bête » signifie l’absence de médiation, l’incapacité de différer la satisfaction de la pulsion. Jacques Lantier, produit de l’hérédité, est décrit avec sa cousine Flore comme une « bête enragée » ivre du désir de tuer, parent des « loups mangeurs d’hommes ».",
    n: ["animal", "pulsion", "violence", "hérédité"] }
]},
{ id: "klemperer", nom: "Victor Klemperer", dates: "1881 – 1960", courant: "Philologie",
  intro: "La langue nazie animalise l’ennemi.",
  theses: [
  { t: "L’animalisation de l’ennemi par la langue", k: "colle", col: "animalite-humanite/2/1", o: "LTI, la langue du Troisième Reich (1947)",
    x: "La novlangue nazie parle de parasites, de rats, de poux pour présenter la persécution comme une œuvre hygiénique. Il est incongru de faire de l’animal un homme, mais possible de faire de l’homme un animal.",
    n: ["animal", "déshumanisation", "langage", "totalitarisme"] }
]},
{ id: "levinas", nom: "Levinas", dates: "1906 – 1995", courant: "Phénoménologie, éthique",
  intro: "Le chien Bobby, « dernier kantien » d’Allemagne.",
  theses: [
  { t: "Bobby, le dernier kantien d’Allemagne", k: "colle", col: "animalite-humanite/2/1", o: "Difficile liberté, « Nom d’un chien ou le droit naturel »",
    x: "Le racisme enferme chacun dans une espèce sans possibilité d’en sortir : les bourreaux reproduisent avec les prisonniers le partage entre l’homme et les autres animaux. Seul le chien Bobby reconnaît la dignité des prisonniers : il voit l’homme avant le maître, quand les tortionnaires ne voient que le moyen.",
    n: ["animal", "dignité", "déshumanisation", "racisme", "autrui"] }
]},
{ id: "helvetius", nom: "Helvétius", dates: "1715 – 1771", courant: "Lumières, matérialisme",
  intro: "La toute-puissance de l’éducation.",
  theses: [
  { t: "« L’éducation fait danser l’ours »", s: "2026-10-12", k: "cours", o: "De l’homme (1773)",
    x: "Il n’est rien d’impossible à l’éducation.",
    n: ["éducation", "animal", "perfectibilité"] }
]},
{ id: "saint-simon", nom: "Saint-Simon", dates: "1760 – 1825", courant: "Socialisme utopique, industrialisme",
  intro: "Maître de Comte : réorganiser la société post-révolutionnaire par l’industrie.",
  theses: [
  { t: "« Le gouvernement des principes remplacera celui des hommes »", s: "2026-11-09", k: "cours", o: "Le Nouveau Christianisme",
    x: "Il faut réorganiser la société post-révolutionnaire pour privilégier la paix : l’état industriel est l’état définitif de l’humanité. Il est temps de réaliser matériellement les promesses du christianisme, en produisant des biens pour les masses les plus nécessiteuses, par l’alliance du travail et du capital (socialisation des moyens de production par le haut, propriété respectée). Ses disciples (Bazard, Enfantin) critiqueront le salariat.",
    n: ["politique", "travail", "religion", "progrès"] }
]},
{ id: "bonald", nom: "Louis de Bonald", dates: "1754 – 1840", courant: "Contre-révolution",
  intro: "Penseur de l’école rétrograde dont Comte reprend l’idée d’ordre.",
  theses: [
  { t: "Une transcendance dans l’immanence", s: "2026-11-16", k: "cours",
    x: "L’homme est totalement immanent à sa société, mais la famille étant à l’image de Dieu, il y a une transcendance dans l’immanence. Dieu a donné le langage à l’homme, et avec lui les premières vérités.",
    n: ["religion", "société", "langage", "Dieu"] }
]},
{ id: "popper", nom: "Karl Popper", dates: "1902 – 1994", courant: "Épistémologie",
  intro: "Critique de l’idée de lois de l’histoire et de vérités scientifiques définitives.",
  theses: [
  { t: "« La science doit détruire l’idole de la vérité »", s: "2026-11-16", k: "cours", o: "La Logique de la découverte scientifique",
    x: "Les théories scientifiques ne sont que corroborées, jamais définitivement vraies : la science remplace des théories insatisfaisantes par d’autres. Il est donc vain de fonder une sociocratie ou une épistémocratie sur la science (contre Comte) ; Popper conteste aussi l’existence de lois de la physique sociale. Contre Lévi-Strauss (La Connaissance objective) : si la structure est partout, elle n’est nulle part.",
    n: ["science", "vérité", "histoire", "connaissance"] }
]},
{ id: "sartre", nom: "Sartre", dates: "1905 – 1980", courant: "Existentialisme",
  intro: "L’homme comme pour-soi, néant qui se nie sans cesse ; une lecture contestée de Heidegger.",
  theses: [
  { t: "L’en-soi et le pour-soi : être homme, c’est se nier sans cesse", s: "2026-11-23", k: "cours", o: "L’Être et le néant",
    a: "Ne JAMAIS citer L’Existentialisme est un humanisme dans une copie.",
    x: "L’en-soi est tout ce qui ne relève pas de la conscience ; le pour-soi, la conscience, est un néant : pour me rapporter au monde, il faut que je ne sois pas au monde. Être homme, c’est se nier en permanence pour s’affirmer ; tant que je suis, je peux me changer : c’est la liberté. Sources : une lecture (fautive) de Heidegger et les cours de Kojève sur Hegel (le temps est « l’être qui est en tant qu’il n’est pas et qui n’est pas en tant qu’il est »). La mort est irréalisable : impossible de l’intégrer dans mon existence. Cf. la citation du polycopié : « nous sommes sur un plan où il n’y a que des hommes ».",
    n: ["néant", "liberté", "conscience", "temps", "mort"] }
]},
{ id: "arendt", nom: "Hannah Arendt", dates: "1906 – 1975", courant: "Philosophie politique",
  intro: "L’humanité comme espace public de la parole et lien entre les générations.",
  theses: [
  { t: "La barbarie, c’est penser que le monde commence avec soi", s: "2026-11-16", k: "cours",
    x: "Penser l’humanité à partir de soi seul, c’est le début de la barbarie (à opposer à l’idée comtienne de dette envers les morts, et à Spengler).",
    n: ["barbarie", "histoire", "mémoire"] },
  { t: "L’humanité, espace public de la parole : « la science a perdu le monde »", s: "2026-11-23", k: "cours", o: "Condition de l’homme moderne",
    x: "La parole est dialogue et crée un lien entre les générations humaines : elle fonde l’historicité et inscrit l’homme dans l’espace public, ce que la définition de l’homme comme animal rationnel efface. L’humanité est un espace public où les hommes se définissent par le débat et le langage ; contre Heidegger, l’œuvre ne suffit pas, il faut aussi l’espace public.",
    n: ["langage", "politique", "histoire", "science"] }
]},
{ id: "dilthey", nom: "Wilhelm Dilthey", dates: "1833 – 1911", courant: "Herméneutique, sciences de l’esprit",
  intro: "Distingue les sciences de la nature, qui expliquent, et les sciences de l’esprit, qui comprennent.",
  theses: [
  { t: "Expliquer et comprendre : contre le réductionnisme", s: "2026-11-30", k: "cours", o: "Introduction aux sciences de l’esprit",
    x: "La métaphysique n’a plus de valeur, mais le naturalisme est stérile (contre Taine : tout s’expliquerait par la race, le milieu, le moment). Dilthey distingue expliquer (erklären) et comprendre (verstehen), sans les opposer : comprendre, c’est se mettre à la place de celui qui a fait quelque chose, d’où le rôle de la psychologie, de la sympathie et de l’identification (pour comprendre la poésie lyrique, il faut être passé par des états émotifs). C’est un individualisme méthodologique, applicable aux individus et aux cultures. Limite : le formalisme du droit romain a une origine religieuse, mais l’organisation du système est indépendante de toute psyché.",
    n: ["sciences humaines", "méthode", "sympathie", "esprit"] }
]},
{ id: "derrida", nom: "Jacques Derrida", dates: "1930 – 2004", courant: "Déconstruction",
  intro: "Critique de Lévi-Strauss : l’ethnocentrisme paradoxal de l’ethnologue.",
  theses: [
  { t: "L’ethnocentrisme paradoxal de Lévi-Strauss : archi-écriture et différance", s: "2026-11-30", k: "cours", o: "De la grammatologie",
    x: "Derrida conteste l’opposition entre parole et écriture et la primauté de la pensée sur la parole. Chez Saussure, un signe n’a de sens que par rapport aux autres : il n’y a pas de signe premier, seulement un espacement, l’écart (la « différance ») ; chez Derrida, contrairement à Lévi-Strauss, il n’y a plus d’origine. En définissant l’ethnologie comme science des peuples sans écriture et en associant parole, nature et pureté, Lévi-Strauss reproduit la hiérarchie qu’il veut contester ; il extorque par la ruse les noms propres (violence symbolique). Filiation rousseauiste : présence, fraternité, éros innocent, désir d’immédiateté.",
    n: ["langage", "ethnocentrisme", "origine", "différence"] }
]},
{ id: "levy-bruhl", nom: "Lucien Lévy-Bruhl", dates: "1857 – 1939", courant: "Ethnologie",
  intro: "La thèse d’une mentalité primitive « prélogique », réfutée par Lévi-Strauss.",
  theses: [
  { t: "La mentalité prélogique", s: "2026-11-30", k: "cours", o: "La Mentalité primitive ; L’Âme primitive",
    x: "Dans la pensée « prélogique », l’association des idées l’emporte sur la pensée scientifique : les espèces d’hommes seraient les Blancs, les Noirs, les crocodiles et les Portugais. Lévi-Strauss y oppose la pensée sauvage comme science du concret : le vrai problème est la compréhension du cerveau humain.",
    n: ["primitif", "science", "raison"] }
]},
{ id: "douglas", nom: "Mary Douglas", dates: "1921 – 2007", courant: "Anthropologie",
  intro: "Le pur et l’impur : ce qui n’a pas sa place.",
  theses: [
  { t: "L’impur est ce qui n’a pas sa place", s: "2026-11-30", k: "cours", o: "De la souillure",
    x: "Dans le judaïsme antique, on ne peut consommer de poissons qui marchent : ils sont impurs parce qu’ils ne font pas sens, n’ont pas leur place dans la classification. De même pour l’exclusion des femmes qui ont accouché ou du sang menstruel. L’humanité crée des interdits pour se mettre à distance d’elle-même et définir des catégories (tabou, propitiatoire, apotropaïque).",
    n: ["religion", "corps", "femme", "culture"] }
]},
{ id: "heritier", nom: "Françoise Héritier", dates: "1933 – 2017", courant: "Anthropologie",
  intro: "Elle intègre le corps dans l’analyse des catégories du masculin et du féminin.",
  theses: [
  { t: "Le corps et la valence différentielle des sexes", s: "2026-11-30", k: "cours", o: "Masculin / Féminin, I",
    x: "Contrairement à Lévi-Strauss, Héritier intègre la dimension corporelle : les fluides qui sortent du corps. Deux scandales : devoir passer par les femmes pour se reproduire ; le sang des blessures s’explique, non le sang menstruel. Le pur et l’impur sont ce que l’on projette sur le monde et sur les êtres.",
    n: ["femme", "corps", "genre", "culture"] }
]},
{ id: "caillois", nom: "Roger Caillois", dates: "1913 – 1978", courant: "Sociologie, essai",
  intro: "Critique du relativisme de Lévi-Strauss.",
  theses: [
  { t: "Illusions à rebours : contre le relativisme de Lévi-Strauss", s: "2026-12-07", k: "cours", o: "Illusions à rebours",
    x: "Lévi-Strauss, proche des surréalistes à ses débuts, critique-t-il l’Occident ? Peut-on mettre toutes les sociétés au même niveau ? L’efficacité symbolique du chamane lors d’un accouchement ne vaut pas les antalgiques. L’intelligence de sociétés capables d’élaborer des règles de parenté complexes est-elle une supériorité, ou une manière de se développer à la place de la technique ? Lévi-Strauss prendra ces critiques en compte.",
    n: ["relativisme", "culture", "progrès", "technique"] }
]},
{ id: "spengler", nom: "Oswald Spengler", dates: "1880 – 1936", courant: "Philosophie de l’histoire",
  intro: "La thèse de la différence : autant de cultures, autant d’humanités.",
  theses: [
  { t: "« L’humanité est un concept zoologique ou un mot vide de sens »", s: "2026-12-07", k: "cours", o: "Le Déclin de l’Occident",
    c: "L’« humanité » est un concept zoologique ou un mot vide de sens.",
    x: "Thèse de la différence, qui nie l’unité de l’humanité en amont : autant de cultures, autant d’humanités, qui germent, mûrissent, se fanent et disparaissent selon des cycles (« il n’y a pas d’“humanité” vieillissante »). L’Occident a une âme faustienne : hypertrophie du sujet dans son rapport au monde. Paradoxe : Spengler refuse de penser l’humanité de façon zoologique, mais utilise lui-même des concepts biologiques.",
    n: ["humanité", "culture", "histoire", "pluralité"] }
]},
{ id: "plotin", nom: "Plotin", dates: "205 – 270", courant: "Néoplatonisme",
  intro: "La tentation escapiste : sauver son âme en retournant à l’Un.",
  theses: [
  { t: "La tentation escapiste : l’âme doit retrouver sa vraie patrie", s: "2026-12-07", k: "cours", o: "Ennéades",
    a: "Le système des hypostases est à savoir, mais inutile d’en parler dans une copie.",
    x: "L’Odyssée est l’image du transit de l’âme, qui doit retrouver sa vraie patrie, le monde intelligible : le salut se fait par la pratique de la philosophie (vertus théoriques et pratiques). Les trois hypostases : de l’Un, source inépuisable de lumière, émane l’Intellect, qui n’existe qu’en se tournant vers sa source, puis l’Âme universelle, l’âme du monde, les âmes individuelles et la matière (procession et conversion). Selon Porphyre, Plotin refusait qu’on fasse son portrait, pour ne pas se rattacher à la mortalité.",
    n: ["âme", "corps", "salut", "mortalité"] }
]},
{ id: "augustin", nom: "Saint Augustin", dates: "354 – 430", courant: "Christianisme, Pères de l’Église",
  intro: "Le salut de l’individu devient le salut du genre humain.",
  theses: [
  { t: "Les deux cités", s: "2026-12-07", k: "cours", o: "La Cité de Dieu",
    x: "Avec Augustin et le christianisme, le salut de l’homme individuel devient le salut du genre humain (catholique : universel), alors que chez Plotin seuls les sages sont associés à Dieu. Le chrétien vit dans la cité céleste et, parmi les païens, dans la cité terrestre : dualité indépassable. À partir du XIIe siècle, la cité terrestre devient un horizon valable pour le chrétien (reterritorialisation de la patrie), ce qui change le rapport de l’individu au collectif.",
    n: ["religion", "universel", "salut", "politique"] }
]},
{ id: "descartes", nom: "Descartes", dates: "1596 – 1650", courant: "Rationalisme",
  intro: "Le paradigme mécanique et le projet de maîtrise de la nature.",
  theses: [
  { t: "Le paradigme mécanique : « comme maîtres et possesseurs de la nature »", s: "2026-11-23", k: "cours", o: "Discours de la méthode, VI",
    x: "Il n’y a pas de différence entre l’animal et la machine ; le monde est une production qu’on pourra utiliser selon nos besoins. Selon son biographe Baillet, la mécanique devait permettre de soulager le travail humain. Pour Heidegger, c’est la métaphysique cartésienne du sujet certain de lui-même qui rend possible la technique moderne.",
    n: ["technique", "nature", "animal", "travail", "science"] }
]},
{ id: "bacon", nom: "Francis Bacon", dates: "1561 – 1626", courant: "Empirisme",
  intro: "Commander à la nature en lui obéissant.",
  theses: [
  { t: "« On ne commande à la nature qu’en lui obéissant »", s: "2026-11-23", k: "cours", o: "Novum Organum ; La Nouvelle Atlantide",
    c: "On ne commande à la nature qu’en lui obéissant.",
    x: "Dans La Nouvelle Atlantide, les hommes d’une île changent la nature à volonté, luttent contre les maladies et conservent leur nourriture : la science comme puissance sur la nature, que Heidegger rattachera à l’arraisonnement technique.",
    n: ["science", "technique", "nature"] }
]},
{ id: "voltaire", nom: "Voltaire", dates: "1694 – 1778", courant: "Lumières",
  intro: "Le polygénisme ironique, contre l’Église.",
  theses: [
  { t: "Le rejet ironique du monogénisme", s: "2026-11-09", k: "cours",
    x: "Pour contester l’Église, Voltaire considère que chaque population est une race (si deux populations étaient de même race, cela pourrait donner raison au récit biblique). Approche racialiste, mais il affirme aussi qu’on est capable de dépasser la fragmentation de l’humanité.",
    n: ["race", "religion", "espèce", "origine"] }
]},
{ id: "buffon", nom: "Buffon", dates: "1707 – 1788", courant: "Histoire naturelle",
  intro: "Le monogénisme : une seule espèce humaine.",
  theses: [
  { t: "La dégénération : une seule espèce", s: "2026-11-09", k: "cours", o: "Histoire naturelle",
    x: "Contre le polygénisme, Buffon soutient l’unité de l’espèce humaine, définie par l’interfécondité. Le concept de dégénération désigne une transformation (sous l’effet du climat), pas forcément une déperdition. Kant le suit, mais refuse l’idée qu’on puisse remonter à une couleur originelle.",
    n: ["espèce", "race", "nature", "origine"] }
]},
{ id: "foucault", nom: "Michel Foucault", dates: "1926 – 1984", courant: "Structuralisme, archéologie du savoir",
  intro: "La « mort de l’homme ».",
  theses: [
  { t: "La mort de l’homme", s: "2026-12-07", k: "cours", o: "Les Mots et les Choses ; La Volonté de savoir",
    x: "La « mort de l’homme » signifie que les systèmes qui permettent de penser l’homme se modifient, non que l’homme disparaît : même contresens que sur la « dissolution de l’homme » chez Lévi-Strauss. Dans La Volonté de savoir, Foucault conteste le discours de l’interdiction du sexe.",
    n: ["humanisme", "sciences humaines", "histoire"] }
]}
];

/* ============================ QUESTIONS ============================
   Rubrique « Questions » du cours. statut : "a-poser" | "posee" | "repondue"
   ==================================================================== */
const QUESTIONS = [
  { s: "2026-09-07", statut: "repondue", auteur: "platon",
    q: "Dans l’argument du troisième homme, la self-prédication suppose que l’Idée de l’Homme est elle-même homme. Mais peut-on appeler « homme » une pure essence, alors qu’un homme concret a des déterminations particulières ?",
    r: "L’argument feint d’accepter le dualisme platonicien pour mieux le réfuter. Dire que l’homme est concret, c’est raisonner hors du cadre platonicien et aristotélicien : ni l’un ni l’autre ne nie l’individu concret, mais on ne peut penser que l’universel et le nécessaire. Même pour Aristote, ce qui fait que cet homme-ci est un homme, c’est la définition générale (animal raisonnable). Je connais ce qui fait de Socrate un homme, pas sa « socratité »." },
  { s: "2026-11-02", statut: "a-poser", auteur: "kant",
    q: "Vers la paix perpétuelle : les notes rangent la publicité, la non-ingérence et l’interdiction de l’espionnage parmi les articles « à valeur immédiate », et les armées permanentes et les dettes de guerre parmi les articles « à réalisation ultérieure ». Pourriez-vous redonner la liste exacte des articles préliminaires et préciser lesquels sont immédiats et lesquels peuvent être différés ?" },
  { s: "2026-11-02", statut: "a-poser", auteur: "kant",
    q: "Le cours du 02/11 dit que « pour Kant, on ne peut pas avoir de morale sans Dieu », alors que celui du 12/10 dit qu’on peut avoir une morale sans Dieu et que l’idée de Dieu renforce seulement la moralité. Comment concilier ces deux affirmations (rôle exact du postulat de Dieu) ?" },
  { s: "2026-11-02", statut: "a-poser", auteur: "kant",
    q: "Le « peuple de démons » : pourriez-vous préciser la thèse de Kant (le problème de l’institution de l’État serait soluble même pour des démons « pourvu qu’ils aient de l’entendement ») et pourquoi le cours la distingue de la harangue de Sade dans La Philosophie dans le boudoir ?" },
  { s: "2026-11-02", statut: "a-poser", auteur: "kant",
    q: "Homo occidentalis est attribué à Jérôme Fourquet le 12/10 et à « Ravinovitch » le 02/11 : quel est l’auteur exact ? Et quel est le lien entre l’exemple de Tolstoï (Maître et serviteur, la gangrène) et l’homme comme fin ultime de la nature ?" },
  { s: "2026-11-02", statut: "a-poser", auteur: "kant",
    q: "Kant juge la Révolution en spectateur et « s’en tient à 1789 ». Mais Le Conflit des facultés paraît en 1798, après la Terreur : comment Kant peut-il maintenir son enthousiasme en connaissant 1793 ?" },
  { s: "2026-12-07", statut: "a-poser", auteur: "levi-strauss",
    q: "Parmi les critères de jugement d’une société chez Lévi-Strauss, le cours cite la Chine et la politique de l’enfant unique. Race et histoire datant de 1952, cet exemple est-il de Lévi-Strauss lui-même, ou est-ce une actualisation de votre part ? Quel exemple citer dans une copie ?" },
  { s: "2026-12-07", statut: "a-poser", auteur: "levi-strauss",
    q: "Dans les critiques adressées à Lévi-Strauss, j’ai noté que Ricœur parle de « kantisme combinatoire ». S’agit-il bien de la formule « un kantisme sans sujet transcendantal » (Le Conflit des interprétations) ? Et dans L’Homme nu, de quoi Lévi-Strauss reconnaît-il « l’absolue supériorité » ?" },
  { s: "2026-12-07", statut: "a-poser", auteur: "augustin",
    q: "Dans le passage sur le christianisme, mes notes attribuent à Paul la formule « je ne suis pas venu faire la loi, mais pour l’abolir ». Le texte de Matthieu (5, 17) dit au contraire « je ne suis pas venu abolir, mais accomplir » : quelle est la bonne formule et quelle idée vouliez-vous illustrer sur la loi et l’universalisme ?" },
  { s: "2026-12-07", statut: "a-poser", auteur: "plotin",
    q: "À propos de la tentation escapiste et de la « conversion du salut individuel au salut collectif » en Occident, vous avez cité « après nous le déluge » : de qui est cette formule et quel lien faites-vous avec Plotin et Augustin ?" },
  { s: "2026-12-07", statut: "a-poser", auteur: "platon",
    q: "La partie « I. Penser l’humanité » (l’homme c’est l’âme, l’animal raisonnable, avec le plan qui suit) appartient-elle au cours du 07/12, ou s’agit-il du plan général de la deuxième partie du cours ? La numérotation (1.3 L’homme, l’ange, la bête ; 2.1 La substance pensante…) n’est pas claire dans mes notes." }
];

/* ========================= SUJETS DE COLLE =========================
   Un objet par sujet. Plan : parties (I, II, III) > sous-parties (§1, §2, §3).
   Chaque sous-partie : titre, idee (idée directrice), refs [{ auteur, oeuvre, these }],
   exemple, defs [{ terme, def }] (définitions importantes, facultatif).
   ==================================================================== */
const COLLES = [
{ id: "animalite-humanite", titre: "Animalité et humanité", source: "Corrigé du professeur",
  refsPossibles: [
    "Gombrowicz, Journal : la rencontre de la « vachéité »",
    "Burroughs, le mythe de Tarzan : une fusion imaginaire de l’humanité et de l’animalité"
  ],
  parties: [
  { num: "I", titre: "L’animalité, concept au second degré formé à partir d’« animal », comme « humanité » à partir d’« homme »",
    sous: [
    { num: "§1", titre: "Animal et animalité",
      idee: "Le langage permet de former des concepts de plus en plus généraux. « Animal » est déjà un terme général (le lion, la gazelle sont des animaux) ; « animalité » est un terme abstrait formé à partir d’animal pour signifier l’appartenance d’une série d’êtres à un ensemble, à une hiérarchie logique et ontologique. L’animalité n’est pas redondante : elle ne se divise pas à son tour en espèces.",
      refs: [{ auteur: "Porphyre", oeuvre: "Isagoge (introduction aux Catégories d’Aristote)",
        these: "L’arbre de Porphyre emboîte les concepts selon leur extension et leur compréhension : tout genre englobe les genres subordonnés et les espèces ; chaque espèce se forme par un genre prochain et une différence spécifique. L’homme est un « animal raisonnable » : « animal » est le genre, « raisonnable » la différence spécifique (pensée et langage articulé)." }],
      exemple: "La substance se divise en substance matérielle et immatérielle, la substance matérielle en corps animé et inanimé, etc. C’est sur ce modèle qu’on forme les concepts d’humanité et d’animalité.",
      defs: [
        { terme: "Genre", def: "Ce qui est commun à plusieurs espèces et les englobe." },
        { terme: "Différence spécifique", def: "Ce qui, ajouté au genre prochain, forme l’espèce (pour l’homme : « raisonnable »)." },
        { terme: "Extension / compréhension", def: "L’extension est l’ensemble des êtres auxquels un concept s’applique ; la compréhension est l’ensemble des caractères qui le définissent." }
      ] },
    { num: "§2", titre: "Le caractère opératoire du concept d’animalité",
      idee: "L’animalité permet à la pensée d’organiser la pluralité des formes de vie animale sans prendre un concept pour un être. Paradoxe : ce concept très abstrait évite de confondre « l’animal » avec une espèce, l’animal en soi avec cet animal-ci. Il protège contre la tentation platonicienne de redoubler le monde des existences par celui des essences. C’est aussi une économie de mots.",
      refs: [{ auteur: "Aristote", oeuvre: "Métaphysique (argument du troisième homme)",
        these: "Contre la participation platonicienne (le loup sensible participe du loup en soi), si l’Idée unifie une multiplicité, il faut une autre Idée pour unifier l’Idée et cette multiplicité, à l’infini. Il est plus économique de poser que l’animal en soi n’existe pas : il n’existe que des individus (substances premières) ; l’universel (substance seconde) est dégagé par l’esprit et immanent aux formes animales." }],
      exemple: "Le loup : pour Platon, le loup qui existe ici et maintenant participe du loup intelligible ; pour Aristote, inutile de séparer la définition du loup des loups particuliers.",
      defs: [
        { terme: "Réaliser une abstraction", def: "Prendre un concept pour un être existant, piège que tend l’abstraction du langage." },
        { terme: "Substance première / seconde", def: "La substance première est l’individu réel ; la substance seconde est l’universel, la définition dégagée par l’esprit." }
      ] },
    { num: "§3", titre: "Problème : un concept abstrait, sans valeur scientifique, à usage polémique",
      idee: "1° L’animalité évite de confondre l’animal et un animal, mais ne donne aucune connaissance déterminée. Il ne faut pas confondre concept universel et concept abstrait : l’universel est déterminant parce que discriminant (coextensif à une classe) ; l’animalité, formée à partir d’« animal » qui n’est pas un concept scientifique, n’apparaît dans aucune taxonomie. 2° Formée comme « humanité », elle signifie pourtant le contraire : parler de l’animalité d’un homme, c’est dire qu’il ne correspond pas à son essence.",
      refs: [{ auteur: "Taxonomie moderne", oeuvre: "Classification du vivant",
        these: "La science classe par domaine, règne, embranchement, classe, ordre, famille, genre et espèce, sans jamais passer par le concept d’animalité." }],
      exemple: "Les mammifères : vertébrés, vivipares, à mamelles, cœur à quatre cavités, respiration pulmonaire, et seulement eux (universalité coextensive à une classe). L’écureuil roux : règne animal, embranchement des chordés, ordre des rongeurs, famille des sciuridés, genre Sciurus, espèce Sciurus vulgaris.",
      defs: [
        { terme: "Concept universel", def: "Concept déterminant et discriminant : il vaut pour tous les êtres d’une classe et seulement pour eux." },
        { terme: "Concept abstrait", def: "Concept formé à partir d’un terme général, sans pouvoir discriminant ni valeur scientifique." }
      ] }
    ] },
  { num: "II", titre: "L’animalité de l’homme n’a rien à voir avec le concept général d’animalité : c’est ce dont l’homme doit se détacher, en lui et hors de lui",
    sous: [
    { num: "§1", titre: "Comparaison des concepts d’animalité et d’humanité",
      idee: "L’homme et l’animal ne s’opposent pas : « animal » entre dans la définition de l’homme (animal raisonnable, ou animal issu de l’évolution). L’animal s’oppose au végétal et au minéral (les trois règnes). La véritable opposition est entre animalité et humanité : une vie conduite par les pulsions et l’instinct contre une vie fondée sur la détermination de soi par soi, l’autocontrainte.",
      refs: [
        { auteur: "Diderot", oeuvre: "Encyclopédie, article « Bête, animal, brute »",
          these: "Ce n’est pas l’animal qui est connoté négativement, mais la brute : « terme de mépris qu’on n’applique aux bêtes et à l’homme qu’en mauvaise part », la bête « affranchie des lois de la raison et de l’honnêteté »." },
        { auteur: "Zola", oeuvre: "La Bête humaine",
          these: "La « bête » concentre ce que signifiait la brutalité : l’absence de médiation, l’incapacité de différer la satisfaction de la pulsion. Parler de « bête humaine » rappelle un fonds pulsionnel présent en l’homme et opposé à son humanité." }
      ],
      exemple: "Jacques Lantier, produit de la misère et de l’alcoolisme de ses parents : face à sa cousine Flore, Zola le dit « haletant », plein de « fureur » et de « férocité », « bête enragée » ivre du désir de tuer, apparenté aux « loups mangeurs d’hommes » (le loup-garou).",
      defs: [
        { terme: "Anthropocène", def: "Terme créé par Paul Crutzen (Nobel de chimie) : non pas un nouveau règne du vivant, mais une époque où l’homme interagit avec le climat." },
        { terme: "Brute / bête / bêtise", def: "La brutalité (de brute) est plus dégradante que la bêtise (de bête) ; selon les termes présents, le sens se redistribue." }
      ] },
    { num: "§2", titre: "La lutte de l’humanité contre l’animalité",
      idee: "L’animalité est le véritable contraire de l’humanité : l’homme ne parvient à son essence qu’en refoulant une partie de lui-même et en dominant les autres êtres. Le récit de l’hominisation est en même temps celui de l’humanisation : le passage de la nature à la culture.",
      refs: [{ auteur: "Lucrèce", oeuvre: "De la nature, V",
        these: "Sans intervention divine, l’homme dépasse progressivement sa condition animale primitive. Les premiers hommes, sans feu, sans maison, chassent les bêtes féroces qui les chassent. Par « l’usage des cabanes, des peaux et du feu », les amours deviennent personnelles (la « Vénus domestique »), les corps s’amollissent, la violence est canalisée par l’amitié et la concorde. L’animalité est dispersion ; l’humanité, par Vénus et les arts, organise cette dispersion en « série des générations »." }],
      exemple: "Le lien entre domus (la maison) et domestication : l’errance, la vulnérabilité face aux bêtes et la dépendance aux rythmes de la nature cessent avec l’habitat. Comme dans l’atomisme, un monde naît de la connexion régulière des atomes.",
      defs: [
        { terme: "Hominisation / humanisation", def: "L’hominisation est l’évolution biologique vers l’homme ; l’humanisation, le passage à la culture. Chez Lucrèce, les deux coïncident." }
      ] },
    { num: "§3", titre: "Problème : le prix du passage à la vie civilisée",
      idee: "Le récit de Lucrèce décrit un dressage par lequel l’homme intériorise la contrainte pour refouler son animalité. La culture fait des pulsions communes à l’homme et à l’animal un passé biologique honteux, à oublier ou à sublimer. Mais le refoulé fait retour : l’homme pourrait être capable d’animalité non par régression, mais par radicalisation de ses pulsions, sous la forme de conduites inhumaines sans rapport avec le comportement animal.",
      refs: [{ auteur: "La psychanalyse (Freud)", oeuvre: "",
        these: "Elle pense les mécanismes qui articulent psychisme et monde extérieur par le corps : la phobie projette à l’extérieur des contenus inconscients ; le refoulement fait disparaître ce qui menace l’équilibre psychique, mais tout refoulement s’accompagne d’un retour du refoulé." }],
      exemple: "Le retour du refoulé se manifeste de façon éminente avec l’animalité : la culture élève des « digues » contre les pulsions, sans garantie qu’elles tiennent.",
      defs: [
        { terme: "Refoulement", def: "Disparition de contenus gênants qui remettraient en cause l’équilibre homéostatique du psychisme ; il se produit sous la forme d’un retour du refoulé." },
        { terme: "Phobie", def: "Mécanisme psychique par lequel on projette à l’extérieur des contenus inconscients." },
        { terme: "Sublimation", def: "Transformation des pulsions en activités socialement valorisées." }
      ] }
    ] },
  { num: "III", titre: "L’animalité est la transgression par l’homme des limites de sa propre humanité : une régression impossible et l’expérience inquiétante d’un tel dépassement",
    sous: [
    { num: "§1", titre: "L’homme comme « animal dépravé »",
      idee: "L’humanitas renvoie aux humanités, qui donnent une image idéalisée de l’homme ; l’art est un mensonge admis qui fait admirer ce qui n’est pas admirable. L’histoire montre au contraire guerres et atrocités, bien plus meurtrières que les rencontres avec les animaux. L’homme relègue sa violence dans l’animalité et l’extériorise sous la forme d’une prétendue « loi de la jungle », qui n’existe pas : dans la jungle règne un équilibre entre les espèces.",
      refs: [
        { auteur: "Rousseau", oeuvre: "Discours sur l’origine et les fondements de l’inégalité",
          these: "L’homme est « un animal dépravé » : parti d’un équilibre avec la nature et avec lui-même, il devient par la propriété et les inégalités l’ennemi irréconciliable de son semblable. La sauvagerie n’a rien à voir avec la cruauté de l’homme envers l’homme. Il y a une animalité propre à l’homme, sans rapport avec celle de l’animal." },
        { auteur: "Aristote", oeuvre: "Poétique",
          these: "L’homme tire plaisir de l’imitation, même de récits de meurtres ou d’incestes." },
        { auteur: "Aulu-Gelle", oeuvre: "Nuits attiques",
          these: "L’humanitas, ce sont les humanités : la connaissance et la pratique du beau et du vrai." }
      ],
      exemple: "La cruauté humaine prend des formes multiples, de la raillerie jusqu’à l’indifférence aux maux de ses semblables.",
      defs: [] },
    { num: "§2", titre: "La tension entre l’animalité et l’humanité",
      idee: "Si l’on pense l’humanité dans la continuité des formes de vie animale, la tension se manifeste par une possibilité propre à l’homme : déshumaniser l’autre homme en le réduisant à l’état de chose ou d’animal. Il est incongru de faire de l’animal un homme, mais possible de faire de l’homme un animal. Seul l’homme peut manifester l’extrême de son humanité par le dépouillement total de son humanité.",
      refs: [
        { auteur: "Victor Klemperer", oeuvre: "LTI, la langue du Troisième Reich (1947)",
          these: "La langue nazie animalise l’ennemi (parasites, rats, poux) pour présenter la persécution comme une œuvre hygiénique." },
        { auteur: "Levinas", oeuvre: "Difficile liberté, « Nom d’un chien ou le droit naturel »",
          these: "Le racisme n’est pas une extension abusive du concept de race : c’est l’enfermement de chacun dans une espèce, sans possibilité d’en sortir. Les bourreaux reproduisent avec les prisonniers le partage inaugural entre l’homme et les autres animaux, et en font une espèce inférieure exclue du monde commun." }
      ],
      exemple: "Dans le camp de prisonniers où Levinas est interné, seul un chien, Bobby, est « le dernier kantien » d’Allemagne : il voit l’homme avant le maître et reconnaît sa dignité, quand les tortionnaires ne voient que le moyen, la main-d’œuvre exploitable jusqu’à la mort.",
      defs: [
        { terme: "Déshumanisation", def: "Réduction d’un homme à l’état de chose ou d’animal : une animalité d’un genre nouveau, propre à l’homme." },
        { terme: "Métamorphose", def: "Normalement commencement d’une vie nouvelle ; ici, forme de la déchéance ultime." }
      ] },
    { num: "§3", titre: "La fusion impossible",
      idee: "Par compensation, à l’animalisation extrême de l’homme répond aujourd’hui une humanisation parfois extrême de l’animal. Mais des caractères biologiques communs ne suffisent pas à fonder une communauté morale et politique de droits et d’obligations. La différence, longtemps prise pour une supériorité, peut changer de sens : l’homme est l’animal qui a conscience d’être un animal, et donc de ne pas l’être tout à fait. L’animalité ne précède pas l’humanité : elle vient en second, quand l’homme réfléchit à sa place dans la nature.",
      refs: [
        { auteur: "Gombrowicz", oeuvre: "Journal", these: "La rencontre de la « vachéité » : l’animal comme altérité irréductible, interlocuteur muet qui interroge l’humanité." },
        { auteur: "Burroughs", oeuvre: "Tarzan", these: "Le mythe de Tarzan représente, sur un mode imaginaire, une fusion de l’humanité et de l’animalité." }
      ],
      exemple: "On imagine les débuts de l’humanité comme une lutte quotidienne contre les prédateurs ; or les hommes sont plus probablement morts de maladies et d’infections, et les animaux cherchaient sans doute à les éviter.",
      defs: [
        { terme: "Communauté morale et politique", def: "Société fondée sur des droits et des obligations partagés, que des caractères biologiques communs ne suffisent pas à créer." }
      ] }
    ] }
  ] },
{
  "id": "homme-fait-religion",
  "titre": "C’est l’homme qui fait la religion, ce n’est pas la religion qui fait l’homme",
  "attribution": "Marx",
  "source": "Corrigé du professeur",
  "parties": [
    {
      "num": "I",
      "titre": "L’homme fait la religion au sens où des hommes servent de médiateurs entre le divin et l’humain : la religion va de pair avec l’histoire de l’humanité",
      "sous": [
        {
          "num": "§1",
          "titre": "La religion comme institution",
          "idee": "La religion n’est ni un fait naturel ni une pratique solitaire : comme il n’y a pas d’humanité sans relation à autrui, il n’y a pas de culte sans société. C’est une institution, un fait social collectif qui représente le monde selon le pur et l’impur, le sacré et le profane. Elle fait l’homme en le distinguant de ce qui est au-dessus de lui (les dieux, signalés par la zone du sacré). Elle suppose un clergé et des fidèles, et accompagne l’histoire de l’humanité.",
          "refs": [
            {
              "auteur": "Durkheim",
              "oeuvre": "Les Formes élémentaires de la vie religieuse",
              "these": "« Une religion est un système solidaire de croyances et de pratiques relatives à des choses sacrées, c’est-à-dire séparées, interdites, croyances et pratiques qui unissent en une même communauté morale, appelée Église, tous ceux qui y adhèrent. »"
            }
          ],
          "exemple": "L’étymologie (fausse mais parlante) de religio par ligare, relier : la religion comme lien entre les hommes et comme subordination au divin.",
          "defs": [
            {
              "terme": "Institution",
              "def": "Fait social à dimension essentiellement collective."
            },
            {
              "terme": "Sacré / profane",
              "def": "Le sacré est ce qui est séparé, interdit ; le profane, ce qui relève de l’usage ordinaire."
            }
          ]
        },
        {
          "num": "§2",
          "titre": "Les médiateurs humains",
          "idee": "Paradoxe : la religion renvoie à des puissances qui dépassent l’humanité, mais l’homme doit recevoir une parole d’origine non humaine exprimée dans un langage humain. Il faut donc des personnes spécialisées pour la recevoir et la déchiffrer. Il serait anachronique de penser l’humanité ancienne comme autonome : elle dépend constitutivement des dieux.",
          "refs": [
            {
              "auteur": "Les oracles",
              "oeuvre": "Antiquité grecque",
              "these": "Les hommes servent d’intermédiaires avec les dieux pour chaque décision importante : il faut consulter les dieux par les prêtres."
            },
            {
              "auteur": "Les prophètes",
              "oeuvre": "Ancien Testament, Isaïe",
              "these": "Hommes et porte-parole de Dieu, ils instruisent l’humanité en vue de sa formation morale : « Apprenez à faire le bien, recherchez la justice, protégez l’opprimé, faites droit à l’orphelin, défendez la veuve. »"
            }
          ],
          "exemple": "Agamemnon doit sacrifier sa fille Iphigénie après la consultation de l’oracle pour pouvoir naviguer vers Troie. Les exhortations d’Isaïe montrent comment la religion fait l’homme en lui rappelant son humanité : le souci des faibles.",
          "defs": []
        },
        {
          "num": "§3",
          "titre": "Problème : de médiateurs à instigateurs ?",
          "idee": "Une institution humaine, datable, peut-elle échapper à l’analyse ? Il faut distinguer l’état d’esprit qui voit dans les dieux la cause de ce qui est, et la transformation de la religion en chose sociale durable, qui dépend de l’histoire. Les médiateurs ne deviennent-ils pas les instigateurs d’un complot pour opprimer leur prochain ? La religion faite par l’homme deviendrait aliénante.",
          "refs": [
            {
              "auteur": "Ron Hubbard",
              "oeuvre": "La Dianétique (scientologie)",
              "these": "Une religion qui prétend purifier l’humanité de ce qui la fait souffrir, calquée sur le prestige de la science dans les sociétés occidentales, complétée de doctrines obscures réservées aux initiés."
            }
          ],
          "exemple": "Le propos prêté à Hubbard (1949) : « I’d like to start a religion. That’s where the money is. » La naissance des religions à partir des sectes montre leur dimension purement humaine.",
          "defs": []
        }
      ]
    },
    {
      "num": "II",
      "titre": "En fondant la religion, les hommes risquent de l’utiliser pour asseoir leur domination et produisent superstition et intolérance : une vision dégradante de l’humanité",
      "sous": [
        {
          "num": "§1",
          "titre": "L’ignorance de l’humanité primitive",
          "idee": "Les hommes font la religion non par une construction artificielle au service d’une élite, mais parce que leur ignorance accentue leur détresse : ne maîtrisant pas leur environnement, ils expliquent les phénomènes naturels par des êtres surnaturels. L’ignorance est la cause de la superstition.",
          "refs": [
            {
              "auteur": "d’Holbach",
              "oeuvre": "La Contagion sacrée, ou histoire naturelle de la superstition",
              "these": "« Faute de connaître les forces de la nature », l’homme la suppose soumise à des puissances invisibles qu’il veut se rendre propices. Mais son imagination ne lui montre dans ces dieux que « des hommes exagérés ». Aliénation double : l’humanité se croit dépendante des dieux, et se les représente comme des hommes."
            }
          ],
          "exemple": "Des dieux capricieux, tantôt irrités, tantôt favorables, que le culte doit apaiser comme on traite avec un homme puissant dont on craint la colère ou dont on veut la faveur.",
          "defs": [
            {
              "terme": "Superstition",
              "def": "Explication surnaturelle des phénomènes, née de l’ignorance des causes naturelles."
            },
            {
              "terme": "Anthropomorphisme",
              "def": "Représenter le divin sous forme humaine (« des hommes exagérés »)."
            }
          ]
        },
        {
          "num": "§2",
          "titre": "La critique de Marx",
          "idee": "Si même la religion du vrai Dieu repose sur une aliénation, l’homme ne peut se faire lui-même qu’en se défaisant de l’emprise religieuse. On ne plie pas seulement l’échine devant Dieu, mais devant ses semblables, qui se servent de la religion pour faire accepter sa condition. L’homme doit se faire lui-même en défaisant la religion, par l’analyse du processus de projection qui crée les dieux.",
          "refs": [
            {
              "auteur": "Marx",
              "oeuvre": "Contribution à la critique de la philosophie du droit de Hegel",
              "these": "« L’homme, c’est le monde de l’homme, l’État, la société. Cet État, cette société produisent la religion, conscience renversée du monde, parce qu’ils sont un monde renversé. » La religion est une idéologie : elle reflète l’aliénation réelle, économique, et fait de la superstructure la cause de l’infrastructure. Il faut, par la Révolution, refuser de projeter dans l’au-delà les conditions d’une vie heureuse."
            }
          ],
          "exemple": "La religion comme « théorie générale de ce monde », « sa logique sous forme populaire », « sa raison universelle de consolation et de justification ».",
          "defs": [
            {
              "terme": "Idéologie",
              "def": "Représentation sociale qui inverse le rapport réel : elle présente le spirituel comme cause de ce qui le conditionne."
            },
            {
              "terme": "Infrastructure / superstructure",
              "def": "La base économique réelle / les représentations (droit, religion, morale) qu’elle conditionne."
            },
            {
              "terme": "Aliénation",
              "def": "Perte de soi par laquelle l’homme se rend étranger à sa propre essence."
            }
          ]
        },
        {
          "num": "§3",
          "titre": "Problème : l’ambiguïté de la critique marxienne",
          "idee": "D’un côté, Marx rejette la religion comme produit de l’ignorance, qui la perpétue. De l’autre, la religion dit quelque chose de l’essence de l’homme : c’est par elle qu’il s’objective. La religion a pu servir le pouvoir, mais son usage n’épuise pas sa nature et ne fait pas comprendre sa dimension anthropogène : elle produit un certain type d’humanité.",
          "refs": [
            {
              "auteur": "Matérialisme des Lumières",
              "oeuvre": "",
              "these": "La représentation religieuse du monde est un produit de l’ignorance, qu’elle entretient dans un cercle vicieux."
            }
          ],
          "exemple": "L’« alliance du trône et de l’autel », dénoncée au XIXe siècle : la religion comme instrument de légitimation des gouvernants.",
          "defs": [
            {
              "terme": "Anthropogène",
              "def": "Qui produit, façonne l’humanité."
            }
          ]
        }
      ]
    },
    {
      "num": "III",
      "titre": "L’homme a beau se faire par la science et la technique, il reste religieux, à condition de comprendre dans la religion une universalité humaine",
      "sous": [
        {
          "num": "§1",
          "titre": "La religion et le besoin de sécurité de l’humanité",
          "idee": "La maîtrise scientifique du monde recule l’explication religieuse sans supprimer la représentation religieuse. Freud montre l’origine humaine de la religion, mais reconnaît qu’elle a fait l’homme : elle a permis à l’humanité de se sentir en sécurité dans un univers hostile, en répondant aux questions de l’origine, du mal et de la mort. Des interdits moraux (l’homicide) ont reçu leur force d’être présentés comme commandements divins.",
          "refs": [
            {
              "auteur": "Freud",
              "oeuvre": "L’Avenir d’une illusion",
              "these": "Les représentations religieuses sont des « illusions, accomplissement des souhaits les plus anciens, les plus forts et les plus puissants de l’humanité ». Le désaide de l’enfant éveille le besoin de protection ; il persiste toute la vie et fonde l’attachement à un père plus puissant. Freud juge pourtant puéril de maintenir l’homme dans ces consolations et attend de la science qu’elle remplace la religion."
            }
          ],
          "exemple": "La Providence apaise l’angoisse, l’ordre moral du monde garantit la justice inaccomplie ici-bas, la vie future prolonge l’existence terrestre.",
          "defs": [
            {
              "terme": "Illusion (Freud)",
              "def": "Croyance motivée par l’accomplissement d’un désir, indépendamment de sa vérité."
            },
            {
              "terme": "Désaide (Hilflosigkeit)",
              "def": "Détresse de l’enfant incapable de subvenir seul à ses besoins."
            }
          ]
        },
        {
          "num": "§2",
          "titre": "Religion et démocratie",
          "idee": "Le refus de la théocratie n’implique pas la disparition de la religion : elle reste un moyen irremplaçable de créer un lien intersubjectif contre les forces centrifuges de la société. Originalité de Tocqueville : la religion n’est pas cause et effet de l’aliénation politique ; elle a des effets positifs, en développant le sentiment de l’égalité devant Dieu et l’universalisme. L’universalité impersonnelle de la science ne remplace pas l’universalité intersubjective de la religion, plus accessible.",
          "refs": [
            {
              "auteur": "Tocqueville",
              "oeuvre": "De la démocratie en Amérique",
              "these": "Les hommes ont un intérêt immense à se faire des idées arrêtées sur Dieu, l’âme et leurs devoirs, sans quoi le doute livrerait leurs actions au hasard. Toute religion élève l’âme au-dessus des biens de la terre et impose des devoirs envers l’espèce humaine : « Les peuples religieux sont donc naturellement forts précisément à l’endroit où les peuples démocratiques sont faibles. »"
            }
          ],
          "exemple": "Les savants forment une communauté transnationale à condition de comprendre le langage de la science ; la religion enseigne une solidarité interhumaine sans cette condition.",
          "defs": [
            {
              "terme": "Théocratie",
              "def": "Gouvernement par la tradition et le clergé, au nom de Dieu."
            }
          ]
        },
        {
          "num": "§3",
          "titre": "Religion et spiritualité humaine",
          "idee": "Il ne faut pas confondre la religion comme institution, soumise à un cycle de naissance et de déclin, et la religion comme attitude de l’humanité face au cosmos et à sa condition. La désinstitutionnalisation n’est pas la disparition. La science ne donne pas de vérité absolue et ne comble pas les désirs de l’humanité : la remplacer par la science laisserait l’homme démuni. D’où le projet, au XIXe siècle, d’une religion sans institution.",
          "refs": [
            {
              "auteur": "Malraux",
              "oeuvre": "Propos célèbre",
              "these": "« Le XXIe siècle sera spirituel ou ne sera pas. »"
            },
            {
              "auteur": "Victor Hugo",
              "oeuvre": "Lettre à Lamartine, 24 juin 1862",
              "these": "Une religion qui admet l’enfer, une humanité qui admet la guerre sont inférieures : il tend vers « la société d’en haut, l’humanité d’en haut, la religion d’en haut : société sans roi, humanité sans frontières, religion sans livre »."
            }
          ],
          "exemple": "Aller sur la Lune n’apporte pas plus de clarté sur la condition humaine ; la société sans classes et la conquête spatiale ont été de maigres substituts, une « religion de la science » fragile.",
          "defs": [
            {
              "terme": "Désinstitutionnalisation",
              "def": "Affaiblissement de la religion comme institution, distinct de la disparition de l’attitude religieuse."
            }
          ]
        }
      ]
    }
  ]
},
{
  "id": "homme-sociable",
  "titre": "L’homme est sociable, les hommes ne le sont pas",
  "source": "Corrigé du professeur",
  "parties": [
    {
      "num": "I",
      "titre": "Si l’humanité se définit par une nature sociable, il n’y a pas de raison de refuser cette caractéristique aux hommes particuliers : être humain et être sociable sont des concepts réciproques",
      "sous": [
        {
          "num": "§1",
          "titre": "L’homme comme animal politique",
          "idee": "L’homme naît dans une société naturelle (la famille) et se développe dans une autre (la cité) : son essence, son humanité, est d’être sociable. Il ne s’accomplit pleinement que dans la cité, où il passe de la satisfaction des besoins à une vie active de citoyen. L’amitié fait durer la société. Ce qui vaut du général vaut a fortiori du particulier : on voit mal comment opposer la sociabilité de l’homme et l’insociabilité des hommes.",
          "refs": [
            {
              "auteur": "Aristote",
              "oeuvre": "Politiques, I, 2",
              "these": "« L’homme est un animal politique plus que n’importe quelle abeille. » Seul il a le langage (logos), qui manifeste l’avantageux et le nuisible, le juste et l’injuste, alors que la voix ne signifie que le plaisir et la douleur. La cité est antérieure à la famille et à l’individu, comme le tout à la partie. Celui qui vit hors de la cité est « soit une bête soit un dieu »."
            }
          ],
          "exemple": "Le corps détruit, il n’y a plus ni pied ni main : de même l’individu séparé de la cité n’est plus une partie d’un tout.",
          "defs": [
            {
              "terme": "L’homme",
              "def": "L’essence de l’homme, l’humanité : ce qui est commun à tout sujet concret subsumé sous la classe « homme »."
            },
            {
              "terme": "Sociabilité",
              "def": "Attribut essentiel de l’homme, ce sans quoi l’homme n’est pas humain."
            },
            {
              "terme": "Voix / langage",
              "def": "La voix signifie le plaisir et la douleur (animaux) ; le langage signifie le juste et l’injuste (homme)."
            }
          ]
        },
        {
          "num": "§2",
          "titre": "Le rôle de l’éducation",
          "idee": "La dualité n’est pas définitive : il faut du temps pour que l’éducation transforme un être incapable de s’autolimiter en un être qui tient compte d’autrui. Les hommes ne sont pas immédiatement sociaux : leur humanité est une essence qui se réalise par des médiations (règles communes, impératifs, tabous intériorisés).",
          "refs": [
            {
              "auteur": "Defoe",
              "oeuvre": "Robinson Crusoé",
              "these": "La relation pédagogique entre Robinson et Vendredi montre le passage de l’insociabilité à la sociabilité médiatisée par la culture : l’individu réalise son essence malgré des conditions qui semblaient l’exclure du genre humain (la sauvagerie comme absence de culture)."
            }
          ],
          "exemple": "Vendredi apprend la propreté, la décence, renonce à l’anthropophagie. Defoe accélère volontairement cette éducation : domestiquer l’île prend des années, éduquer Vendredi très peu de temps.",
          "defs": []
        },
        {
          "num": "§3",
          "titre": "Problème : l’essence contredite par l’existence",
          "idee": "On peut admettre la réciprocité des concepts d’humanité et de sociabilité sans accepter le passage nécessaire du général au particulier. Les faits contredisent l’idée d’un homme a priori sociable : l’émulation se change vite en rivalité pour la possession de ce qui avantage chacun. L’humanité se définit par la sociabilité, mais l’existence des hommes la contredit.",
          "refs": [
            {
              "auteur": "Norman McLaren",
              "oeuvre": "Neighbours (court-métrage, 1952)",
              "these": "Deux voisins civilisés en apparence s’animalisent dès que des rapports mimétiques naissent entre eux : chacun veut ce que veut l’autre. La relation à autrui met en jeu l’être et l’avoir."
            }
          ],
          "exemple": "Les deux hommes s’entretuent pour une fleur ; le film se clôt sur « Aimez-vous les uns les autres » dans toutes les langues, précisément ce qui ne vient pas spontanément. (Le film est visible sur YouTube.)",
          "defs": [
            {
              "terme": "Désir mimétique",
              "def": "Désir orienté par ce que désire l’autre, source de rivalité (voir Girard)."
            }
          ]
        }
      ]
    },
    {
      "num": "II",
      "titre": "La nature individuelle des hommes s’oppose à toute définition qui fait de l’humanité l’essence des hommes particuliers",
      "sous": [
        {
          "num": "§1",
          "titre": "Les différentes formes de sociabilité",
          "idee": "Parler de la sociabilité de l’homme n’exprime pas une essence mais une attente fondée sur l’observation. L’homme n’est pas un animal social comme les autres : chaque individu a le sentiment de son indépendance et n’est pas un simple rouage. Les individus sont profondément différenciés, d’où les frictions : les hommes s’opposent à l’intérieur même de leur société.",
          "refs": [
            {
              "auteur": "Maeterlinck",
              "oeuvre": "La Vie des abeilles",
              "these": "« Dans la ruche l’individu n’est rien, il n’a qu’une existence conditionnelle, il n’est qu’un moment indifférent, un organe ailé de l’espèce. » Isolée, même nourrie, l’abeille meurt en quelques jours."
            }
          ],
          "exemple": "Les abeilles sont liguées contre les ennemis extérieurs ; les hommes se disputent le pouvoir et la distribution des biens au sein de leur propre société, et font la guerre aux autres.",
          "defs": []
        },
        {
          "num": "§2",
          "titre": "La séparation de l’humanité et de la sociabilité",
          "idee": "Si le genre humain n’est que l’ensemble des individus, on peut douter du lien entre appartenance au genre et aptitude à former une société. Naître dans une famille, c’est une nécessité biologique, pas une sociabilité : chaque être est ontologiquement seul. La sociabilité s’est développée à mesure que l’homme est devenu incapable de vivre seul ; elle ne fait pas partie de la définition de l’humanité.",
          "refs": [
            {
              "auteur": "Rousseau",
              "oeuvre": "Discours sur l’origine et les fondements de l’inégalité",
              "these": "L’homme à l’état de nature n’est pas sociable. Son devenir social est une décadence, liée à la perfectibilité : il quitte l’équilibre avec la nature pour une société où inégalités et querelles d’amour-propre le rendent malheureux."
            },
            {
              "auteur": "Hobbes",
              "oeuvre": "Léviathan",
              "these": "Critiqué par Rousseau : la rivalité, la méfiance et la fierté qu’il prête à l’état de nature ne sont pas innées, elles sont le produit de la sortie de l’état de nature."
            }
          ],
          "exemple": "La famille comme « première société naturelle » : selon le corrigé, c’est confondre la nécessité biologique et la solitude ontologique de tout être séparé.",
          "defs": [
            {
              "terme": "Perfectibilité (Rousseau)",
              "def": "Faculté de se perfectionner, qui est aussi la source des malheurs de l’homme."
            }
          ]
        },
        {
          "num": "§3",
          "titre": "Problème : la pitié, germe de sociabilité",
          "idee": "Rousseau doit tenir compte du fait que les hommes vivent en société. L’amour de soi, la pitié et la perfectibilité posent les germes d’une relation à l’autre. La pitié définit l’humanité : sans elle l’homme serait un monstre, indifférent au péril d’autrui. Si elle reste la voix de la nature, que les préjugés cachent sans la détruire, l’homme reste capable de former société avec autrui au-delà de son intérêt.",
          "refs": [
            {
              "auteur": "Rousseau",
              "oeuvre": "Discours sur l’origine de l’inégalité",
              "these": "La pitié pose une relation à autrui non médiatisée par l’amour-propre et modère l’amour de soi en tenant compte de celui qui souffre : identification et sympathie sont la condition d’une société qui ne soit pas une simple association d’intérêts."
            }
          ],
          "exemple": "Même dans les conditions les plus défavorables à la réciprocité, un individu peut rester humain et s’intéresser à l’autre contre ses intérêts personnels.",
          "defs": [
            {
              "terme": "Amour de soi / amour-propre",
              "def": "L’amour de soi est le souci naturel de sa conservation ; l’amour-propre, sentiment social, naît de la comparaison avec autrui."
            }
          ]
        }
      ]
    },
    {
      "num": "III",
      "titre": "Il faut alors trouver un sens à l’écart entre l’a priori de la sociabilité (l’humanité) et le comportement insociable des hommes",
      "sous": [
        {
          "num": "§1",
          "titre": "L’insociable sociabilité",
          "idee": "« L’homme est sociable » signifie que l’homme doit l’être, alors que les hommes ne le sont pas en fait. Sans société, l’homme reste fruste et ne profite pas de la culture. Mais c’est au cours même de la socialisation que naît la tendance à s’opposer aux autres. On ne peut réduire la différence entre l’être et le devoir-être, ni inverser le sens (dire que l’homme doit être insociable).",
          "refs": [
            {
              "auteur": "Kant",
              "oeuvre": "Idée d’une histoire universelle au point de vue cosmopolitique, 4e proposition",
              "these": "L’« insociable sociabilité » : l’homme a besoin de ses semblables pour développer ses dispositions, sinon il reste dans une inertie préjudiciable au genre humain ; mais par égoïsme chacun veut imposer son point de vue, et ce conflit développe les talents."
            }
          ],
          "exemple": "Chaque génération doit augmenter le capital de connaissances légué par la précédente : sans le contact conflictuel des autres, l’humanité resterait inerte.",
          "defs": [
            {
              "terme": "Être / devoir-être",
              "def": "Ce que les hommes sont en fait / ce que l’homme doit être en droit."
            }
          ]
        },
        {
          "num": "§2",
          "titre": "Une dualité indépassable",
          "idee": "Supprimer l’écart supposerait d’éliminer tout ce qui rend l’homme insociable, sur le plan de l’être, du paraître et de l’avoir : un nivellement qui ferait de l’homme un insecte social sans personnalité. La tension entre sociabilité et insociabilité est la condition de la liberté et de la personnalité, pour que l’humanité ne devienne pas une masse indifférenciée.",
          "refs": [
            {
              "auteur": "Ionesco",
              "oeuvre": "Rhinocéros",
              "these": "Les hommes perdent progressivement leur identité, leur humanité et leur sociabilité en devenant des rhinocéros, des brutes qui ne savent que charger. Bérenger, tenté de les rejoindre, reste le dernier homme."
            }
          ],
          "exemple": "Bérenger devant le miroir : « Malheur à celui qui veut conserver son originalité ! […] Je suis le dernier homme, je le resterai jusqu’au bout ! Je ne capitule pas ! »",
          "defs": []
        },
        {
          "num": "§3",
          "titre": "L’homme dialogique",
          "idee": "La tension ne peut être supprimée, mais la sociabilité n’est pas une donnée : c’est une tâche. Les hommes réalisent leur humanité en formant une communauté morale qui englobe idéalement tous les hommes. L’humanité devient un horizon par-delà tout ce qui pousse les hommes à se combattre.",
          "refs": [
            {
              "auteur": "Francis Wolff",
              "oeuvre": "Plaidoyer pour l’universel",
              "these": "L’homme se définit non par la raison seule mais par la raison dialogique : par le langage, la conscience est en relation avec elle-même, le monde et une autre conscience. Les machines calculent logiquement, l’homme raisonne dialogiquement. Il peut suspendre ses attaches (langue, religion, couleur de peau) pour intégrer tout autre dans une relation de réciprocité."
            }
          ],
          "exemple": "Ni la conscience (les animaux l’ont aussi) ni l’esprit (présent dans les machines) ne distinguent l’homme : c’est une conscience et un esprit inséparables du langage et de l’échange.",
          "defs": [
            {
              "terme": "Raison dialogique",
              "def": "Raison qui s’exerce dans l’échange de paroles, en comprenant les raisons que donne l’autre."
            }
          ]
        }
      ]
    }
  ]
},
{
  "id": "animal-perdu-nature",
  "titre": "L’homme est-il un animal qui a perdu sa nature ?",
  "source": "Corrigé du professeur",
  "parties": [
    {
      "num": "I",
      "titre": "Si l’homme avait perdu sa nature, il serait le seul dans ce cas : il est et demeure un être naturel, dont l’existence a des traits constants (une nature humaine, l’humanité) : un vivant qui a la raison en partage",
      "sous": [
        {
          "num": "§1",
          "titre": "Les mythes de la chute de l’humanité",
          "idee": "Dire que l’homme a perdu sa nature, c’est imaginer une séparation douloureuse entre un avant et un après, un divorce entre ce que l’homme est et ce qu’il devrait être. Les mythes de la chute traduisent cette dysharmonie, complétés par les mythes du retour à l’unité perdue (la nature promise après le Jugement dernier). Ils ne disent pas que l’homme a perdu sa nature, mais qu’elle a été corrompue : ils confirment l’existence d’une nature actuelle, distincte de la nature originaire.",
          "refs": [
            {
              "auteur": "La Genèse",
              "oeuvre": "Le mythe chrétien de la Chute",
              "these": "La distinction entre la vie prélapsaire d’Adam (avant la faute) et la vie actuelle : la nature humaine est transformée par une action de l’homme qui lui vaut ce châtiment, mais elle demeure."
            }
          ],
          "exemple": "Adam avant et après la faute : l’homme n’est plus comme il était, mais il est toujours un homme.",
          "defs": [
            {
              "terme": "Perdre sa nature",
              "def": "Ne plus appartenir à la nature, ne plus avoir d’essence, c’est-à-dire de traits constants permettant de reconnaître un humain et de le distinguer d’un non-humain."
            },
            {
              "terme": "Animal",
              "def": "Être vivant."
            },
            {
              "terme": "Prélapsaire",
              "def": "Antérieur à la Chute (du latin lapsus)."
            }
          ]
        },
        {
          "num": "§2",
          "titre": "L’homme a une nature car il a une essence, comme tout étant naturel",
          "idee": "« Perdre sa nature » ne peut se dire que d’un individu privé des propriétés attendues de son espèce : un monstre, celui qu’on montre. Quand je reconnais un homme, j’ai des attentes qui définissent sa nature. Aristote exclut de la nature humaine le dieu et le criminel mis au ban de la cité (formule à ne pas prendre à la lettre : nos politiques pénales ne jugent personne irrécupérable).",
          "refs": [
            {
              "auteur": "Aristote",
              "oeuvre": "Politiques",
              "these": "L’homme est l’animal qui a le logos : capable de penser, de sentir le juste et l’injuste et de vivre en société pour réaliser son essence."
            },
            {
              "auteur": "David Lynch",
              "oeuvre": "Elephant Man (film)",
              "these": "Joseph Merrick, défiguré par la neurofibromatose, est exhibé comme monstre de foire. C’est par la parole qu’il réintègre son humanité et remplit la définition aristotélicienne. Les vrais monstres sont le public et l’entourage, qui ont perdu toute compassion."
            }
          ],
          "exemple": "Merrick suscite le dégoût et non la pitié : en le rendant monstrueux, ceux qui le regardent perdent eux-mêmes leur nature humaine.",
          "defs": [
            {
              "terme": "Monstre",
              "def": "Étymologiquement, celui qu’on montre, qu’on ne peut manquer de voir tant il diffère des autres."
            }
          ]
        },
        {
          "num": "§3",
          "titre": "Problème : les limites d’une définition essentialiste",
          "idee": "1° Avoir une nature permet de se reconnaître, mais cette reconnaissance se limite à ceux qui nous ressemblent : d’où l’esclavage et la xénophobie (Aristote lui-même tenait l’esclavage pour naturel). 2° Une définition trop restreinte exclut, une définition trop large devient générale. De plus, l’homme est à l’origine de transformations : si sa nature animale voulait ces transformations, la perte de sa nature serait son destin. La nature prend alors un second sens : non plus l’essence, mais la nature immédiate.",
          "refs": [
            {
              "auteur": "Joseph de Maistre",
              "oeuvre": "Considérations sur la France",
              "these": "« Il n’y a point d’homme dans le monde. J’ai vu, dans ma vie, des Français, des Italiens, des Russes ; je sais même, grâce à Montesquieu, qu’on peut être Persan : mais quant à l’homme, je déclare ne l’avoir rencontré de ma vie. »"
            }
          ],
          "exemple": "Seule l’anthropologie moderne, aidée de l’ethnologie, est parvenue à une définition unique de l’homme à partir de la multiplicité des peuples, après beaucoup d’errements.",
          "defs": [
            {
              "terme": "Essence / nature immédiate",
              "def": "L’essence est l’ensemble des traits constants qui définissent l’homme ; la nature immédiate est son état premier, avant toute médiation."
            }
          ]
        }
      ]
    },
    {
      "num": "II",
      "titre": "L’homme a perdu sa nature immédiate, celle où il était encore infra-humain : il est l’être dont la nature est de ne pas avoir de nature, c’est-à-dire de la médiatiser pour parvenir à l’humanité",
      "sous": [
        {
          "num": "§1",
          "titre": "La nature marâtre et la perte de la nature immédiate",
          "idee": "L’histoire humaine n’a pas de sens clair mais une constance : la transmission d’un capital moral, culturel et économique. Rien de plus étranger à cela que l’Arcadie mythique d’un homme en équilibre avec son milieu. La nature a voulu que l’homme perde sa nature première, fruste, pour devenir pleinement humain : l’homme est un animal dénaturé, et c’est la condition pour accéder à l’humanité.",
          "refs": [
            {
              "auteur": "Kant",
              "oeuvre": "Idée d’une histoire universelle au point de vue cosmopolitique",
              "these": "Kant remplace l’homme raisonnable par « l’insociable sociabilité », antagonisme inspiré de la polarité newtonienne, qui actualise les dispositions, germes naturels attendant l’occasion de croître. La nature même a voulu que l’homme sorte de sa torpeur et forme des sociétés. Raison et liberté le distinguent de toutes les créatures."
            }
          ],
          "exemple": "Les bergers d’Arcadie : une harmonie entre l’homme et la nature, thèse jugée « saugrenue » par le corrigé.",
          "defs": [
            {
              "terme": "Nature marâtre",
              "def": "Nature qui ne donne rien à l’homme et le contraint à se développer par lui-même."
            }
          ]
        },
        {
          "num": "§2",
          "titre": "L’absence de nature ?",
          "idee": "Qui pourrait dater le moment où l’homme aurait eu une nature immédiate ? Dès le Paléolithique, outils, techniques et sépultures forment un saut qualitatif. On voit mal l’humanité se mettre soudain à vivre autrement après une unité avec la nature. S’il est dans la nature de l’homme de ne pas avoir de nature, l’idée d’une perte n’a pas de sens : sa nature est devant lui, elle est ce qu’il en fera.",
          "refs": [
            {
              "auteur": "Pic de la Mirandole",
              "oeuvre": "De la dignité de l’homme (1486)",
              "these": "Dieu dit à Adam : « Je ne t’ai donné ni place déterminée, ni visage propre, ni don particulier […] afin que, souverain de toi-même, tu achèves ta propre forme librement, à la façon d’un peintre ou d’un sculpteur. » L’homme peut dégénérer vers les bêtes ou se régénérer vers le divin. Le thème prométhéen de l’homme nu se mêle au thème chrétien de l’imago Dei."
            },
            {
              "auteur": "Cassirer",
              "oeuvre": "Essai sur l’homme",
              "these": "L’homme est un « animal symbolique » : sans le symbolisme, sa vie serait celle des prisonniers de la caverne, limitée aux besoins biologiques. Il transforme la nature en se la représentant et modifie sa propre nature en l’extériorisant (art, religion, philosophie, science)."
            }
          ],
          "exemple": "L’invention de la sépulture et des outils dès le Paléolithique : aucune trace d’une humanité qui aurait d’abord vécu fondue dans la nature.",
          "defs": [
            {
              "terme": "Imago Dei",
              "def": "L’homme créé à l’image de Dieu."
            }
          ]
        },
        {
          "num": "§3",
          "titre": "Problème : l’homme comme pure antiphysis ?",
          "idee": "À force de faire de l’homme une négation de sa nature, on feint de croire qu’il n’a rien de naturel. Sartre fait de la liberté la négation du donné, mais c’est le même raisonnement que celui qui nie l’homme et assassine l’humanité. Sartre ne peut limiter cette négation qu’en supposant naturel de respecter la liberté d’autrui et de vivre en société. L’homme n’est pas une liberté incarnée, mais un vivant, donc un animal, qui est en même temps libre.",
          "refs": [
            {
              "auteur": "Sartre",
              "oeuvre": "Les Mouches",
              "these": "Si tout est nature, le seul moyen d’affirmer sa liberté est de nier la nature : le matricide d’Oreste n’est pas seulement la vengeance d’Agamemnon, il montre que rien n’est joué d’avance et que la liberté échappe aux dieux."
            },
            {
              "auteur": "Lamartine",
              "oeuvre": "« L’Homme » (Méditations poétiques)",
              "these": "« L’homme est un dieu tombé qui se souvient des cieux » : image de l’homme tombé dans la matière."
            }
          ],
          "exemple": "Le meurtre de masse pratiqué « comme on procède à une dératisation » : la négation de toute nature mène à nier l’homme lui-même.",
          "defs": [
            {
              "terme": "Antiphysis",
              "def": "Ce qui s’oppose à la nature (phusis) : l’homme comme négation de sa nature et de son animalité."
            }
          ]
        }
      ]
    },
    {
      "num": "III",
      "titre": "L’homme peut oublier son origine naturelle, mais pas son commencement, qui ne cesse jamais : d’où l’idéalisation de la nature à mesure que son environnement se technicise",
      "sous": [
        {
          "num": "§1",
          "titre": "L’évolution et la nouvelle image de l’homme",
          "idee": "La révolution darwinienne (au sens astronomique et politique) prend l’homme dans son existence naturelle, sans en faire l’image de Dieu ni le seigneur de la création. L’homme a une nature spécifique : il donne une autre direction à la sélection naturelle. Deux discours se répondent : Sartre met entre parenthèses les bases naturelles de la liberté ; la sociobiologie naturalise complètement l’homme en oubliant que l’évolution culturelle prend le relais de l’évolution naturelle.",
          "refs": [
            {
              "auteur": "Darwin",
              "oeuvre": "La Descendance de l’homme",
              "these": "Sans hypothèse transcendante (Dieu, âme immortelle), l’homme passé de la horde à la société consacre temps et ressources aux pauvres, aux malades, aux nécessiteux au lieu d’éliminer les faibles : l’évolution rend possibles des comportements naturels qui expriment l’humanité."
            }
          ],
          "exemple": "La « loi de la jungle » est une caricature : dans la jungle, il n’y a que des rapports naturels entre proie et prédateur.",
          "defs": [
            {
              "terme": "Sociobiologie",
              "def": "Théorie qui explique les comportements sociaux, humains compris, par la biologie et l’évolution."
            },
            {
              "terme": "Révolution (double sens)",
              "def": "Au sens astronomique, retour au point de départ (revenir au commencement) ; au sens politique, renversement."
            }
          ]
        },
        {
          "num": "§2",
          "titre": "Liberté et nature",
          "idee": "Être naturel ne signifie pas avoir une nature fixe. On reconnaît aux autres vivants (grands singes) des interactions sociales et un rapport technique à la nature. Mais on a souvent invoqué la nature pour naturaliser un rapport de forces. La liberté ne s’actualise qu’à partir d’un donné naturel qu’il faut reconnaître pour ne pas le subir.",
          "refs": [
            {
              "auteur": "Simone de Beauvoir",
              "oeuvre": "Le Deuxième Sexe",
              "these": "Critique de « l’éternel féminin ». Beauvoir admet des différences physiologiques indéniables entre homme et femme, mais elles n’autorisent pas à parler d’une nature masculine guerrière et d’une nature féminine douce et maternelle : tout dépend de l’éducation, des rapports sociaux et de l’idéologie."
            },
            {
              "auteur": "Spinoza",
              "oeuvre": "Éthique, I, appendice",
              "these": "La nature est souvent, comme Dieu, un « asile de l’ignorance » auquel on recourt quand on ne sait pas expliquer la cause d’un fait."
            }
          ],
          "exemple": "Les lieux communs sans cesse réactualisés : Les hommes viennent de Mars, les femmes viennent de Vénus (John Gray, 1992).",
          "defs": [
            {
              "terme": "Naturaliser",
              "def": "Présenter comme naturel ce qui n’est que le résultat d’un rapport de forces."
            }
          ]
        },
        {
          "num": "§3",
          "titre": "L’idéalisation de la nature et les biotechnologies",
          "idee": "Paradoxe : plus la part de nature décroît avec la technicisation, plus l’homme a la nostalgie d’une nature vierge et d’une humanité régénérée à son contact. Le mythe maternel de la nature protectrice remplace le Père du monothéisme. Le décalage entre la science et l’idéologie est flagrant. La science montre que la nature n’est pas saturée : les possibles qui définissent un ordre ne sont pas tous actualisés. Qui fixera la frontière entre naturel et artificiel ?",
          "refs": [
            {
              "auteur": "Exodarwinisme",
              "oeuvre": "",
              "these": "L’évolution des outils prend le relais de l’évolution biologique : l’homme extériorise ses facultés dans des objets et des machines qui travaillent à sa place (robotisation, automatisation)."
            }
          ],
          "exemple": "Thérapie cellulaire, greffe de visage, cœur artificiel ; repousser la ménopause : pourquoi ne serait-il pas naturel d’avoir un enfant à cinquante ans si l’on vit jusqu’à cent ans ?",
          "defs": [
            {
              "terme": "Anthropisation",
              "def": "Transformation du milieu par l’action humaine."
            },
            {
              "terme": "Hybris",
              "def": "Démesure, transgression des limites, que la nature protectrice est censée conjurer."
            }
          ]
        }
      ]
    }
  ]
},
{
  "id": "nature-guide",
  "titre": "La nature est-elle un guide pour l’humanité ?",
  "source": "Corrigé du professeur",
  "parties": [
    {
      "num": "I",
      "titre": "La nature peut être un guide : par son corps et pour sa survie l’homme en dépend, et par la raison il peut prendre conscience de son appartenance à la nature et la suivre ; l’humanité n’est pas la source de ses règles",
      "sous": [
        {
          "num": "§1",
          "titre": "Le mythe de l’âge d’or",
          "idee": "Biologiquement, l’homme relève de l’Évolution. Plus on remonte vers la préhistoire, plus sa condition dépend des lois de la vie et de la survie : c’est la nature (lutte pour l’existence, nécessité d’inventer et de ruser) qui a permis à l’espèce de s’imposer. Les mythes de l’âge d’or présentent ce processus sous une forme inversée : une harmonie première, puis la décadence (le fer, la guerre).",
          "refs": [
            {
              "auteur": "Aristote",
              "oeuvre": "Physique ; Politiques",
              "these": "« La nature ne fait rien en vain » : elle réalise ses fins avec économie de moyens. Théoriquement, chaque être se comporte selon sa nature (les corps lourds tombent, les légers montent) ; pratiquement, l’art imite la nature."
            }
          ],
          "exemple": "Le mythe de l’âge d’or situe la guerre et l’invention du fer dans une étape de décadence, alors que la lutte était présente dès l’origine.",
          "defs": []
        },
        {
          "num": "§2",
          "titre": "La nature, guide unique face à une humanité divisée",
          "idee": "Par la raison, l’homme surplombe la nature sans rompre avec elle. Quoi de plus universel que la nature face à une humanité fractionnée en sociétés ? Les coutumes sont particulières et relatives ; la raison, faculté de l’universel, cherche ce qui est commun à tous et trouve dans la nature la voie à suivre.",
          "refs": [
            {
              "auteur": "Montaigne",
              "oeuvre": "Essais, III, 13, « De l’expérience »",
              "these": "Reprenant le « vivre selon la nature » des Anciens, il faut accepter la condition finie sans viser une surhumanité stoïcienne : « Nature est un doux guide, mais non pas plus doux que prudent et juste. » La nature n’est pas corrompue par le péché : elle guide vers la jouissance de la vie charnelle."
            }
          ],
          "exemple": "« J’aime la vie, et la cultive telle qu’il a plu à Dieu nous l’octroyer. […] Je quête partout sa piste, nous l’avons confondue de traces artificielles. »",
          "defs": [
            {
              "terme": "Eudémonisme",
              "def": "Morale qui fait du bonheur la fin de la vie (épicuriens, stoïciens)."
            }
          ]
        },
        {
          "num": "§3",
          "titre": "Problème : deux présupposés discutables",
          "idee": "a) Il faut que la voix de la nature soit audible, qu’on distingue la coutume de la nature ; or toute universalisation d’une coutume est une fiction. b) Il faut que la nature soit une source de sens : cela suppose une intention signifiante, une finalité, soit d’une intelligence qui parle par elle, soit de la nature elle-même. N’est-ce pas une représentation anthropomorphique ?",
          "refs": [
            {
              "auteur": "Sextus Empiricus",
              "oeuvre": "Hypotyposes pyrrhoniennes",
              "these": "On oppose coutume à coutume, loi à loi, institution à institution : les Éthiopiens marquent le corps de leurs enfants, les Perses portent des habits bigarrés jugés indécents ailleurs. Impossible de déclarer une coutume naturelle et les autres artificielles."
            },
            {
              "auteur": "Pascal",
              "oeuvre": "Pensées",
              "these": "« La coutume est une seconde nature, qui détruit la première. […] J’ai grand peur que cette nature ne soit elle-même qu’une première coutume. » La frontière entre coutume et nature est indécidable."
            }
          ],
          "exemple": "Chez les Romains, qui renonce aux biens de son père ne paie pas ses dettes ; chez les Rhodiens, il doit les payer. En Scythie, on immolait les étrangers à Diane.",
          "defs": [
            {
              "terme": "Finalité",
              "def": "Le fait d’agir en vue d’une fin ; prêter une intention à la nature."
            },
            {
              "terme": "Scepticisme",
              "def": "Doctrine qui suspend le jugement en opposant les opinions, les lois et les coutumes entre elles."
            }
          ]
        }
      ]
    },
    {
      "num": "II",
      "titre": "Se laisser guider par la nature, c’est accepter une tutelle incompatible avec l’autonomie et la dignité de l’humanité",
      "sous": [
        {
          "num": "§1",
          "titre": "L’affranchissement de l’humanité à l’égard de la nature",
          "idee": "Guidée par la nature, l’humanité aurait stagné dans la contemplation des cycles naturels et une vision d’une nature peuplée d’esprits (chamanisme). Elle a progressé en s’émancipant des savoirs traditionnels, mélange de merveilleux et d’empirisme, pour interroger la nature à partir de théories et d’expériences.",
          "refs": [
            {
              "auteur": "Brecht",
              "oeuvre": "La Vie de Galilée",
              "these": "Braquer le télescope sur le ciel, c’est le geste de la science nouvelle : rejeter l’autorité d’Aristote pour aller aux choses mêmes par le langage mathématique."
            },
            {
              "auteur": "Descartes",
              "oeuvre": "Le Monde, ou Traité de la lumière, VII",
              "these": "« Par la Nature, je n’entends point ici quelque déesse, ou quelque autre sorte de puissance imaginaire », mais la matière même. Réduite à l’étendue, la nature ne peut plus guider l’homme : c’est la raison, par ses idées innées, qui découvre la vérité."
            }
          ],
          "exemple": "La signatura rerum : le cerneau de noix soignerait les maux de tête parce qu’il ressemble au cerveau.",
          "defs": [
            {
              "terme": "Signatura rerum",
              "def": "Doctrine selon laquelle les choses forment un langage de ressemblances révélant leurs propriétés."
            }
          ]
        },
        {
          "num": "§2",
          "titre": "La transformation de la nature par l’humanité",
          "idee": "Par la technique, l’homme fait faire à la nature ce qu’elle ne produirait pas. Même l’imitation est déjà une transformation : l’art crée des formes sui generis. Connaître la nature permet de créer des artefacts qui corrigent ou détruisent certains effets naturels.",
          "refs": [
            {
              "auteur": "Bacon",
              "oeuvre": "La Nouvelle Atlantide",
              "these": "Sur l’île de Bensalem, une communauté de savants réalise les rêves de l’humanité (voler, aller sous l’eau) grâce aux mécanismes arrachés à la nature par la « torture » de l’expérimentation."
            }
          ],
          "exemple": "Les premiers architectes auraient créé les colonnes en imitant les arbres ; mais la colonne est une création de l’esprit, où la recherche de la forme et de l’harmonie dépasse la nature.",
          "defs": [
            {
              "terme": "Sui generis",
              "def": "D’un genre propre, irréductible à autre chose."
            }
          ]
        },
        {
          "num": "§3",
          "titre": "Problème : l’homme, un empire dans un empire ?",
          "idee": "En faisant de l’homme un être autonome dominant la nature, on oublie qu’il en fait partie. La science et la technique sont-elles efficaces parce que l’homme échappe à la nature, ou parce qu’il coopère intelligemment avec elle ? Pour que la raison des choses et les choses de la raison coïncident, l’homme ne doit pas être un étranger dans la nature.",
          "refs": [
            {
              "auteur": "Spinoza",
              "oeuvre": "Éthique, III, préface",
              "these": "L’homme n’est pas « un empire dans un empire » : il fait partie de la nature et obéit à ses lois."
            },
            {
              "auteur": "Sartre",
              "oeuvre": "Les Mouches",
              "these": "Oreste à Jupiter : « Hors nature, contre nature, sans excuse […] Car je suis un homme, Jupiter, et chaque homme doit inventer son chemin. La nature a horreur de l’homme. » Une liberté pure, limitée par rien."
            }
          ],
          "exemple": "Oreste refuse de revenir sous la loi de Jupiter et l’ordre des choses : « je suis condamné à n’avoir d’autre loi que la mienne ».",
          "defs": []
        }
      ]
    },
    {
      "num": "III",
      "titre": "La nature ne décide pas à la place de l’humanité, mais elle lui permet de se penser comme participant activement à son dynamisme : coopération sans hiérarchie de domination",
      "sous": [
        {
          "num": "§1",
          "titre": "L’entendement législateur de la nature",
          "idee": "Ni la contemplation de la nature ni la raison livrée à elle-même (la métaphysique) n’ont produit de savoir. Il faut une relation cohérente où raison et nature contribuent chacune à la connaissance. Ce n’est pas la nature en totalité qui nous guide : elle donne seulement le contenu déterminé des phénomènes, qu’on ne peut déduire a priori.",
          "refs": [
            {
              "auteur": "Kant",
              "oeuvre": "Critique de la raison pure",
              "these": "Synthèse de l’empirisme et du rationalisme : l’entendement pose le cadre de l’expérience possible et les lois générales de la nature, mais le donné sensible doit confirmer les théories. Sans l’entendement, la nature serait une poussière de phénomènes ; sans le donné, la connaissance serait un jeu vide de concepts."
            }
          ],
          "exemple": "Le savant a raison de « suivre la nature », de s’en tenir à ce qu’il constate au laboratoire plutôt qu’aux idées préconçues, mais il ne le peut que parce que l’entendement a posé a priori les lois de la nature.",
          "defs": [
            {
              "terme": "A priori / a posteriori",
              "def": "Indépendant de l’expérience / tiré de l’expérience."
            }
          ]
        },
        {
          "num": "§2",
          "titre": "Le refus d’une domination totale sur la nature",
          "idee": "La coopération corrige la tendance de l’homme à se croire omniscient et omnipotent. Notre mentalité scientiste croit que connaître, c’est maîtriser. Descartes dit pourtant « comme maîtres et possesseurs » : l’homme ne l’est pas, Dieu reste le créateur. On peut se représenter la nature comme coresponsable du développement de l’humanité, sans lui prêter d’intention consciente.",
          "refs": [
            {
              "auteur": "Descartes",
              "oeuvre": "Discours de la méthode, VI",
              "these": "« Comme maîtres et possesseurs de la nature » : à ne pas confondre avec la promesse du serpent, « vous serez comme des dieux » (eritis sicut dii). L’homme est le second de Dieu sur terre."
            },
            {
              "auteur": "Auguste Comte",
              "oeuvre": "Synthèse subjective ; Discours sur l’esprit positif",
              "these": "La science dépeuple la nature de toute intention (état positif de la loi des trois états), mais elle doit rejoindre son commencement en incorporant le fétichisme au positivisme : se représenter la nature comme si elle avait voulu encourager l’humanité. Nouvelle trinité : le Grand-Être (l’Humanité), le Grand-Fétiche (la Terre), le Grand-Milieu (l’Espace)."
            }
          ],
          "exemple": "À l’heure des préoccupations écologiques, la pensée comtienne d’une relation entre l’homme et la Terre perd de son étrangeté.",
          "defs": [
            {
              "terme": "Loi des trois états (Comte)",
              "def": "L’esprit humain passe par l’état théologique, l’état métaphysique, puis l’état positif (scientifique)."
            },
            {
              "terme": "Fétichisme",
              "def": "Premier stade théologique, qui prête à la nature des volontés et des intentions."
            },
            {
              "terme": "Scientisme",
              "def": "Croyance que la science peut tout connaître et que connaître donne la maîtrise."
            }
          ]
        },
        {
          "num": "§3",
          "titre": "Une humanité plus ouverte",
          "idee": "Un humanisme élargi n’oblige pas à choisir entre le naturalisme (l’homme purement naturel) et l’humanisme traditionnel (une nature humaine coupée de la nature). L’examen de la nature aide à comprendre l’homme, et la connaissance de soi ne nous éloigne pas de la nature : la nature peut guider l’homme sur la voie de la connaissance de soi.",
          "refs": [
            {
              "auteur": "Léonard de Vinci",
              "oeuvre": "Dessins",
              "these": "Il étudie la métamorphose des formes dans tous les êtres naturels et retrouve le même dynamisme à l’œuvre."
            },
            {
              "auteur": "Rousseau",
              "oeuvre": "Émile",
              "these": "En principe la nature éduque Émile, en respectant ses rythmes. En fait le précepteur coopère avec la nature : il se rend invisible et naturalise son artifice, intervenant pour que le cours de la nature se déroule normalement."
            }
          ],
          "exemple": "Les dessins de Vinci mettent sur le même plan la spirale des cheveux et le tourbillon de l’eau : une même forme récurrente.",
          "defs": [
            {
              "terme": "Naturalisme / humanisme",
              "def": "Le naturalisme fait de l’homme un être purement naturel ; l’humanisme traditionnel le pense séparé de la nature."
            }
          ]
        }
      ]
    }
  ]
},
{
  "id": "verite-mesure",
  "titre": "La vérité est-elle la mesure de l’homme ?",
  "source": "Corrigé du professeur",
  "parties": [
    {
      "num": "I",
      "titre": "La vérité est la mesure de l’homme car sans elle la pensée et l’action sont impossibles : elle est l’unité de mesure qui met en rapport la pensée et l’être",
      "sous": [
        {
          "num": "§1",
          "titre": "La vérité, mesure de la pensée humaine",
          "idee": "L’humanité a besoin d’un critère pour évaluer ses représentations. Le jugement dépend de l’homme, et avec lui la possibilité de se tromper ; mais la vérité ne peut dépendre de l’humanité, sous peine de cercle vicieux. On ne pense pas la vérité : on pense parce que la vérité est la condition de la pensée. Elle n’est pas relative : il n’y a pas de régimes de vérité variables selon les cultures.",
          "refs": [
            {
              "auteur": "Parménide",
              "oeuvre": "Poème",
              "these": "On ne peut penser que ce qui est, au sens de ce qui est stable et identique, par opposition au devenir, au changeant, au multiple."
            }
          ],
          "exemple": "Les énoncés vrais particuliers dépendent de nous et sont évalués selon la vérité, qui, elle, ne dépend pas des hommes.",
          "defs": [
            {
              "terme": "Jugement",
              "def": "Acte de pensée qui exprime le rapport entre un être et ses propriétés, ou entre plusieurs êtres."
            },
            {
              "terme": "Vérité-correspondance",
              "def": "Accord de la pensée avec l’être."
            }
          ]
        },
        {
          "num": "§2",
          "titre": "La vérité, mesure de l’action",
          "idee": "Sans référence à la vérité, l’action serait livrée au hasard. Modèle traditionnel : l’action est réussie quand elle respecte les coutumes (version faible de la vérité : est-ce l’utilité qui fait la vérité ou l’inverse ?). Modèle socratique : l’action est déterminée par la connaissance du vrai et du bien (version forte), qui réalise l’humanité de l’homme, sa vertu.",
          "refs": [
            {
              "auteur": "Socrate",
              "oeuvre": "(chez Platon et Xénophon)",
              "these": "Contre les maximes de sagesse pratique, c’est le vrai et le bien qui doivent déterminer la conduite. L’enkrateia, maîtrise de soi, suppose la connaissance de ce qu’est la vertu."
            }
          ],
          "exemple": "Une technique de pêche est-elle tenue pour vraie parce qu’elle marche, ou jugée utile parce que les ancêtres l’ont transmise ? Les maximes sapientiales grecques : « Rien de trop ».",
          "defs": [
            {
              "terme": "Enkrateia",
              "def": "Maîtrise de soi, qui suppose chez Socrate la connaissance du bien."
            },
            {
              "terme": "Vertu (aretê)",
              "def": "Excellence par laquelle un être réalise ce qu’il a de meilleur."
            }
          ]
        },
        {
          "num": "§3",
          "titre": "Problème : mesure au sens propre ou au sens figuré ?",
          "idee": "Une mesure au sens propre établit une proportion entre des grandeurs commensurables, fixée par un accord sur un critère. Si la vérité existe en soi, elle peut servir de mesure. Mais si les hommes se disputent sur la mesure elle-même, le doute naît : la mesure est-elle fidèle au mesuré ou dépend-elle du mesurant ? On passe alors de la mesure objective (la vérité détermine l’humanité) à la mesure relative (l’humanité détermine la vérité).",
          "refs": [
            {
              "auteur": "Le système métrique",
              "oeuvre": "",
              "these": "Les mesures traditionnelles venaient du corps (pied, pouce) ; la science a établi des mesures objectives indépendantes du mesurant."
            }
          ],
          "exemple": "Le mètre, défini en 1790 comme le dix-millionième du quart du méridien terrestre, l’est aujourd’hui comme la distance parcourue par la lumière dans le vide en 1/299 792 458 de seconde.",
          "defs": [
            {
              "terme": "Commensurable",
              "def": "Qui peut être mesuré par une même unité."
            }
          ]
        }
      ]
    },
    {
      "num": "II",
      "titre": "Une mesure n’a de sens que pour celui qui l’invente et l’utilise : la vérité n’est pas une norme absolue mais un instrument que l’humanité invente",
      "sous": [
        {
          "num": "§1",
          "titre": "Le paradoxe d’une mesure mesurée : la vérité relative à l’humanité",
          "idee": "On a fait de la vérité une norme transcendante en confondant la mesure (le critère) et le mesuré, en oubliant l’acte de mesurer. Toute mesure suppose un sujet mesurant, un objet mesuré et une unité. La vérité est le nom de l’accord entre la pensée et l’être : elle résulte de cet accord, elle ne le précède pas. Elle suppose l’intervention active du sujet.",
          "refs": [
            {
              "auteur": "Bachelard",
              "oeuvre": "L’Activité rationaliste de la physique contemporaine",
              "these": "La « phénoménotechnique » : la science moderne ne trouve pas sa mesure dans la nature, elle l’invente en créant des appareils qui réalisent des théories. Les atomes ne sont pas pensés comme existant en soi, mais en relation avec les théories qui permettent de les mesurer."
            }
          ],
          "exemple": "L’interférométrie atomique : on divise un faisceau d’atomes en deux chemins, on les recombine, et les franges d’interférence permettent de calculer leur longueur d’onde.",
          "defs": [
            {
              "terme": "Phénoménotechnique",
              "def": "Production instrumentale des phénomènes étudiés à partir de la théorie."
            }
          ]
        },
        {
          "num": "§2",
          "titre": "La vérité et le conflit",
          "idee": "Si la vérité est mesurée par l’homme, il est illusoire d’en attendre qu’elle règle les conflits. La géométrie, science de la mesure, a donné l’illusion de mesures invariables pour tous les domaines. Mais dans les affaires humaines, la vérité naît de la lutte des opinions et ne peut s’en abstraire : elle est le produit d’une négociation, d’un compromis, une fois que les hommes se sont mesurés dans leurs conflits.",
          "refs": [
            {
              "auteur": "Hérodote",
              "oeuvre": "Histoires, II",
              "these": "La crue du Nil effaçait chaque année les limites des champs ; pour lever l’impôt il fallait les rétablir : naissance de la géométrie (mesure de la terre), qui s’élève ensuite à des idéalités indépendantes des opinions."
            },
            {
              "auteur": "Cicéron",
              "oeuvre": "Brutus",
              "these": "Après une période de troubles, quand les biens privés ont été réclamés devant les tribunaux, Corax et Tisias ont codifié l’art oratoire : la vérité sur les propriétaires ne s’impose pas, elle dépend de l’habileté à interpréter les faits."
            }
          ],
          "exemple": "La géométrie s’éloigne des disputes à mesure que ses figures deviennent abstraites ; la rhétorique judiciaire reste prise dans la lutte des opinions en Sicile.",
          "defs": [
            {
              "terme": "Géométrie",
              "def": "Étymologiquement, mesure de la terre."
            }
          ]
        },
        {
          "num": "§3",
          "titre": "Problème : la démesure de l’homme-mesure",
          "idee": "Dire que la vérité est mesurée par l’homme risque de reprendre la thèse de Protagoras. Lue comme relativisme, elle s’autodétruit ; lue à la lettre, elle donne au discours une toute-puissance et passe du sens du discours à l’être. L’homme peut tout mesurer, mais il ne peut pas changer les choses par la force du logos. Ce qui est critiquable, c’est moins le relativisme que la démesure qui fait du logos une fin suprême.",
          "refs": [
            {
              "auteur": "Protagoras",
              "oeuvre": "La Vérité, ou Discours destructifs",
              "these": "« L’homme est la mesure de toutes choses, de celles qui existent et de leur nature ; de celles qui ne sont pas et de l’explication de leur non-existence. »"
            }
          ],
          "exemple": "Les négationnistes se livrent à de savants calculs pour prétendre qu’il était impossible de faire mourir des millions de personnes en si peu de temps : on ne change pas le vrai en faux par le discours.",
          "defs": [
            {
              "terme": "Relativisme",
              "def": "Thèse selon laquelle la vérité dépend du sujet, de la culture ou du point de vue."
            },
            {
              "terme": "Négationnisme",
              "def": "Négation de l’extermination massive des Juifs."
            }
          ]
        }
      ]
    },
    {
      "num": "III",
      "titre": "La vérité n’est ni transcendante ni simple convention : elle apporte de la mesure à l’homme et l’humanise en lui évitant les extrêmes du dogmatisme et du scepticisme",
      "sous": [
        {
          "num": "§1",
          "titre": "Le dogmatisme naturel de l’humanité",
          "idee": "Laissée à sa tendance naturelle, l’humanité fait un usage intolérant de la vérité : plus la vérité est mise au-dessus de l’homme, plus il risque la démesure. Le fanatique se croit tout permis au nom de la vérité qu’il possède. La vérité devrait au contraire mesurer l’homme (le modérer) et être à sa mesure (adaptée à lui) : lui donner le sens des limites entre ce qu’il sait et ce qu’il ignore.",
          "refs": [
            {
              "auteur": "Voltaire",
              "oeuvre": "Traité sur la tolérance, XXIII, « Prière à Dieu »",
              "these": "« Daigne regarder en pitié les erreurs attachées à notre nature ; que ces erreurs ne fassent point nos calamités. Tu ne nous as point donné un cœur pour nous haïr, et des mains pour nous égorger. » Que les petites nuances qui distinguent « les atomes appelés hommes » ne soient pas des signaux de haine."
            }
          ],
          "exemple": "« Que ceux qui allument des cierges en plein midi pour te célébrer supportent ceux qui se contentent de la lumière de ton soleil. » « Puissent tous les hommes se souvenir qu’ils sont frères ! »",
          "defs": [
            {
              "terme": "Fanatisme",
              "def": "Attitude de celui qui se croit tout permis au nom d’une vérité qu’il prétend posséder, et rejette la discussion critique."
            },
            {
              "terme": "Dogmatisme",
              "def": "Prétention à posséder une vérité absolue."
            }
          ]
        },
        {
          "num": "§2",
          "titre": "La solution du scepticisme ?",
          "idee": "Entre la démesure du relativisme et celle du fanatisme, on pourrait s’abstenir : la vérité existe sans doute, mais l’homme n’y a pas accès. Les sceptiques ne nient pas la vérité, ils la cherchent (dimension zététique). Il faut distinguer la vérité comme contenu définissable et comme exigence asymptotique. La vérité contraint l’humanité à rester à sa place et lui rappelle sa finitude.",
          "refs": [
            {
              "auteur": "Montaigne",
              "oeuvre": "Apologie de Raymond Sebond",
              "these": "« La peste de l’homme, c’est l’opinion de savoir » : une sage ignorance, consciente des limites de la connaissance, procure le bonheur. « Nous n’avons aucune communication à l’être, parce que toute humaine nature est toujours au milieu entre le naître et le mourir. » La vérité est en Dieu, inaccessible."
            }
          ],
          "exemple": "Montaigne ne se contredit pas en doutant de l’accès à la vérité tout en disant vrai de l’homme : il cherche sans prétendre s’arrêter.",
          "defs": [
            {
              "terme": "Zététique",
              "def": "Qui relève de la recherche (zêtêsis) : le sceptique cherche sans conclure."
            },
            {
              "terme": "Asymptotique",
              "def": "Dont on se rapproche indéfiniment sans jamais l’atteindre."
            }
          ]
        },
        {
          "num": "§3",
          "titre": "Le principe de discussion",
          "idee": "Hors des sciences, il est vain d’espérer un consensus universel imposé. La vérité est objet de discussion, y compris en science (débat avec la nature et avec d’autres théories), pour tout énoncé théorique ou pratique. Aucune norme n’est valable si elle est imposée par la force : sa validité suppose l’avis égal de toutes les personnes concernées. La vérité ne s’impose pas à l’humanité et n’est pas non plus un relativisme sociologique.",
          "refs": [
            {
              "auteur": "Habermas",
              "oeuvre": "Morale et communication",
              "these": "Principe D : « Une norme ne peut prétendre à la validité que si toutes les personnes qui peuvent être concernées sont d’accord (ou pourraient l’être) en tant que participants à une discussion pratique. » Version réduite du principe U d’universalisation : les conséquences de l’observation universelle d’une norme doivent pouvoir être acceptées par tous."
            }
          ],
          "exemple": "La raison n’est pas une faculté individuelle en rapport singulier avec la vérité, mais une confrontation entre égaux, à laquelle peut se référer l’humanité présente et future.",
          "defs": [
            {
              "terme": "Principe D",
              "def": "Principe de discussion de Habermas : validité d’une norme fondée sur l’accord possible de tous les concernés."
            },
            {
              "terme": "Principe U",
              "def": "Principe d’universalisation : les effets de l’observation universelle d’une norme doivent être acceptables par tous."
            }
          ]
        }
      ]
    }
  ]
},
{
  "id": "animal-modele",
  "titre": "Peut-on faire de l’animal un modèle pour l’humanité ?",
  "source": "Corrigé du professeur",
  "parties": [
    {
      "num": "I",
      "titre": "On peut faire de l’animal un modèle, car c’est la seule condition pour le rendre intelligible : l’animal est un modèle construit par l’humanité (modèle = représentation intelligible faite pour comprendre)",
      "sous": [
        {
          "num": "§1",
          "titre": "L’animal comme modélisation intelligible faite par l’humanité",
          "idee": "Les animaux accompagnent l’homme depuis toujours, mais la bascule a lieu quand l’animal cesse d’être un moyen pour devenir un modèle dans le discours, un sujet considéré pour lui-même. C’est l’invention de l’histoire naturelle : elle dégage ce qu’il y a de stable derrière les apparences et décrit les caractères propres de chaque animal (taille, mœurs), sans se contenter de la subsomption sous le genre.",
          "refs": [
            {
              "auteur": "Pline l’Ancien",
              "oeuvre": "Histoire naturelle, VIII et XI",
              "these": "Deux tendances : rapporter tout ce qu’on sait de l’animal, et plaire par des anecdotes sans valeur scientifique. Malgré sa faible scientificité, l’histoire naturelle fait pour la première fois de l’animal un sujet du discours, un modèle de référence pour le savoir."
            }
          ],
          "exemple": "Les Romains font combattre des hommes contre des léopards dans les jeux du cirque. Pline traite de l’éléphant au livre VIII et de l’abeille au livre XI, et raconte qu’une panthère aurait épargné l’homme qui l’avait aidée à sauver ses petits.",
          "defs": [
            {
              "terme": "Modèle (1er sens)",
              "def": "Représentation intelligible faite pour comprendre."
            },
            {
              "terme": "Subsomption",
              "def": "Opération qui range un particulier sous un concept général (l’animal sous l’espèce, l’espèce sous le genre)."
            }
          ]
        },
        {
          "num": "§2",
          "titre": "La modélisation scientifique",
          "idee": "La description est un pis-aller : il y a des millions d’espèces. Le dessin et la description donnent à voir sans expliquer. La pensée doit remplacer la présence immédiate de l’animal par une construction qui sélectionne ce qui est pertinent, pour passer des phénomènes à leurs causes : renoncer à l’animal dans sa totalité contingente pour le recomposer sous une forme idéale.",
          "refs": [
            {
              "auteur": "Descartes",
              "oeuvre": "Principes de la philosophie, IV, art. 203",
              "these": "« Je ne reconnais aucune différence entre les machines que font les artisans et les divers corps que la nature seule compose », sinon la taille des tuyaux et des ressorts. L’animal-machine n’est pas une réduction choquante, c’est un modèle mécanique (l’automate) contre l’explication médiévale par l’âme, principe immatériel qui échappe à l’analyse."
            }
          ],
          "exemple": "« Lorsqu’une montre marque les heures par le moyen des roues dont elle est faite, cela ne lui est pas moins naturel qu’il est à un arbre de produire ses fruits. »",
          "defs": [
            {
              "terme": "Animal-machine",
              "def": "Modèle cartésien qui explique les fonctions de l’animal par les lois du mouvement des parties matérielles, comme un automate."
            }
          ]
        },
        {
          "num": "§3",
          "titre": "Problème : un modèle théorique ne suffit pas",
          "idee": "Le dessinateur ne peut s’abstraire de sa perspective. La modélisation scientifique l’admet, mais croit épuiser l’animal par une simplification qui n’a de sens que pour la connaissance. Un modèle théorique n’a de sens que par rapport à une expérience possible : le point de vue théorique appelle le point de vue pratique. L’animal peut alors devenir un exemple à suivre, un modèle au sens pratique.",
          "refs": [
            {
              "auteur": "Descartes",
              "oeuvre": "(prolongement)",
              "these": "Penser l’animal comme automate, c’est réduire la vie à des éléments homogènes dans un circuit fermé."
            }
          ],
          "exemple": "Que dirait-on d’un ingénieur qui concevrait des modèles de voiture irréalisables ? Ce serait un gaspillage de temps, d’argent et de ressources intellectuelles.",
          "defs": [
            {
              "terme": "Exemple / modèle",
              "def": "L’exemple illustre une généralité (instanciation) ; le modèle pratique est un exemple à suivre."
            }
          ]
        }
      ]
    },
    {
      "num": "II",
      "titre": "En raison de ce qu’il y a de commun à l’homme et aux animaux, l’ethos animal peut offrir un exemple de conduite dont l’humanité s’inspire pour se régler (modèle = exemple moral à suivre)",
      "sous": [
        {
          "num": "§1",
          "titre": "Biomimétisme et praxis humaine",
          "idee": "Pour expliquer les premières techniques, les hommes ont invoqué les dieux ou l’imitation des animaux, parfois les deux. Le biomimétisme rend cette idée féconde : il dépasse la querelle entre finalité et mécanisme et opère un décentrement par rapport au savant et à l’ingénieur glorifiés. Il n’y a pas de différence de nature entre productions humaines et productions animales : l’animal réalise des possibles sous contraintes systémiques dont l’homme peut s’inspirer.",
          "refs": [
            {
              "auteur": "Nonnos de Panopolis",
              "oeuvre": "Les Dionysiaques",
              "these": "Le jeune Dionysos voit un serpent mordre une grappe de raisin ; il l’imite, presse les grappes et boit le jus : l’animal est modèle pour le dieu et pour l’homme."
            },
            {
              "auteur": "Buffon",
              "oeuvre": "Discours sur la nature des animaux (1753)",
              "these": "Contre ceux qui voient la main de Dieu dans les hexagones des abeilles : cette figure n’est « qu’un résultat mécanique et assez imparfait », qu’on retrouve dans les cristaux."
            }
          ],
          "exemple": "La termitière, modèle d’une construction humaine économe en énergie et parfaitement fonctionnelle.",
          "defs": [
            {
              "terme": "Biomimétisme",
              "def": "Discipline scientifique qui s’inspire des productions du vivant pour concevoir des productions humaines."
            },
            {
              "terme": "Finalisme / mécanisme",
              "def": "Expliquer par des fins / expliquer par des causes mécaniques aveugles."
            }
          ]
        },
        {
          "num": "§2",
          "titre": "L’éthos animal et l’éthique humaine",
          "idee": "L’Occident a fondé sa morale sur l’humanisme gréco-latin et la révélation biblique, qui marginalisent l’animal. Mais une tendance naturaliste et cynique résiste : l’animal, qui n’a pas besoin du superflu, n’est pas esclave des moyens inventés pour être heureux. Celui qui possède une chose est possédé par elle. Diogène est à l’origine d’une vision décentrée de l’humanité qui nourrit les critiques de l’aliénation, du gaspillage et de l’abrutissement par les loisirs.",
          "refs": [
            {
              "auteur": "Diogène de Sinope",
              "oeuvre": "rapporté par Plutarque (Les Cyniques grecs, éd. Paquet)",
              "these": "Pendant les fêtes d’Athènes, Diogène se lamente de sa vie de privations ; il voit une souris se réjouir des miettes de sa galette et se réprimande : « voilà une souris qui se réjouit de tes restes et s’en nourrit : toi, au contraire, l’âme bien née, tu te plains »."
            }
          ],
          "exemple": "Diogène demande à Alexandre le Grand de s’ôter de son soleil : personne n’est plus libre que celui qui n’a rien.",
          "defs": [
            {
              "terme": "Ethos",
              "def": "Manière d’être, de vivre."
            },
            {
              "terme": "Cynisme",
              "def": "École de Diogène, qui prend la vie animale pour modèle contre les conventions et le superflu."
            }
          ]
        },
        {
          "num": "§3",
          "titre": "Problème : les dérives de la sociobiologie",
          "idee": "Faire de l’animal le modèle moral, c’est déséquilibrer la polarité au profit de l’animal, comme la sociobiologie. Deux erreurs : la naturalisation de la culture (les œuvres humaines ont une histoire propre, non biologique : on n’explique pas l’histoire des religions par la zone du cerveau active pendant la prière) et le sophisme naturaliste (conclure de ce qui est à ce qui doit être). Faire de l’animal un modèle déterministe, c’est liquider l’humanisme.",
          "refs": [
            {
              "auteur": "Edward O. Wilson",
              "oeuvre": "Sociobiology (1975) ; On Human Nature (1978)",
              "these": "Les comportements sociaux humains et animaux auraient une cause commune, les gènes : altruisme, agressivité, maternage. Faute de gène de la culture détectable, Wilson extrapole à partir des chimpanzés (cueillette, chasse en bandes, partage de la viande), jusqu’au comportement religieux."
            },
            {
              "auteur": "Les anarchistes du XIXe siècle",
              "oeuvre": "",
              "these": "Ils tiraient de Darwin une morale de la coopération contre la guerre de tous contre tous."
            }
          ],
          "exemple": "Si la morale venait des gènes, comment expliquer la pluralité des morales, alors que le patrimoine génétique de l’humanité s’est uniformisé ?",
          "defs": [
            {
              "terme": "Sophisme naturaliste",
              "def": "Conclure de ce qui est à ce qui doit être."
            },
            {
              "terme": "Sociobiologie",
              "def": "Discipline fondée par E. O. Wilson, qui explique les comportements sociaux par la génétique et l’évolution."
            }
          ]
        }
      ]
    },
    {
      "num": "III",
      "titre": "Pour préserver l’altérité animale comme singularité ontologique, il faut une modélisation qui extrait de l’animal ce qu’il a d’excellent : une stylisation (modèle = stylisation faite pour satisfaire le besoin de contemplation)",
      "sous": [
        {
          "num": "§1",
          "titre": "Homo pictor",
          "idee": "On oublie le plaisir que l’homme prend à reproduire l’animal. À côté de l’animal raisonnable et de l’homo faber, l’homme est un homo pictor qui s’entoure d’images, où l’animal domine. L’art pariétal (terme anachronique : l’art n’y est pas séparé du rite ou de la chasse) offre une modélisation pré-artistique : l’animal est stylisé, réduit à sa dynamique essentielle. Ces hommes ont « inventé » les animaux en les faisant entrer dans le monde des représentations.",
          "refs": [
            {
              "auteur": "Hans Jonas",
              "oeuvre": "« Homo pictor et la différence de l’homme » (1961)",
              "these": "L’homme est un fabricateur d’images."
            },
            {
              "auteur": "Pline l’Ancien",
              "oeuvre": "Histoire naturelle",
              "these": "La légende de la fille de Dibutade, qui trace sur un mur le profil de son amant parti à la guerre, origine de la peinture : démentie par l’art pariétal, où dominent les animaux."
            }
          ],
          "exemple": "Lascaux : effet de profondeur par les couleurs sombres au premier plan, contours surlignés, cornes et crinières soulignées. Le sens nous échappe, la stylisation nous parle encore.",
          "defs": [
            {
              "terme": "Homo pictor",
              "def": "L’homme fabricateur d’images (Hans Jonas)."
            },
            {
              "terme": "Mimesis",
              "def": "Imitation, représentation."
            },
            {
              "terme": "Cynégétique",
              "def": "Qui concerne la chasse."
            }
          ]
        },
        {
          "num": "§2",
          "titre": "L’animal comme œuvre, ou la présence de l’animal",
          "idee": "Dans l’œuvre d’art, l’animal est un modèle (sujet de l’œuvre) sans être assujetti au logos. L’intérêt esthétique est incommensurable avec l’intérêt cognitif (catégories de la science) et l’intérêt pratique (l’utile) : pour la première fois l’animal sort de la taxonomie et apparaît dans sa vérité antéprédicative. Sa beauté ne tient pas à la conformité avec l’idée d’oiseau, mais à la rupture avec la perception.",
          "refs": [
            {
              "auteur": "Brancusi",
              "oeuvre": "L’Oiseau dans l’espace",
              "these": "La stylisation supprime tout détail réaliste : un bloc fuselé sans tête ni bec, qui s’élance vers le ciel ; l’aérodynamisme abolit la matérialité du corps."
            },
            {
              "auteur": "Messiaen",
              "oeuvre": "Réveil des oiseaux (1953)",
              "these": "Retranscrire la musicalité du chant des oiseaux."
            }
          ],
          "exemple": "L’oiseau de Brancusi produit une intensité émotionnelle impersonnelle : il n’y a pas de rapport affectif subjectif avec une forme pure.",
          "defs": [
            {
              "terme": "Antéprédicatif",
              "def": "Antérieur à tout jugement, à toute attribution de prédicats."
            }
          ]
        },
        {
          "num": "§3",
          "titre": "L’intégration de l’animal au monde de l’humanité",
          "idee": "Modéliser l’animal, c’est lier les fonctions supérieures du cerveau à la prise en compte d’êtres différents de nous. La sublimation de l’animal en image fait contrepoids à la brutalité qui l’a réduit à une chose et rend plus difficile son exploitation intensive. L’imaginaire (hybridations, Tarzan) prépare de nouveaux rapports avec des animaux qui ne nous ressemblent pas.",
          "refs": [
            {
              "auteur": "Auguste Comte",
              "oeuvre": "Système de politique positive",
              "these": "La « biocratie » : les animaux, longtemps tenus pour « auxiliaires indispensables » et « ministres inférieurs de l’humanité », doivent être reconnus pour leur aide. Comte imaginait une fête du chien, du cheval et du bœuf pour services rendus."
            }
          ],
          "exemple": "Les associations contre la souffrance animale utilisent la force de l’image dans les abattoirs ; l’histoire récente a décoré des chiens, des chevaux et des oiseaux.",
          "defs": [
            {
              "terme": "Biocratie (Comte)",
              "def": "Intégration des animaux utiles à la société humaine, reconnus pour leurs services."
            },
            {
              "terme": "Chimère",
              "def": "Être hybride, aujourd’hui aussi combinaison génétique réalisée par la science."
            }
          ]
        }
      ]
    }
  ]
},
{
  "id": "animal-plus-ou-moins-homme",
  "titre": "Tout animal est plus ou moins homme",
  "attribution": "Diderot",
  "source": "Corrigé du professeur",
  "parties": [
    {
      "num": "I",
      "titre": "Il n’y a qu’une différence de degré entre l’homme et l’animal : l’humanité n’est pas absolument séparée de l’animalité",
      "sous": [
        {
          "num": "§1",
          "titre": "L’âme et ses fonctions",
          "idee": "L’homme est un vivant comme les autres et se singularise pourtant par des aptitudes propres. Il partage avec l’animal la nutrition, qui rappelle la finitude des êtres animés. L’âme est l’accomplissement premier d’un corps ayant la vie en puissance ; ses fonctions se répartissent entre les vivants : la plante se nourrit, l’animal sent en plus, l’homme pense en plus. Il y a une série continue de la plante à l’homme : l’animal est « plus ou moins homme ».",
          "refs": [
            {
              "auteur": "Aristote",
              "oeuvre": "De l’âme",
              "these": "« L’âme est principe des manifestations […] et elle se définit par les fonctions nutritive, sensitive, cogitative et par le mouvement. » L’âme humaine contient toutes ces fonctions comme un tout, non comme un agrégat. Aristote reconnaît à l’animal mémoire et prudence : la différence graduelle est fondée dans la nature."
            },
            {
              "auteur": "Hésiode",
              "oeuvre": "Théogonie",
              "these": "Prométhée partage le bœuf sacrifié : la chair aux hommes, les os couverts de graisse aux dieux. Les hommes doivent se nourrir régulièrement, ce qui leur rappelle leur finitude."
            }
          ],
          "exemple": "L’animal capitalise l’expérience et tient compte du passé pour se conduire à l’avenir, sans posséder la faculté cogitative.",
          "defs": [
            {
              "terme": "Âme (Aristote)",
              "def": "Forme du corps vivant, accomplissement premier d’un corps ayant la vie en puissance."
            },
            {
              "terme": "Fonctions nutritive, sensitive, cogitative",
              "def": "Se nourrir et croître (plante) ; sentir (animal) ; penser grâce au logos (homme)."
            }
          ]
        },
        {
          "num": "§2",
          "titre": "La relation de correspondance entre l’animal et l’homme",
          "idee": "La continuité suppose qu’entre deux termes on peut toujours trouver des intermédiaires, même entre des termes en apparence sans rapport. C’est le principe de la physiognomonie : deviner une disposition intérieure, morale, à partir de signes extérieurs, surtout le visage, en vertu du rapport de l’âme et du corps.",
          "refs": [
            {
              "auteur": "Lavater",
              "oeuvre": "L’Art de connaître les hommes par la physionomie",
              "these": "Une correspondance entre le caractère humain, son expression faciale et crânienne, et des formes animales en série parallèle. On peut y voir une sorte de pré-humanité de l’aigle."
            }
          ],
          "exemple": "Une gravure rapproche l’aigle et l’homme au nez aquilin : le bec tranchant correspond à la fierté et à la noblesse. On pourrait raisonner de même avec les bestiaires du Moyen Âge.",
          "defs": [
            {
              "terme": "Physiognomonie",
              "def": "Art de deviner le caractère d’après les traits du visage et du corps."
            }
          ]
        },
        {
          "num": "§3",
          "titre": "Problème : une hiérarchie projetée sur la nature",
          "idee": "Chercher des correspondances répond à un besoin pratique (la chasse, éviter un danger), qui n’est pas commensurable avec le rapport théorique. La continuité biologique a été confondue avec une continuité hiérarchique, calquée sur le monde social : tous les animaux tendraient vers l’homme comme des sujets vers leur roi. La continuité doit être horizontale (le temps, la structure), non verticale.",
          "refs": [
            {
              "auteur": "Voltaire",
              "oeuvre": "Dictionnaire philosophique, « Chaîne des êtres »",
              "these": "Cette hiérarchie « plaît beaucoup aux bonnes gens, qui croient voir le pape et ses cardinaux suivis des archevêques, des évêques […] et la marche est fermée par les capucins ». Elle n’existe pas : des espèces ont disparu. « Nous n’avons plus de murex […] où donc est la chaîne ? »"
            }
          ],
          "exemple": "Le lapin et le renard ont un rapport (l’un mange l’autre) ; on voit mal le rapport entre le pélican et la musaraigne.",
          "defs": [
            {
              "terme": "Chaîne des êtres",
              "def": "Représentation d’une gradation continue de la matière brute jusqu’à Dieu, en passant par l’homme."
            }
          ]
        }
      ]
    },
    {
      "num": "II",
      "titre": "Deux exigences paraissent inconciliables : reconnaître la différence (sinon on confond ce qui est séparé) et la continuité (car rien ne vient de rien) entre l’humanité et l’animalité",
      "sous": [
        {
          "num": "§1",
          "titre": "La fausse analogie entre l’animal et l’homme",
          "idee": "Faire de l’animal une anticipation de l’homme est un raisonnement préscientifique fondé sur de vagues ressemblances. On disséquait des animaux et l’on concluait aux hommes. Chaque animal est parfait : il a tout ce qu’il faut pour vivre. La prise en compte de l’organisation de l’animal interdit la comparaison hiérarchique avec l’homme et évite les jugements de valeur.",
          "refs": [
            {
              "auteur": "Cuvier",
              "oeuvre": "Recherches sur les ossements fossiles",
              "these": "Les mammifères « plus que parfaits » : chaque animal est parfait en tant qu’il vit. Principe de corrélation des formes : à partir d’une partie d’un squelette, on peut déduire les parties manquantes, car tout animal qui a vécu était viable. Cuvier nie l’échelle des êtres."
            }
          ],
          "exemple": "Le chien a un meilleur odorat que l’homme, mais l’homme n’est pas un chien à l’odorat diminué. Les médicaments testés sur des animaux au métabolisme proche doivent toujours être expérimentés sur l’homme.",
          "defs": [
            {
              "terme": "Corrélation des formes",
              "def": "Principe de Cuvier : les parties d’un organisme sont solidaires, si bien qu’une partie permet de reconstituer le tout."
            }
          ]
        },
        {
          "num": "§2",
          "titre": "Le devenir de l’animal et de l’homme",
          "idee": "L’échelle des êtres ignore le temps. L’étude horizontale montre comment chaque être devient ce qu’il est à partir d’autres. Diderot préfigure le transformisme. « L’homme descend du singe » est faux : les espèces divergent selon un modèle arborescent. Le raisonnement s’inverse : si des qualités humaines existent chez l’animal avant l’homme, c’est que l’humain est en fait animal. C’est l’homme qui est plus ou moins animal.",
          "refs": [
            {
              "auteur": "Diderot",
              "oeuvre": "Le Rêve de d’Alembert",
              "these": "« Tout animal est plus ou moins homme » : préfiguration du transformisme et de l’évolutionnisme."
            },
            {
              "auteur": "Darwin",
              "oeuvre": "La Descendance de l’homme",
              "these": "Application de l’évolution à l’homme, au scandale de ses contemporains. Darwin insiste sur les facultés mentales et le sens moral des animaux pour combler le fossé : l’évolution mentale humaine n’est que leur développement."
            },
            {
              "auteur": "Lamarck",
              "oeuvre": "Philosophie zoologique",
              "these": "Le premier, il affirme que l’homme a évolué à partir d’un ancêtre proche des grands singes ; le transformisme explique le devenir par le besoin."
            }
          ],
          "exemple": "La formule fausse « l’homme descend du singe » : l’homme a évolué sur une branche autonome pendant des millions d’années, non à partir d’un singe actuel.",
          "defs": [
            {
              "terme": "Transformisme / évolutionnisme",
              "def": "Deux théories du devenir des espèces : par le besoin (Lamarck) ou par la sélection naturelle des variations fortuites (Darwin)."
            }
          ]
        },
        {
          "num": "§3",
          "titre": "Problème : de l’animalité de l’homme à l’humanité potentielle de l’animal",
          "idee": "Si Darwin a raison, il faut inverser la formule de Diderot. Mais on ne doit pas affirmer dogmatiquement que l’homme n’est qu’un animal évolué. Le cerveau triunique reproduit en fait la hiérarchie que la science combat. Si la différence n’est que graduelle, il faut prendre au sérieux l’humanité potentielle de l’animal : la résolution de problèmes est répandue chez les formes de vie les plus variées.",
          "refs": [
            {
              "auteur": "MacLean",
              "oeuvre": "Le cerveau triunique (années 1960)",
              "these": "Trois couches : le cerveau reptilien (pulsions, sexualité, agression), le système limbique (émotions), le cortex (cognition). Théorie aujourd’hui dépassée par la connaissance de l’architecture neuronale."
            },
            {
              "auteur": "Popper",
              "oeuvre": "La Connaissance objective",
              "these": "« De l’amibe à Einstein, il n’y a qu’un pas. Mais les actions de l’amibe ne sont pas rationnelles, alors qu’on peut supposer que celles d’Einstein le sont. Il doit donc bien y avoir quelque différence, au bout du compte. »"
            }
          ],
          "exemple": "La représentation du cerveau reptilien « en bas » et du cortex « en haut » est aussi indigente que celle de la tête noble opposée au ventre ignoble : les deux travaillent de concert.",
          "defs": []
        }
      ]
    },
    {
      "num": "III",
      "titre": "Reconnaître l’humanité potentielle de l’animal pose la question du seuil entre l’animal et l’homme, et remet en cause l’idée d’un homme émancipé de son animalité comme son rapport utilitaire aux animaux",
      "sous": [
        {
          "num": "§1",
          "titre": "Le totémisme",
          "idee": "La biologie détruit l’idée d’une créature spéciale et rappelle la parenté de l’homme avec tous les vivants. Cette parenté avait déjà été pensée par les représentations les plus anciennes. Le totémisme n’a rien d’extraordinaire : c’est le propre de la pensée humaine d’établir une correspondance entre différences sociales et différences naturelles, pour rendre intelligibles la nature et la société.",
          "refs": [
            {
              "auteur": "Lévi-Strauss",
              "oeuvre": "Le Totémisme aujourd’hui",
              "these": "On a tort de voir dans le totémisme le propre de la pensée primitive : toute pensée humaine instaure des coupures entre monde animal et monde humain et les fait se signifier réciproquement. La correspondance est approximative, symbolique, sans rapport avec la ressemblance physique."
            }
          ],
          "exemple": "Chez les Nuer, les jumeaux sont des oiseaux : comme hommes ce sont des « personnes d’en haut », comme les oiseaux célestes ; comme oiseaux, ce sont des « oiseaux d’en bas », parmi les humains.",
          "defs": [
            {
              "terme": "Totémisme",
              "def": "Système qui associe des groupes humains à des espèces animales ou végétales."
            }
          ]
        },
        {
          "num": "§2",
          "titre": "La dérangeante proximité avec le singe",
          "idee": "Les singes anthropomorphes posent la question du seuil : sont-ils des hommes dégénérés ou des singes en voie d’humanisation ? Le seuil est aussi difficile à penser que l’origine, faute de traces ; il est antérieur à l’opposition entre différence de nature et différence de degré. L’effet de seuil déjoue la logique où le quantitatif produit le qualitatif : l’humanité a une précondition animale sans se réduire à l’augmentation du cerveau.",
          "refs": [
            {
              "auteur": "Itard",
              "oeuvre": "Mémoires sur Victor de l’Aveyron (vers 1800)",
              "these": "On croyait que l’enfant sauvage confirmerait l’anthropologie des Lumières (le passage progressif de l’animalité à l’humanité) ; il n’a pu que répéter quelques mots et réagir à des signaux, faute d’apprentissage à temps."
            }
          ],
          "exemple": "L’image du quadrupède qui se redresse, comme celle du poisson qui sort de l’eau : des représentations pédagogiques qui simplifient un processus de millions d’années. L’eau, elle, bout par simple augmentation de température.",
          "defs": [
            {
              "terme": "Différence de nature",
              "def": "Hétérogénéité, manifestée par la stérilité des accouplements entre espèces."
            },
            {
              "terme": "Différence de degré",
              "def": "Continuité d’une multiplicité qu’on peut aligner en série."
            },
            {
              "terme": "Singes anthropomorphes",
              "def": "Hominoïdes : gibbons, orangs-outans, gorilles, chimpanzés."
            }
          ]
        },
        {
          "num": "§3",
          "titre": "Humanisation de l’animal ou surhumanité de l’homme ?",
          "idee": "En produisant un technocosme, l’homme semble renoncer à son animalité : un « suranimal » qui a refoulé son passé animal. Mais les biotechnologies l’objectivent comme il a objectivé les animaux (capital biologique à optimiser, chimères). En même temps, les idéologies animalistes affirment l’identité des formes de vie et font de l’animal un sujet de droit. Paradoxe : plus l’homme veut dépasser son animalité, plus il humanise l’animal.",
          "refs": [
            {
              "auteur": "Nietzsche",
              "oeuvre": "Fragments posthumes",
              "these": "L’homme comme « suranimal », qui par la culture a rompu avec ses origines et refoulé ce qui le relie aux animaux."
            }
          ],
          "exemple": "L’animal humain en puissance est-il subordonné à l’humanité en acte, ou déjà présence implicite de l’humanité ? De cette nuance dépendent l’expérimentation animale et l’usage des animaux dans la nutrition, le divertissement et l’industrie.",
          "defs": [
            {
              "terme": "Technocosme",
              "def": "Milieu artificiel produit par la technique, qui remplace l’environnement naturel."
            },
            {
              "terme": "Cellules totipotentes",
              "def": "Cellules capables de produire tous les types cellulaires d’un organisme."
            }
          ]
        }
      ]
    }
  ]
},
{
  "id": "deviens-homme-que-tu-es",
  "titre": "Deviens l’homme que tu es",
  "source": "Corrigé du professeur",
  "refsPossibles": [
    "Pindare, IIe Pythique, v. 72 : « Puisses-tu devenir tel que tu es, après l’avoir appris »"
  ],
  "parties": [
    {
      "num": "I",
      "titre": "Si je deviens l’homme que je suis, c’est que mon essence humaine précède mon devenir et le conditionne",
      "sous": [
        {
          "num": "§1",
          "titre": "Incompatibilité temporelle de l’être et du devenir",
          "idee": "Si mon être était le produit rétroactif de mon devenir, il faudrait intégrer toute la série de ce qui m’est arrivé dans sa définition. Or le devenir, passage alterné de l’être au non-être, s’oppose à l’identité. On ne peut donc pas dire que je deviens l’homme que je suis, mais seulement que je suis homme dans ce que je deviens : mon humanité comme essence est la condition ontologique de mon devenir.",
          "refs": [
            {
              "auteur": "Augustin",
              "oeuvre": "Confessions, XI",
              "these": "« Le passé n’est plus, et l’avenir n’est pas encore », et le présent n’est qu’en passant. Seul l’esprit, qui n’est pas purement temporel, mesure le temps et l’empêche de sombrer dans le néant : le passé est souvenir, le présent attention, l’avenir attente, opérations qui s’effectuent toujours au présent."
            }
          ],
          "exemple": "Le cantique : chaque syllabe n’existe que par la rétention des précédentes et l’attente des suivantes ; de même « la vie entière de l’homme » est tenue par l’esprit qui retient son passé et l’étend vers le futur.",
          "defs": [
            {
              "terme": "Devenir",
              "def": "Passage alternatif de l’être au non-être, qui implique le temps comme succession."
            }
          ]
        },
        {
          "num": "§2",
          "titre": "L’être comme substance et condition du devenir",
          "idee": "Il faut une définition de mon être plus précise que l’être en tant qu’être : la substance individuelle. Ma vie n’est que le développement dans le temps de mon identité substantielle préexistante, anticipée intégralement par Dieu. Je deviens l’homme que je suis par le développement de mon essence singulière, selon le plan divin.",
          "refs": [
            {
              "auteur": "Leibniz",
              "oeuvre": "Discours de métaphysique",
              "these": "Dieu choisit parmi les possibles la meilleure série de compossibles. La notion individuelle (haeccéité) d’Alexandre contient a priori tous les prédicats qui se diront de lui : qu’il vaincra Darius et Porus, et même s’il mourra de mort naturelle ou par poison. Actiones sunt suppositorum : les actions appartiennent nécessairement à un sujet."
            }
          ],
          "exemple": "Alexandre le Grand découvre au cours du temps ce qui lui arrive et pressent la cohérence de sa vie, mais ne peut prendre un point de vue total sur l’enchaînement de ses déterminations.",
          "defs": [
            {
              "terme": "Substance individuelle",
              "def": "Notion complète d’un individu, qui enferme tout ce qui lui arrivera."
            },
            {
              "terme": "Compossibles",
              "def": "Possibles capables de coexister pour former la meilleure série (maximum d’effets, minimum de contraintes)."
            }
          ]
        },
        {
          "num": "§3",
          "titre": "Problème",
          "idee": "1° Si l’être précède le temps, ce ne peut être que l’être des êtres, Dieu (« Je suis qui je suis »), dont l’éternité est l’essence du temps ; toute créature finie est affectée par le temps. 2° La substance individuelle répond à la question « quoi ? » (la quiddité), non à la question « qui ? » : Leibniz a un point de vue substantiel sur l’individu et le dépossède de toute initiative. Alexandre vit sans être l’auteur de ce qu’il fait : la dualité de l’essence et de l’existence devient celle de la personne et des événements qu’elle subit.",
          "refs": [
            {
              "auteur": "Ancien Testament",
              "oeuvre": "Exode",
              "these": "Dieu se nomme « Je suis qui je suis » : seul l’être éternel précède le temps."
            }
          ],
          "exemple": "La liberté d’Alexandre : ce qu’il est découle d’une nécessité morale voulue par Dieu, il ne peut rien changer à son existence.",
          "defs": [
            {
              "terme": "Quiddité",
              "def": "Du latin quid, « qu’est-ce ? » : ce qui répond à la question de l’essence, et non à celle de l’individu (« qui ? »)."
            }
          ]
        }
      ]
    },
    {
      "num": "II",
      "titre": "Ce que je suis comme homme dépend du processus singulier par lequel je forme mon identité au cours du temps : la personne est l’unité d’une multiplicité",
      "sous": [
        {
          "num": "§1",
          "titre": "Identité et mémoire",
          "idee": "La substance ne permet pas de penser l’auto-identification de soi à travers le temps. L’identité de la personne n’est pas absolue mais relative à une pluralité d’états ou d’actions dont je suis conscient : devenir l’homme que je suis est une synthèse temporelle que je dois refaire à chaque fois. Locke pose ainsi les bases de l’ipséité, distincte de l’identité d’une chose.",
          "refs": [
            {
              "auteur": "Locke",
              "oeuvre": "Essai philosophique concernant l’entendement humain, II, 27",
              "these": "Trois identités : celle d’une chose (même commencement dans le temps et le lieu), celle du vivant (l’organisation qui restaure l’unité de l’organisme) et celle de la personne, « un être pensant et intelligent […] qui se peut consulter soi-même comme le même […] en différents temps et différents lieux », par la conscience et la mémoire. Approche juridique : je suis responsable des actions dont je peux répondre."
            }
          ],
          "exemple": "La responsabilité juridique suppose que je puisse répondre d’une affaire présente ou passée.",
          "defs": [
            {
              "terme": "Ipséité",
              "def": "Identité subjective, fondée sur l’auto-identification, par opposition à l’identité d’une chose."
            },
            {
              "terme": "Personne",
              "def": "Être conscient de soi à travers le temps, et donc responsable de ses actes."
            }
          ]
        },
        {
          "num": "§2",
          "titre": "La personnalité comme synthèse de la singularité et de l’humanité",
          "idee": "Pour savoir qui je suis, il faut des facteurs discriminants (« il n’y a de science que du général », Aristote). Chaque être passe par des étapes qui le différencient de plus en plus ; la personnalité est le moment où, dans le rapport de moi à moi, je m’élève à l’universel en jugeant moralement de ce qui doit être. L’être humain devient activement ce qu’il est, par l’affirmation de soi.",
          "refs": [
            {
              "auteur": "Alain",
              "oeuvre": "Éléments de philosophie",
              "these": "L’humeur (échange avec le milieu et échanges internes au corps), le caractère (l’humeur simplifiée en éthos), la fonction sociale ou le métier (routine, habitudes), enfin la personnalité, « ce qui surmonte et juge toutes ces choses » : conscience morale et volonté en rapport avec ces éléments."
            }
          ],
          "exemple": "La bonne et la mauvaise humeur, simplification d’un régime de variation tenant à l’échange avec le monde extérieur.",
          "defs": [
            {
              "terme": "Personnalité",
              "def": "Selon Alain, ce qui surmonte et juge l’humeur, le caractère et la fonction sociale : à la fois ma singularité et mon accès à l’universel moral."
            }
          ]
        },
        {
          "num": "§3",
          "titre": "Problème",
          "idee": "Le processus est immanent et économe en présupposés, mais 1° la vie mentale peut être à éclipses (sommeil, évanouissement, aliénation mentale) : qui témoigne de ce qui s’est passé, sinon autrui ? Comment concilier cette médiation et l’auto-identification ? 2° Chez Alain, la personnalité « surmonte » les étapes sans en être le produit : soit elle est déjà là, soit elle ne l’est pas. Il faut penser la personnalité à la fois comme produite par ce qu’elle n’est pas et comme se produisant elle-même par un effort.",
          "refs": [
            {
              "auteur": "Locke",
              "oeuvre": "Essai philosophique concernant l’entendement humain",
              "these": "Locke reconnaît lui-même des cas de discontinuité de la vie mentale."
            }
          ],
          "exemple": "L’évanouissement : seul le témoignage d’autrui peut rétablir le lien entre le moment d’avant et le réveil.",
          "defs": []
        }
      ]
    },
    {
      "num": "III",
      "titre": "L’impératif a du sens parce que la formation de ma personnalité peut aliéner l’individu : je ne reconquiers ma véritable humanité que contre ce qui s’oppose à elle",
      "sous": [
        {
          "num": "§1",
          "titre": "Le On et la quotidienneté",
          "idee": "Pour échapper à l’alternative du potentiel (la personne déjà là) et de l’actuel (la personne qui surgit comme un miracle), il faut partir de la quotidienneté. Je ne suis jamais d’abord moi-même : je suis On avant de le devenir, par un processus d’isolement qui s’oppose aux processus socialisants qui occultent la facticité de l’existence.",
          "refs": [
            {
              "auteur": "Heidegger",
              "oeuvre": "Être et temps",
              "these": "La quotidienneté est le règne du On : lire ce qu’on doit lire, faire comme on doit faire sont des protections illusoires qui cachent la contingence et la finitude de l’existence. Ce n’est pas une aliénation économique : même un système socialiste aurait son On. Le Dasein ne s’individue qu’en se projetant vers l’être-pour-la-mort, la possibilité de l’impossibilité."
            }
          ],
          "exemple": "Gide, Retour de l’U.R.S.S. (1937) : l’organisation collectiviste de la vie et des loisirs des citoyens soviétiques sous Staline.",
          "defs": [
            {
              "terme": "Dasein",
              "def": "L’être-le-là : l’homme comme étant qui se comprend à partir de son être-au-monde."
            },
            {
              "terme": "Être-pour-la-mort",
              "def": "Projection du Dasein vers la possibilité de l’impossibilité de tout possible."
            }
          ]
        },
        {
          "num": "§2",
          "titre": "Le moi profond et le moi social",
          "idee": "Il faut comprendre le mécanisme de l’aliénation pour lutter contre elle. Il n’y a pas deux moi, mais une déformation : la multiplicité qualitative et fluide du vécu devient, sous l’effet du langage et de la vie sociale, une multiplicité quantitative d’états distincts. Alain ne va pas assez loin : la fonction sociale finit par séparer le moi de lui-même. Devenir l’homme que je suis, c’est lutter contre la réduction au « quoi », contre le triomphe de l’espace sur la durée.",
          "refs": [
            {
              "auteur": "Bergson",
              "oeuvre": "Essai sur les données immédiates de la conscience",
              "these": "La vie du moi profond est une fusion d’états qualitatifs, séparables mais jamais séparés ; le langage dépersonnalisant et la vie sociale l’obligent à se simplifier en états aux contours définis. L’intelligence, qui a une affinité avec l’espace, commence ce processus d’extériorisation."
            }
          ],
          "exemple": "Celui qui perd sa vie à la gagner, spectateur de sa propre vie au service de tâches inutiles et répétitives.",
          "defs": [
            {
              "terme": "Multiplicité qualitative / quantitative",
              "def": "La première est la fusion des états vécus dans la durée ; la seconde, leur juxtaposition en éléments distincts dans l’espace."
            }
          ]
        },
        {
          "num": "§3",
          "titre": "L’ipséité narrative",
          "idee": "Depuis la fin des grands discours politiques, prospèrent les pratiques de bien-être et les psychothérapies. Que peut en dire la philosophie ? L’humanité n’est pas une essence immédiatement donnée : je deviens l’être humain que je suis quand je me détache en permanence de ce que je suis et de ce que j’ai été, par la liberté comme négation active de l’en-soi et des identités posées par les autres.",
          "refs": [
            {
              "auteur": "Simone de Beauvoir",
              "oeuvre": "Le Deuxième Sexe",
              "these": "« On ne naît pas femme : on le devient. » Ni homme, ni femme, ni doué de telle sexualité : on le devient, par la réalisation volontaire et lucide d’un projet existentialiste (inspiré de Sartre), une liberté en situation, incarnée dans une société et une histoire."
            }
          ],
          "exemple": "Les pratiques de bien-être (sophrologie, naturopathie, yoga) censées libérer l’individu du stress d’un mode de vie où il ne s’épanouirait pas.",
          "defs": [
            {
              "terme": "Liberté en situation",
              "def": "Liberté incarnée dans une société et une histoire particulières, qui se réalise par des possibles réalisables ou non."
            }
          ]
        }
      ]
    }
  ]
},
{
  "id": "progres-perfectionnement-indefini",
  "titre": "Est-il illusoire de se représenter le progrès de l’humanité comme un perfectionnement indéfini ?",
  "source": "Corrigé du professeur",
  "refsPossibles": [],
  "parties": [
    {
      "num": "I",
      "titre": "Si l’illusion est un décalage entre ce qui est et ce qu’on perçoit, le progrès de l’humanité n’est pas illusoire : c’est un fait, une tendance globale, qui s’explique par la nature de l’homme (la perfectibilité)",
      "sous": [
        {
          "num": "§1",
          "titre": "L’humanité faite pour l’infinité",
          "idee": "Le progrès est un fait mesurable (par exemple la baisse de la mortalité), non le produit du hasard : il résulte d’efforts plus ou moins coordonnés pour rendre la condition humaine meilleure, non parfaite. L’évolution de l’humanité se pense comme un progrès cumulatif, sans limites assignables a priori, où le passé est dépassé dans un présent plus riche.",
          "refs": [
            {
              "auteur": "Pascal",
              "oeuvre": "Préface au Traité du vide",
              "these": "Dans la querelle des Anciens et des Modernes, Pascal prend le parti du progrès cumulatif : contrairement à l’animal limité par l’instinct, l’homme « est fait pour l’infinité ». « Toute la suite des hommes, pendant le cours de tous les siècles, doit être considérée comme un même homme qui subsiste toujours et qui apprend continuellement. »"
            }
          ],
          "exemple": "Pascal laïcise une image chrétienne : pour Paul (Première Lettre aux Corinthiens, 12), tous les chrétiens sont les membres d’un même corps, celui du Christ.",
          "defs": [
            {
              "terme": "Progrès cumulatif",
              "def": "Progrès où chaque acquis s’ajoute aux précédents sans les perdre."
            }
          ]
        },
        {
          "num": "§2",
          "titre": "La perfectibilité",
          "idee": "Le propre de l’homme n’est pas de chercher l’équilibre avec la nature, mais d’y introduire des déséquilibres par son action. La perfectibilité n’est pas un produit de la société (ce serait un cercle vicieux) : elle caractérise l’homme à l’état de nature et le distingue de l’animal. Ni instinct, ni raison, ni liberté, elle est une qualité quasi biologique qui rend possibles l’invention, la réflexion et la liberté ; elle s’actualise au contact de circonstances qui jouent comme causes occasionnelles.",
          "refs": [
            {
              "auteur": "Rousseau",
              "oeuvre": "Discours sur l’origine et les fondements de l’inégalité",
              "these": "Avec la pitié, la « faculté de se perfectionner » définit la nature humaine ; elle réside dans l’espèce comme dans l’individu, alors qu’« un animal est, au bout de quelques mois, ce qu’il sera toute sa vie ». L’homme seul peut devenir imbécile : en perdant ce que sa perfectibilité lui avait fait acquérir, il « retombe ainsi plus bas que la bête même »."
            }
          ],
          "exemple": "Le vieillard qui perd ses facultés retombe plus bas que la bête, qui n’ayant rien acquis n’a rien à perdre.",
          "defs": [
            {
              "terme": "Perfectibilité",
              "def": "Selon Rousseau, faculté de se perfectionner qui, à l’aide des circonstances, développe toutes les autres ; qualité neutre, capable du pire comme du meilleur."
            }
          ]
        },
        {
          "num": "§3",
          "titre": "Problème",
          "idee": "La perfectibilité semble justifier la représentation linéaire du progrès des Lumières. Mais c’est une qualité neutre, qui peut produire le pire comme le meilleur : a) la direction du progrès n’est pas prévisible, car on ne maîtrise jamais tous les paramètres ; b) penser le progrès comme perfectionnement indéfini, c’est ignorer ses externalités négatives.",
          "refs": [
            {
              "auteur": "Condorcet",
              "oeuvre": "Esquisse d’un tableau historique des progrès de l’esprit humain",
              "these": "Dix époques, de la réunion des hommes en peuplades aux progrès futurs (agriculture, sciences grecques, imprimerie…). « Nos espérances sur l’état à venir de l’espèce humaine peuvent se réduire à ces trois points importants : la destruction de l’inégalité entre les nations, les progrès de l’égalité dans un même peuple, enfin le perfectionnement réel de l’homme. »"
            }
          ],
          "exemple": "Les savants qui étudiaient la structure de l’atome ne pensaient pas contribuer à la bombe nucléaire. La voiture individuelle des Trente Glorieuses, moyen d’émancipation, a eu des externalités environnementales (pollution) et sanitaires (particules fines).",
          "defs": [
            {
              "terme": "Externalité",
              "def": "Effet indirect, positif ou négatif, d’une activité sur des tiers ou sur l’environnement."
            }
          ]
        }
      ]
    },
    {
      "num": "II",
      "titre": "Ce qui est illusoire, c’est le caractère linéaire et apparemment sans limites de cette représentation : le progrès est un fait, mais pas un parcours cumulatif ignorant les échecs",
      "sous": [
        {
          "num": "§1",
          "titre": "Critique de la conception abstraite de la perfectibilité",
          "idee": "Croire au perfectionnement indéfini, c’est ranger les civilisations sur une ligne du pire au meilleur et croire naïvement que le présent est un optimum. Nos rythmes de vie et les progrès technologiques nous font privilégier la rupture sur la continuité. On passe abusivement du symbole (la flèche du temps comme évolution) à la réalité.",
          "refs": [
            {
              "auteur": "Hegel",
              "oeuvre": "La Raison dans l’histoire",
              "these": "Le « progrès à l’infini » n’est qu’une croissance quantitative qui élimine le qualitatif ; un développement indéfini est une contradiction, car un être organique conserve ses proportions en se développant. Le progrès de l’esprit est un travail sur soi et contre soi : la négation crée du nouveau dans l’histoire, alors que dans la nature elle reproduit l’identique."
            }
          ],
          "exemple": "La graine se nie dans la plante qui produit une graine : le cycle se répète. Un peuple qui change de régime ne peut plus revenir en arrière comme si rien ne s’était passé.",
          "defs": [
            {
              "terme": "Négation concrète / abstraite",
              "def": "La négation concrète crée du nouveau (progrès qualitatif) ; la négation abstraite n’est qu’une transformation quantitative de l’existant."
            }
          ]
        },
        {
          "num": "§2",
          "titre": "Critique de la conception linéaire et cumulative du progrès",
          "idee": "Les comparaisons à court terme montrent des améliorations, mais cela ne suffit pas à en faire un perfectionnement, et rien n’indique que ce progrès sera sans limites. Il ne s’agit pas de dire que tout gain est compensé par une perte (ce serait une somme nulle), mais de tenir compte de la multiplicité des cas particuliers, qui rend suspecte toute affirmation d’un progrès universel et permet d’éviter l’ethnocentrisme.",
          "refs": [
            {
              "auteur": "Lévi-Strauss",
              "oeuvre": "Race et histoire",
              "these": "« Le progrès […] n’est ni nécessaire, ni continu ; il procède par sauts, par bonds, ou, comme diraient les biologistes, par mutations », avec des changements d’orientation, comme le cavalier aux échecs. L’humanité ne monte pas un escalier : elle ressemble au joueur qui lance les dés, et l’histoire n’est cumulative que lorsque les coups forment une combinaison favorable."
            }
          ],
          "exemple": "Les plus grands savants ont servi l’art de la guerre, d’Archimède et ses catapultes aux physiciens de la bombe atomique.",
          "defs": []
        },
        {
          "num": "§3",
          "titre": "Problème",
          "idee": "Hegel rejette le progrès abstrait parce qu’il prête à l’histoire un but caché : l’objectivation de la liberté dans l’État (la monarchie constitutionnelle de son époque), la « fin de l’histoire » comme telos. Mais l’histoire a-t-elle un but unique, ou le philosophe le fixe-t-il arbitrairement ? Et si le progrès n’est plus indéfini, il ne peut plus être un perfectionnement, qui implique durée et continuité : on se réduit au scepticisme, au jugement au cas par cas, voire au silence.",
          "refs": [
            {
              "auteur": "Hegel",
              "oeuvre": "La Raison dans l’histoire",
              "these": "Le but de l’histoire est la réalisation de la liberté dans des institutions rationnelles ; la fin de l’histoire n’est pas un arrêt temporel mais un telos."
            }
          ],
          "exemple": "L’évolution biologique ne vaut pas pour l’espèce humaine : le progrès de la civilisation ne s’identifie pas à la survie des plus aptes.",
          "defs": [
            {
              "terme": "Telos",
              "def": "Fin, au sens de but vers lequel tend un processus."
            }
          ]
        }
      ]
    },
    {
      "num": "III",
      "titre": "L’idée de perfectionnement indéfini est naïve si elle signifie que l’humanité deviendra une surhumanité, mais c’est cette absence de fin qui donne un sens à l’histoire humaine",
      "sous": [
        {
          "num": "§1",
          "titre": "L’idole du progrès et l’idole de la malédiction du progrès",
          "idee": "Nos contemporains ont remplacé un lieu commun par un autre : la croyance en la malédiction du progrès. Le progrès fait éclater l’histoire humaine (les hommes passés deviennent des étrangers) et intensifie les puissances de l’intellect, ce qui pose problème : il entre en conflit avec les mœurs, plus conservatrices, et dévalorise les productions présentes au nom de celles du futur proche, en empêchant de penser la continuité des efforts humains.",
          "refs": [
            {
              "auteur": "Valéry",
              "oeuvre": "Propos sur le progrès",
              "these": "Valéry dénonce à la fois « l’idole du Progrès » et « l’idole de la malédiction du Progrès ». Le progrès opère une rupture dans l’ordre de la représentation : les hommes actuels se rapportent aux hommes passés comme à des inconnus."
            }
          ],
          "exemple": "La procréatique (fécondation in vitro) heurte la conception traditionnelle de la reproduction « naturelle ». L’IA résout en quelques secondes un problème mathématique, ce qui dévalorise l’intelligence humaine.",
          "defs": []
        },
        {
          "num": "§2",
          "titre": "Le perfectionnement comme horizon de l’humanité",
          "idee": "On ne peut se passer de la représentation du perfectionnement indéfini : c’est la meilleure manière de donner un sens au développement de l’humanité. Il ne s’agit pas d’atteindre un état de perfection ultime, mais d’une actualisation indéfinie des capacités cognitives, pratiques et techniques de l’espèce, due à l’effort collectif. Sinon, l’aventure humaine serait soit un concours épicurien de causes (hasard), soit un ordre caché, soit un statu quo où tout s’annule.",
          "refs": [
            {
              "auteur": "Kant",
              "oeuvre": "Idée d’une histoire universelle d’un point de vue cosmopolitique ; Le Conflit des facultés",
              "these": "Les dispositions naturelles de l’homme ne se développent pleinement que dans l’espèce, non dans l’individu. La nature a voulu que l’homme ne doive qu’à lui-même son estime raisonnable : il doit lutter contre la nature extérieure et contre ses penchants. Le Conflit des facultés distingue trois hypothèses : régression perpétuelle (terrorisme moral), progression constante (eudémonisme), piétinement (abdéritisme)."
            }
          ],
          "exemple": "L’homme, être « contre-naturel », doit s’aménager un séjour sur terre contre les éléments hostiles et contre sa propre apathie.",
          "defs": [
            {
              "terme": "Point de vue cosmopolitique",
              "def": "Considérer l’ensemble des actions humaines du point de vue de l’espèce et non de l’individu."
            }
          ]
        },
        {
          "num": "§3",
          "titre": "Le perfectionnement du tout et des parties ?",
          "idee": "On distinguait le progrès de l’espèce et le caractère stationnaire des individus. Mais aujourd’hui le progrès du tout peut se répéter dans chacun de ses exemplaires : les individus deviennent moins vulnérables aux maladies, le vieillissement recule, le corps échappe à la fatalité biologique. Cela pose des problèmes de bioéthique et d’inégalité d’accès, et le transhumanisme rêve d’un dépassement de l’humanité. Un corps détaché de la terre est-il encore humain ?",
          "refs": [
            {
              "auteur": "Comte",
              "oeuvre": "Cours de philosophie positive",
              "these": "La loi des trois états (théologique, métaphysique, positif) vaut aussi bien pour une civilisation que pour un individu : le perfectionnement vaut du tout comme des parties."
            },
            {
              "auteur": "Pierre Lévy",
              "oeuvre": "Qu’est-ce que le virtuel ? (1995)",
              "these": "Éloge de la dissolution du corps : « Mon corps personnel est l’actualisation d’un énorme hypercorps hybride, social et technobiologique. Le corps contemporain ressemble à une flamme. »"
            }
          ],
          "exemple": "Le téléchargement de l’esprit dans des matériaux inaltérables, rêvé par les prophètes du transhumanisme ; l’ubiquité des réseaux sociaux, qui ne remplace pas une communauté fondée sur des échanges concrets.",
          "defs": [
            {
              "terme": "Transhumanisme",
              "def": "Projet de dépassement radical de la condition humaine par la technique (fin du vieillissement, voire de la mort)."
            }
          ]
        }
      ]
    }
  ]
},
{
  "id": "organiser-scientifiquement",
  "titre": "Est-il souhaitable d’organiser scientifiquement l’humanité ?",
  "source": "Corrigé du professeur",
  "refsPossibles": [
    "Campanella, La Cité du Soleil",
    "Bacon, La Nouvelle Atlantide"
  ],
  "parties": [
    {
      "num": "I",
      "titre": "Il est souhaitable d’organiser scientifiquement l’humanité : gouverner par la science, c’est diminuer la part de hasard dans la vie humaine par des méthodes efficaces",
      "sous": [
        {
          "num": "§1",
          "titre": "La science comme pouvoir donné à l’humanité sur la nature",
          "idee": "La connaissance scientifique est vraie et donne une prise sur le monde : la découverte des lois de la nature est destinée à l’action, au bénéfice du genre humain. La science donne un double pouvoir, sur la nature et, par là, sur l’organisation des sociétés, que le hasard de l’histoire avait façonnées.",
          "refs": [
            {
              "auteur": "Descartes",
              "oeuvre": "Discours de la méthode, VI",
              "these": "La science doit rendre l’homme « comme maître et possesseur de la nature » ; elle agira notamment sur « la conservation de la santé, laquelle est sans doute le premier bien et le fondement de tous les autres biens de cette vie »."
            }
          ],
          "exemple": "La médecine modifie la nature des sociétés : elle ralentit le renouvellement des générations et permet un vieillissement de la population en relative bonne santé ; le hasard de la génétique est remis en cause.",
          "defs": []
        },
        {
          "num": "§2",
          "titre": "La politique réformée au nom de la science",
          "idee": "La science disqualifie les représentations qui structuraient les sociétés traditionnelles. Ce que seules les utopies imaginaient devient un programme : une politique positive, fondée sur la science, qui remplace les politiques théologique et métaphysique. C’est la nature des choses qui doit donner la loi, non la volonté arbitraire d’un seul.",
          "refs": [
            {
              "auteur": "Comte",
              "oeuvre": "Plan des travaux scientifiques nécessaires pour réorganiser la société",
              "these": "L’état théologique (tout arrive par la volonté de Dieu : la peste comme punition) et l’état militaire (la guerre comme moyen de suprématie) doivent céder la place à une politique positive, qui découvre au lieu d’inventer, s’en tient au relatif et évite l’arbitraire : « l’absolu dans la théorie conduit à l’arbitraire dans la pratique »."
            },
            {
              "auteur": "Saint-Simon",
              "oeuvre": "",
              "these": "Ce qui importe, c’est « l’administration des choses, non le gouvernement des hommes »."
            }
          ],
          "exemple": "Les utopies de Campanella (La Cité du Soleil) et de Bacon (La Nouvelle Atlantide), où une organisation purement rationnelle remodèle la société.",
          "defs": [
            {
              "terme": "Politique positive",
              "def": "Chez Comte, politique fondée sur la science et destinée à remplacer toute politique antérieure : la sociologie appliquée."
            }
          ]
        },
        {
          "num": "§3",
          "titre": "Problème",
          "idee": "Face à la croissance démographique, aux défis alimentaires, à la rareté des ressources et au réchauffement climatique, s’en remettre à la science paraît rationnel. Mais 1) quelle légitimité face au consensus démocratique (les savants conseillent-ils ou dirigent-ils ?) ; 2) les critères de la rationalité scientifique s’appliquent-ils à l’humanité, existe-t-il des lois de la nature humaine ? 3) Qu’est-ce qui autorise le passage du pouvoir sur la nature au pouvoir sur les hommes ? La nature ne résiste pas ; le pouvoir sur les hommes suppose le consentement, sinon on les traite comme des choses, ce que la dignité interdit.",
          "refs": [
            {
              "auteur": "Max Weber",
              "oeuvre": "Économie et société",
              "these": "Trois formes de domination : traditionnelle (fondée sur les coutumes), charismatique (fondée sur des dons), légale-rationnelle ou impersonnelle (fondée sur des lois)."
            }
          ],
          "exemple": "L’allocation et la répartition des ressources entre pays confiées à un gouvernement inspiré par la science.",
          "defs": [
            {
              "terme": "Domination",
              "def": "Relation de pouvoir qui suppose chez les hommes une forme de consentement, contrairement à la maîtrise de la nature."
            },
            {
              "terme": "Dignité",
              "def": "Droit absolu de ne pas être traité comme une chose."
            }
          ]
        }
      ]
    },
    {
      "num": "II",
      "titre": "Ce qui est techniquement possible n’est pas pour autant moralement souhaitable : organiser scientifiquement l’humanité n’est pas souhaitable",
      "sous": [
        {
          "num": "§1",
          "titre": "Le cauchemar scientifique",
          "idee": "Aucune société n’a jamais été entièrement dominée par la science : on est dans le domaine du possible, et le souhaitable dépend ici de ce qu’il produirait. Une société entièrement scientifique serait oligarchique : la classe gouvernante interviendrait dans la vie privée. Le prix d’une gestion rationnelle des ressources serait la négation des libertés individuelles, même si celles-ci entraînent gaspillage et conduites erratiques.",
          "refs": [
            {
              "auteur": "Bertrand Russell",
              "oeuvre": "L’Esprit scientifique et la science dans le monde moderne",
              "these": "Dans une société gouvernée par la science, on n’investirait pas dans des affaires rentables mais socialement utiles, on vivrait dans des bâtiments communs, on ne choisirait pas sa profession mais la plus efficace, on ne se reproduirait pas librement mais selon des quotas."
            }
          ],
          "exemple": "Les quotas de reproduction et le logement imposé dans l’intérêt des enfants.",
          "defs": [
            {
              "terme": "Souhaitable",
              "def": "Possible qui devrait être désiré pour lui-même ou pour ce qu’il produit."
            }
          ]
        },
        {
          "num": "§2",
          "titre": "Science et idéologie scientifique",
          "idee": "Encore faudrait-il être sûr d’avoir affaire à de vrais savants et non à des charlatans ou des idéologues. Les idéologies scientifiques miment le discours de la science, en méconnaissent les exigences méthodologiques et abritent des idées pernicieuses : elles sont d’autant plus dangereuses que ceux qui les professent influencent ou exercent le pouvoir.",
          "refs": [
            {
              "auteur": "Canguilhem",
              "oeuvre": "Idéologie et rationalité dans l’histoire des sciences de la vie",
              "these": "Il distingue l’idéologie de scientifique (discours de la science sur sa place dans la culture) et l’idéologie scientifique : « des idéologies de philosophes, des discours à prétention scientifique tenus par des hommes qui ne sont, en la matière, que des scientifiques présomptifs et présomptueux »."
            }
          ],
          "exemple": "Lyssenko prétendit remplacer la génétique « bourgeoise » par une génétique soviétique : le milieu modifierait le patrimoine génétique et les caractères acquis seraient transmis. Staline s’en servit pour liquider les opposants à sa politique agricole ; l’enseignement de la génétique fut bloqué.",
          "defs": [
            {
              "terme": "Idéologie scientifique",
              "def": "Discours qui mime la science en méconnaissant ses exigences méthodologiques (Canguilhem)."
            }
          ]
        },
        {
          "num": "§3",
          "titre": "Problème",
          "idee": "Donner les pleins pouvoirs aux savants aurait des conséquences inhumaines : liquider l’héritage de l’humanisme juridique et politique (gouvernement démocratique, droits et libertés), et accepter des violations morales au nom de la rareté. L’être humain deviendrait une donnée parmi d’autres dans un calcul. Mais par peur de ces conséquences, faut-il renoncer à toute action ? On ne peut s’en tenir au statu quo.",
          "refs": [
            {
              "auteur": "Harry Harrison",
              "oeuvre": "Soleil vert (roman adapté au cinéma)",
              "these": "Dystopie où l’épuisement des ressources pousse les dirigeants de New York à recycler les cadavres en protéines pour nourrir la population, à son insu."
            }
          ],
          "exemple": "Exiger des centenaires qu’ils se sacrifient pour laisser la place aux générations suivantes ; calculer pour chacun une ration de bonheur et de nourriture selon son intérêt pour l’humanité.",
          "defs": []
        }
      ]
    },
    {
      "num": "III",
      "titre": "Pour éviter les abus de pouvoir au nom de la science, il faut un dialogue critique entre les savants et ceux qui bénéficient de ses progrès, avec le pouvoir politique comme médiation",
      "sous": [
        {
          "num": "§1",
          "titre": "Le danger d’une instrumentalisation de la science",
          "idee": "Les savants dépendent, pour financer leurs recherches, de décideurs industriels et politiques qui ont presque droit de vie et de mort sur leur activité. L’idée de savants dominant les dominants ne résiste pas à l’examen : la science peut être instrumentalisée malgré eux, par un cercle fermé de décideurs dangereux pour les démocraties.",
          "refs": [
            {
              "auteur": "Jean-Jacques Salomon",
              "oeuvre": "Les Scientifiques entre savoir et pouvoir",
              "these": "« L’idéal du scientifique renvoie à la vérité, non à l’utilité ; et le pouvoir politique ne s’intéresse à la vérité qu’en fonction de l’utilité. » C’est surtout pour la guerre que les savants ont été promus par les politiques."
            }
          ],
          "exemple": "Lavoisier nommé par Turgot à la Régie des poudres et salpêtres ; le nucléaire civil issu de la bombe atomique ; les technologies nées de la Guerre froide et de la course à la Lune.",
          "defs": []
        },
        {
          "num": "§2",
          "titre": "Le sens du principe de précaution",
          "idee": "Un encadrement normatif empêche de faire n’importe quoi. Au principe curatif (pollueur-payeur) et au principe de prévention (risques quantifiables) s’ajoute le principe de précaution, pour les risques imprévisibles, incertains et non quantifiables. Il oblige la science à tenir compte de l’incertitude, à « penser l’impensable », et à intégrer les connaissances non spécialisées et le point de vue des intéressés. Plus la science se développe, plus elle suppose la délibération entre experts et usagers.",
          "refs": [
            {
              "auteur": "Rapport mondial d’éthique des connaissances scientifiques et des technologies",
              "oeuvre": "UNESCO (COMEST), mars 2005",
              "these": "L’alliance de la science et de la technologie risque de créer « de nouvelles menaces pour l’existence humaine ou pour la qualité de la vie » : il faut imaginer des événements futurs peu probables et indésirables et élaborer des scénarios plausibles de leur réalisation."
            }
          ],
          "exemple": "Les substances chimiques qui interagissent avec les organismes sur la longue durée.",
          "defs": [
            {
              "terme": "Principe de précaution",
              "def": "Principe d’action face à des risques imprévisibles, incertains et non quantifiables, distinct de la prévention (risques connus) et du principe pollueur-payeur (réparation)."
            }
          ]
        },
        {
          "num": "§3",
          "titre": "« Démoraliser le pouvoir »",
          "idee": "Toute norme dépend de la bonne volonté de qui l’applique, sauf si l’humanité devient un interlocuteur actif. Il faut éviter à la fois le paternalisme politico-scientifique vertical et le mirage de l’autogestion populaire. La reconnaissance de certains risques vient de la résistance des populations, non de l’anticipation des savants. Démoraliser le pouvoir, c’est refuser la réduction précoce au simple et demander : « en quoi ce que vous proposez est-il pertinent pour nous ? ».",
          "refs": [
            {
              "auteur": "Isabelle Stengers",
              "oeuvre": "Sciences et pouvoirs. La démocratie face à la technoscience",
              "these": "Chaque fois qu’on fait taire, au nom de la science, des questions qui pourraient contester une proposition, on court-circuite à la fois la démocratie et la mise en risque qui fait la fiabilité du savoir. « Ce que nous appelons rationalité aussi bien que ce que nous appelons démocratie progressent chaque fois que se constitue un collectif rassemblant des citoyens jugés jusque-là incapables de faire valoir leurs intérêts. »"
            }
          ],
          "exemple": "Les voitures sont plus sûres aux États-Unis grâce aux combats de Ralph Nader, les centrales nucléaires plus sûres à l’Ouest grâce aux mouvements antinucléaires. Ne pas dire que les dinosaures ont disparu parce qu’ils étaient plus lents, comme si les meilleurs devaient l’emporter.",
          "defs": []
        }
      ]
    }
  ]
},
{
  "id": "nier-sa-nature",
  "titre": "Faut-il nier sa nature pour devenir humain ?",
  "source": "Corrigé du professeur",
  "refsPossibles": [],
  "parties": [
    {
      "num": "I",
      "titre": "Pour devenir humain, il faut laisser se développer sa nature humaine, ce qui est commun à tous les hommes : nier ma nature serait me nier moi-même, ce qui est absurde",
      "sous": [
        {
          "num": "§1",
          "titre": "Négation et privation",
          "idee": "Appartenir à l’humanité suppose de présenter les caractères essentiels de la nature humaine : il suffit de posséder ses dispositions, sans rien nier. On ne définit pas un être par ce qu’il n’est pas (dire que A n’est pas B n’apprend rien de A). Le seul concept opératoire est celui de privation, absolue (un manque) ou relative (ce qui n’est pas encore là). Il faut affirmer sa nature pour être pleinement soi-même et pleinement humain.",
          "refs": [
            {
              "auteur": "Aristote",
              "oeuvre": "Politiques, I, 2",
              "these": "« L’homme est un animal politique plus que n’importe quelle abeille » : seul il a le langage, qui manifeste « l’avantageux et le nuisible, et par suite le juste et l’injuste », alors que la voix n’est que le signe du douloureux et de l’agréable. Définir l’homme par la raison, c’est le déterminer, non nier quelque chose en lui."
            }
          ],
          "exemple": "Privation absolue : Victor, l’enfant sauvage de l’Aveyron, découvert trop tard pour accéder pleinement à l’humanité (Itard, Mémoire et rapport sur Victor de l’Aveyron). Privation relative : l’enfant, qui finira par atteindre l’âge de raison.",
          "defs": [
            {
              "terme": "Privation",
              "def": "Absence d’une qualité qu’un être devrait avoir : absolue (manque définitif) ou relative (pas encore actualisée)."
            }
          ]
        },
        {
          "num": "§2",
          "titre": "L’interdit de l’inceste comme articulation de la nature et de la culture",
          "idee": "L’homme est aussi humain par la culture, qui renvoie à sa nature d’être obéissant à des règles. Relève de la nature ce qui est universel, de la culture ce qui relève de la règle ; l’interdit de l’inceste est à la fois universel et particulier. La négation (ne pas épouser telle personne) ne vaut que par l’affirmation (épouser telle autre catégorie). Nier ma nature d’être soumis à l’exogamie, ce serait nier la condition de ma pleine humanité.",
          "refs": [
            {
              "auteur": "Lévi-Strauss",
              "oeuvre": "Les Structures élémentaires de la parenté",
              "these": "L’homme est la seule espèce qui s’impose des règles, d’où la diversité des cultures. L’interdit de l’inceste, règle fondamentale, n’exprime pas une répugnance naturelle (les primitifs ignoraient les risques génétiques) : universel comme la nature, il est défini différemment par chaque société."
            }
          ],
          "exemple": "Dans certaines sociétés, on peut épouser la cousine croisée (fille du frère de la mère ou de la sœur du père), mais pas la cousine parallèle (fille du frère du père ou de la sœur de la mère). Les interdits alimentaires.",
          "defs": [
            {
              "terme": "Nature / culture",
              "def": "Chez Lévi-Strauss, est naturel ce qui est universel, culturel ce qui relève de la règle."
            },
            {
              "terme": "Exogamie",
              "def": "Règle qui oblige à s’unir hors d’un groupe défini."
            }
          ]
        },
        {
          "num": "§3",
          "titre": "Problème",
          "idee": "L’individu ne s’explique jamais entièrement par l’essence : il s’en écarte par des déterminations accidentelles. Ce n’est pas l’addition de traits particuliers qui fait l’humanité de chacun. Faut-il affirmer sa nature propre ou la rendre conforme à la nature humaine ? S’affirmer dans sa personnalité éloigne-t-il de ce qui est commun, ou faut-il effacer ses traits pour correspondre à une essence anonyme ?",
          "refs": [
            {
              "auteur": "Rabelais",
              "oeuvre": "Gargantua, Prologue",
              "these": "Reprenant l’éloge d’Alcibiade dans Le Banquet, Rabelais compare Socrate aux Silènes, boîtes peintes de figures risibles qui renferment de fines drogues : laid de corps et ridicule en son maintien, il cache « une intelligence plus qu’humaine, une force d’âme prodigieuse »."
            }
          ],
          "exemple": "Socrate et Platon sont tous deux raisonnables, mais la laideur de Socrate ne peut être contenue dans la définition de la nature humaine.",
          "defs": [
            {
              "terme": "Accident",
              "def": "Détermination qui n’appartient pas à l’essence d’un être (la laideur de Socrate)."
            }
          ]
        }
      ]
    },
    {
      "num": "II",
      "titre": "Devenir humain prend du temps et suppose un effort : on parvient à l’humanité par une éducation qui est une négation de sa nature, une transformation qui ne laisse pas notre nature à l’état immédiat",
      "sous": [
        {
          "num": "§1",
          "titre": "Le rôle de l’éducation",
          "idee": "Être homme, c’est actualiser ses dispositions par l’éducation et la discipline, limites posées de l’extérieur aux tendances spontanées de l’enfant. Nier sa nature ne veut pas dire la détruire ou rechercher la souffrance, mais orienter ce que nous sommes par un savoir-être et des savoir-faire. Le particulier s’élève ainsi à l’universel : nier sa nature, c’est dépasser l’immédiateté de ses pulsions pour intérioriser l’universel.",
          "refs": [
            {
              "auteur": "Érasme",
              "oeuvre": "De pueris instituendis",
              "these": "« On ne naît pas homme, on le devient » : même doué et sans mauvaises tendances, l’enfant laissé à sa nature immédiate ne s’élèvera jamais seul à l’humanité."
            },
            {
              "auteur": "Hegel",
              "oeuvre": "Textes pédagogiques",
              "these": "« L’école est la sphère médiane qui fait passer l’homme du cercle de la famille dans le monde. » L’enfant y apprend à agir d’après un but et des règles, « cesse de valoir à cause de sa personne immédiate, et commence de valoir suivant ce qu’il fait » ; il apprend à tenir compte d’autrui et pratique les vertus sociales."
            }
          ],
          "exemple": "L’apprentissage de la politesse et celui des humanités.",
          "defs": [
            {
              "terme": "Médiation",
              "def": "Ce qui fait passer d’un terme à un autre : l’école entre la famille (sentiment, amour) et le monde (règle, universel)."
            }
          ]
        },
        {
          "num": "§2",
          "titre": "L’éducation du genre humain",
          "idee": "L’éducation vaut aussi pour le genre humain : l’histoire n’a de sens que si l’homme sort de sa condition fruste pour organiser le monde rationnellement. Nier sa nature, c’est remplacer l’existence immédiate par une existence autonome, mais aussi quitter l’inertie grâce au conflit. Le bien ne se réalise pas parce que les hommes le veulent : la nature égoïste de l’homme se nie dans un processus historique qui produit la concorde à partir des passions.",
          "refs": [
            {
              "auteur": "Kant",
              "oeuvre": "Idée d’une histoire universelle au point de vue cosmopolitique",
              "these": "« L’homme veut la concorde, mais la nature sait mieux que lui ce qui est bon pour son espèce : elle veut la discorde. » L’insociable sociabilité applique à l’homme le modèle newtonien de l’attraction et de la répulsion : elle explique la rivalité des ego comme la dynamique des États poussés par la guerre à dépasser leurs antagonismes."
            }
          ],
          "exemple": "Le modèle newtonien : l’attraction sans répulsion concentrerait toute la matière, la répulsion sans attraction la disperserait à l’infini.",
          "defs": [
            {
              "terme": "Insociable sociabilité",
              "def": "Tendance des hommes à entrer en société, liée à une résistance qui menace sans cesse de la rompre ; moteur du développement des dispositions de l’espèce."
            }
          ]
        },
        {
          "num": "§3",
          "titre": "Problème",
          "idee": "L’éducation ne suffit pas. « Sa nature » est ambivalente. Si c’est la nature commune, la nier ferait violence aux individus : on l’évite en affirmant des droits naturels communs, mais « nature » prend alors un sens normatif, ce qui ne peut être nié par un usage arbitraire du pouvoir. Si c’est une nature singulière, la nier serait enfermer l’individu dans un carcan : l’éducation corrige ce qui est spontané, mais rien ne garantit qu’elle révèle notre nature authentique. Nier notre personnalité libre, ce serait nier notre singularité et donc notre humanité.",
          "refs": [
            {
              "auteur": "Déclarations des droits de l’homme",
              "oeuvre": "1789 et 1948",
              "these": "Elles affirment des droits individuels naturels communs à tous les hommes : la nature y a le sens normatif d’un droit fondamental, non d’un donné."
            }
          ],
          "exemple": "La discipline scolaire, qui soumet à des règles ce qu’il y a d’immédiat en nous sans dire s’il faut aller jusqu’à nier la personnalité.",
          "defs": []
        }
      ]
    },
    {
      "num": "III",
      "titre": "Pour réaliser son humanité, il faut partir de sa nature immédiate en se faisant reconnaître par autrui, tout en se faisant ce qu’on est par la série de ses actions",
      "sous": [
        {
          "num": "§1",
          "titre": "Devenir ce que l’on est",
          "idee": "Nier ce qu’il y a d’original en nous au profit du On serait dangereux. Mais on identifie souvent un être à ce que les hasards de la génétique ont fait de lui. Être humain suppose de prendre de la distance avec ce qui nous définit extérieurement sans être le produit d’un choix : l’humanité ne coïncide pas avec une pseudo-nature réifiée, même si Beauvoir ne nie pas la dimension naturelle de la subjectivité.",
          "refs": [
            {
              "auteur": "Simone de Beauvoir",
              "oeuvre": "Le Deuxième Sexe",
              "these": "« On ne naît pas femme, on le devient. » Selon la morale existentialiste, « tout sujet se pose concrètement à travers des projets comme une transcendance » ; quand la transcendance retombe en immanence, l’existence se dégrade en « en soi ». La femme se découvre dans un monde où les hommes prétendent la figer en objet et la vouer à l’immanence."
            }
          ],
          "exemple": "Beauvoir étudie en détail la condition biologique de la femme, à partir de la puberté, pour montrer ce qui la distingue de l’homme.",
          "defs": [
            {
              "terme": "Transcendance / immanence",
              "def": "Chez Beauvoir, le dépassement de soi par des projets libres, opposé à la retombée dans l’en-soi, la facticité."
            }
          ]
        },
        {
          "num": "§2",
          "titre": "La lutte pour la reconnaissance",
          "idee": "On ne devient humain qu’en se faisant reconnaître comme tel, en montrant qu’on ne se définit pas par un être naturel, qu’on est libre et indifférent à sa condition naturelle. L’homme ne se définit pas par l’être, mais par l’action, par ce qu’il fait de son être : il faut nier sa nature pour s’affirmer comme sujet libre.",
          "refs": [
            {
              "auteur": "Hegel",
              "oeuvre": "Phénoménologie de l’esprit",
              "these": "Deux consciences « enfoncées dans l’être de la vie » se rencontrent ; chacune traite l’autre en objet, d’où la lutte à mort. Il faut une relation asymétrique : le maître a affirmé sa liberté en risquant la mort, le serviteur a reculé ; mais c’est par le travail que le serviteur conquiert son humanité et se fait reconnaître, en niant progressivement sa nature."
            }
          ],
          "exemple": "La lutte à mort : aucune humanité n’est possible si l’une des deux consciences meurt.",
          "defs": [
            {
              "terme": "Reconnaissance",
              "def": "Fait d’être reconnu par une autre conscience comme sujet libre et non comme chose."
            }
          ]
        },
        {
          "num": "§3",
          "titre": "Le dépassement de l’humanité ?",
          "idee": "Cette négation doit avoir des limites, sinon l’homme se dépasserait dans une surhumanité. Nier la nature ne veut pas dire la détruire, ce que l’auto-anéantissement est devenu techniquement possible depuis la Seconde Guerre mondiale. Les biotechnologies et le transhumanisme promettent la fin de la naissance (clonage, ectogenèse), de la maladie (nanomédecine) et de la mort (téléchargement de l’esprit) : jusqu’où la négation de sa nature peut-elle émanciper l’homme des normes de l’humain ?",
          "refs": [
            {
              "auteur": "Günther Anders",
              "oeuvre": "L’Obsolescence de l’homme (1956)",
              "these": "La « honte prométhéenne » est « la honte qui s’empare de l’homme devant l’humiliante qualité des choses qu’il a lui-même fabriquées » : l’homme a honte d’être né et de ne pas avoir été fabriqué. Rester humain, ce serait peut-être avoir honte de cette honte."
            }
          ],
          "exemple": "Pascal : l’homme est « fait pour l’infinité » ; mais faut-il remplacer sans cesse ce qu’on trouve par ce qu’on fait, jusqu’à prolonger la vie au-delà de son terme normal ?",
          "defs": [
            {
              "terme": "Ectogenèse",
              "def": "Développement d’un embryon hors du corps maternel, dans un utérus artificiel."
            }
          ]
        }
      ]
    }
  ]
},
{
  "id": "guerre-maladie",
  "titre": "L’état de guerre est-il la maladie de l’humanité ?",
  "source": "Corrigé du professeur",
  "refsPossibles": [],
  "parties": [
    {
      "num": "I",
      "titre": "L’état de guerre est la maladie de l’humanité : comme la maladie, la guerre épuise les sociétés rivales, et comme elle peut mener à la mort, elle risque de détruire l’humanité",
      "sous": [
        {
          "num": "§1",
          "titre": "La guerre épuise l’humanité comme la maladie épuise le corps",
          "idee": "Comme l’organisme produit des anticorps, le corps politique recourt à des forces spécialisées (mercenaires, condottieri, armées régulières) contre l’ennemi intérieur ou extérieur. Dans les deux cas, il y a un coût : aucun organisme n’est tout-puissant contre une maladie grave, aucune guerre ne se finance sans emprunt, sans ressources détournées ou sans pillage. Se soucier de la paix et du bonheur des peuples vaut mieux pour l’humanité que de rechercher la gloire.",
          "refs": [
            {
              "auteur": "Fénelon",
              "oeuvre": "Lettre à Louis XIV",
              "these": "Les guerres menées pour la gloire contredisent l’Évangile, les devoirs des peuples chrétiens entre eux et la bonne politique ; elles ruinent le peuple par l’impôt. « La France entière n’est plus qu’un grand hôpital désolé et sans provision. » Fénelon en appelle à l’humanité du roi envers ses sujets, qu’il devrait « aimer comme [ses] enfants »."
            }
          ],
          "exemple": "Les guerres de Louis XIV : les terres abandonnées, les villes et les campagnes dépeuplées, le commerce anéanti, « pour faire et pour défendre de vaines conquêtes au dehors ».",
          "defs": [
            {
              "terme": "Maladie",
              "def": "Affection d’un ou de plusieurs organes ou fonctions de l’organisme."
            }
          ]
        },
        {
          "num": "§2",
          "titre": "La guerre civile ou la guerre intestine",
          "idee": "L’état de guerre existe aussi quand les facteurs de division l’emportent dans un corps politique et que les factions ne s’accordent que par l’élimination physique de l’adversaire : le frère devient l’ennemi du frère. Si la maladie est une division où chaque organe croit pouvoir vivre isolé, la guerre civile est la dissolution de la vie commune d’hommes qui croient n’avoir plus rien en commun : la négation de la santé qu’est la paix.",
          "refs": [
            {
              "auteur": "Tite-Live",
              "oeuvre": "Histoire romaine, II (apologue de Menenius Agrippa)",
              "these": "Lors de la sécession de la plèbe sur le Mont Sacré, Menenius Agrippa raconte la révolte des membres contre l’estomac qu’ils croient oisif : en refusant de le nourrir, ils tombent eux-mêmes en langueur, car l’estomac redistribue le sang à tout le corps. L’apologue apaise la colère du peuple contre le sénat."
            }
          ],
          "exemple": "Le conflit des patriciens et de la plèbe, qui aboutit à la création du tribunat de la plèbe.",
          "defs": [
            {
              "terme": "Guerre civile",
              "def": "Guerre intestine où les factions d’un même corps politique ne s’accordent que par l’élimination de l’adversaire."
            }
          ]
        },
        {
          "num": "§3",
          "titre": "Problème",
          "idee": "De là est née l’idée que la guerre est moralement condamnable et doit être limitée par le droit, faute de pouvoir l’interdire (pacifisme intégral). Mais la condamnation est-elle morale ou économique ? Si la guerre n’est condamnée que parce qu’elle est ruineuse, elle cesserait de l’être si elle était rentable. Et la distinction entre santé et maladie n’est pas évidente : une société peut être malade sans que cela l’empêche de vivre.",
          "refs": [
            {
              "auteur": "Kant",
              "oeuvre": "Vers la paix perpétuelle",
              "these": "Articles préliminaires : pas de paix avec réserve secrète ; aucun État acquis par échange, achat ou don ; disparition à terme des armées permanentes ; pas de dettes pour des querelles extérieures ; pas d’ingérence violente dans la constitution d’un autre État ; pas d’hostilités qui rendraient impossible la confiance dans la paix future (assassins, empoisonneurs, trahison). Une structure fédérale doit rendre le recours à la force progressivement inutile."
            }
          ],
          "exemple": "Le diabète, indétectable au début, se révèle progressivement ; la démocratie athénienne guerroya sans cesse contre les autres cités grecques sans cesser de vivre.",
          "defs": [
            {
              "terme": "Pacifisme intégral",
              "def": "Renonciation unilatérale d’un État à tout recours à la force."
            }
          ]
        }
      ]
    },
    {
      "num": "II",
      "titre": "L’état de guerre est une manifestation essentielle de l’humanité organisée en sociétés différentes : sans autodéfense, le corps politique risque d’être vassalisé ou détruit",
      "sous": [
        {
          "num": "§1",
          "titre": "La guerre juste n’est pas condamnable en principe",
          "idee": "Dire que la guerre est une maladie, c’est un jugement moral déguisé en description médicale. La guerre est un mal, mais souvent un mal nécessaire pour éviter des maux plus grands. Une guerre juste n’est pas une guerre bonne : c’est le devoir d’user de la force pour repousser une menace. Il est meilleur de la faire lorsqu’on doit éviter une injustice.",
          "refs": [
            {
              "auteur": "Thomas d’Aquin",
              "oeuvre": "Somme théologique",
              "these": "Trois conditions de la guerre juste : l’autorité du prince, gouvernant légitime agissant pour le bien public ; une cause juste (selon Augustin, « châtier un peuple ou une cité qui a négligé de punir un tort commis par les siens, ou de restituer ce qui a été enlevé par violence ») ; une intention droite, viser le bien et diminuer le mal."
            }
          ],
          "exemple": "On cautérise au fer brûlant pour éviter l’infection : la douleur actuelle évite une douleur plus grande.",
          "defs": [
            {
              "terme": "Guerre juste",
              "def": "Guerre décidée par une autorité légitime, pour une cause juste et avec une intention droite."
            }
          ]
        },
        {
          "num": "§2",
          "titre": "L’état de guerre est la manifestation extérieure de la souveraineté",
          "idee": "Le vivant meurt parce qu’il se reproduit (seule la lignée germinale est immortelle) ; le corps politique, lui, ne se reproduit pas : il persévère indéfiniment dans l’être et doit résister à ce qui s’oppose à sa perpétuation. Souverain, il ne dépend d’aucun autre, et la guerre est le moyen par lequel il assure sa permanence. Les États peuvent rendre la guerre moins inhumaine par des conventions, mais il est illusoire de croire que l’humanité y renoncera.",
          "refs": [
            {
              "auteur": "Hegel",
              "oeuvre": "Principes de la philosophie du droit, § 333-334",
              "these": "Contre la fédération kantienne : les États souverains restent dans un état de nature les uns envers les autres. Le conflit entre États, faute d’accord des volontés particulières, « ne peut […] être tranché que par la guerre » ; un État peut placer son infinité et son honneur en chacune de ses singularités, et un long repos intérieur le pousse à chercher une matière à son activité au-dehors."
            }
          ],
          "exemple": "« Les peuples heureux n’ont pas d’histoire » : si les États étaient toujours en paix, l’histoire serait un livre de pages blanches.",
          "defs": [
            {
              "terme": "Souveraineté",
              "def": "Indépendance d’un corps politique qui ne dépend d’aucun autre, sauf alliances respectant cette indépendance."
            }
          ]
        },
        {
          "num": "§3",
          "titre": "Problème",
          "idee": "« Si vis pacem, para bellum » demeure, car on ne peut supposer en l’homme une bienveillance généralisée. La guerre n’est pas une fin mais un moyen subordonné au politique : une guerre gagnée sans les moyens de réaliser la paix est une catastrophe. Mais cette subordination devient problématique quand les moyens de destruction deviennent trop puissants : la disproportion rend la guerre de moins en moins possible.",
          "refs": [
            {
              "auteur": "Clausewitz",
              "oeuvre": "De la guerre",
              "these": "« La guerre est la continuation de la politique par d’autres moyens » : stratégie et tactique réalisent une finalité politique supérieure. La formule de Cicéron, cedant arma togae (« que les armes cèdent à la toge »), est donc en partie fausse."
            }
          ],
          "exemple": "La seconde guerre du Golfe : guerre gagnée contre Saddam Hussein, paix perdue faute d’objectifs politiques réalisables. Un siège affame une ville sans détruire sa structure ; un bombardement peut aujourd’hui la rayer de la carte.",
          "defs": []
        }
      ]
    },
    {
      "num": "III",
      "titre": "L’humanité est devenue vulnérable à de nouvelles menaces (terrorisme, cybercriminalité), ce qui réactualise l’analogie entre corps biologique et corps politique dans un contexte totalement différent",
      "sous": [
        {
          "num": "§1",
          "titre": "La guerre improbable ?",
          "idee": "Pendant cinquante ans, les catégories de la guerre froide ont dominé : une troisième guerre mondiale était improbable (non impossible), en raison du faible gain marginal d’une guerre nucléaire, synonyme d’autodestruction. Ce n’est plus celui qui a le plus de troupes ou le meilleur stratège qui l’emporte, mais celui qui a le plus de mégatonnes. Ces catégories permettent-elles de penser le présent ?",
          "refs": [
            {
              "auteur": "Raymond Aron",
              "oeuvre": "Le Grand Schisme",
              "these": "« Paix impossible, guerre improbable » : les différences idéologiques rendent la paix impossible, l’arme nucléaire rend la guerre improbable entre les deux blocs."
            }
          ],
          "exemple": "La dissuasion nucléaire française, réponse « du faible au fort » ; l’épisode de la baie des Cochons ; les micro-conflits à l’ombre des deux blocs.",
          "defs": [
            {
              "terme": "Dissuasion",
              "def": "Menace de représailles assez terribles pour ôter à l’adversaire l’intérêt d’attaquer."
            }
          ]
        },
        {
          "num": "§2",
          "titre": "Le cadre actuel",
          "idee": "Après la Seconde Guerre mondiale (40 à 55 millions de morts civils, 20 à 25 millions de militaires), l’ONU puis l’Europe réalisent l’idéalisme juridique kantien : encadrer la violence par le droit. La guerre n’est plus un moyen normal de régler un différend ; l’ONU privilégie médiation, diplomatie et sanctions. Mais l’idéalisme juridique qui ignore le réalisme politique risque de produire de l’injustice au nom de la justice. L’humanité n’est ni en bonne santé, ni complètement malade.",
          "refs": [
            {
              "auteur": "Robert Kagan",
              "oeuvre": "La Puissance et la Faiblesse",
              "these": "Nous vivons dans un monde où « le fort impose aux autres sa vision de la justice ». Mais le libéral moderne ne peut croire que toutes les prétentions morales se valent : « une application trop rigide des principes du droit international peut être une entrave à la poursuite de la morale et de la justice »."
            }
          ],
          "exemple": "L’affaire du Kosovo, où les Européens ont reconnu les limites d’une application rigide du droit international.",
          "defs": [
            {
              "terme": "Idéalisme juridique / réalisme politique",
              "def": "Le premier veut encadrer la violence par le droit ; le second part des rapports de force et des cas concrets."
            }
          ]
        },
        {
          "num": "§3",
          "titre": "Les nouvelles menaces",
          "idee": "Une guerre est limitée dans le temps et l’espace, menée par des troupes régulières, entre une déclaration et un armistice. Les nouvelles menaces rendent l’ennemi invisible : de la maladie déclarée, on passe au virus mutant. Terrorisme, piratage, espionnage industriel, « guerre économique » brouillent la distinction de l’ennemi intérieur et extérieur ; les digues de l’État-nation sont devenues poreuses. Le conflit entre sécurité et liberté se réactualise, et une logique néo-impériale de zones d’influence menace l’ordre juridique de 1945.",
          "refs": [
            {
              "auteur": "Habermas",
              "oeuvre": "Entretien au Grand Continent",
              "these": "Contre le pessimisme de Weber (l’histoire comme champ de bataille de systèmes de croyances rivaux), les normes peuvent prétendre à la primauté sur les valeurs particulières si leur validité repose sur une reconnaissance générale, fondée sur de bonnes raisons convaincantes pour tous. « L’idée que l’histoire du monde serait un abattoir n’est pas un fait fondé dans la nature humaine. »"
            },
            {
              "auteur": "Hegel",
              "oeuvre": "La Raison dans l’histoire",
              "these": "« L’Histoire n’est rien d’autre que l’autel [ou l’abattoir] où ont été sacrifiés le bonheur des peuples, la sagesse des États et la vertu des individus. »"
            }
          ],
          "exemple": "Le terroriste fanatique peut être n’importe qui ; le pirate informatique vide un compte à distance ; la Chine, la Russie et l’Amérique délimitent des zones d’influence. Pour qu’un malade se soigne, encore faut-il qu’il reconnaisse qu’il est malade.",
          "defs": []
        }
      ]
    }
  ]
},
{
  "id": "homme-objet-etude",
  "titre": "L’homme est-il un objet d’étude comme les autres ?",
  "source": "Corrigé du professeur",
  "refsPossibles": [],
  "parties": [
    {
      "num": "I",
      "titre": "L’homme est un être à part : tout ce qu’il sait se rattache à son humanité comme à sa fin dernière, même quand ce savoir porte sur son humanité",
      "sous": [
        {
          "num": "§1",
          "titre": "L’humanitas de l’homme",
          "idee": "La supériorité de l’homme ne serait rien si elle n’était analysée dans des discours qui objectivent l’humanitas : c’est par l’étude des bonae litterae que l’humanisme de la Renaissance a redécouvert la figure de l’homme. L’étude révèle que l’humanité est d’abord source et objet de savoir : tout le savoir encyclopédique est au service de l’étude de l’homme, et tout ce que l’homme sait de la nature agit à terme sur lui.",
          "refs": [
            {
              "auteur": "Rabelais",
              "oeuvre": "Pantagruel, chap. 8 (lettre de Gargantua à Pantagruel)",
              "these": "Gargantua veut que son fils apprenne parfaitement le grec, le latin, l’hébreu, le chaldéen et l’arabe, les arts libéraux, l’astronomie (mais non l’astrologie), le droit, la médecine, et que par de fréquentes dissections il acquière « une connaissance parfaite de l’autre monde qu’est l’homme » : « que je voie en toi un abîme de science »."
            }
          ],
          "exemple": "La médecine, fondée sur la connaissance des herbes et des ingrédients naturels, permet d’agir sur l’homme.",
          "defs": [
            {
              "terme": "Humanitas / humanités",
              "def": "La culture des belles-lettres antiques, censée développer les qualités intellectuelles et morales de l’homme."
            }
          ]
        },
        {
          "num": "§2",
          "titre": "L’impossibilité de réduire l’humanité de l’homme au cerveau",
          "idee": "Par son corps, l’homme appartient à la nature ; comme être libre, il échappe à toute tentative de naturaliser entièrement sa subjectivité, qui le réifierait. Localiser l’activité cérébrale ne permet pas d’en comprendre le contenu, et l’étude d’un cerveau identique chez tous ne rend pas compte de la pluralité des idéologies et des religions. L’homme est à la fois sujet et objet.",
          "refs": [
            {
              "auteur": "Jean-Pierre Changeux",
              "oeuvre": "L’Homme neuronal ; L’Homme de vérité",
              "these": "La pensée se réduit aux neurones ; une meilleure connaissance du cerveau « favorisera la tolérance et le respect mutuel » et permettra à l’humanité « d’inventer un futur où l’on pourra atteindre la vie bonne, avec et pour les autres, au sein d’institutions justes ». Matérialisme cognitif potentiellement réducteur."
            }
          ],
          "exemple": "La localisation de la zone cérébrale active lors d’une activité psychique ne dit rien de son contenu.",
          "defs": [
            {
              "terme": "Réification",
              "def": "Fait de réduire l’homme à une chose."
            }
          ]
        },
        {
          "num": "§3",
          "titre": "Problème",
          "idee": "On ne peut pourtant pas isoler l’homme : vivant, il relève des lois de la nature vivante ; pensant, d’un ensemble plus vaste comme le langage. Si l’on veut étudier l’humanité, il faut suivre la méthode de la connaissance objective sans faire d’exception pour aucun être.",
          "refs": [
            {
              "auteur": "Spinoza",
              "oeuvre": "Éthique, III, Préface",
              "these": "La plupart conçoivent l’homme dans la nature « comme un empire dans un empire » : ils croient qu’il perturbe l’ordre de la nature et a sur ses actions une puissance absolue. Spinoza veut expliquer « les actions et appétits humains comme s’il était question de lignes, de plans ou de corps » : la liberté comme pouvoir absolu est une fiction, rien n’échappe à la nécessité."
            }
          ],
          "exemple": "Ceux qui pleurent, rient ou maudissent l’impuissance de l’esprit humain, comme s’il s’agissait d’un vice de la nature humaine.",
          "defs": [
            {
              "terme": "Déterminisme",
              "def": "Thèse selon laquelle tout ce qui arrive, actions humaines comprises, suit des lois nécessaires."
            }
          ]
        }
      ]
    },
    {
      "num": "II",
      "titre": "L’homme étant sujet et objet, l’étudier, c’est objectiver le sujet humain en évitant l’introspection et en forgeant des méthodes propres : c’est l’ambition des sciences humaines et sociales",
      "sous": [
        {
          "num": "§1",
          "titre": "L’homme ne peut s’objectiver lui-même",
          "idee": "Le sujet ne peut être objet pour lui-même : il faut passer par un tiers extérieur, par l’observation. Même si l’on dépassait cet obstacle, l’auto-analyse ne permettrait pas de passer du singulier à l’universel. C’est du dehors, par des phénomènes constatables dans l’espace public, qu’on se forge un savoir sur l’humanité.",
          "refs": [
            {
              "auteur": "Comte",
              "oeuvre": "Cours de philosophie positive",
              "these": "« L’esprit humain peut observer directement tous les phénomènes, excepté les siens propres. » La passion prononcée est incompatible avec l’état d’observation ; quant à la pensée, « l’individu pensant ne saurait se partager en deux, dont l’un raisonnerait, tandis que l’autre regarderait raisonner ». Comte s’appuie sur Gall (facultés affectives à l’arrière du cerveau, intellectuelles à l’avant)."
            }
          ],
          "exemple": "Pour connaître la passion, on observe ses manifestations : modification du rythme cardiaque, sujet absorbé par une idée fixe.",
          "defs": [
            {
              "terme": "Introspection",
              "def": "Observation de soi par soi, de ses propres états mentaux."
            }
          ]
        },
        {
          "num": "§2",
          "titre": "L’humanité et l’échange",
          "idee": "Tous les phénomènes humains ne se réduisent pas à la psychologie. Faire une science de l’homme suppose de faire abstraction de la conscience pour s’occuper de ce qui peut être formalisé. Les faits significatifs sont inconscients (au sens non freudien) : ce sont les structures sociales accessibles au seul savant. Étudier l’homme, c’est créer des modèles de la structure profonde des sociétés.",
          "refs": [
            {
              "auteur": "Lévi-Strauss",
              "oeuvre": "Critères scientifiques dans les disciplines sociales et humaines (conférence à l’Unesco)",
              "these": "Toute société repose sur trois échanges : de biens, de femmes, de messages de parole. Ces systèmes (parenté, langues, mythologies) ne se réduisent ni à la psychologie ni aux représentations collectives."
            }
          ],
          "exemple": "Les enfants du frère du père ou de la sœur de la mère sont appelés « frère » ou « sœur » et interdits ; ceux du frère de la mère ou de la sœur du père sont des conjoints préférentiels, et les oncles maternels et tantes paternelles sont appelés « beau-père » et « belle-mère ». L’apparente exception s’explique entièrement par les règles de l’échange.",
          "defs": [
            {
              "terme": "Inconscient (structural)",
              "def": "Ce qui structure la vie sociale hors de la conscience des acteurs, sans référence à l’inconscient freudien."
            }
          ]
        },
        {
          "num": "§3",
          "titre": "Problème",
          "idee": "Les sciences humaines étudient l’homme sans doctrine philosophique ou religieuse. Mais leur image de l’homme est-elle irréductible aux sciences de la nature, ou seulement provisoirement ? Lévi-Strauss oscille : l’anthropologie est l’extension de l’humanisme par la reconnaissance des autres modes de vie, mais elle doit aussi fonder les sciences humaines dans le connaissable en général, jusqu’à dissoudre l’homme dans la neurobiologie. N’est-ce pas réducteur ?",
          "refs": [
            {
              "auteur": "Lévi-Strauss",
              "oeuvre": "La Pensée sauvage",
              "these": "Les sciences humaines doivent « dissoudre l’homme » : l’homme ne se caractérise pas par sa conscience mais par les systèmes symboliques dont il dépend ; il n’est pas une cause directe, mais le support de déterminations qui le dépassent, un effet de structures."
            }
          ],
          "exemple": "L’historien n’applique pas une thèse philosophique sur l’histoire, mais les méthodes de l’histoire scientifique (l’étude des documents).",
          "defs": []
        }
      ]
    },
    {
      "num": "III",
      "titre": "Pour ne pas tomber dans le dogmatisme, il ne faut pas demander aux sciences humaines plus qu’elles ne peuvent donner : elles constituent un savoir original sur une humanité remise en question",
      "sous": [
        {
          "num": "§1",
          "titre": "L’humanité et la moyenne",
          "idee": "Les sciences humaines ne sont pas un savoir ultime sur l’homme : il ne faut pas confondre l’être et ses modélisations. On crée des fictions pour comprendre selon les probabilités le comportement humain ; on n’a pas besoin de l’hypothèse d’une nature humaine. Mais pas plus que l’individu n’est l’humanité, une moyenne seule ne dit rien si on ne la croise pas avec d’autres données.",
          "refs": [
            {
              "auteur": "Adolphe Quetelet",
              "oeuvre": "Physique sociale (1835)",
              "these": "On ne comprend l’humanité qu’en partant de la masse, de la population : le calcul des probabilités produit un « homme moyen », fiction épistémologique nécessaire, qui n’est pas la somme des individus. Il distingue la moyenne objective (mesurer une maison) et la moyenne arithmétique (moyenne des mesures des maisons d’une rue)."
            }
          ],
          "exemple": "La moyenne des mesures de toutes les maisons d’une rue, qui ne correspond à aucune maison réelle.",
          "defs": [
            {
              "terme": "Homme moyen",
              "def": "Fiction statistique (Quetelet) qui permet de modéliser et de prévoir le comportement humain."
            }
          ]
        },
        {
          "num": "§2",
          "titre": "Du bon usage de ces moyennes",
          "idee": "Il est tentant d’utiliser les moyennes pour diriger le comportement humain, mais le déterminisme statistique constate ce qui vaut dans la plupart des cas sans l’expliquer absolument : il ne supprime pas l’initiative humaine. On ne peut expérimenter sur l’homme comme sur la nature. Les données quantitatives sont indispensables, mais ne remplacent pas une compréhension philosophique de l’humanité.",
          "refs": [
            {
              "auteur": "Kant",
              "oeuvre": "Idée d’une histoire universelle au point de vue cosmopolitique, introduction",
              "these": "Les actions humaines sont déterminées par les lois de la nature comme tout événement : mariages, naissances et décès, qui semblent sans règle, suivent dans les tables annuelles des lois constantes, comme la météorologie. Mais le philosophe cherche un « dessein de la nature » dans le cours insensé des choses humaines, comme Kepler et Newton ont trouvé les lois des planètes : un fil directeur qui n’est pas une réduction naturaliste."
            }
          ],
          "exemple": "Les tables de natalité et de mortalité ; l’expérimentation de nouveaux médicaments, soumise à conditions.",
          "defs": [
            {
              "terme": "Déterminisme statistique",
              "def": "Régularité constatée à l’échelle d’une population, qui n’est pas un déterminisme absolu de chaque individu."
            }
          ]
        },
        {
          "num": "§3",
          "titre": "La mort de l’homme ?",
          "idee": "Les sciences de l’homme rappellent sa complexité : il ne se définit ni par sa seule intériorité ni par un déterminisme des structures, mais par son rapport aux autres à travers le monde des objets. Leur étude est encadrée juridiquement et moralement : on ne peut ôter à l’homme son statut de sujet de droit, sa dignité, l’indisponibilité de son corps (bioéthique). La voie est difficile entre les tenants de l’exception humaine et ceux qui veulent dissoudre l’homme dans le cosmos.",
          "refs": [
            {
              "auteur": "Foucault",
              "oeuvre": "Les Mots et les Choses",
              "these": "« L’homme est une invention dont l’archéologie de notre pensée montre aisément la date récente. Et peut-être la fin prochaine. » Si les dispositions qui l’ont fait naître disparaissaient, « l’homme s’effacerait, comme à la limite de la mer un visage de sable »."
            }
          ],
          "exemple": "La porosité biologique entre l’homme et l’animal, constitués des mêmes briques.",
          "defs": [
            {
              "terme": "Indisponibilité du corps",
              "def": "Principe juridique selon lequel le corps humain ne peut faire l’objet d’un contrat ou d’une appropriation."
            }
          ]
        }
      ]
    }
  ]
},
{
  "id": "humanite-faite-bonheur",
  "titre": "L’humanité est-elle faite pour le bonheur ?",
  "source": "Corrigé du professeur",
  "refsPossibles": [],
  "parties": [
    {
      "num": "I",
      "titre": "L’humanité est faite pour le bonheur, fin suprême de l’homme : être homme, c’est actualiser ses facultés en vue d’être heureux, d’achever son existence",
      "sous": [
        {
          "num": "§1",
          "titre": "L’humanité aspire naturellement au bonheur",
          "idee": "Il faut distinguer les fins relatives, qui servent de moyens à d’autres fins, et la fin absolue. La recherche du bonheur est une tendance naturelle à tous les hommes, le centre virtuel de toutes leurs actions. Même si les hommes s’opposent sur les genres de vie, personne ne conteste qu’il n’y a pas d’autre fin à l’activité humaine que le bonheur.",
          "refs": [
            {
              "auteur": "Aristote",
              "oeuvre": "Éthique à Nicomaque, I",
              "these": "Le bonheur n’appartient pas aux « choses que l’on préfère pour une autre fin » : il « se suffit à soi-même ». Il se définit objectivement, comme but recherché par tous, et subjectivement, comme vie active selon la vertu, selon ce qui définit proprement l’homme sur le plan moral et intellectuel."
            }
          ],
          "exemple": "L’argent n’est qu’un moyen pour se mettre à l’abri du besoin : l’avare se trompe en croyant que l’homme est fait pour l’argent.",
          "defs": [
            {
              "terme": "Fin relative / fin absolue",
              "def": "La fin relative sert de moyen à une autre fin ; la fin absolue est voulue pour elle-même."
            }
          ]
        },
        {
          "num": "§2",
          "titre": "Le bonheur de l’humanité, satisfaction intégrale et maximale des désirs",
          "idee": "Selon l’expérience, une vie heureuse abonde en plaisirs (affections agréables et modérées, renouvelables) et a le moins de souffrances. L’humanité serait faite pour le bonheur au sens où les hommes utilisent tous les moyens que leur offre la civilisation pour prendre plaisir à vivre, déchargés des travaux pénibles.",
          "refs": [
            {
              "auteur": "Voltaire",
              "oeuvre": "Le Mondain",
              "these": "Contre les prédicateurs de l’austérité et ceux qui regrettent l’âge d’or : « J’aime le luxe, et même la mollesse, / Tous les plaisirs, les arts de toute espèce » ; « Le superflu, chose très nécessaire » ; « Le paradis terrestre est où je suis. »"
            }
          ],
          "exemple": "Le plaisir devant un beau tableau, un mets exquis, une conversation entre amis.",
          "defs": [
            {
              "terme": "Plaisir",
              "def": "Affection agréable et modérée que l’on peut ressentir à de nombreuses reprises."
            }
          ]
        },
        {
          "num": "§3",
          "titre": "Problème",
          "idee": "Si l’essence du plaisir est la fugacité, le bonheur peut-il être une somme durable de ce qui ne dure pas ? Le désir est décevant : il naît d’un manque et renaît sans cesse, si bien que vouer l’homme à la satisfaction de ses désirs, c’est le vouer au malheur. Enfin, rien ne garantit l’harmonie entre la tendance au bonheur et le monde extérieur : Voltaire la présuppose.",
          "refs": [
            {
              "auteur": "Schopenhauer",
              "oeuvre": "Le Monde comme volonté et comme représentation",
              "these": "« Tout désir naît d’un manque, d’un état qui ne nous satisfait pas ; donc il est souffrance, tant qu’il n’est pas satisfait. Or, nulle satisfaction n’est de durée ; elle n’est que le point de départ d’un désir nouveau. » Satisfait, le désir laisse place à l’ennui ou à un nouveau désir."
            }
          ],
          "exemple": "Le désir répétitif cache sa vacuité par la nouveauté de ses objets.",
          "defs": [
            {
              "terme": "Désir",
              "def": "Tendance née d’un manque, qui vise un objet dont on attend la satisfaction."
            }
          ]
        }
      ]
    },
    {
      "num": "II",
      "titre": "Si l’humanité était faite pour le bonheur, la vie heureuse serait la règle : or l’aspiration au bonheur se heurte à des obstacles, et l’homme imagine par réaction un monde idéal où ils seraient levés",
      "sous": [
        {
          "num": "§1",
          "titre": "L’homme aspire au bonheur parce que le principe de réalité le rend malheureux",
          "idee": "Croire que l’humanité est faite pour le bonheur est un mécanisme de compensation : on réaffirme son droit au bonheur face à une situation pénible, comme si la nature et la société devaient garantir à chacun une quantité de bonheur, ce qui est absurde. Le dualisme du principe de plaisir et du principe de réalité structure notre psychisme : l’équilibre est impossible.",
          "refs": [
            {
              "auteur": "Freud",
              "oeuvre": "Malaise dans la civilisation",
              "these": "Le principe de plaisir détermine le but de la vie, mais « l’univers entier […] cherche querelle à son programme » : « on serait tenté de dire qu’il n’est point entré dans le plan de la “création” que l’homme soit “heureux” ». L’homme tente de limiter la souffrance venue du corps, d’autrui ou du monde."
            }
          ],
          "exemple": "L’usage des stupéfiants, et paradoxalement la maladie mentale, comme moyens d’échapper à la souffrance.",
          "defs": [
            {
              "terme": "Principe de plaisir / principe de réalité",
              "def": "Le premier pousse à réduire toute tension psychique ; le second oppose des obstacles à la satisfaction des tendances."
            }
          ]
        },
        {
          "num": "§2",
          "titre": "Bonheur et utopie",
          "idee": "Entre désespoir et résignation, l’humanité peut imaginer une société où les conditions d’existence empêcheraient la souffrance. Aucune société réelle n’a réalisé le bonheur collectif ; l’utopie projette dans un espace sans frictions et une temporalité statique une humanité qui a atteint un optimum de bonheur, par l’élimination systématique des causes de malheur.",
          "refs": [
            {
              "auteur": "Thomas More",
              "oeuvre": "L’Utopie",
              "these": "Pour que tous soient heureux, il faut supprimer l’argent, cause de querelles, organiser précisément la vie de chacun et planifier les activités pour développer au maximum les facultés intellectuelles et corporelles."
            }
          ],
          "exemple": "La suppression de la pauvreté et de la faim dans l’île d’Utopie.",
          "defs": [
            {
              "terme": "Utopie",
              "def": "Société imaginaire, hors de tout lieu réel, où les causes du malheur ont été éliminées."
            }
          ]
        },
        {
          "num": "§3",
          "titre": "Problème",
          "idee": "Qu’est-ce qu’un bonheur imposé par la contrainte, sans le consentement éclairé des individus ? Qui autorise à définir un but commun incontestable, comme si une vie rythmée par les mêmes occupations satisfaisait tout le monde ? Les utopies font du bonheur le produit d’une machine sociale et de l’homme un rouage : l’humanité aspire au bonheur et réalise l’enfer quand elle veut créer les conditions du bonheur de tous.",
          "refs": [
            {
              "auteur": "Thomas More",
              "oeuvre": "L’Utopie (catéchisme des Utopiens)",
              "these": "« Chercher le bonheur sans violer les lois, est sagesse ; travailler au bien général, est religion » : les Utopiens ramènent toutes les actions et les vertus au plaisir, comme à leur fin."
            },
            {
              "auteur": "Cioran",
              "oeuvre": "Histoire et utopie",
              "these": "« On y est astreint à un bonheur fait d’idylles géométriques, d’extases réglementées » ; « hostile à l’anomalie, au difforme, à l’irrégulier, [l’utopie] tend à l’affermissement de l’homogène, du type, de la répétition et de l’orthodoxie »."
            }
          ],
          "exemple": "Des hommes qui trouveraient le sens de leur vie dans un travail rationnellement organisé : la logique de productivité de notre monde poussée à l’extrême.",
          "defs": []
        }
      ]
    },
    {
      "num": "III",
      "titre": "L’humanité n’est pas faite pour un bonheur absolu, mais l’homme peut se prédisposer au bonheur par une attitude face au monde : il faut passer du tout (l’humanité) à l’individu qui la représente",
      "sous": [
        {
          "num": "§1",
          "titre": "Le choix entre la vacuité et le désespoir ?",
          "idee": "Dire que l’humanité est vouée au malheur serait excessif, mais cela ruine l’idée naïve d’un bonheur à portée de main : l’humanité est faite pour un bonheur qui se mérite. Dès que l’homme veut être immédiatement heureux, il s’investit dans une activité prenante pour ne pas faire retour sur soi. Même sans la réponse pascalienne (Dieu), la critique du divertissement montre la vacuité des occupations qui distraient l’homme.",
          "refs": [
            {
              "auteur": "Pascal",
              "oeuvre": "Pensées, le divertissement",
              "these": "Le divertissement révèle la formidable capacité d’auto-illusion de l’homme, qui prend l’objet de son agitation pour le bonheur afin de ne pas penser à sa « misère », à ses faiblesses ; l’homme est traversé par la dualité du repos et du mouvement."
            }
          ],
          "exemple": "L’agitation qui évite de penser à soi.",
          "defs": [
            {
              "terme": "Divertissement",
              "def": "Chez Pascal, tout ce qui détourne l’homme de penser à sa condition misérable."
            }
          ]
        },
        {
          "num": "§2",
          "titre": "Le bonheur n’est pas dans la réussite",
          "idee": "Le bonheur n’est ni dans un objet, ni dans la réussite matérielle ; l’humanité ne sera jamais heureuse si elle attend la satisfaction de ses désirs du cours des événements. À l’échelle de l’individu, il faut distinguer ce qui dépend de nous et ce qui n’en dépend pas, et ne pas confondre l’ordre des choses avec l’ordre de ses désirs.",
          "refs": [
            {
              "auteur": "Descartes",
              "oeuvre": "Lettre à Élisabeth du 4 août 1645",
              "these": "Le « contentement de l’esprit » ne dépend ni du rang ni de la richesse, mais de règles de morale : bien user de la raison, exécuter fermement ce qu’elle conseille, ne pas désirer les biens hors de notre pouvoir. « Les maladies et les infortunes ne sont pas moins naturelles à l’homme, que les prospérités et la santé. »"
            }
          ],
          "exemple": "Nous ne désirons pas avoir plus de bras ou plus de langues, mais plus de santé ou de richesses, parce que nous croyons à tort que ces dernières dépendent de notre conduite.",
          "defs": [
            {
              "terme": "Contentement",
              "def": "Satisfaction intérieure qui dépend du bon usage de la raison et non des biens extérieurs."
            }
          ]
        },
        {
          "num": "§3",
          "titre": "Le bonheur comme accueil et disponibilité",
          "idee": "Pour être heureux, l’homme doit changer d’attitude : accepter le cours des événements au lieu de vouloir le dominer, dépasser la douleur des désirs insatisfaits dans une ouverture à l’être. Le bonheur n’est ni en moi ni hors de moi : il est dans l’émerveillement devant la diversité de la vie, quand on regarde les choses sans vouloir les dominer.",
          "refs": [
            {
              "auteur": "Gide",
              "oeuvre": "Les Nourritures terrestres",
              "these": "La « ferveur » n’est pas l’attachement aux jouissances sensibles, mais la découverte de la volupté qu’offrent chaque chose et chaque instant : « Je pris ainsi l’habitude de séparer chaque instant de ma vie, pour une totalité de joie, isolée. » Les nourritures terrestres remplacent les nourritures célestes promises dans l’au-delà."
            }
          ],
          "exemple": "La « volubilité des phénomènes » : la présence envoûtante de chaque chose regardée sans intention de la dominer.",
          "defs": []
        }
      ]
    }
  ]
},
{
  "id": "dieu-a-son-image",
  "titre": "L’humanité a-t-elle créé Dieu à son image ?",
  "source": "Corrigé du professeur",
  "refsPossibles": [
    "Alfred Jarry, Le Surmâle (1902) : « l’homme a créé Dieu à son image et à sa ressemblance, agrandies jusqu’à ce que l’esprit humain ne pût concevoir de dimensions »"
  ],
  "parties": [
    {
      "num": "I",
      "titre": "En théorie, Dieu est la cause de l’existence de l’humanité : c’est lui qui a fait l’humanité à son image",
      "sous": [
        {
          "num": "§1",
          "titre": "La création est un concept inapplicable à l’humanité",
          "idee": "Au sens faible, créer signifie produire, fabriquer ; au sens fort, c’est la creatio ex nihilo, concept théologique qui marque l’éminence de Dieu. L’humanité ne crée rien : elle combine ce qui existe déjà. Elle ne peut donc créer le divin. Toute image est image de quelque chose : elle ne peut être le principe de ce dont elle est l’image, sauf à régresser à l’infini. L’image traduit une réalité préexistante et supérieure qu’elle ne produit pas.",
          "refs": [
            {
              "auteur": "Théologie chrétienne",
              "oeuvre": "Creatio ex nihilo",
              "these": "La création à partir de rien, passage d’une absence radicale à une présence totale, réservée à Dieu."
            }
          ],
          "exemple": "Les Égyptiens adorent des dieux à forme animale (un dieu de l’inondation du Nil sous forme de bélier) : le choix de l’animal signifie justement la distance entre l’homme et le divin.",
          "defs": [
            {
              "terme": "Création (sens faible / fort)",
              "def": "Sens faible : production, fabrication ; sens fort : création ex nihilo, à partir de rien."
            }
          ]
        },
        {
          "num": "§2",
          "titre": "L’humanité est une image qui renvoie à son créateur",
          "idee": "L’homme engendre l’homme, mais le premier homme pose la question de l’origine, comme l’image renvoie à un original : une cause métaphysique distincte des causes scientifiques. En Occident, la Genèse pense le rapport de l’homme à Dieu comme celui de la créature au créateur par la médiation de l’image. Place éminente (dominer la nature) et subordonnée (créée) à la fois.",
          "refs": [
            {
              "auteur": "Genèse",
              "oeuvre": "Bible, Genèse, 1",
              "these": "« Faisons l’homme à notre image, selon notre ressemblance. Qu’il soit le maître des poissons de la mer, des oiseaux du ciel […]. Dieu créa l’homme à son image […], il les créa homme et femme. »"
            },
            {
              "auteur": "Thomas d’Aquin",
              "oeuvre": "Somme théologique",
              "these": "Une image ne peut être égale à son modèle, sans quoi elle se confondrait avec lui : l’homme est « une image imparfaite » de Dieu, inférieur à Dieu et à l’ange."
            }
          ],
          "exemple": "La domestication des animaux, traduction de la vocation de l’homme à dominer la nature.",
          "defs": []
        },
        {
          "num": "§3",
          "titre": "Problème",
          "idee": "L’humanité ne crée rien, mais il n’en découle pas que l’image ne puisse être trompeuse. Le simulacre est une image qui se fait passer pour la réalité et supplante l’original. Les monothéismes ont inventé le péché d’idolâtrie contre les simulacres de la divinité, mais en laissant intacte l’idée d’une réalité distincte. Peut-on douter de l’image elle-même comme médiation vers le divin ? L’imagination ne serait-elle pas l’origine de l’image du divin ?",
          "refs": [
            {
              "auteur": "Platon",
              "oeuvre": "République, X",
              "these": "Trois niveaux de réalité : le lit en soi (l’Idée), le lit fabriqué par l’artisan, le lit peint par le peintre, simulacre ou image de l’image."
            }
          ],
          "exemple": "Le bâton brisé dans l’eau (illusion perceptive) ou les voix entendues par un psychotique (hallucination) ne sont pas des simulacres : le simulacre se fait passer pour l’original.",
          "defs": [
            {
              "terme": "Simulacre",
              "def": "Image d’une image, qui se fait passer pour la réalité."
            },
            {
              "terme": "Idolâtrie",
              "def": "Adoration d’une image ou d’une chose divinisée à la place du divin."
            }
          ]
        }
      ]
    },
    {
      "num": "II",
      "titre": "Si l’image de Dieu dépend de l’imagination humaine, l’humanité crée Dieu à son image : au sens faible, on distingue la forme humaine et le contenu divin ; au sens fort, Dieu n’est qu’une fiction",
      "sous": [
        {
          "num": "§1",
          "titre": "La distinction de la forme et du contenu",
          "idee": "La variété et la bizarrerie des représentations du divin font douter de leur fidélité : des copies fidèles seraient en nombre limité. Les images traduisent la participation active de celui qui les produit : anthropomorphisme au sens propre (un corps humain) ou dérivé (des passions humaines). Le mode de représentation détermine la façon de présenter la chose : l’artisan laisse sa marque sur ce qu’il produit.",
          "refs": [
            {
              "auteur": "Xénophane",
              "oeuvre": "Silles",
              "these": "« Homère et Hésiode ont attribué aux dieux tout ce qui chez les mortels provoque opprobre et honte : vols, adultères et tromperies réciproques » ; « les mortels s’imaginent que les dieux sont engendrés comme eux et qu’ils ont des vêtements, une voix et un corps semblables aux leurs ». Si les bœufs, les chevaux et les lions avaient des mains, ils feraient des dieux à leur ressemblance. Xénophane ne nie pas les dieux : il critique leur représentation."
            }
          ],
          "exemple": "Les dieux adorés sous forme animale, humaine ou mixte ; le temple, l’église, le lieu saint qui délimitent spatialement le divin.",
          "defs": [
            {
              "terme": "Anthropomorphisme",
              "def": "Représentation du divin sous une forme humaine (corps) ou avec des passions humaines."
            }
          ]
        },
        {
          "num": "§2",
          "titre": "Dieu comme fiction réalisée",
          "idee": "L’esprit tend à prendre les images pour des réalités ; le second mouvement est de douter. Personne ne croit plus aux dieux égyptiens ou gréco-romains : ce sont des divinités mortes. Comment l’humanité forge-t-elle une fiction et pourquoi la réalise-t-elle en un être séparé d’elle ? Dieu est une image illusoire, mais la divinisation de l’espèce est un processus nécessaire qui permet de transcender les limites de la vie.",
          "refs": [
            {
              "auteur": "Feuerbach",
              "oeuvre": "L’Essence du christianisme",
              "these": "Les athées des Lumières ont tort de dire que les croyants n’adorent rien : ils adorent autre chose que ce qu’ils croient. « L’objet de l’homme n’est rien d’autre que son essence objective elle-même. Telle est la pensée de l’homme, tels ses sentiments, tel son Dieu. » L’homme, fini et mortel, projette hors de lui l’humanité, l’espèce, sous la forme d’un être supérieur."
            }
          ],
          "exemple": "L’homme médiéval croyait à la licorne parce qu’on pouvait la décrire et la montrer ; nos contemporains croient parfois ce qu’ils voient sur les réseaux sociaux.",
          "defs": [
            {
              "terme": "Projection",
              "def": "Opération par laquelle l’homme place hors de lui, dans un être imaginaire, ses propres qualités."
            }
          ]
        },
        {
          "num": "§3",
          "titre": "Problème",
          "idee": "Si Dieu est une fiction et l’humanité l’être supérieur, faudrait-il diviniser réellement l’homme ? L’histoire montre surtout l’usage de la croyance pour justifier l’ordre social : en faisant de Dieu la cause de la condition humaine, on la rend invariable, et le pauvre n’a plus qu’à se résigner. Comment adorer l’humanité sans tomber dans l’apothéose politique, ou dans un nouveau culte qui reproduirait l’aliénation religieuse ?",
          "refs": [
            {
              "auteur": "Marx",
              "oeuvre": "Contribution à la critique de la philosophie du droit de Hegel",
              "these": "« C’est l’homme qui fait la religion, et non la religion qui fait l’homme. » La croyance en Dieu est une aliénation qui justifie les inégalités au service des classes dominantes ; les rois se sont définis comme images de Dieu sur terre."
            }
          ],
          "exemple": "L’apothéose romaine, déification de l’empereur figurée par un aigle (ou un paon pour les femmes) emportant le défunt au ciel : personne n’est dupe de son caractère politique. Marianne, individu censé incarner l’espèce.",
          "defs": [
            {
              "terme": "Apothéose",
              "def": "À Rome, déification d’un empereur ou d’un membre de sa famille, avant ou après sa mort."
            }
          ]
        }
      ]
    },
    {
      "num": "III",
      "titre": "Pendant que la religion affine sa représentation de Dieu, l’humanité produit des images qui la divinisent, sans que la personne singulière fasse l’objet d’un culte : elle forge des images de Dieu pour mieux les détruire",
      "sous": [
        {
          "num": "§1",
          "titre": "Paganisme et monothéisme",
          "idee": "Deux tendances s’affrontent : localiser et figurer le divin dans le sensible (tendance païenne, présente aussi dans le christianisme et l’orthodoxie par le rôle des images dans le culte), ou rejeter le culte des images, car de l’image à l’idole il n’y a qu’un pas (judaïsme, islam, protestantisme). Même dans la religion, les hommes ont conscience que toute image du divin risque de les enfermer dans l’adoration et l’aliénation.",
          "refs": [
            {
              "auteur": "Platon et Aristote",
              "oeuvre": "",
              "these": "Ils distinguent le divin et les cultes de la religion populaire : personne ne peut penser que Zeus se manifeste sous la forme d’un cygne pour enlever Léda."
            }
          ],
          "exemple": "Le pharaon Akhenaton (vers 1343 av. J.-C.) aurait inventé le premier culte monothéiste, celui de la lumière solaire personnifiée par le disque solaire.",
          "defs": [
            {
              "terme": "Paganisme",
              "def": "Tendance à localiser et figurer le divin, à chercher sa manifestation sensible dans le monde."
            }
          ]
        },
        {
          "num": "§2",
          "titre": "La divinisation de l’humanité",
          "idee": "Paradoxe : la religion affine sa représentation de Dieu pendant que l’humanité produit des images d’elle-même à statut divin, détruisant les anciens dieux pour en créer de nouveaux. L’imagination ne suffit pas à l’expliquer : il faut remonter à la socialisation de l’homme. Les hommes doivent tout à la société et projettent dans un dieu leur appartenance à un tout : les croyants ont raison, Dieu existe, mais c’est la société.",
          "refs": [
            {
              "auteur": "Durkheim",
              "oeuvre": "Les Formes élémentaires de la vie religieuse",
              "these": "« Une société a tout ce qu’il faut pour éveiller dans les esprits, par la seule action qu’elle exerce sur eux, la sensation du divin ; car elle est à ses membres ce qu’un dieu est à ses fidèles. » Un dieu est un être supérieur dont l’homme croit dépendre."
            }
          ],
          "exemple": "La dépendance du croyant envers Dieu transpose la dépendance de chacun envers tous et de tous envers chacun.",
          "defs": []
        },
        {
          "num": "§3",
          "titre": "Culte de l’humanité ou culte des valeurs ?",
          "idee": "La divinisation de l’homme n’est pas nécessairement aliénante. Être un « dieu » pour l’homme, ce n’est pas être objet d’un culte, mais créer les conditions favorables à l’existence de ses semblables et s’inscrire dans une continuité où la grandeur des uns appelle celle des autres. Ce qui mérite d’être honoré, ce sont les valeurs (esprit d’investigation, refus de la fatalité, altruisme), non la personne : rien à voir avec le culte de la personnalité des régimes totalitaires. Les valeurs s’incarnent dans des représentants sans qu’aucun en soit la réalisation totale.",
          "refs": [
            {
              "auteur": "Érasme",
              "oeuvre": "Adages",
              "these": "« L’homme est un dieu pour l’homme » : l’homme est capable du meilleur pour ses semblables et les générations suivantes."
            },
            {
              "auteur": "Éluard",
              "oeuvre": "Poème à la gloire de Staline",
              "these": "« Car la vie et les hommes ont élu Staline / Pour figurer sur terre leurs espoirs sans bornes » : exemple d’une image divinisée et monstrueuse de l’homme."
            }
          ],
          "exemple": "Alexander Fleming, inventeur de la pénicilline, « dieu » au sens figuré. Le Panthéon ne demande pas d’adorer des personnes, mais d’honorer la mémoire des meilleurs représentants des valeurs de l’humanité.",
          "defs": [
            {
              "terme": "Valeur",
              "def": "Ce qui inspire des actes et peut être représenté, sans se réduire à aucune image ni à aucun représentant."
            }
          ]
        }
      ]
    }
  ]
},
{
  "id": "insociable-sociabilite",
  "titre": "L’insociable sociabilité",
  "source": "Corrigé du professeur",
  "refsPossibles": [],
  "parties": [
    {
      "num": "I",
      "titre": "Pour des raisons pratiques et conformément à sa nature, l’humanité, l’homme est un vivant chez qui les tendances asociales sont subordonnées à la sociabilité",
      "sous": [
        {
          "num": "§1",
          "titre": "La sociabilité spécifique de l’homme",
          "idee": "L’homme n’est pas le seul vivant à vivre en société (associations provisoires pour l’élevage des petits, communautés hiérarchisées avec mâles alpha ou femelles dominantes), mais la dimension biologique ne suffit pas à expliquer les sociétés humaines. L’homme réalise sa nature dans des communautés de plus en plus larges (famille, village, cité) : l’humanité se définit par la sociabilité, et l’insociable est relégué hors de la cité.",
          "refs": [
            {
              "auteur": "Aristote",
              "oeuvre": "Politiques, I, 2",
              "these": "L’homme est un « animal politique » : ce qui le distingue est le logos, raison et parole, par lequel il manifeste « l’utile et le nuisible, puis aussi, par voie de conséquence, le juste et l’injuste ». L’insociable, hors-la-cité, est soit criminel, soit dieu."
            }
          ],
          "exemple": "Le hors-la-cité, comme on parle de hors-la-loi.",
          "defs": [
            {
              "terme": "Animal politique",
              "def": "Vivant destiné par nature à vivre dans une cité, grâce au logos."
            }
          ]
        },
        {
          "num": "§2",
          "titre": "L’homme comme animal qui échange",
          "idee": "L’homme seul ne peut subsister : l’autarcie se heurte à des limites matérielles et personnelles et rendrait les autres hostiles, rivaux pour les ressources. L’échange permet de se spécialiser et transforme la rivalité en concurrence utile. Les liens créés par l’intérêt sont plus solides que les liens purement moraux : l’intérêt mercantile agit mieux que toute philanthropie.",
          "refs": [
            {
              "auteur": "Adam Smith",
              "oeuvre": "Recherches sur la nature et les causes de la richesse des nations",
              "these": "Les animaux obtiennent leur subsistance par coopération ou par flatterie ; l’homme s’appuie sur l’égoïsme : « Ce n’est pas de la bienveillance du boucher, du marchand de bière et du boulanger, que nous attendons notre dîner, mais bien du soin qu’ils apportent à leurs intérêts. Nous ne nous adressons pas à leur humanité, mais à leur égoïsme. »"
            }
          ],
          "exemple": "Le bon accueil du client, les formules de politesse, le souci de le satisfaire : conséquences directes de l’intérêt du marchand.",
          "defs": [
            {
              "terme": "Autarcie",
              "def": "Fait de se suffire à soi-même, sans échange avec autrui."
            }
          ]
        },
        {
          "num": "§3",
          "titre": "Problème",
          "idee": "1° Peut-on concilier une sociabilité fondée sur l’essence et une sociabilité fondée sur le calcul ? Celui qui calcule s’en passerait s’il le pouvait, comme le voleur pèse le gain et la sanction. 2° Si les tendances non sociales sont reléguées à l’arrière-plan, c’est qu’elles étaient là dès le début : il faut expliquer comment l’antagonisme a été dissimulé.",
          "refs": [
            {
              "auteur": "Adam Smith",
              "oeuvre": "Richesse des nations",
              "these": "La sociabilité marchande repose sur l’intérêt, non sur la bienveillance."
            }
          ],
          "exemple": "Le calcul du voleur, qui pèse le gain du vol et la perte de la sanction.",
          "defs": []
        }
      ]
    },
    {
      "num": "II",
      "titre": "La sociabilité dissimule l’agressivité ou l’hypocrisie de l’humanité : l’homme n’aime pas son prochain, il n’est pas spontanément bienveillant",
      "sous": [
        {
          "num": "§1",
          "titre": "La nature querelleuse de l’humanité",
          "idee": "L’homme vit rarement seul, mais cela ne signifie pas des relations pacifiées. La comparaison avec les sociétés d’insectes est biaisée : chez l’homme, l’individuation est décisive, chacun veut faire reconnaître sa différence. L’amour de l’humanité unit tous les hommes et donc n’unit personne : l’union véritable suppose l’exclusion d’un membre ou la prééminence d’un seul. La sociabilité n’est qu’apparente : elle dissimule une insociabilité latente.",
          "refs": [
            {
              "auteur": "Hobbes",
              "oeuvre": "Du citoyen, I",
              "these": "Les hommes ne sont pas philanthropes par nature : ils ne se joignent à un groupe qu’en vue de leurs avantages. Ce qui fait « les délices de la société », c’est de railler et critiquer les absents ; dans toute assemblée, chacun recherche la « gloire » au détriment des autres."
            }
          ],
          "exemple": "Un groupe se constitue toujours contre quelqu’un.",
          "defs": [
            {
              "terme": "Individuation",
              "def": "Processus par lequel les individus se séparent et aspirent à faire reconnaître leur différence."
            }
          ]
        },
        {
          "num": "§2",
          "titre": "La comédie sociale ou le vernis de sociabilité",
          "idee": "L’impression que la sociabilité prime vient de ce que l’homme déguise ses tendances hostiles par des manières et des codes. La vie sociale devient une comédie où chacun fait semblant de croire ce qu’il dit et s’interdit de rompre le consensus : la sociabilité est insociable, fondée sur des motifs antisociaux (déguisement, mensonge, hypocrisie).",
          "refs": [
            {
              "auteur": "Pascal",
              "oeuvre": "Pensées",
              "these": "L’amour-propre s’aime et veut être aimé ; ne pouvant effacer ses défauts, il conçoit une « haine mortelle » pour la vérité qui le reprend. « Nous haïssons la vérité, on nous la cache ; nous voulons être flattés, on nous flatte ; nous aimons à être trompés, on nous trompe. »"
            }
          ],
          "exemple": "On s’éloigne de rendre à quelqu’un un office désagréable si l’on a intérêt à en être aimé : on nous traite comme nous voulons être traités.",
          "defs": [
            {
              "terme": "Amour-propre",
              "def": "Chez Pascal, amour démesuré de soi qui veut être aimé et hait la vérité sur soi."
            }
          ]
        },
        {
          "num": "§3",
          "titre": "Problème",
          "idee": "Les moralistes prennent souvent la dualité de l’être et du paraître pour de l’hypocrisie. La psychologie des groupes y voit une adaptation efficace qui évite les tensions. La politesse, rituel éprouvé, gère les micro-conflits de la vie quotidienne en faisant abstraction de toute intention bienveillante : ses formules ne sont ni sincères ni hypocrites, c’est leur usage qui l’est, et elles réparent l’offense. L’homme peut canaliser sa conflictualité pour en faire le moteur de sa sociabilité.",
          "refs": [
            {
              "auteur": "Psychologie des groupes",
              "oeuvre": "",
              "these": "Nous changeons de ton et de manières selon les cadres d’interaction symbolique avec autrui."
            }
          ],
          "exemple": "La même personne médit de son employeur avec ses collègues, puis se montre déférente avec lui. Les transports bondés, les nuisances sonores et olfactives, qui imposent une charge mentale quotidienne.",
          "defs": [
            {
              "terme": "Politesse",
              "def": "Ensemble de formules toutes faites destinées à prévenir ou réparer les micro-conflits sociaux."
            }
          ]
        }
      ]
    },
    {
      "num": "III",
      "titre": "Sociabilité et insociabilité ne sont pas contradictoires, car l’insociabilité n’est pas l’antisociabilité : l’insociable sociabilité est le moteur de l’humanité, la sociabilité antisociale sa destruction",
      "sous": [
        {
          "num": "§1",
          "titre": "La possibilité de la relation à l’autre",
          "idee": "Les critiques de la sociabilité naturelle forcent le trait en faisant du calcul le seul principe de conduite. L’intérêt ne peut agir que s’il n’est pas le seul motif : il faut une communauté morale et un climat de confiance préalables, car aucune société ne repose sur le seul contrat. L’homme n’est ni insociable ni sociable par nature : il peut le devenir dans certaines circonstances.",
          "refs": [
            {
              "auteur": "Rousseau",
              "oeuvre": "Discours sur l’origine et les fondements de l’inégalité",
              "these": "Trois caractères de l’humanité : l’amour de soi, la pitié, la perfectibilité. La famille n’a rien de naturel ; la pitié fonde une communauté sur l’identification à celui qui souffre. Dans l’état social, l’amour de soi devient amour-propre, amour de l’image que les autres ont de moi, source de conflits."
            }
          ],
          "exemple": "L’envie suppose l’identification à l’autre : j’estime ne pas avoir ce que je mérite, ou qu’il ne mérite pas ce qu’il a.",
          "defs": [
            {
              "terme": "Amour de soi / amour-propre",
              "def": "Chez Rousseau, le premier est le désir naturel de se conserver ; le second, l’amour de son image aux yeux des autres, né de la société."
            }
          ]
        },
        {
          "num": "§2",
          "titre": "La positivité du négatif",
          "idee": "Sur le modèle newtonien de l’attraction et de la répulsion, corrélats ni positifs ni négatifs en eux-mêmes, Kant pense deux penchants : s’associer pour en tirer avantage, se séparer pour ne pas subir l’ego des autres. La formule serait un oxymore si l’insociabilité était un penchant sociopathe. Contrairement à Smith, la rivalité ne se limite pas à l’économie : toute activité est motivée par le désir de se faire valoir. Avec le temps, la contrainte extérieure devient autocontrainte morale.",
          "refs": [
            {
              "auteur": "Kant",
              "oeuvre": "Idée d’une histoire universelle d’un point de vue cosmopolitique, 4e proposition",
              "these": "L’insociable sociabilité produit « un accord pathologiquement arraché pour [former] la société en un tout moral », sans hypocrisie au sens pascalien."
            }
          ],
          "exemple": "Les micro-frictions quotidiennes, qui peuvent dégénérer en violence, mais par lesquelles les hommes apprennent à se discipliner.",
          "defs": [
            {
              "terme": "Oxymore",
              "def": "Alliance de deux termes contradictoires."
            }
          ]
        },
        {
          "num": "§3",
          "titre": "La société des individus",
          "idee": "On ne peut séparer l’individu de son contexte historique. Pour la première fois, les individus peuvent vivre comme s’ils étaient insociables tout en tirant avantage de l’association. Parler de société des individus, c’est désigner une nouvelle insociabilité, par manque d’interactions : l’atomisation démocratique replie chacun sur soi et ses proches, au risque de faire disparaître l’esprit civique.",
          "refs": [
            {
              "auteur": "Tocqueville",
              "oeuvre": "De la démocratie en Amérique, II, 2, 2",
              "these": "L’égoïsme vient d’une sécheresse de cœur (morale) ; l’individualisme est propre aux sociétés démocratiques, où la structure d’ordres a disparu. « Non seulement la démocratie fait oublier à chaque homme ses aïeux, mais elle lui cache ses descendants et le sépare de ses contemporains ; elle le ramène sans cesse vers lui seul. » Remède : les associations politiques ou confessionnelles."
            },
            {
              "auteur": "Norbert Elias",
              "oeuvre": "La Société des individus",
              "these": "Expression non tautologique : ni l’humanité ni la société ne se réduisent à une poussière d’individus."
            }
          ],
          "exemple": "La réforme du Code civil, qui partage le patrimoine et accentue la fragmentation de la société.",
          "defs": [
            {
              "terme": "Égoïsme / individualisme",
              "def": "L’égoïsme est un vice moral ; l’individualisme, un effet social de l’égalisation des conditions (Tocqueville)."
            }
          ]
        }
      ]
    }
  ]
},
{
  "id": "liberte-essence-homme",
  "titre": "La liberté est-elle l’essence de l’homme ?",
  "source": "Corrigé du professeur",
  "refsPossibles": [],
  "parties": [
    {
      "num": "I",
      "titre": "La liberté n’est pas l’essence de l’homme, mais elle en découle : le choix entre au moins deux options doit être éclairé par la pensée, ce qui distingue l’humanité de l’animalité",
      "sous": [
        {
          "num": "§1",
          "titre": "La liberté et le jugement",
          "idee": "La plupart des animaux ont un éthogramme, un programme d’actions en partie déterminé dès la naissance. L’homme, néoténique, n’est pas immédiatement capable de choisir selon des motifs : c’est à l’âge de raison qu’il détermine librement la fin de son activité. Le critère de l’humanité n’est pas la liberté seule, mais le mouvement libre lié au jugement, opération de la raison. La liberté découle du pouvoir de choisir, défini par la pensée, essence de l’animal raisonnable.",
          "refs": [
            {
              "auteur": "Thomas d’Aquin",
              "oeuvre": "Somme théologique, I, q. 83, a. 1",
              "these": "« L’homme est libre : sans quoi conseils, exhortations, préceptes, interdictions, récompenses et châtiments seraient vains. » La pierre agit sans discernement ; la brebis fuit le loup par un discernement naturel, non libre ; l’homme agit par jugement, acte de la raison, et peut donc diversifier son action : dans le domaine contingent, « la raison peut faire des choix opposés »."
            }
          ],
          "exemple": "Choisir d’aller à Rome ou à Venise selon ses ressources et ses envies, après examen des raisons.",
          "defs": [
            {
              "terme": "Éthogramme",
              "def": "Répertoire des comportements d’une espèce animale, en partie déterminé génétiquement."
            },
            {
              "terme": "Néoténie",
              "def": "Hypothèse selon laquelle l’enfant humain naît prématuré par nature."
            }
          ]
        },
        {
          "num": "§2",
          "titre": "La liberté d’indifférence comme fausse liberté",
          "idee": "Si l’homme était absolument libre, il pourrait agir sans raison et même contre elle, ce qui est absurde : agir « sans raison », c’est choisir de mauvaises raisons. Faire de la liberté l’essence de l’homme, ce serait le penser à l’image de Dieu, contre sa finitude. La liberté dit pourtant quelque chose d’essentiel : elle traduit sous une forme déficiente l’affinité de l’homme avec l’infini, et lui rappelle sa condition subordonnée.",
          "refs": [
            {
              "auteur": "Descartes",
              "oeuvre": "Méditations métaphysiques, IV",
              "these": "L’erreur vient de ce que la volonté, infinie, affirme plus que l’entendement, fini, ne connaît. La liberté d’indifférence, choisir sans raison déterminante, est en l’homme « le plus bas degré de la liberté » ; je suis libre quand je suis la lumière de la raison ou de la grâce. En Dieu seul la liberté est totale."
            }
          ],
          "exemple": "Le voleur qui calcule ses chances de se faire prendre plutôt que d’économiser : il n’agit pas sans raison, il choisit de mauvaises raisons.",
          "defs": [
            {
              "terme": "Liberté d’indifférence",
              "def": "Pouvoir de choisir sans raison déterminante ; chez Descartes, le plus bas degré de la liberté humaine."
            }
          ]
        },
        {
          "num": "§3",
          "titre": "Problème",
          "idee": "1° La liberté n’intervient-elle pas déjà en amont de la pensée ? Sans la liberté de tourner son attention vers tel contenu, la pensée serait-elle possible ? Liberté et rationalité sont co-impliquées dans l’essence de l’homme. 2° Comment la liberté de l’homme peut-elle subsister du point de vue d’un Dieu qui sait tout à l’avance ? La solution de Descartes donne l’impression que l’humanité n’est pas maîtresse de son destin.",
          "refs": [
            {
              "auteur": "Descartes",
              "oeuvre": "Lettre à Élisabeth, janvier 1646",
              "these": "Un roi qui a défendu les duels envoie deux gentilshommes ennemis au même endroit : il sait qu’ils se battront, mais ne les y contraint pas, et ils peuvent être justement punis. Dieu, par sa prescience et sa toute-puissance, fait de même pour toutes nos actions : les théologiens distinguent en lui une volonté absolue et une volonté relative au mérite des hommes."
            }
          ],
          "exemple": "Les deux gentilshommes en querelle, envoyés au même jour au même lieu par le roi.",
          "defs": [
            {
              "terme": "Prescience",
              "def": "Connaissance de ce qui arrivera avant que cela n’arrive."
            }
          ]
        }
      ]
    },
    {
      "num": "II",
      "titre": "Faire de la liberté la conséquence de la pensée ne résiste pas à l’examen : la pensée elle-même peut être déterminée, et l’humanité n’échappe pas aux déterminismes",
      "sous": [
        {
          "num": "§1",
          "titre": "La « libre nécessité »",
          "idee": "On ne reconnaît la liberté à l’homme qu’en isolant artificiellement son individualité du reste du monde. Si le déterminisme vaut intégralement, il concerne la pensée et donc la liberté qui en dépend. La liberté n’est pas la possibilité de choisir, mais le développement nécessaire de sa nature propre : l’homme devient libre quand il remplace une causalité subie par l’intelligence des causes qui le font agir.",
          "refs": [
            {
              "auteur": "Spinoza",
              "oeuvre": "Lettre à Schuller (lettre 58)",
              "these": "Une pierre mue par une cause extérieure, si elle avait conscience, croirait choisir de rouler. Les hommes se croient libres parce qu’ils « ont conscience de leurs appétits et ignorent les causes qui les déterminent ». Est libre « une chose qui est et agit par la seule nécessité de sa nature » : la libre nécessité."
            }
          ],
          "exemple": "L’enfant qui désire le lait n’est pas libre : il ne peut choisir de ne pas se nourrir. L’alcoolique ne cessera pas de boire tant qu’on le morigène ou qu’on lui fait croire qu’il peut arrêter quand il veut : il doit comprendre la causalité qui le pousse à boire.",
          "defs": [
            {
              "terme": "Libre nécessité",
              "def": "Chez Spinoza, le fait d’agir par la seule nécessité de sa nature, et non sous une contrainte extérieure."
            }
          ]
        },
        {
          "num": "§2",
          "titre": "La liberté comme fiction",
          "idee": "La « libre nécessité » est une réconciliation verbale où la nécessité l’emporte ; mais si liberté et nécessité sont corrélatives, peut-on encore parler de nécessité quand la liberté disparaît ? Le débat repose sur un usage naïf de la causalité. Il y a aussi une mégalomanie à s’imputer tout ce qui vient de Dieu, de l’univers, des ancêtres ou de la société. Nietzsche remplace la liberté par la volonté forte, organisation hiérarchique des pulsions.",
          "refs": [
            {
              "auteur": "Nietzsche",
              "oeuvre": "Par-delà bien et mal, § 21",
              "these": "Le libre arbitre et le déterminisme reposent tous deux sur un usage non critiqué de la causalité : « cause » et « effet » sont des fictions conventionnelles, des coupures dans le devenir. Est libre celui dont la volonté a du pouvoir sur ses pulsions et sur celles des autres, et qui assume tout ce qui lui arrive sans se décharger sur autrui."
            }
          ],
          "exemple": "La pensée découpe le flux du divers sensible en une succession d’états statiques.",
          "defs": [
            {
              "terme": "Volonté forte",
              "def": "Chez Nietzsche, organisation hiérarchique, aristocratique, des pulsions."
            }
          ]
        },
        {
          "num": "§3",
          "titre": "Problème",
          "idee": "1° Rien à objecter à l’universalité de la causalité chez Spinoza, mais son usage est dogmatique : il redouble le déterminisme physique et mental par un déterminisme métaphysique des essences. L’essence n’est-elle pas un point de vue rétrospectif ? Peut-on supprimer toute contingence et toute historicité ? 2° Nietzsche se soustrait à la discussion rationnelle et confond la dimension langagière du concept et son idéalité. Il conserve d’ailleurs le mot « volonté ». Surtout, la disparition du lexique de la liberté dissout la dignité de l’homme, sujet de droits et de devoirs : n’est-ce pas la liberté qui permet de résister à l’arbitraire du pouvoir ?",
          "refs": [
            {
              "auteur": "Nietzsche",
              "oeuvre": "Crépuscule des idoles",
              "these": "La liberté ne serait qu’un présupposé inventé pour pouvoir punir et châtier."
            }
          ],
          "exemple": "Chacun naît avec un capital génétique qui se développe selon les circonstances : rien n’est joué à la naissance.",
          "defs": []
        }
      ]
    },
    {
      "num": "III",
      "titre": "Pour que l’homme ne soit ni chose ni instrument d’un pouvoir, il faut penser une essence qui ne soit pas fixée une fois pour toutes : subsumer l’essence sous l’existence, et l’existence sous la liberté",
      "sous": [
        {
          "num": "§1",
          "titre": "L’humanité comme image indistincte",
          "idee": "Une essence n’est pas forcément statique : il faut articuler autrement l’essence et l’existence. L’homme a une nature incomplète au sens positif : il lui revient d’achever la création divine. Son indétermination foncière ouvre un double processus, animalisation ou perfectibilité, qui repose sur lui. Il faut penser l’essence de l’homme à partir de l’autodifférenciation.",
          "refs": [
            {
              "auteur": "Pic de la Mirandole",
              "oeuvre": "De la dignité de l’homme",
              "these": "Combinant l’image de Dieu et le mythe d’Épiméthée (l’homme oublié, le plus démuni des animaux), Pic fait de l’homme une « œuvre indistinctement imagée » : il peut « dégénérer en formes inférieures, qui sont bestiales » ou, « par décision de [son] esprit, [se] régénérer en formes supérieures, qui sont divines »."
            }
          ],
          "exemple": "Une génération d’hommes peut se démarquer de la précédente.",
          "defs": [
            {
              "terme": "Dignité",
              "def": "Chez Pic, valeur de l’homme qui tient à son pouvoir de se façonner lui-même et de parachever la création."
            }
          ]
        },
        {
          "num": "§2",
          "titre": "La liberté par nature",
          "idee": "Il faut attendre le XVIIIe siècle pour faire de la liberté un droit naturel, et le XXe pour lutter contre les discriminations. Contre la complexité des pratiques juridiques, Rousseau oppose la force de l’idée : l’homme est libre par nature, et se faire esclave contredit l’essence de l’homme. Cette définition juridico-politique est une révolution conceptuelle : elle interdit de légitimer un pouvoir qui viole le consentement des intéressés et oblige tout pouvoir à se justifier.",
          "refs": [
            {
              "auteur": "Rousseau",
              "oeuvre": "Du contrat social, I, 4",
              "these": "Contre Grotius (De la guerre et de la paix), qui expose le fonctionnement de l’esclavage romain, Rousseau oppose la liberté naturelle de l’homme aux « conventions » devenues un carcan. Nul ne peut se transformer lui-même ou autrui (pas même ses enfants) en esclave, c’est-à-dire en chose."
            }
          ],
          "exemple": "L’esclavage romain, institution qui avait un sens dans la civilisation de son temps.",
          "defs": [
            {
              "terme": "Aliénation (juridique)",
              "def": "Fait de céder un bien ; se donner comme esclave, c’est s’aliéner soi-même, ce qui contredit l’essence de l’homme."
            }
          ]
        },
        {
          "num": "§3",
          "titre": "La liberté comme identité de l’essence et de l’existence",
          "idee": "Si l’on ne peut plus définir l’homme par une métaphysique des essences, il reste à le définir par ce qu’il fait de lui-même. L’essence de l’homme serait de ne pas en avoir, d’exister en assumant sa contingence : l’humanité est le produit de sa propre activité. Mais comment cette liberté absolue s’accorde-t-elle avec la liberté en situation ? Dire que les limites n’existent que pour une liberté qui les reconnaît est une solution rapide.",
          "refs": [
            {
              "auteur": "Sartre",
              "oeuvre": "L’Être et le néant ; Critique de la raison dialectique",
              "these": "La liberté est une antiphysis, négation de l’en-soi : l’homme, pour-soi, est temporalisation permanente, arrachement à toute coïncidence avec soi (sur le modèle du temps hégélien, passage de l’être au non-être). Ce n’est que dans la Critique de la raison dialectique que Sartre dialectise la liberté avec le monde matériel et en fait l’objet d’une conquête collective par l’action historique."
            }
          ],
          "exemple": "L’homme peut toujours modifier ses choix, au risque de l’inconstance et de l’incohérence.",
          "defs": [
            {
              "terme": "Antiphysis",
              "def": "Ce qui s’oppose à la nature ; chez Sartre, la liberté comme négation de toute essence donnée."
            }
          ]
        }
      ]
    }
  ]
},
{
  "id": "nature-horreur-humanite",
  "titre": "La nature a horreur de l’humanité",
  "source": "Corrigé du professeur",
  "refsPossibles": [
    "Sartre, Les Mouches : « La nature a horreur de l’homme »"
  ],
  "parties": [
    {
      "num": "I",
      "titre": "Dire que la nature a horreur de l’humanité, c’est prendre le point de vue du mythe qui fait de la nature un instrument de punition (le déluge), et souligner les obstacles que l’homme rencontre hors de lui",
      "sous": [
        {
          "num": "§1",
          "titre": "Le point de vue du mythe",
          "idee": "Seul le mythe attribue à la nature une intention hostile, en faisant d’elle un sujet et de l’homme son objet. En réalité, la nature n’y est que l’instrument des desseins divins. Le déluge universel répare par une lustration un crime si énorme qu’il souille la terre. Ce n’est pas l’illustration d’un fait vrai (les extinctions d’espèces), mais l’expression de la subordination de l’humanité au cosmos : le partage entre le crime et son agent, l’homme et la nature, n’est pas encore fait.",
          "refs": [
            {
              "auteur": "Ovide",
              "oeuvre": "Métamorphoses, I (Deucalion et Pyrrha)",
              "these": "Le déluge envoyé par les dieux anéantit l’humanité criminelle ; seuls Deucalion et Pyrrha survivent pour la repeupler. Le même scénario se trouve dans le déluge biblique."
            }
          ],
          "exemple": "L’homo sacer des Romains : un être dangereux que n’importe quel citoyen peut éliminer sur-le-champ, comme le criminel devenu objet de répulsion.",
          "defs": [
            {
              "terme": "Lustration",
              "def": "Rite de purification qui efface une souillure."
            }
          ]
        },
        {
          "num": "§2",
          "titre": "L’humanité et l’absence de finalité",
          "idee": "L’humanité s’est adaptée à son milieu, mais l’adaptation n’est pas la finalité : la nature n’était pas faite pour l’homme. On ne peut attribuer à la nature une intention hostile (elle n’a pas voulu la peste), mais la mort aveugle montre l’absence d’harmonie entre l’homme et la nature. Si la nature a horreur de l’humanité, c’est que l’homme projette son horreur sur une nature qui ne veut rien.",
          "refs": [
            {
              "auteur": "Lucrèce",
              "oeuvre": "De la nature, VI (la peste d’Athènes)",
              "these": "Reprenant Thucydide (La Guerre du Péloponnèse), Lucrèce décrit la peste d’Athènes sans autre cause que naturelle : tas de cadavres, impuissance des hommes, plus personne ne respecte rien. La « mort immortelle » : les atomes suivent aveuglément leurs mouvements dans le vide."
            }
          ],
          "exemple": "La peste d’Athènes, qui menace la civilisation elle-même.",
          "defs": [
            {
              "terme": "Adaptation / finalité",
              "def": "L’adaptation est un ajustement de fait d’une espèce à son milieu ; la finalité supposerait une intention."
            }
          ]
        },
        {
          "num": "§3",
          "titre": "Problème",
          "idee": "Le mythe cherche à comprendre la nature (lui trouver un sens), non à l’expliquer (en chercher les mécanismes). Il faut un point de vue rationnel qui évite l’aporie anthropocentrique : si l’horreur de la nature n’est qu’une projection humaine, on ne sort pas de l’homme et la nature disparaît comme telle. Il faut expliquer rationnellement pourquoi une horreur de la nature contredit le concept de nature.",
          "refs": [
            {
              "auteur": "Lucrèce",
              "oeuvre": "De la nature",
              "these": "La nature n’a ni intention ni fin."
            }
          ],
          "exemple": "Les inondations et les éruptions volcaniques, auxquelles l’homme ignorant ne pouvait s’empêcher de trouver un sens.",
          "defs": [
            {
              "terme": "Expliquer / comprendre",
              "def": "Expliquer, c’est chercher les mécanismes causaux ; comprendre, chercher un sens, une intention."
            }
          ]
        }
      ]
    },
    {
      "num": "II",
      "titre": "Le mythe est incompatible avec une analyse rationnelle : si l’humanité est une partie de la nature, une hostilité du tout envers sa partie serait contradictoire ; et l’humanité a elle-même une nature",
      "sous": [
        {
          "num": "§1",
          "titre": "La partie et le tout",
          "idee": "La nature est un tout, une natura naturans, puissance productive dont l’homme est une partie. Il ne faut pas confondre les contrariétés entre les êtres naturels et une contradiction qui rendrait la nature contraire à elle-même. Tout est déterminé par des lois générales, auxquelles rien ne fait exception, hormis les miracles : une horreur de la nature pour l’humanité est rationnellement inconcevable.",
          "refs": [
            {
              "auteur": "Malebranche",
              "oeuvre": "Traité de la nature et de la grâce",
              "these": "Tout dans la nature est déterminé par les lois générales fixées par Dieu, celles de la conservation et de la transmission du mouvement ; tout en l’homme s’explique par ces lois et par celles de l’union de l’âme et du corps."
            }
          ],
          "exemple": "Le miracle, seule exception aux lois générales.",
          "defs": [
            {
              "terme": "Natura naturans",
              "def": "La nature naturante : la nature comme puissance productive, et non comme ensemble des choses produites."
            }
          ]
        },
        {
          "num": "§2",
          "titre": "La nature de l’humanité et la nature",
          "idee": "Par-delà la variété des mœurs, l’homme a des tendances naturelles, répandues chez la plupart des hommes, qu’il suit sans culpabilité et avec bien-être. Si la nature avait horreur de l’humanité, elle ne lui aurait donné aucun moyen d’affronter les grandes épreuves, comme la peur de la mort. Même devant la mort, la nature a pensé en nous.",
          "refs": [
            {
              "auteur": "Montaigne",
              "oeuvre": "Essais, III, 12, « De la physionomie »",
              "these": "La sagesse tendue des stoïciens n’est rien face à la leçon des paysans qui acceptent la mort avec courage et en silence, sans avoir lu les Tusculanes de Cicéron : il faut suivre les leçons de la nature sur le plaisir et la souffrance."
            }
          ],
          "exemple": "Le paysan qui meurt sans angoisse, sans médiation philosophique.",
          "defs": []
        },
        {
          "num": "§3",
          "titre": "Problème",
          "idee": "La relation logique du tout et des parties se transpose mal dans une nature où l’espace et le temps introduisent irrégularités et contingence (les monstres). Et si la nature n’a pas horreur de l’homme, veut-elle pour autant son bien ? C’est l’optimisme métaphysique que réfute le désastre de Lisbonne : comment concilier la rationalité d’une nature réglée par des lois et l’existence du mal physique et moral ?",
          "refs": [
            {
              "auteur": "Voltaire",
              "oeuvre": "Poème sur le désastre de Lisbonne, Préface (1756)",
              "these": "Contre l’axiome « Tout est bien » (l’optimisme attribué à Leibniz) : « si les malheurs de tous les particuliers ne sont que la suite de cet ordre général et nécessaire, nous ne sommes donc que des roues qui servent à faire jouer la grande machine ; nous ne sommes pas plus précieux aux yeux de Dieu que les animaux qui nous dévorent »."
            }
          ],
          "exemple": "Le tremblement de terre de Lisbonne (1755), qui traumatise une Europe des Lumières habituée à se représenter la nature comme une horloge remontée par un Dieu horloger.",
          "defs": [
            {
              "terme": "Optimisme métaphysique",
              "def": "Thèse selon laquelle tout est bien, chaque mal trouvant sa raison dans l’ordre général du monde."
            }
          ]
        }
      ]
    },
    {
      "num": "III",
      "titre": "Si l’humanité est malmenée par la nature, ce n’est pas par malignité de celle-ci, mais parce que l’homme, qui n’a pas encore réalisé son humanité, est destiné à ne pas rester passif",
      "sous": [
        {
          "num": "§1",
          "titre": "Le rapport actif à la nature et l’horreur initiale",
          "idee": "L’« horreur de la nature » exprime, dans le langage humain, la transformation que la nature subit du fait de l’homme. L’horreur a changé de camp : les premiers hommes étaient terrifiés et imaginaient des fables de puissances en lutte ; par l’habileté et l’outil, l’humanité a fait de la nature son propre corps. Si la nature pouvait réagir, c’est elle qui serait horrifiée, mais cela n’a été possible que grâce à la terreur initiale qui a forcé l’homme à agir.",
          "refs": [
            {
              "auteur": "Buffon",
              "oeuvre": "Les Époques de la nature",
              "these": "Les premiers hommes, témoins des explosions volcaniques, étaient terrifiés comme si la création était proche de l’apocalypse ; progressivement, grâce aux outils, l’humanité intègre la nature à son activité, sélectionne les espèces et en fait un matériau."
            }
          ],
          "exemple": "La sélection des espèces domestiques, qui fait de la nature un matériau où l’homme puise à volonté.",
          "defs": []
        },
        {
          "num": "§2",
          "titre": "L’affirmation de la liberté de l’humanité",
          "idee": "L’humanité n’est pas une espèce naturelle comme les autres : elle se définit par la négation du donné naturel et de ce qui fait obstacle à l’affirmation de soi. Si la nature est en-soi, l’humanité est pour-soi : la liberté fait de l’homme une écharde dans la chair, une présence inquiétante qui remet en cause l’ordre des choses.",
          "refs": [
            {
              "auteur": "Sartre",
              "oeuvre": "Les Mouches",
              "these": "Oreste à Jupiter : « Car je suis un homme, Jupiter, et chaque homme doit inventer son chemin. La nature a horreur de l’homme, et toi, toi, souverain des Dieux, toi aussi tu as les hommes en horreur. » Oreste rejette un ordre des choses imposé et veut délivrer les hommes de la peur des dieux."
            }
          ],
          "exemple": "Le matricide d’Oreste, viol de la nature, mis sur le même plan que l’affirmation éthique de la liberté.",
          "defs": [
            {
              "terme": "En-soi / pour-soi",
              "def": "Chez Sartre, l’être statique des choses, et la conscience comme négation de l’en-soi."
            }
          ]
        },
        {
          "num": "§3",
          "titre": "Nature et destination de l’homme",
          "idee": "Plutôt que de faire de l’humanité une antinature, on peut dire que la nature a horreur de l’homme qui n’est pas encore humanisé : sa destination le pousse à se réaliser en passant par le négatif, le travail, la souffrance. La seule chose que l’homme doive craindre est l’inadéquation entre son être et son devoir-être, entre sa situation et sa destination : c’est à cette condition que la formule de Sartre a un sens acceptable devant le tribunal de la raison.",
          "refs": [
            {
              "auteur": "Kant",
              "oeuvre": "Idée d’une histoire universelle au point de vue cosmopolitique",
              "these": "« L’homme veut la concorde, mais la nature veut la discorde » : non par malignité, mais parce que l’opposition et l’égoïsme arrachent l’humanité à l’inertie. La nature marâtre a semé d’obstacles le développement de l’homme pour qu’il tire tout de ce qu’il fait."
            }
          ],
          "exemple": "La nature « marâtre » qui pose des obstacles au développement de l’humanité.",
          "defs": [
            {
              "terme": "Destination",
              "def": "Ce à quoi l’homme est appelé par sa nature raisonnable inachevée : réaliser toutes ses dispositions dans l’histoire."
            }
          ]
        }
      ]
    }
  ]
},
{
  "id": "science-bonheur",
  "titre": "La science fait-elle le bonheur de l’humanité ?",
  "source": "Corrigé du professeur",
  "refsPossibles": [],
  "parties": [
    {
      "num": "I",
      "titre": "La science soulage l’humanité et réduit les maux dont elle souffre : en ce sens, elle fait son bonheur, entendu comme amélioration de la condition humaine",
      "sous": [
        {
          "num": "§1",
          "titre": "La condition initiale de l’homme est l’impuissance",
          "idee": "Avant la science, les sociétés vivaient sous le joug de la nécessité, de la rareté et de la tradition ; les hommes composaient par l’imagination ce qu’ils ne pouvaient avoir. Le désenchantement de la nature par la science rend inutile toute négociation avec les esprits : c’est par la connaissance et l’application des lois de la nature qu’on réduit la mortalité, lutte contre les maladies et améliore le bien-être.",
          "refs": [
            {
              "auteur": "Bergson",
              "oeuvre": "Les Deux Sources de la morale et de la religion",
              "these": "L’humanité primitive, privée de science, aurait désespéré si elle n’avait compensé sa faiblesse en s’en remettant aux dieux, produits de la fonction fabulatrice, analogue de l’instinct."
            },
            {
              "auteur": "Roberte Hamayon",
              "oeuvre": "La Chasse à l’âme (1990)",
              "these": "Chez les Évenks de Sibérie, jusqu’aux années 1930, les animaux chassés ont une âme : pour les tuer, le chamane doit passer un échange avec leurs esprits."
            }
          ],
          "exemple": "Le chamanisme de chasse des Évenks : tuer un animal rompt un équilibre qu’il faut compenser par un échange.",
          "defs": [
            {
              "terme": "Désenchantement du monde",
              "def": "Recul des explications magiques et religieuses au profit d’une connaissance rationnelle de la nature."
            }
          ]
        },
        {
          "num": "§2",
          "titre": "La science agit réellement",
          "idee": "Contrairement à la philosophie, qui spécule sur la nature du bonheur, la science agit. Le bonheur n’est plus une félicité intellectuelle réservée à une élite : la science moderne anticipe la démocratie en se proposant de produire la santé à l’échelle de l’humanité. Elle a allongé l’espérance de vie par une meilleure alimentation, la médecine et l’hygiène.",
          "refs": [
            {
              "auteur": "Descartes",
              "oeuvre": "Discours de la méthode, VI",
              "these": "Au lieu de la philosophie spéculative des écoles, une philosophie pratique peut nous rendre « comme maîtres et possesseurs de la nature », non seulement pour jouir sans peine des fruits de la terre, mais pour « la conservation de la santé, laquelle est sans doute le premier bien et le fondement de tous les autres biens de cette vie »."
            }
          ],
          "exemple": "En France, de 1740 à 1789, la mortalité infantile avoisinait 270 pour mille : gastro-entérites, bronchites, variole et rougeole.",
          "defs": []
        },
        {
          "num": "§3",
          "titre": "Problème",
          "idee": "Les progrès de la science ne sont pas généralisés : ils se concentrent dans les parties les plus riches du monde. Plus profondément, comment définir un bonheur à l’échelle de l’humanité, quand on ne peut même pas le définir pour un individu ? Nul ne peut utiliser la science pour réaliser un bonheur indéterminé.",
          "refs": [
            {
              "auteur": "Kant",
              "oeuvre": "Fondements de la métaphysique des mœurs, II",
              "these": "« Le concept de bonheur est un concept si indéterminé, que, malgré le désir qu’a tout homme d’arriver à être heureux, personne ne peut jamais dire en termes précis et cohérents ce que véritablement il désire. » Il exige un maximum de bien-être présent et futur, ce qui supposerait l’omniscience : richesse, savoir, longue vie, santé peuvent se retourner contre nous."
            }
          ],
          "exemple": "Veut-il une longue vie ? Qui lui répond que ce ne serait pas une longue souffrance ?",
          "defs": [
            {
              "terme": "Bonheur (chez Kant)",
              "def": "Idéal de l’imagination, non de la raison : un maximum de bien-être présent et futur, impossible à déterminer."
            }
          ]
        }
      ]
    },
    {
      "num": "II",
      "titre": "Confier à la science le soin de faire le bonheur de l’humanité, c’est préparer son malheur",
      "sous": [
        {
          "num": "§1",
          "titre": "La chimère d’un gouvernement scientifique",
          "idee": "On pourrait préférer une gestion rationnelle par des experts au cycle chaotique de l’alternance politique. Mais un tel gouvernement menacerait de tyrannie : la science moderne est passée de la contemplation à la manipulation d’êtres réduits à l’état d’objets. Les valeurs de la vie humaine sont indépendantes de la science, qui doit rester un moyen au service des fins de l’humanité.",
          "refs": [
            {
              "auteur": "Bertrand Russell",
              "oeuvre": "L’Esprit scientifique et la science dans le monde moderne",
              "these": "Une société scientifique, dirigée par des experts de la manipulation, planifierait la production et distribuerait les matières premières par une autorité mondiale : plus personne n’aurait faim, mais à quel prix ? « La science a peu à peu substitué à la connaissance-amour la connaissance-pouvoir, et, à mesure que cette substitution devient plus complète, la science devient plus sadique. » L’amant de la nature est devenu son tyran."
            }
          ],
          "exemple": "La recherche de succédanés des matières premières orientée par une autorité mondiale.",
          "defs": []
        },
        {
          "num": "§2",
          "titre": "Le progrès des sciences n’est pas celui des mœurs",
          "idee": "Il n’y a pas de corrélation entre progrès scientifique et progrès moral : la science peut allonger la vie sans faire le bonheur, si le bonheur est un équilibre entre les aspirations humaines et le monde. Plus les sciences et les arts se perfectionnent, plus les âmes se corrompent : on ne doit pas mettre aveuglément son bonheur dans leur promotion.",
          "refs": [
            {
              "auteur": "Rousseau",
              "oeuvre": "Discours sur les sciences et les arts (1750)",
              "these": "Les sciences et les arts « étendent des guirlandes de fleurs sur les chaînes de fer » des hommes et leur font aimer leur esclavage ; ils donnent les apparences de la vertu (la politesse, voile de l’hypocrisie). Chaque science naît d’un vice (l’astronomie de la superstition, la géométrie de l’avarice, la physique d’une vaine curiosité). « La nature a voulu vous préserver de la science, comme une mère arrache une arme dangereuse des mains de son enfant. »"
            }
          ],
          "exemple": "Entre Athènes et Sparte, il faut préférer Sparte pour sa vertu : le luxe, né de l’oisiveté, dissout les mœurs et énerve le courage.",
          "defs": []
        },
        {
          "num": "§3",
          "titre": "Problème",
          "idee": "La science ne peut définir ce qui contribue au bonheur sans supposer une nature humaine dont les individus seraient des copies : où commence le désir inutile ? La pluralité des cultures interdit un type de bonheur valable pour tous. Faut-il pour autant priver les autres peuples des avancées de la science ? Si l’on rêve d’un gouvernement de la science, c’est que les gouvernants l’utilisent plus qu’ils ne l’écoutent.",
          "refs": [
            {
              "auteur": "Lévi-Strauss",
              "oeuvre": "Race et histoire",
              "these": "L’Occident a misé sur l’usage individuel de ressources énergétiques considérables et prétend prolonger la vie (ce qui se discute, l’âge du décès dépendant de la condition sociale), quand d’autres civilisations privilégient l’ordre social ou l’équilibre avec la nature. On ne peut en faire le but nécessaire du bonheur de tous les peuples sans hiérarchiser les cultures."
            }
          ],
          "exemple": "La corrélation entre l’âge du décès et la condition sociale.",
          "defs": []
        }
      ]
    },
    {
      "num": "III",
      "titre": "Il est trop facile de voir dans la science la cause de tous nos maux : elle ruine l’idée d’une condition vouée au malheur et contribue indirectement au bonheur de l’humanité, sans que le bonheur des individus croisse avec celui de l’humanité",
      "sous": [
        {
          "num": "§1",
          "titre": "La critique de la rationalité instrumentale",
          "idee": "La rationalité scientifique semble avoir trahi ses promesses. Tout change quand la science, au lieu de servir les fins jugées dignes par l’humanité, commande aux hommes et définit leur bonheur. L’émancipation promise sur la nature est devenue une domination de la raison sur l’humanité : un bonheur frelaté, standardisé, qui permet la manipulation des masses.",
          "refs": [
            {
              "auteur": "Bacon",
              "oeuvre": "Novum Organum",
              "these": "« On ne commande à la nature qu’en lui obéissant » : connaître les mécanismes naturels permet de réaliser les fins humaines."
            },
            {
              "auteur": "Adorno et Horkheimer",
              "oeuvre": "La Dialectique de la raison",
              "these": "La raison instrumentale envahit jusqu’aux biens culturels : « l’industrie culturelle » offre à chacun sa ration de divertissement, bonheur de la société de masse qui fait accepter un monde administré. Même la chanson engagée peut être absorbée par le système."
            }
          ],
          "exemple": "Les produits culturels standardisés, interchangeables et faciles à consommer de la société des loisirs.",
          "defs": [
            {
              "terme": "Raison instrumentale",
              "def": "Raison réduite au calcul des moyens, indifférente aux fins, qui finit par dominer ceux qui l’utilisent."
            }
          ]
        },
        {
          "num": "§2",
          "titre": "La contribution indirecte de la science au bonheur",
          "idee": "En remplaçant les théories fausses, la science rend impossible de croire que la condition humaine est stationnaire et l’ordre des sociétés immuable. Faut-il freiner l’innovation pour ses conséquences sociales ? Choisir de stagner, c’est infliger des souffrances inutiles. Mais la science, avec l’IA et la robotique, risque de provoquer des transformations sociales profondes, jusqu’à la disparition du travail.",
          "refs": [
            {
              "auteur": "Suétone",
              "oeuvre": "Vies des douze Césars, Vespasien",
              "these": "Vespasien récompense un ingénieur qui promettait d’apporter au Capitole d’énormes colonnes à peu de frais, mais le dispense de réaliser son invention, pour « donner du pain au petit peuple »."
            },
            {
              "auteur": "Hannah Arendt",
              "oeuvre": "Condition de l’homme moderne, prologue",
              "these": "L’automatisation va libérer l’humanité du fardeau du travail, mais « c’est une société de travailleurs que l’on va délivrer des chaînes du travail, et cette société ne sait plus rien des activités plus hautes » : « une société de travailleurs sans travail […]. On ne peut rien imaginer de pire. »"
            }
          ],
          "exemple": "Le cas de conscience de Vespasien : faut-il alléger le travail des hommes au risque de les priver de leur gagne-pain ?",
          "defs": []
        },
        {
          "num": "§3",
          "titre": "La tension entre le bonheur de l’humanité et le bonheur des hommes",
          "idee": "Paradoxe : l’humanité voit objectivement ses conditions de vie s’améliorer (bien des famines sont dues aux dictatures plutôt qu’au climat), mais le bonheur du tout ne fait pas celui de la partie. La science réduit les causes objectives du malheur et donne aux gouvernants des moyens, sans se substituer à la quête personnelle du bonheur : avec une alimentation saine, la question du bonheur se déplace ailleurs.",
          "refs": [
            {
              "auteur": "Flaubert",
              "oeuvre": "Lettre à Louise Colet, 8 octobre 1852",
              "these": "« À mesure que l’humanité se perfectionne, l’homme se dégrade. Quand tout ne sera plus qu’une combinaison économique d’intérêts bien contrebalancés, à quoi servira la vertu ? » Les sociétés de l’avenir, organisées comme des mécaniques, n’auront plus besoin d’âme."
            }
          ],
          "exemple": "Les indicateurs d’éducation et de santé d’une population peuvent être bons sans que l’individu soit heureux.",
          "defs": []
        }
      ]
    }
  ]
},
{
  "id": "bonheur-se-mesure",
  "titre": "Le bonheur de l’humanité se mesure-t-il ?",
  "source": "Corrigé du professeur",
  "refsPossibles": [
    "Orwell, 1984",
    "Huxley, Le Meilleur des mondes",
    "Terry Gilliam, Brazil"
  ],
  "parties": [
    {
      "num": "I",
      "titre": "On peut mesurer le bonheur, si l’on entend par là déterminer ce que tous les hommes désirent naturellement, et un genre de vie où les plaisirs l’emportent en nombre sur les souffrances : c’est l’individu qui est la mesure du bonheur",
      "sous": [
        {
          "num": "§1",
          "titre": "Le bonheur comme fin recherchée par tous les hommes",
          "idee": "Si le bonheur existe, il est légitime de le déterminer avec précision pour ne pas le confondre avec son contraire. Une hiérarchie subordonne les fins relatives à la fin suprême, ce qui suppose une échelle pour évaluer les moyens. Le bonheur se définit objectivement (but de tous) et subjectivement (vie active selon la vertu) : il peut et doit avoir une mesure.",
          "refs": [
            {
              "auteur": "Aristote",
              "oeuvre": "Éthique à Nicomaque, I",
              "these": "« Le bien parfait, ou absolu, est celui qu’on préfère toujours pour lui-même, et jamais en vue d’aucun autre. » Nous désirons la considération, la volupté ou le mérite pour eux-mêmes, mais aussi en vue du bonheur ; personne ne recherche le bonheur en vue d’autre chose."
            }
          ],
          "exemple": "La richesse, désirée parce qu’elle donne l’indépendance : est-elle une fin absolue à laquelle tout sacrifier ?",
          "defs": []
        },
        {
          "num": "§2",
          "titre": "La mesure du bonheur : une vie sans souffrance",
          "idee": "Il suffirait d’interroger les hommes : une vie heureuse abonde en plaisirs et compte le moins de souffrances. Chacun peut vérifier s’il est plus heureux aujourd’hui qu’hier. La mesure du bonheur serait la possibilité de jouir de la vie grâce au luxe et à la satisfaction des désirs, rendue possible par l’industrie et le commerce international, contre l’illusion d’un âge d’or qui n’était qu’un âge de rareté.",
          "refs": [
            {
              "auteur": "Voltaire",
              "oeuvre": "Le Mondain",
              "these": "« J’aime le luxe, et même la mollesse, / Tous les plaisirs, les arts de toute espèce » ; « O le bon temps que ce siècle de fer ! / Le superflu, chose très nécessaire, / A réuni l’un et l’autre hémisphère » ; « Le paradis terrestre est où je suis »."
            }
          ],
          "exemple": "Le commerce international qui réunit « l’un et l’autre hémisphère ».",
          "defs": []
        },
        {
          "num": "§3",
          "titre": "Problème",
          "idee": "Comment concilier l’universalité du désir de bonheur et la pluralité des moyens (gloire, plaisirs raffinés, contemplation) ? Si le bonheur est l’augmentation de sa puissance, il n’est pas partageable ; s’il consiste en plaisirs raffinés, seuls quelques-uns seront heureux. La relativité des goûts semble rendre illusoire une mesure unique ; or des mesures plurielles sans rapport entre elles ne seraient plus des mesures.",
          "refs": [
            {
              "auteur": "Platon",
              "oeuvre": "Gorgias (discours de Calliclès)",
              "these": "Pour vivre comme il faut, il faut laisser aller ses passions, si grandes soient-elles, et les assouvir avec courage et intelligence. La masse, incapable de vivre ainsi, blâme le dérèglement et fait l’éloge de la tempérance et de la justice par manque de courage : elle réduit en esclaves les natures plus fortes."
            }
          ],
          "exemple": "Le bonheur des puissants opposé à celui de la « multitude envieuse ».",
          "defs": []
        }
      ]
    },
    {
      "num": "II",
      "titre": "La mesure du bonheur n’est pas une évaluation grossière du bien-être de chacun, mais un état de la société produit par un calcul précis des plaisirs et des souffrances d’une population : le critère est objectif",
      "sous": [
        {
          "num": "§1",
          "titre": "La mesure quantitative du bonheur",
          "idee": "Il faut passer de l’estimation au calcul. Le tout n’est pas la somme des parties : on ne peut généraliser à tous ce qui vaut d’un seul. Mesurer, c’est ramener une multiplicité à une unité ; on ne se contente pas de saisir les moments de bonheur, on les provoque. Celui qui trouve le bonheur par un calcul précis peut servir de mesure, de modèle, puisque le bonheur est dans la mesure.",
          "refs": [
            {
              "auteur": "Épicure",
              "oeuvre": "Lettre à Ménécée",
              "these": "Parmi les désirs, les uns sont naturels, les autres vains ; parmi les naturels, certains sont nécessaires (au bonheur, à la santé du corps, à la vie). « Une étude rigoureuse des désirs permet de rapporter tout choix et tout refus à la santé du corps et à l’absence de trouble dans l’âme. » « Le plaisir est principe et fin de la vie bienheureuse. »"
            }
          ],
          "exemple": "Accepter la souffrance d’une opération en vue d’un plaisir plus grand.",
          "defs": [
            {
              "terme": "Ataraxie / aponie",
              "def": "Absence de trouble dans l’âme et absence de douleur dans le corps : la fin de la vie heureuse selon Épicure."
            }
          ]
        },
        {
          "num": "§2",
          "titre": "Le calcul scientifique pour la vie des hommes en société",
          "idee": "Le modèle individuel du calcul des plaisirs et des peines se transpose à la société. Le législateur ne fait pas le bonheur des individus un par un : il restreint la souffrance du plus grand nombre par des moyens appropriés. Il ne s’agit pas de rendre tous les hommes heureux, mais de fixer un seuil de tolérance au-delà duquel une décision serait insupportable.",
          "refs": [
            {
              "auteur": "John Stuart Mill",
              "oeuvre": "L’Utilitarisme",
              "these": "La fin dernière est « une existence aussi exempte que possible de douleurs, aussi riche que possible en jouissances », du double point de vue de la quantité et de la qualité ; la pierre de touche de la qualité est la préférence de ceux qui ont l’expérience des deux plaisirs. L’utilitarisme vise « le plus grand bonheur total et général »."
            },
            {
              "auteur": "Jeremy Bentham",
              "oeuvre": "Introduction aux principes de morale et de législation",
              "these": "Critères de mesure du plaisir et de la peine : intensité, durée, certitude, proximité, fécondité (probabilité d’être suivi de sensations de même espèce), pureté (probabilité de ne pas être suivi de sensations contraires), portée (nombre de personnes affectées)."
            }
          ],
          "exemple": "Les impôts sur les riches financent l’assainissement et une politique de santé publique qui soulagent les classes populaires.",
          "defs": [
            {
              "terme": "Utilitarisme",
              "def": "Doctrine morale et politique qui juge les actions par leurs conséquences sur le plus grand bonheur du plus grand nombre."
            }
          ]
        },
        {
          "num": "§3",
          "titre": "Problème",
          "idee": "1° Le calcul suppose des unités homogènes : une baisse de la mortalité infantile équivaut-elle à une hausse du bonheur ? L’absence de souffrance est-elle un plaisir positif ? 2° Faut-il mesurer le positif ou le négatif ? Quand le contraste n’est plus entre peine et plaisir, l’expérience vécue du plaisir diminue. Le bonheur d’une société ne peut-il léser des individus ? 3° Peut-on induire le bonheur d’un homme de celui du plus grand nombre ? Une opposition irréductible peut subsister entre bonheur collectif et malheur individuel.",
          "refs": [
            {
              "auteur": "Baudelaire",
              "oeuvre": "Curiosités esthétiques (Exposition universelle de 1855)",
              "these": "L’idée de progrès est un « fanal obscur » qui « jette des ténèbres sur tous les objets de la connaissance » et décharge chacun de son devoir. Le bon Français de l’estaminet croit que le progrès, c’est « la vapeur, l’électricité et l’éclairage au gaz » : il confond l’ordre matériel et l’ordre spirituel."
            }
          ],
          "exemple": "Ne pas perdre un enfant est l’absence d’une souffrance : est-ce pour autant un plaisir positif ?",
          "defs": []
        }
      ]
    },
    {
      "num": "III",
      "titre": "Planifier collectivement le bonheur de l’humanité, ce serait rendre une population heureuse malgré elle, ce qui est inacceptable",
      "sous": [
        {
          "num": "§1",
          "titre": "Le bonheur de l’humanité dans les utopies",
          "idee": "Seules les utopies réalisent un bonheur total, où les individus ne désirent rien de plus que ce qu’ils sont et ont : tout y est mesurable et décrété (habits, nourriture, religion, divertissement). Mais rendre les gens heureux malgré eux cumule deux inconvénients : déterminer a priori le genre de vie préférable pour chacun, avant même sa naissance, et organiser la vie selon des critères qu’il doit approuver et non choisir.",
          "refs": [
            {
              "auteur": "Thomas More",
              "oeuvre": "L’Utopie",
              "these": "Pour que tous soient heureux, il faut empêcher la naissance des conflits : supprimer l’argent, organiser précisément la vie des individus, programmer le développement de leurs potentialités spirituelles et corporelles."
            }
          ],
          "exemple": "Orwell (1984), Huxley (Le Meilleur des mondes), Terry Gilliam (Brazil).",
          "defs": []
        },
        {
          "num": "§2",
          "titre": "Ne pas mesurer le bonheur, mais les conditions du bonheur",
          "idee": "Ce qui est calculable, ce n’est pas la fin que chacun doit réaliser, mais la mise à disposition des moyens de son bonheur, quel que soit l’usage qui en est fait. Dans le cadre de l’État-providence et des droits de l’homme, on parle d’un droit au bonheur. Le paternalisme d’État est un despotisme : personne ne peut centraliser toutes les demandes ni rendre commensurables toutes les vies heureuses.",
          "refs": [
            {
              "auteur": "Kant",
              "oeuvre": "Théorie et pratique",
              "these": "« Personne ne peut me conduire à être heureux à sa manière » ; chacun peut chercher son bonheur comme il l’entend, sans nuire à la liberté d’autrui. Un gouvernement paternaliste, qui traite les sujets comme des enfants mineurs, « est le plus grand despotisme qu’on puisse concevoir »."
            }
          ],
          "exemple": "Les sujets d’un gouvernement paternaliste, réduits à attendre du chef de l’État la manière dont ils doivent être heureux.",
          "defs": [
            {
              "terme": "Paternalisme",
              "def": "Gouvernement qui prétend faire le bonheur des sujets à leur place, comme un père pour ses enfants."
            }
          ]
        },
        {
          "num": "§3",
          "titre": "Toute mesure est une souffrance",
          "idee": "Même si les hommes s’accordaient sur des normes du bonheur, accepteraient-ils de bon gré le règne de la mesure ? La société exige, au nom du principe de réalité, que l’on soit mesuré dans la satisfaction de ses désirs : ce n’est qu’en lui volant du temps qu’on espère vivre intensément. On peut mesurer le malheur de l’individu aux moyens par lesquels il tente d’échapper à sa condition : drogue, sublimations, névroses.",
          "refs": [
            {
              "auteur": "Freud",
              "oeuvre": "Malaise dans la civilisation",
              "these": "Le bonheur « résulte d’une satisfaction plutôt soudaine de besoins ayant atteint une haute tension » et n’est possible que sous forme épisodique ; « seul le contraste est capable de nous dispenser une jouissance intense ». La souffrance menace de trois côtés : le corps, le monde extérieur et les rapports avec les autres hommes."
            }
          ],
          "exemple": "La drogue, les sublimations, les névroses comme compensations de la souffrance.",
          "defs": []
        }
      ]
    }
  ]
},
{
  "id": "on-devient-humain",
  "titre": "On ne naît pas comme être humain, on le devient",
  "source": "Corrigé du professeur",
  "refsPossibles": [
    "Nietzsche, Le Gai Savoir, III, § 270 : « Que dit ta conscience ? — Tu dois devenir celui que tu es » (formule reprise de Pindare, IIe Pythique, v. 72)"
  ],
  "parties": [
    {
      "num": "I",
      "titre": "Tout devenir est le devenir de quelque chose qui est déjà, mais l’être humain n’est rien à la naissance : son identité est indéterminée, il doit parvenir à son humanité",
      "sous": [
        {
          "num": "§1",
          "titre": "L’individualisation humaine par la variation",
          "idee": "Si l’individu était ce qu’il est dès sa naissance, son identité serait fixée une fois pour toutes, indépendamment de ses choix. Or aucun être humain n’est identique à soi-même au cours de sa vie. Il n’y a pas de « caractère universel », de patron dont les hommes seraient des variations : chacun réalise son humanité par une individualité propre, par ce qui le fait varier en lui-même et par rapport aux autres.",
          "refs": [
            {
              "auteur": "Montaigne",
              "oeuvre": "Essais, II, 1, « De l’inconstance de nos actions »",
              "these": "Nos actions « se contredisent de telle façon qu’il semble impossible qu’elles fassent partie du même fonds » ; l’irrésolution est le plus courant des défauts. Les auteurs choisissent « un caractère universel » et y voient de la dissimulation dès que les actes n’y entrent pas : Auguste leur a échappé par la variété de ses attitudes."
            }
          ],
          "exemple": "Marius, tantôt fils de Mars, tantôt fils de Vénus ; Néron, « symbole de la cruauté », pleurant quand on lui fit signer la sentence d’un condamné à mort.",
          "defs": [
            {
              "terme": "Inconstance",
              "def": "Variation permanente des actions et des opinions d’un même homme."
            }
          ]
        },
        {
          "num": "§2",
          "titre": "Le devenir humain et la liberté",
          "idee": "La naissance n’est que le commencement d’un être encore virtuel : il faut du temps pour s’affirmer et découvrir son humanité aux autres et à soi. Le point de vue objectivant, qui définit l’homme par des caractères extérieurs, le naturalise : le propre de l’homme est de se poser dans l’existence par sa liberté. Son individualité est identique à la série des actes et des choix par lesquels il est devenu ce qu’il est.",
          "refs": [
            {
              "auteur": "Sartre",
              "oeuvre": "L’Être et le néant",
              "these": "L’homme, pour-soi, est « l’être qui est ce qu’il n’est pas et qui n’est pas ce qu’il est » : à distance de l’être extérieur et de son propre être, il n’a pas d’identité en soi dont son existence serait la pâle copie."
            },
            {
              "auteur": "Simone de Beauvoir",
              "oeuvre": "Le Deuxième Sexe",
              "these": "« On ne naît pas femme : on le devient. Aucun destin biologique, psychique, économique ne définit la figure que revêt au sein de la société la femelle humaine. » Filles et garçons appréhendent d’abord l’univers de la même manière ; c’est la médiation d’autrui et de la civilisation qui constitue le « féminin »."
            }
          ],
          "exemple": "Le drame de la naissance et celui du sevrage se déroulent de la même manière pour les nourrissons des deux sexes.",
          "defs": [
            {
              "terme": "Pour-soi",
              "def": "Chez Sartre, la conscience, toujours à distance d’elle-même, par opposition à l’en-soi des choses."
            }
          ]
        },
        {
          "num": "§3",
          "titre": "Problème",
          "idee": "Tant que César n’est pas mort, il peut changer le cours de sa vie et renoncer à son ambition. Mais spéculer ainsi suppose qu’il aurait pu être autre qu’il est : peut-être ne pouvait-il que franchir le Rubicon. Si l’identité était prédéterminée, le devenir ne serait que le déploiement d’une identité antérieure. Ne pas pouvoir penser l’identité de l’individu ne prouve pas qu’elle n’existe pas déjà.",
          "refs": [
            {
              "auteur": "Histoire romaine",
              "oeuvre": "",
              "these": "Jules César franchit le Rubicon en janvier 49 av. J.-C. et est assassiné par Brutus aux ides de mars."
            }
          ],
          "exemple": "César aurait-il pu se retirer de la scène du pouvoir sans menacer la République ?",
          "defs": [
            {
              "terme": "Évolution",
              "def": "Au sens prédarwinien, déploiement de ce qui existe déjà ; au sens darwinien, sélection inter et intraspécifique."
            }
          ]
        }
      ]
    },
    {
      "num": "II",
      "titre": "Croire que l’être humain crée son identité par un devenir spontané séduit ceux qui se croient maîtres de leur condition : ni l’homme ni l’humanité ne peuvent se créer absolument",
      "sous": [
        {
          "num": "§1",
          "titre": "L’autocréation de soi est impossible",
          "idee": "Aucun être ne se crée lui-même (« rien ne naît de rien »). L’existentialisme fait comme si l’on pouvait se donner une identité, la liberté n’étant limitée que par elle-même ; la théorie queer pousse l’idée à son terme : aucune identité sexuelle n’est assignable a priori, l’individu se définit par auto-identification. Cette thèse nie l’être donné, la contingence de l’existence par laquelle l’individu découvre qui il est : nul n’est son origine, et nul n’est un « salaud » parce qu’il aime ce qu’il est.",
          "refs": [
            {
              "auteur": "Lucrèce",
              "oeuvre": "De la nature",
              "these": "Ex nihilo nihil, in nihilum nil posse reverti : rien ne naît de rien, rien ne retourne au néant."
            },
            {
              "auteur": "Descartes",
              "oeuvre": "Méditations métaphysiques, III",
              "these": "Le cogito saisit son existence actuelle, mais penser son être n’est pas en être la cause : il n’est pas capable de se donner l’être par lui-même."
            }
          ],
          "exemple": "La théorie queer (Judith Butler) : l’identité civile ne serait qu’une formalité, l’individu adoptant la vie sexuée qui lui plaît.",
          "defs": [
            {
              "terme": "Auto-identification",
              "def": "Fait de définir soi-même son identité, indépendamment des caractères donnés."
            }
          ]
        },
        {
          "num": "§2",
          "titre": "Le gouvernement des vivants par les morts",
          "idee": "Dès sa naissance, l’homme appartient à des ensembles de plus en plus vastes, actuels et historiques : il est débiteur de ceux qui vivent avec lui et de ceux qui l’ont précédé. Deux axes : la solidarité actuelle (horizontal) et la continuité des générations (vertical). Devenir humain, ce n’est pas se singulariser, mais reconnaître sa dette envers l’humanité passée et s’inscrire dans son prolongement.",
          "refs": [
            {
              "auteur": "Comte",
              "oeuvre": "Catéchisme positiviste",
              "these": "« La vraie sociabilité consiste davantage dans la continuité successive que dans la solidarité actuelle. Les vivants sont toujours, et de plus en plus, gouvernés nécessairement par les morts : telle est la loi fondamentale de l’ordre humain. »"
            }
          ],
          "exemple": "Le capital moral, intellectuel et économique légué par les générations passées, parfois au prix de leurs sacrifices (cf. le solidarisme de Léon Bourgeois).",
          "defs": [
            {
              "terme": "Solidarisme",
              "def": "Doctrine de Léon Bourgeois : chacun est lié par un quasi-contrat et une dette envers la société et les générations passées."
            }
          ]
        },
        {
          "num": "§3",
          "titre": "Problème",
          "idee": "Si l’identité est donnée à l’origine, l’existence n’est que le déroulement d’une identité déterminée à l’avance. Soit une conception essentialiste, où la liberté n’est que le phénomène de la nécessité ; soit une conception sociologique, où l’individu n’existe pas réellement. Paradoxe de Comte : comment nier l’individu, quand l’Humanité est faite d’individus dont d’autres cerveaux individuels se souviennent ?",
          "refs": [
            {
              "auteur": "Leibniz",
              "oeuvre": "Discours de métaphysique",
              "these": "La notion individuelle d’Alexandre contient tous ses prédicats : Dieu y voit qu’il vaincra Darius et Porus et comment il mourra ; « il y a de tout temps dans l’âme d’Alexandre des restes de tout ce qui lui est arrivé, et les marques de tout ce qui lui arrivera »."
            },
            {
              "auteur": "Comte",
              "oeuvre": "Système de politique positive, conclusion",
              "these": "« L’homme proprement dit n’est qu’une pure abstraction : il n’y a de réel que l’HUMANITÉ. »"
            }
          ],
          "exemple": "Il y a eu plusieurs rois depuis la création du monde, mais un seul qui soit Alexandre et roi.",
          "defs": []
        }
      ]
    },
    {
      "num": "III",
      "titre": "Devenir un être humain, c’est être soi-même et contribuer à réaliser l’humanité en soi et hors de soi par ses échanges avec les autres",
      "sous": [
        {
          "num": "§1",
          "titre": "La religion de l’être humain (et non la religion de l’humanité au sens de Comte)",
          "idee": "La littérature du XXe siècle s’oppose à ce qui empêche l’homme d’être lui-même, sans compromis ni dissimulation : l’individu doit renaître pour être un au sens d’unique. Pour les modernes, l’individu est à la fois infiniment lui-même et représentant de l’humanité, d’où sa valeur sacrée. Mais faut-il devenir humain au sens de l’unique, ou au sens du représentant de l’humanité, au risque de revenir au Grand-Être de Comte ?",
          "refs": [
            {
              "auteur": "Gide",
              "oeuvre": "Les Nourritures terrestres",
              "these": "« Familles, je vous hais ! Foyers clos ; portes refermées ; possessions jalouses du bonheur » : le désir d’être soi-même, affranchi des conventions."
            },
            {
              "auteur": "Durkheim",
              "oeuvre": "« L’individualisme et les intellectuels » (1898)",
              "these": "L’individu a une valeur sacrée pour les modernes : il est à la fois lui-même et un représentant de l’humanité."
            }
          ],
          "exemple": "La société moderne encourage chacun à devenir soi-même, un agent autonome.",
          "defs": []
        },
        {
          "num": "§2",
          "titre": "La tension féconde entre l’individualité et l’humanité",
          "idee": "Si être homme, c’est être un exemplaire de l’humanité, devenir individu, c’est s’intégrer à la communauté et assumer ses devoirs (thèse solidariste) ; si c’est cultiver sa singularité, l’individualité est une conquête sur ce qui s’y oppose. Il ne s’agit ni de narcissisme ni d’égoïsme, mais de ne plus avoir honte d’être soi en refusant le conformisme : dire non à ce qui nous nie, par amour de la différence en soi et chez les autres.",
          "refs": [
            {
              "auteur": "Georges Palante",
              "oeuvre": "La Sensibilité individualiste",
              "these": "« La sensibilité individualiste suppose un vif besoin d’indépendance, de sincérité avec soi et avec autrui » et « un vif sentiment de la barrière qui sépare les moi », souvent aussi, dans la jeunesse, l’enthousiasme pour l’honneur et l’héroïsme que Stendhal appelle « espagnolisme »."
            }
          ],
          "exemple": "L’ami de Stendhal qui lui reprochait : « Vous tendez vos filets trop haut. »",
          "defs": [
            {
              "terme": "Sensibilité individualiste",
              "def": "Chez Palante, besoin d’indépendance et de sincérité qui résiste au grégarisme."
            }
          ]
        },
        {
          "num": "§3",
          "titre": "L’authenticité en question",
          "idee": "Notre époque a récupéré la valeur singulière de l’individu jusqu’à en faire un lieu commun. La publicité offre à chacun le miroir où se découvrir dans un produit différent : devenir singulier, c’est choisir parmi des manières d’être proposées par la société marchande, selon son pouvoir d’achat. À l’âge démocratique de l’égalisation des conditions, que signifie devenir une personne singulière quand les possibilités d’être viennent de l’extérieur ? Le droit à la différence suffit-il ?",
          "refs": [
            {
              "auteur": "Nietzsche",
              "oeuvre": "Le Gai Savoir, III, § 270",
              "these": "« Que dit ta conscience ? — Tu dois devenir celui que tu es » : une formule que la publicité reprend à son compte pour justifier l’acte d’achat."
            }
          ],
          "exemple": "Le « deviens ce que tu es » repris par le marketing publicitaire pour donner une plus-value à un produit banal.",
          "defs": [
            {
              "terme": "Authenticité",
              "def": "Fait d’être vraiment soi-même, et non conforme à un modèle extérieur."
            }
          ]
        }
      ]
    }
  ]
},
{
  "id": "homme-unique",
  "titre": "Suis-je un homme unique ?",
  "source": "Corrigé du professeur",
  "refsPossibles": [],
  "parties": [
    {
      "num": "I",
      "titre": "Je suis un homme unique, car personne n’est l’être singulier que je suis : j’appartiens à l’humanité, mais je ne suis l’égal de personne",
      "sous": [
        {
          "num": "§1",
          "titre": "Je suis un individu absolument déterminé dans sa notion",
          "idee": "Je ne me distingue pas des autres seulement par des caractères extérieurs (taille, poids), mais par un principe interne qui contient toutes mes déterminations. Le Je est un au sens de ce qui ne se répète pas : il est inconcevable que deux êtres strictement identiques existent dans le même monde. Tout ce qui m’arrive n’est que le développement des prédicats de ma définition ; le monde serait différent si un seul être humain manquait ou était autrement déterminé.",
          "refs": [
            {
              "auteur": "Leibniz",
              "oeuvre": "Discours de métaphysique",
              "these": "Selon le principe des indiscernables, corollaire du principe de raison, il n’y a pas deux êtres absolument identiques : Dieu n’aurait aucune raison de les traiter différemment. Dieu voit dans la notion individuelle d’Alexandre « le fondement et la raison de tous les prédicats qui se peuvent dire de lui véritablement »."
            }
          ],
          "exemple": "Faire partie de la même génération, parler la même langue : des points communs qui n’empêchent pas que l’existence de chacun soit unique.",
          "defs": [
            {
              "terme": "Principe des indiscernables",
              "def": "Il n’existe pas dans le monde deux êtres absolument identiques."
            },
            {
              "terme": "Principe de raison",
              "def": "Rien n’existe sans une raison suffisante de son existence et de son intelligibilité."
            }
          ]
        },
        {
          "num": "§2",
          "titre": "L’amour naturel de moi-même confirme mon caractère unique",
          "idee": "Je fais tout pour conserver ma vie : j’ai un rapport privilégié à moi-même, je m’aime avant d’aimer mon semblable ou l’humanité. Nul n’a autant d’importance à mes yeux que moi-même, et rien n’est plus naturel. Même l’ascète le plus sévère ne met pas sa vie en danger : par cet attachement à la vie, il s’affirme encore comme individu unique.",
          "refs": [
            {
              "auteur": "Rousseau",
              "oeuvre": "Émile, IV",
              "these": "« L’amour de soi-même est toujours bon, et toujours conforme à l’ordre. Chacun étant chargé spécialement de sa propre conservation, le premier et le plus important de ses soins est et doit être d’y veiller sans cesse. » Passion naturelle, qui ne vient pas de l’imitation des autres, elle s’étend à ceux qui nous secourent."
            }
          ],
          "exemple": "L’ascète qui s’en tient au minimum vital mais se conserve.",
          "defs": [
            {
              "terme": "Amour de soi",
              "def": "Chez Rousseau, passion naturelle et bonne qui porte chacun à veiller à sa conservation."
            }
          ]
        },
        {
          "num": "§3",
          "titre": "Problème",
          "idee": "L’amour de soi ne risque-t-il pas de devenir morbide ? Si je suis unique, je ne peux aimer que moi et je deviens indifférent à tout ce qui n’est pas moi, jusqu’à me perdre dans mon image. La tragédie de Narcisse n’est pas un amour malsain de soi, mais l’aveuglement à l’altérité des autres : la relation à soi est grosse d’un rapport à un tiers, le prochain, présence virtuelle de l’humanité, qui m’authentifie dans mon être.",
          "refs": [
            {
              "auteur": "Ovide",
              "oeuvre": "Métamorphoses, III (Narcisse et Écho)",
              "these": "La relation se joue à trois : Narcisse, son reflet et la nymphe Écho. Écho, punie par Junon, ne peut que répéter ce qu’elle entend, privée d’image et de parole propre ; Narcisse, puni par Rhamnusie (Némésis), ne voit l’autre que comme une image de soi qu’il ne reconnaît pas. Chacun s’épuise à rejoindre une image ou une voix d’autant plus absentes qu’elles sont proches."
            }
          ],
          "exemple": "L’eau-miroir qui reflète l’image de Narcisse, la voix d’Écho qui répète sa parole.",
          "defs": [
            {
              "terme": "Narcissisme",
              "def": "Amour excessif de sa propre image ; selon le corrigé, plutôt aveuglement à l’altérité d’autrui."
            }
          ]
        }
      ]
    },
    {
      "num": "II",
      "titre": "Je ne peux être unique au sens d’une unicité absolue, sans vis-à-vis : en tant qu’homme, j’appartiens au genre humain, et c’est le genre qui est unique, non ses membres",
      "sous": [
        {
          "num": "§1",
          "titre": "Je suis un animal politique",
          "idee": "Se croire absolument unique, c’est croire qu’on peut s’affranchir des conditions de son existence : l’individu se découvre dans une famille, intégrée dans une société, qui le produisent et le reproduisent. Affirmer mon unicité, ce serait faire de l’effet (l’individu) la cause (le groupe). L’homme ne développe ses facultés qu’en présence des autres : il ne peut être absolument unique.",
          "refs": [
            {
              "auteur": "Aristote",
              "oeuvre": "Politiques, I, 2",
              "these": "« La cité fait partie des choses naturelles, et l’homme est un animal politique » ; celui qui est hors cité par nature « est soit un être dégradé soit un être surhumain », « naturellement passionné de guerre, étant comme un pion isolé au jeu de trictrac »."
            }
          ],
          "exemple": "Le pion isolé au jeu de trictrac.",
          "defs": []
        },
        {
          "num": "§2",
          "titre": "Je suis un homme qui appartient à l’humanité",
          "idee": "Être un homme, ce n’est pas être l’humanité. L’enfant croit que le monde se réduit à sa famille, puis découvre les autres peuples et distingue les hommes particuliers et l’humanité, distinction longtemps ignorée (au nom de prétendues différences naturelles entre maîtres et esclaves). Je ne suis qu’un représentant de l’humanité sans privilège : aucun homme n’est plus homme qu’un autre, même si l’on peut montrer plus ou moins la vertu d’humanité.",
          "refs": [
            {
              "auteur": "Montesquieu",
              "oeuvre": "Pensées",
              "these": "« Si je savais une chose utile à ma nation qui fût ruineuse à une autre, je ne la proposerais pas à mon prince, parce que je suis homme avant d’être Français, ou bien parce que je suis nécessairement homme et que je ne suis Français que par hasard. »"
            }
          ],
          "exemple": "L’enfant qui élargit progressivement sa conscience de la famille aux autres peuples et cultures.",
          "defs": [
            {
              "terme": "Humanité (vertu / genre)",
              "def": "Le genre humain, auquel chacun appartient également, et la vertu d’humanité (compassion), qu’on manifeste plus ou moins."
            }
          ]
        },
        {
          "num": "§3",
          "titre": "Problème",
          "idee": "Si je ne suis qu’un homme parmi d’autres, suis-je encore moi-même ? Dire « je » ne me rend pas unique, puisque tous les êtres parlants le peuvent. Ma conscience n’est mienne que par abus de langage : elle est l’intériorisation de la morale du troupeau, une uniformisation. Mais n’avoir aucune personnalité, être une personne sans personnalité, est inacceptable.",
          "refs": [
            {
              "auteur": "Nietzsche",
              "oeuvre": "Le Gai Savoir, § 354 (cité dans le corrigé comme Aurore)",
              "these": "« La conscience n’est en somme qu’un réseau de communications d’homme à homme » : l’homme, l’animal le plus exposé, avait besoin de ses semblables et devait exprimer sa détresse et se rendre intelligible ; l’homme solitaire et bête de proie aurait pu s’en passer."
            }
          ],
          "exemple": "Dès que je parle, ma personnalité s’efface au profit d’une communication impersonnelle qui nie le singulier.",
          "defs": [
            {
              "terme": "Morale du troupeau",
              "def": "Chez Nietzsche, pression sociale et morale qui uniformise les individus."
            }
          ]
        }
      ]
    },
    {
      "num": "III",
      "titre": "Mon unicité n’est pas immédiatement donnée : mon humanité se construit en rapport avec les autres, selon le précepte de Pindare (« Puisses-tu devenir qui tu es en l’apprenant »)",
      "sous": [
        {
          "num": "§1",
          "titre": "La solitude est une impasse",
          "idee": "On peut être tenté de fuir le troupeau pour se découvrir dans son intégrité. Mais la solitude ne fait pas découvrir son individualité : elle fait éprouver sa précarité, un morne ennui, une agitation stérile, et l’urgence de sortir de soi. Je ne suis un que dans un rapport à la fois de distance et de proximité avec les autres.",
          "refs": [
            {
              "auteur": "Chateaubriand",
              "oeuvre": "René",
              "these": "René, qui ne trouve rien ni personne qui lui corresponde, découvre sa solitude totale : « Levez-vous vite, orages désirés, qui devez emporter René dans les espaces d’une autre vie ! »"
            }
          ],
          "exemple": "René marchant à grands pas, « enchanté, tourmenté, et comme possédé par le démon de [son] cœur ».",
          "defs": []
        },
        {
          "num": "§2",
          "titre": "La découverte réciproque des individualités",
          "idee": "Je suis unique par les relations uniques, non imposées, que je noue avec les autres : je découvre mon individualité par contraste. Les autres sont des variations sur un modèle commun qui n’existe pas. Être unique, ce n’est pas l’égoïsme, c’est un style de vie singulier et l’amour des différences : l’être unique cherche l’unique hors de soi, quand le troupeau hait celui qui diffère et veut que le « Nous-on » remplace le je.",
          "refs": [
            {
              "auteur": "Georges Palante",
              "oeuvre": "La Sensibilité individualiste",
              "these": "L’individualiste a la haine instinctive de tout unanimisme, contre la « sensibilité chrétienne, humanitaire, solidariste et démocratique [qui] voudrait effacer les distinctions entre les moi ». La société impose « l’unicité par le conformisme, la spontanéité par la discipline […] la confiance en soi et l’orgueil de soi par l’humiliation inséparable de tout dressage social »."
            }
          ],
          "exemple": "La personnalité, les goûts, une manière de sentir, de juger et de penser qui distingue chacun.",
          "defs": []
        },
        {
          "num": "§3",
          "titre": "Je suis une personne humaine en devenir",
          "idee": "Le monde est un théâtre : faut-il regarder l’agitation humaine avec détachement, ou se considérer comme un acteur ? La persona désigne à Rome le masque des comédiens, par lequel résonne la parole. Mon rôle n’est pas fixe : je suis en changement constant, non parce que je suis dans le temps, mais parce que le Je est lui-même transformation de soi. Cette diversité interne me rattache à l’humanité et me rend sensible à la différence des autres.",
          "refs": [
            {
              "auteur": "Montaigne",
              "oeuvre": "Essais, III, 2, « Du repentir »",
              "these": "« Je ne peins pas l’être. Je peins le passage : non un passage d’âge en autre […] mais de jour en jour, de minute en minute. » « Si mon âme pouvait prendre pied, je ne m’essaierais pas, je me résoudrais ; elle est toujours en apprentissage et en épreuve. »"
            }
          ],
          "exemple": "Le sage épicurien qui regarde de loin l’agitation humaine, au début du livre II du poème de Lucrèce.",
          "defs": [
            {
              "terme": "Personne",
              "def": "Du latin persona, le masque de théâtre à travers lequel résonne la voix de l’acteur."
            }
          ]
        }
      ]
    }
  ]
}
];

/* ===================== THÈSES TIRÉES DES COLLES =====================
   Chaque entrée est ajoutée à la fiche de l'auteur « aid » au chargement
   (l'auteur est créé s'il n'existe pas : nom, dates, courant, intro).
   col : "<id du sujet>/<index partie>/<index sous-partie>" (à partir de 0).
   ==================================================================== */
const THESES_COLLES = [
  {
    "aid": "marx",
    "nom": "Marx",
    "dates": "1818 – 1883",
    "courant": "Matérialisme historique",
    "intro": "La religion, « conscience renversée » d’un monde renversé.",
    "t": "La religion, conscience renversée du monde",
    "col": "homme-fait-religion/1/1",
    "o": "Contribution à la critique de la philosophie du droit de Hegel",
    "c": "L’homme, c’est le monde de l’homme, l’État, la société.",
    "x": "La religion est une idéologie qui reflète l’aliénation réelle, économique : elle fait de la superstructure la cause de l’infrastructure. L’homme ne se fait lui-même qu’en défaisant la religion, en refusant de projeter dans l’au-delà les conditions d’une vie heureuse.",
    "n": [
      "religion",
      "aliénation",
      "idéologie",
      "société"
    ]
  },
  {
    "aid": "holbach",
    "nom": "d’Holbach",
    "dates": "1723 – 1789",
    "courant": "Matérialisme des Lumières",
    "intro": "La superstition, fille de l’ignorance.",
    "t": "Les dieux, « des hommes exagérés »",
    "col": "homme-fait-religion/1/0",
    "o": "La Contagion sacrée",
    "x": "Faute de connaître les forces de la nature, l’homme la soumet à des puissances invisibles qu’il se représente comme des hommes exagérés. Double aliénation : se croire dépendant des dieux, et les penser à son image.",
    "n": [
      "religion",
      "superstition",
      "ignorance",
      "anthropomorphisme"
    ]
  },
  {
    "aid": "tocqueville",
    "nom": "Tocqueville",
    "dates": "1805 – 1859",
    "courant": "Libéralisme",
    "intro": "La religion, force des peuples démocratiques.",
    "t": "La religion corrige les faiblesses de la démocratie",
    "col": "homme-fait-religion/2/1",
    "o": "De la démocratie en Amérique",
    "c": "Les peuples religieux sont donc naturellement forts précisément à l’endroit où les peuples démocratiques sont faibles.",
    "x": "La religion fixe les idées qui règlent la conduite, élève l’âme au-dessus des biens terrestres et impose des devoirs envers l’espèce humaine. Elle développe le sentiment de l’égalité devant Dieu et l’universalisme : une universalité intersubjective que la science ne remplace pas.",
    "n": [
      "religion",
      "démocratie",
      "égalité",
      "universel",
      "société"
    ]
  },
  {
    "aid": "freud",
    "t": "La religion répond au besoin de sécurité de l’humanité",
    "col": "homme-fait-religion/2/0",
    "o": "L’Avenir d’une illusion",
    "c": "Illusions, accomplissement des souhaits les plus anciens, les plus forts et les plus puissants de l’humanité.",
    "x": "La religion a une origine purement humaine (le complexe paternel), mais elle a fait l’homme : elle l’a sécurisé dans un univers hostile et a donné force aux interdits moraux en les présentant comme divins. Freud attend pourtant de la science qu’elle la remplace.",
    "n": [
      "religion",
      "illusion",
      "science",
      "détresse",
      "morale"
    ]
  },
  {
    "aid": "durkheim",
    "t": "Définition de la religion",
    "col": "homme-fait-religion/0/0",
    "o": "Les Formes élémentaires de la vie religieuse",
    "c": "Un système solidaire de croyances et de pratiques relatives à des choses sacrées, c’est-à-dire séparées, interdites.",
    "x": "Croyances et pratiques qui unissent en une même communauté morale, appelée Église, tous ceux qui y adhèrent : la religion est une institution, un fait social.",
    "n": [
      "religion",
      "sacré",
      "société",
      "institution"
    ]
  },
  {
    "aid": "hugo",
    "nom": "Victor Hugo",
    "dates": "1802 – 1885",
    "courant": "Romantisme",
    "intro": "Une humanité sans frontières, une religion sans livre.",
    "t": "« Religion sans livre »",
    "col": "homme-fait-religion/2/2",
    "o": "Lettre à Lamartine, 24 juin 1862",
    "c": "Société sans roi, humanité sans frontières, religion sans livre.",
    "x": "Une religion qui admet l’enfer, une humanité qui admet la guerre sont inférieures. Hugo veut une religion sans institution, qui prenne en charge les aspirations de l’humanité : « je veux détruire la fatalité humaine ». Le cours cite aussi La Légende des siècles comme vision du développement de l’humanité.",
    "n": [
      "religion",
      "humanité",
      "progrès",
      "cosmopolitisme"
    ]
  },
  {
    "aid": "aristote",
    "t": "« Soit une bête soit un dieu » : l’homme hors de la cité",
    "col": "homme-sociable/0/0",
    "o": "Politiques, I, 2",
    "c": "L’homme est un animal politique plus que n’importe quelle abeille et que n’importe quel animal grégaire.",
    "x": "Seul l’homme a le langage, qui manifeste le juste et l’injuste ; la voix animale ne signifie que plaisir et douleur. La cité est antérieure à l’individu comme le tout à la partie : celui qui n’en a pas besoin est une bête ou un dieu.",
    "n": [
      "politique",
      "langage",
      "animal",
      "société",
      "cité"
    ]
  },
  {
    "aid": "maeterlinck",
    "nom": "Maeterlinck",
    "dates": "1862 – 1949",
    "courant": "Symbolisme",
    "intro": "La ruche, société où l’individu n’est rien.",
    "t": "Dans la ruche, l’individu n’est rien",
    "col": "homme-sociable/1/0",
    "o": "La Vie des abeilles",
    "c": "Il n’est qu’un moment indifférent, un organe ailé de l’espèce.",
    "x": "L’abeille isolée meurt en quelques jours : sa vie est un sacrifice total à l’espèce. À l’inverse, l’homme a le sentiment de son indépendance et n’est pas un rouage, d’où les conflits internes aux sociétés humaines.",
    "n": [
      "animal",
      "société",
      "individu",
      "espèce"
    ]
  },
  {
    "aid": "rousseau",
    "t": "L’homme n’est pas naturellement sociable",
    "col": "homme-sociable/1/1",
    "o": "Discours sur l’origine de l’inégalité",
    "x": "À l’état de nature, rien ne pousse l’homme vers ses semblables. Son devenir social est une décadence liée à la perfectibilité. Hobbes a confondu l’homme des origines et l’homme socialisé : rivalité, méfiance et fierté ne sont pas innées. Mais la pitié, voix de la nature, reste le germe d’une sociabilité.",
    "n": [
      "société",
      "nature",
      "pitié",
      "perfectibilité",
      "état de nature"
    ]
  },
  {
    "aid": "kant",
    "t": "L’insociable sociabilité dans les colles",
    "k": "colle",
    "col": "homme-sociable/2/0",
    "o": "Idée d’une histoire universelle, 4e proposition",
    "x": "« L’homme est sociable, les hommes ne le sont pas » : l’homme doit être sociable, et c’est dans la socialisation même que naît l’opposition aux autres. L’écart entre l’être et le devoir-être ne se réduit pas ; il est fécond.",
    "n": [
      "société",
      "conflit",
      "devoir",
      "progrès"
    ]
  },
  {
    "aid": "ionesco",
    "nom": "Ionesco",
    "dates": "1909 – 1994",
    "courant": "Théâtre de l’absurde",
    "intro": "La perte d’humanité dans la masse.",
    "t": "Rhinocéros : le dernier homme",
    "col": "homme-sociable/2/1",
    "o": "Rhinocéros",
    "c": "Je suis le dernier homme, je le resterai jusqu’au bout ! Je ne capitule pas !",
    "x": "Les hommes deviennent des rhinocéros, brutes uniformes qui ne savent que charger : en perdant leur singularité ils perdent leur humanité et leur sociabilité. La tension entre sociabilité et insociabilité protège la personnalité.",
    "n": [
      "identité",
      "masse",
      "totalitarisme",
      "individu",
      "animal"
    ]
  },
  {
    "aid": "wolff",
    "nom": "Francis Wolff",
    "dates": "né en 1950",
    "courant": "Philosophie contemporaine",
    "intro": "L’homme, animal à raison dialogique.",
    "t": "La raison dialogique",
    "col": "homme-sociable/2/2",
    "o": "Plaidoyer pour l’universel",
    "x": "L’homme se distingue par une conscience et un esprit inséparables du langage : il raisonne dialogiquement, là où la machine calcule. Il peut suspendre ses appartenances pour intégrer tout autre dans une relation de réciprocité : l’humanité est un horizon universel.",
    "n": [
      "langage",
      "universel",
      "autrui",
      "raison",
      "machine"
    ]
  },
  {
    "aid": "defoe",
    "nom": "Defoe",
    "dates": "1660 – 1731",
    "courant": "Roman anglais",
    "intro": "Robinson éduque Vendredi.",
    "t": "Robinson et Vendredi",
    "col": "homme-sociable/0/1",
    "o": "Robinson Crusoé",
    "x": "L’éducation de Vendredi (propreté, décence, renoncement à l’anthropophagie) montre le passage de l’insociabilité à une sociabilité médiatisée par la culture : l’humanité est une essence qui se réalise par des médiations.",
    "n": [
      "éducation",
      "culture",
      "société",
      "sauvagerie"
    ]
  },
  {
    "aid": "pic",
    "nom": "Pic de la Mirandole",
    "dates": "1463 – 1494",
    "courant": "Humanisme de la Renaissance",
    "intro": "L’homme sans nature fixe, sculpteur de lui-même.",
    "t": "L’homme achève librement sa propre forme",
    "col": "animal-perdu-nature/1/1",
    "o": "De la dignité de l’homme (1486)",
    "c": "Je ne t’ai donné ni place déterminée, ni visage propre, ni don particulier, ô Adam.",
    "x": "Dieu place l’homme au milieu du monde sans nature propre, afin que, souverain de lui-même, il se définisse à la façon d’un peintre ou d’un sculpteur. Il peut dégénérer vers les bêtes ou se régénérer vers le divin. Le thème prométhéen de l’homme nu rejoint celui de l’imago Dei.",
    "n": [
      "nature humaine",
      "liberté",
      "dignité",
      "animal",
      "Dieu"
    ]
  },
  {
    "aid": "darwin",
    "nom": "Darwin",
    "dates": "1809 – 1882",
    "courant": "Évolutionnisme",
    "intro": "L’homme dans la continuité du vivant.",
    "t": "L’homme réoriente la sélection naturelle",
    "col": "animal-perdu-nature/2/0",
    "o": "La Descendance de l’homme",
    "x": "Sans hypothèse transcendante, l’homme est un être naturel ; mais en société il protège les faibles au lieu de les éliminer. L’évolution rend possibles des comportements qui expriment l’humanité. Contre la caricature de la « loi de la jungle ».",
    "n": [
      "évolution",
      "nature",
      "animal",
      "solidarité",
      "science"
    ]
  },
  {
    "aid": "beauvoir",
    "nom": "Simone de Beauvoir",
    "dates": "1908 – 1986",
    "courant": "Existentialisme",
    "intro": "Contre le mythe de l’éternel féminin.",
    "t": "Il n’y a pas d’« éternel féminin »",
    "col": "animal-perdu-nature/2/1",
    "o": "Le Deuxième Sexe",
    "x": "Les différences physiologiques entre homme et femme sont réelles, mais n’autorisent pas à parler de natures masculine et féminine : la place de chacun dépend de l’éducation, des rapports sociaux et de l’idéologie. On naturalise souvent un rapport de forces.",
    "n": [
      "femme",
      "nature humaine",
      "liberté",
      "éducation"
    ]
  },
  {
    "aid": "sartre",
    "nom": "Sartre",
    "dates": "1905 – 1980",
    "courant": "Existentialisme",
    "intro": "La liberté comme négation du donné.",
    "t": "La liberté contre la nature (et ses limites)",
    "col": "animal-perdu-nature/1/2",
    "o": "Les Mouches",
    "x": "Oreste tue sa mère pour montrer que rien n’est joué d’avance : la liberté échappe à toute nature. Objection du corrigé : nier toute nature, c’est le raisonnement de celui qui nie l’homme ; Sartre présuppose qu’il est naturel de respecter la liberté d’autrui.",
    "n": [
      "liberté",
      "nature humaine",
      "humanisme"
    ]
  },
  {
    "aid": "cassirer",
    "t": "Sans le symbolisme, la vie serait celle de la caverne",
    "col": "animal-perdu-nature/1/1",
    "o": "Essai sur l’homme",
    "x": "Sans symbolisme, la vie humaine serait limitée aux besoins biologiques ; religion, art, philosophie et science ouvrent un « monde idéal ». L’homme transforme la nature en se la représentant et modifie sa propre nature en l’extériorisant.",
    "n": [
      "symbole",
      "culture",
      "nature humaine"
    ]
  },
  {
    "aid": "lynch",
    "nom": "David Lynch",
    "dates": "1946 – 2025",
    "courant": "Cinéma",
    "intro": "Elephant Man : qui sont les vrais monstres ?",
    "t": "Elephant Man : la parole rend l’humanité",
    "col": "animal-perdu-nature/0/1",
    "o": "The Elephant Man (1980)",
    "x": "Joseph Merrick, exhibé comme monstre de foire, réintègre son humanité par la parole. Le public, qui le regarde avec dégoût plutôt qu’avec pitié, perd sa propre humanité : les vrais monstres ne sont pas ceux que l’on croit.",
    "n": [
      "monstre",
      "langage",
      "pitié",
      "reconnaissance"
    ]
  },
  {
    "aid": "de-maistre",
    "t": "« Quant à l’homme, je déclare ne l’avoir rencontré de ma vie »",
    "col": "animal-perdu-nature/0/2",
    "o": "Considérations sur la France",
    "x": "Sarcasme contre une définition trop générale de l’homme : élargir la nature humaine à toutes les différences la rend abstraite.",
    "n": [
      "universel",
      "nature humaine"
    ]
  },
  {
    "aid": "montaigne",
    "t": "« Nature est un doux guide » : suivre la nature",
    "col": "nature-guide/0/1",
    "o": "Essais, III, 13, « De l’expérience »",
    "c": "Je quête partout sa piste, nous l’avons confondue de traces artificielles.",
    "x": "Reprenant le « vivre selon la nature » des Anciens, Montaigne refuse la surhumanité stoïcienne : la nature n’est pas corrompue par le péché et guide vers la jouissance d’une vie charnelle et finie.",
    "n": [
      "nature",
      "condition humaine",
      "corps",
      "bonheur"
    ]
  },
  {
    "aid": "pascal",
    "t": "« La coutume est une seconde nature »",
    "col": "nature-guide/0/2",
    "o": "Pensées",
    "c": "J’ai grand peur que cette nature ne soit elle-même qu’une première coutume, comme la coutume est une seconde nature.",
    "x": "La frontière entre coutume et nature est indécidable, ce qui rend vain le projet de vivre selon la nature.",
    "n": [
      "coutume",
      "nature",
      "habitude"
    ]
  },
  {
    "aid": "sextus",
    "nom": "Sextus Empiricus",
    "dates": "IIe – IIIe s.",
    "courant": "Scepticisme",
    "intro": "Opposer les coutumes entre elles.",
    "t": "Coutume contre coutume, loi contre loi",
    "col": "nature-guide/0/2",
    "o": "Hypotyposes pyrrhoniennes",
    "x": "Puisqu’on trouve partout des coutumes et des lois opposées, il est arbitraire d’en déclarer une naturelle : toute universalisation d’une coutume est une fiction.",
    "n": [
      "coutume",
      "relativisme",
      "loi",
      "scepticisme"
    ]
  },
  {
    "aid": "descartes",
    "nom": "Descartes",
    "dates": "1596 – 1650",
    "courant": "Rationalisme",
    "intro": "La nature réduite à la matière ; « comme maîtres et possesseurs ».",
    "t": "La nature n’est pas une déesse : elle est matière",
    "col": "nature-guide/1/0",
    "o": "Le Monde, VII",
    "x": "Réduite à l’étendue, la nature ne dit plus à l’homme le sens de sa conduite : c’est la raison qui découvre la vérité. Et « comme maîtres et possesseurs de la nature » (Discours, VI) tempère la puissance de l’homme : Dieu reste créateur.",
    "n": [
      "nature",
      "science",
      "technique",
      "raison"
    ]
  },
  {
    "aid": "bacon",
    "nom": "Francis Bacon",
    "dates": "1561 – 1626",
    "courant": "Empirisme",
    "intro": "L’utopie scientifique de Bensalem.",
    "t": "La Nouvelle Atlantide",
    "col": "nature-guide/1/1",
    "o": "La Nouvelle Atlantide",
    "x": "Une communauté savante réalise les rêves de l’humanité (voler, aller sous l’eau) grâce aux secrets arrachés à la nature par l’expérimentation : la technique fait faire à la nature ce qu’elle ne ferait pas.",
    "n": [
      "technique",
      "science",
      "nature",
      "progrès"
    ]
  },
  {
    "aid": "comte",
    "nom": "Auguste Comte",
    "dates": "1798 – 1857",
    "courant": "Positivisme",
    "majeur": true,
    "intro": "Auteur incontournable du thème : les lois de développement de l’humanité. Pas encore traité en cours.",
    "t": "Incorporer le fétichisme au positivisme",
    "col": "nature-guide/2/1",
    "o": "Synthèse subjective ; Discours sur l’esprit positif",
    "x": "La science dépeuple la nature de toute intention (état positif), mais doit rejoindre son commencement : se représenter la nature comme si elle encourageait l’humanité. Trinité : le Grand-Être (l’Humanité), le Grand-Fétiche (la Terre), le Grand-Milieu (l’Espace).",
    "n": [
      "humanité",
      "nature",
      "religion",
      "science",
      "écologie"
    ]
  },
  {
    "aid": "brecht",
    "nom": "Brecht",
    "dates": "1898 – 1956",
    "courant": "Théâtre",
    "intro": "Galilée et la science nouvelle.",
    "t": "Le télescope de Galilée",
    "col": "nature-guide/1/0",
    "o": "La Vie de Galilée",
    "x": "Braquer le télescope sur le ciel, c’est rejeter l’autorité d’Aristote pour aller aux choses mêmes par le langage mathématique : l’humanité s’affranchit d’une nature-guide.",
    "n": [
      "science",
      "nature",
      "autorité"
    ]
  },
  {
    "aid": "rousseau",
    "t": "Le précepteur d’Émile naturalise son artifice",
    "col": "nature-guide/2/2",
    "o": "Émile",
    "x": "En principe la nature éduque Émile ; en fait le précepteur coopère avec elle en se rendant invisible et en mettant en scène ce qui n’est pas naturel.",
    "n": [
      "éducation",
      "nature",
      "artifice"
    ]
  },
  {
    "aid": "protagoras",
    "nom": "Protagoras",
    "dates": "v. 490 – 420 av. J.-C.",
    "courant": "Sophistique",
    "intro": "L’homme, mesure de toutes choses.",
    "t": "L’homme est la mesure de toutes choses",
    "col": "verite-mesure/1/2",
    "o": "La Vérité, ou Discours destructifs",
    "c": "L’homme est la mesure de toutes choses, de celles qui existent et de leur nature ; de celles qui ne sont pas et de l’explication de leur non-existence.",
    "x": "Lue comme relativisme, la thèse s’autodétruit ; lue à la lettre, elle donne au logos une toute-puissance sur l’être. Selon le corrigé, ce qui la rend critiquable est moins son relativisme que sa démesure.",
    "n": [
      "vérité",
      "relativisme",
      "langage",
      "mesure"
    ]
  },
  {
    "aid": "bachelard",
    "nom": "Bachelard",
    "dates": "1884 – 1962",
    "courant": "Épistémologie",
    "intro": "La science invente ses mesures.",
    "t": "La phénoménotechnique",
    "col": "verite-mesure/1/0",
    "o": "L’Activité rationaliste de la physique contemporaine",
    "x": "La science moderne ne trouve pas ses mesures dans la nature : elle les invente par des appareils qui réalisent des théories (ex. l’interférométrie atomique). La vérité résulte de l’accord entre pensée et être, avec l’intervention active du sujet.",
    "n": [
      "vérité",
      "science",
      "technique",
      "mesure"
    ]
  },
  {
    "aid": "habermas",
    "nom": "Habermas",
    "dates": "né en 1929",
    "courant": "École de Francfort",
    "intro": "L’éthique de la discussion.",
    "t": "Le principe de discussion (principe D)",
    "col": "verite-mesure/2/2",
    "o": "Morale et communication",
    "c": "Une norme ne peut prétendre à la validité que si toutes les personnes qui peuvent être concernées sont d’accord (ou pourraient l’être) en tant que participants à une discussion pratique.",
    "x": "La vérité et la justesse d’un énoncé supposent l’avis, à égalité, de toutes les personnes concernées : aucune norme imposée par la force n’est valable. Ni vérité transcendante, ni relativisme sociologique.",
    "n": [
      "vérité",
      "discussion",
      "universel",
      "démocratie",
      "morale"
    ]
  },
  {
    "aid": "voltaire",
    "nom": "Voltaire",
    "dates": "1694 – 1778",
    "courant": "Lumières",
    "intro": "La tolérance et la prière à Dieu.",
    "t": "La prière à Dieu",
    "col": "verite-mesure/2/0",
    "o": "Traité sur la tolérance, XXIII",
    "c": "Tu ne nous as point donné un cœur pour nous haïr, et des mains pour nous égorger.",
    "x": "Contre le fanatisme : que les petites différences entre « les atomes appelés hommes » ne soient pas des signaux de haine. La vérité doit modérer l’homme. Le cours cite aussi Voltaire pour le Dieu au-delà des coutumes et la défense du luxe.",
    "n": [
      "tolérance",
      "fanatisme",
      "religion",
      "fraternité"
    ]
  },
  {
    "aid": "montaigne",
    "t": "« Nous n’avons aucune communication à l’être »",
    "col": "verite-mesure/2/1",
    "o": "Apologie de Raymond Sebond",
    "c": "Toute humaine nature est toujours au milieu entre le naître et le mourir.",
    "x": "La vérité est en Dieu, inaccessible : une sage ignorance consciente de ses limites rend heureux. La vérité, exigence asymptotique, rappelle à l’homme sa finitude.",
    "n": [
      "vérité",
      "scepticisme",
      "finitude",
      "ignorance"
    ]
  },
  {
    "aid": "parmenide",
    "nom": "Parménide",
    "dates": "VIe – Ve s. av. J.-C.",
    "courant": "Présocratiques",
    "intro": "On ne peut penser que ce qui est.",
    "t": "Penser, c’est penser ce qui est",
    "col": "verite-mesure/0/0",
    "o": "Poème",
    "x": "On ne peut penser que ce qui est, stable et identique, contre le devenir et le multiple : la vérité est la condition de la pensée et ne dépend pas des hommes.",
    "n": [
      "vérité",
      "être",
      "pensée"
    ]
  },
  {
    "aid": "descartes",
    "t": "L’animal-machine comme modèle d’intelligibilité",
    "col": "animal-modele/0/1",
    "o": "Principes de la philosophie, IV, art. 203",
    "c": "Je ne reconnais aucune différence entre les machines que font les artisans et les divers corps que la nature seule compose.",
    "x": "L’animal-machine n’est pas une réduction méprisante mais un modèle mécanique (l’automate) qui remplace l’explication par l’âme : penser l’animal par l’esprit et non par les sens.",
    "n": [
      "animal",
      "machine",
      "science",
      "corps"
    ]
  },
  {
    "aid": "diogene",
    "nom": "Diogène de Sinope",
    "dates": "v. 413 – 327 av. J.-C.",
    "courant": "Cynisme",
    "intro": "L’animal, modèle d’une vie sans superflu.",
    "t": "La souris, modèle de vertu",
    "col": "animal-modele/1/1",
    "o": "rapporté par Plutarque",
    "x": "Voyant une souris se réjouir de ses miettes, Diogène se reproche de regretter les festins : l’animal n’est pas esclave des moyens inventés pour être heureux. Celui qui possède est possédé ; nul n’est plus libre que celui qui n’a rien.",
    "n": [
      "animal",
      "liberté",
      "bonheur",
      "nature",
      "aliénation"
    ]
  },
  {
    "aid": "wilson",
    "nom": "Edward O. Wilson",
    "dates": "1929 – 2021",
    "courant": "Sociobiologie",
    "intro": "Les gènes, clé des comportements sociaux ?",
    "t": "La sociobiologie et ses deux erreurs",
    "col": "animal-modele/1/2",
    "o": "Sociobiology (1975) ; On Human Nature (1978)",
    "x": "Wilson explique l’altruisme, l’agressivité ou la religion par les gènes, en extrapolant à partir des chimpanzés. Le corrigé y voit deux erreurs : la naturalisation de la culture et le sophisme naturaliste (de ce qui est à ce qui doit être).",
    "n": [
      "animal",
      "culture",
      "nature humaine",
      "science",
      "morale"
    ]
  },
  {
    "aid": "buffon",
    "nom": "Buffon",
    "dates": "1707 – 1788",
    "courant": "Histoire naturelle",
    "intro": "Contre l’admiration des abeilles géomètres.",
    "t": "Les hexagones des abeilles, résultat mécanique",
    "col": "animal-modele/1/0",
    "o": "Discours sur la nature des animaux (1753)",
    "x": "La figure géométrique des cellules n’est qu’un résultat mécanique et imparfait, qu’on retrouve dans les cristaux : pas de trace de Dieu ni d’intelligence dans l’animal.",
    "n": [
      "animal",
      "finalité",
      "nature",
      "science"
    ]
  },
  {
    "aid": "pline",
    "nom": "Pline l’Ancien",
    "dates": "23 – 79",
    "courant": "Histoire naturelle",
    "intro": "Naissance de l’histoire naturelle.",
    "t": "L’animal devient sujet du discours",
    "col": "animal-modele/0/0",
    "o": "Histoire naturelle",
    "x": "Pline décrit l’éléphant (livre VIII) ou l’abeille (livre XI) en mêlant savoir et anecdotes merveilleuses. Malgré sa faible scientificité, l’histoire naturelle fait pour la première fois de l’animal un modèle du savoir.",
    "n": [
      "animal",
      "science",
      "connaissance"
    ]
  },
  {
    "aid": "jonas",
    "t": "Homo pictor",
    "col": "animal-modele/2/0",
    "o": "« Homo pictor et la différence de l’homme » (1961)",
    "x": "L’homme est un fabricateur d’images : à côté de l’homo faber, il s’entoure d’un univers d’images où l’animal domine, depuis l’art pariétal.",
    "n": [
      "art",
      "image",
      "animal",
      "définition"
    ]
  },
  {
    "aid": "brancusi",
    "nom": "Brancusi",
    "dates": "1876 – 1957",
    "courant": "Sculpture moderne",
    "intro": "L’animal stylisé jusqu’à la forme pure.",
    "t": "L’Oiseau dans l’espace",
    "col": "animal-modele/2/1",
    "o": "L’Oiseau dans l’espace",
    "x": "En supprimant tous les détails réalistes, Brancusi réduit l’oiseau à un fuseau qui s’élance : l’animal sort de la taxonomie et apparaît dans sa présence, hors de tout intérêt cognitif ou pratique.",
    "n": [
      "art",
      "animal",
      "beau",
      "stylisation"
    ]
  },
  {
    "aid": "comte",
    "t": "La biocratie",
    "col": "animal-modele/2/2",
    "o": "Système de politique positive",
    "x": "Les animaux, « ministres inférieurs de l’humanité », doivent être reconnus pour leurs services : Comte imaginait une fête du chien, du cheval et du bœuf.",
    "n": [
      "animal",
      "humanité",
      "reconnaissance"
    ]
  },
  {
    "aid": "diderot",
    "t": "« Tout animal est plus ou moins homme »",
    "col": "animal-plus-ou-moins-homme/1/1",
    "o": "Le Rêve de d’Alembert",
    "x": "Diderot préfigure le transformisme : il n’y a qu’une différence de degré entre l’animal et l’homme. Darwin conduit à inverser la formule : c’est l’homme qui est plus ou moins animal.",
    "n": [
      "animal",
      "évolution",
      "continuité",
      "nature humaine"
    ]
  },
  {
    "aid": "cuvier",
    "nom": "Cuvier",
    "dates": "1769 – 1832",
    "courant": "Anatomie comparée",
    "intro": "Chaque animal est parfait.",
    "t": "Chaque animal est parfait : contre l’échelle des êtres",
    "col": "animal-plus-ou-moins-homme/1/0",
    "o": "Recherches sur les ossements fossiles",
    "x": "Tout animal qui vit a tout ce qu’il faut pour vivre ; par la corrélation des formes, une partie du squelette permet de reconstituer le tout. L’organisation propre de chaque animal interdit d’en faire un homme inachevé.",
    "n": [
      "animal",
      "science",
      "échelle des êtres",
      "hiérarchie"
    ]
  },
  {
    "aid": "voltaire",
    "t": "Il n’y a pas de chaîne des êtres",
    "col": "animal-plus-ou-moins-homme/0/2",
    "o": "Dictionnaire philosophique, « Chaîne des êtres »",
    "c": "Nous n’avons plus de murex. […] où donc est la chaîne ?",
    "x": "La hiérarchie des êtres est la projection de la hiérarchie sociale (le pape, les cardinaux… les capucins). Les espèces disparues prouvent qu’il y a des lacunes : pas de progression des animaux vers l’homme.",
    "n": [
      "animal",
      "échelle des êtres",
      "hiérarchie",
      "nature"
    ]
  },
  {
    "aid": "lavater",
    "nom": "Lavater",
    "dates": "1741 – 1801",
    "courant": "Physiognomonie",
    "intro": "Lire le caractère sur le visage.",
    "t": "La physiognomonie : l’aigle et le nez aquilin",
    "col": "animal-plus-ou-moins-homme/0/1",
    "o": "L’Art de connaître les hommes par la physionomie",
    "x": "Une correspondance entre caractère humain, visage et formes animales : le bec de l’aigle correspond à la fierté de l’homme au nez aquilin. Raisonnement préscientifique, critiqué ensuite.",
    "n": [
      "animal",
      "corps",
      "âme",
      "caractère"
    ]
  },
  {
    "aid": "popper",
    "nom": "Popper",
    "dates": "1902 – 1994",
    "courant": "Épistémologie",
    "intro": "De l’amibe à Einstein.",
    "t": "« De l’amibe à Einstein, il n’y a qu’un pas »",
    "col": "animal-plus-ou-moins-homme/1/2",
    "o": "La Connaissance objective",
    "c": "Les actions de l’amibe ne sont pas rationnelles, alors qu’on peut supposer que celles d’Einstein le sont.",
    "x": "La résolution de problèmes par essais et éliminations d’erreurs est répandue chez tous les vivants ; elle se développe chez le savant. Mais il reste une différence : la rationalité.",
    "n": [
      "animal",
      "science",
      "raison",
      "évolution"
    ]
  },
  {
    "aid": "levi-strauss",
    "t": "Le totémisme, opération ordinaire de l’esprit",
    "col": "animal-plus-ou-moins-homme/2/0",
    "o": "Le Totémisme aujourd’hui",
    "x": "Toute pensée humaine fait correspondre différences sociales et différences naturelles : chez les Nuer, les jumeaux sont des « oiseaux d’en bas ». Une correspondance symbolique, non fondée sur la ressemblance.",
    "n": [
      "animal",
      "totémisme",
      "symbole",
      "culture"
    ]
  },
  {
    "aid": "itard",
    "nom": "Jean Itard",
    "dates": "1774 – 1838",
    "courant": "Médecine",
    "intro": "L’enfant sauvage de l’Aveyron.",
    "t": "L’enfant sauvage",
    "col": "animal-plus-ou-moins-homme/2/1",
    "o": "Mémoires sur Victor de l’Aveyron",
    "x": "On espérait vérifier le passage progressif de l’animalité à l’humanité ; l’enfant n’a pu que répéter quelques mots, faute d’apprentissage à temps. La question du seuil entre l’animal et l’homme reste difficile à penser.",
    "n": [
      "éducation",
      "animal",
      "langage",
      "nature humaine"
    ]
  },
  {
    "aid": "aristote",
    "t": "Les fonctions de l’âme : une série continue",
    "col": "animal-plus-ou-moins-homme/0/0",
    "o": "De l’âme",
    "x": "La plante se nourrit, l’animal sent en plus, l’homme pense en plus : il y a une série continue des vivants. Aristote reconnaît à l’animal mémoire et prudence.",
    "n": [
      "animal",
      "âme",
      "vivant",
      "continuité"
    ]
  },
  {
    "aid": "augustin",
    "t": "Le temps est dans l’esprit : souvenir, attention, attente",
    "col": "deviens-homme-que-tu-es/0/0",
    "o": "Confessions, XI",
    "c": "Le passé n’est plus, et l’avenir n’est pas encore.",
    "x": "Le temps est passage sans permanence. Seul l’esprit, qui n’est pas purement temporel, le mesure : le passé est souvenir, le présent attention, l’avenir attente, toujours au présent. Comme la syllabe d’un cantique, « la vie entière de l’homme » est tenue par l’esprit.",
    "n": [
      "temps",
      "esprit",
      "identité",
      "mémoire"
    ]
  },
  {
    "aid": "leibniz",
    "t": "La substance individuelle contient tout ce qui arrivera à l’individu",
    "col": "deviens-homme-que-tu-es/0/1",
    "o": "Discours de métaphysique",
    "x": "Dieu voit dans la notion individuelle d’Alexandre le fondement de tous ses prédicats : qu’il vaincra Darius et Porus, comment il mourra. La vie n’est que le développement d’une identité substantielle préexistante. Problème : la substance dit ce que je suis (quid), non qui je suis, et prive l’individu de toute initiative.",
    "n": [
      "identité",
      "individu",
      "Dieu",
      "liberté"
    ]
  },
  {
    "aid": "locke",
    "nom": "Locke",
    "dates": "1632 – 1704",
    "courant": "Empirisme",
    "intro": "L’identité personnelle fondée sur la conscience et la mémoire.",
    "t": "L’identité personnelle repose sur la conscience et la mémoire",
    "col": "deviens-homme-que-tu-es/1/0",
    "o": "Essai philosophique concernant l’entendement humain, II, 27",
    "x": "Locke distingue l’identité d’une chose, celle du vivant (organisation) et celle de la personne, être pensant qui se considère comme le même en différents temps et lieux par la conscience de ses actions. Approche juridique : je suis la personne qui peut répondre de ses actes. Il pose ainsi les bases de l’ipséité. Limite : les éclipses de la vie mentale (sommeil, évanouissement).",
    "n": [
      "identité",
      "personne",
      "mémoire",
      "conscience",
      "responsabilité"
    ]
  },
  {
    "aid": "alain",
    "nom": "Alain",
    "dates": "1868 – 1951",
    "courant": "Rationalisme, spiritualisme",
    "intro": "La personnalité, ce qui surmonte et juge l’humeur, le caractère et le métier.",
    "t": "La personnalité, « ce qui surmonte et juge toutes ces choses »",
    "col": "deviens-homme-que-tu-es/1/1",
    "o": "Éléments de philosophie",
    "x": "L’individu se forme par étapes : humeur, caractère, fonction sociale, enfin personnalité, conscience morale qui juge les étapes précédentes. Dans le rapport de moi à moi, je m’élève à l’universel. Problème : la personnalité surmonte les étapes sans en être le produit.",
    "n": [
      "personne",
      "individu",
      "morale",
      "universel"
    ]
  },
  {
    "aid": "bergson",
    "t": "Le moi profond et le moi social",
    "col": "deviens-homme-que-tu-es/2/1",
    "o": "Essai sur les données immédiates de la conscience",
    "x": "La vie du moi profond est une multiplicité qualitative fluide ; le langage et la vie sociale la transforment en multiplicité quantitative d’états distincts : le moi devient extérieur à lui-même. L’intelligence, liée à l’espace, commence cette spatialisation. Devenir soi, c’est retrouver la durée contre l’espace.",
    "n": [
      "moi",
      "société",
      "langage",
      "temps",
      "identité"
    ]
  },
  {
    "aid": "beauvoir",
    "t": "« On ne naît pas femme : on le devient »",
    "col": "deviens-homme-que-tu-es/2/2",
    "o": "Le Deuxième Sexe",
    "x": "L’humanité n’est pas une essence immédiatement donnée en chaque individu. On devient ce qu’on est par un projet lucide, une liberté en situation qui s’arrache aux déterminations sociales et à l’identité posée par les autres.",
    "n": [
      "liberté",
      "femme",
      "genre",
      "identité",
      "existence"
    ]
  },
  {
    "aid": "rousseau",
    "t": "La perfectibilité, qualité neutre qui distingue l’homme de l’animal",
    "col": "progres-perfectionnement-indefini/0/1",
    "o": "Discours sur l’origine et les fondements de l’inégalité",
    "x": "La faculté de se perfectionner réside dans l’espèce comme dans l’individu ; l’animal est au bout de quelques mois ce qu’il sera toute sa vie. Ce n’est ni l’instinct, ni la raison, ni la liberté, mais la condition qui les rend possibles. L’homme peut perdre ce qu’il a acquis et retomber « plus bas que la bête même » : la perfectibilité produit le pire comme le meilleur.",
    "n": [
      "perfectibilité",
      "animal",
      "propre de l’homme",
      "progrès"
    ]
  },
  {
    "aid": "condorcet",
    "nom": "Condorcet",
    "dates": "1743 – 1794",
    "courant": "Lumières",
    "intro": "Le progrès indéfini de l’esprit humain.",
    "t": "Le perfectionnement réel de l’homme",
    "col": "progres-perfectionnement-indefini/0/2",
    "o": "Esquisse d’un tableau historique des progrès de l’esprit humain",
    "c": "Nos espérances sur l’état à venir de l’espèce humaine peuvent se réduire à ces trois points importants : la destruction de l’inégalité entre les nations, les progrès de l’égalité dans un même peuple, enfin le perfectionnement réel de l’homme.",
    "x": "Dix époques mènent de la réunion des hommes en peuplades aux progrès futurs. Représentation linéaire du progrès, critiquée car elle ignore l’imprévisibilité et les externalités négatives du progrès.",
    "n": [
      "progrès",
      "histoire",
      "égalité",
      "perfectibilité"
    ]
  },
  {
    "aid": "hegel",
    "t": "Contre le « progrès à l’infini »",
    "col": "progres-perfectionnement-indefini/1/0",
    "o": "La Raison dans l’histoire",
    "x": "La perfectibilité ne donne qu’une croissance quantitative et élimine le qualitatif. Le progrès de l’esprit est négation de soi créatrice de nouveauté, alors que la négation naturelle reproduit l’identique (la graine, la plante, la graine). Un peuple qui change de régime ne revient pas en arrière.",
    "n": [
      "progrès",
      "histoire",
      "esprit",
      "nature"
    ]
  },
  {
    "aid": "valery",
    "nom": "Paul Valéry",
    "dates": "1871 – 1945",
    "courant": "Poésie, essai",
    "intro": "Contre l’idole du progrès et l’idole de sa malédiction.",
    "t": "L’idole du Progrès et l’idole de la malédiction du Progrès",
    "col": "progres-perfectionnement-indefini/2/0",
    "o": "Propos sur le progrès",
    "x": "On remplace un lieu commun par un autre. Le progrès fait éclater l’histoire : les hommes passés deviennent des inconnus. Il entre en conflit avec les mœurs et dévalorise les productions présentes au nom de celles du futur.",
    "n": [
      "progrès",
      "histoire",
      "science"
    ]
  },
  {
    "aid": "pierre-levy",
    "nom": "Pierre Lévy",
    "dates": "né en 1956",
    "courant": "Philosophie du numérique",
    "intro": "L’éloge du corps virtuel.",
    "t": "Le corps contemporain, flamme d’un « hypercorps » technobiologique",
    "col": "progres-perfectionnement-indefini/2/2",
    "o": "Qu’est-ce que le virtuel ? (1995)",
    "c": "Mon corps personnel est l’actualisation d’un énorme hypercorps hybride, social et technobiologique.",
    "x": "Lévy fait l’éloge de la dissolution du corps dans les réseaux. Mais un corps sans matière, détaché de la terre, est-il encore humain ?",
    "n": [
      "corps",
      "technique",
      "post-humanité"
    ]
  },
  {
    "aid": "russell",
    "nom": "Bertrand Russell",
    "dates": "1872 – 1970",
    "courant": "Philosophie analytique",
    "intro": "Le cauchemar d’une société gouvernée par la science.",
    "t": "Une société scientifique serait oligarchique",
    "col": "organiser-scientifiquement/1/0",
    "o": "L’Esprit scientifique et la science dans le monde moderne",
    "x": "Si l’on appliquait la science dans tous les domaines, on n’investirait que dans l’utile, on ne choisirait ni son logement, ni sa profession, ni sa reproduction. La classe gouvernante interviendrait dans la vie privée : le prix serait la négation des libertés individuelles.",
    "n": [
      "science",
      "liberté",
      "politique",
      "individu"
    ]
  },
  {
    "aid": "canguilhem",
    "nom": "Georges Canguilhem",
    "dates": "1904 – 1995",
    "courant": "Épistémologie",
    "intro": "Distingue la science et l’idéologie scientifique.",
    "t": "L’idéologie scientifique",
    "col": "organiser-scientifiquement/1/1",
    "o": "Idéologie et rationalité dans l’histoire des sciences de la vie",
    "c": "Les idéologies scientifiques seraient plutôt des idéologies de philosophes, des discours à prétention scientifique tenus par des hommes qui ne sont, en la matière, que des scientifiques présomptifs et présomptueux.",
    "x": "L’idéologie de scientifique est une réflexion de la science sur sa place ; l’idéologie scientifique mime la science en méconnaissant ses exigences. Exemple : le lyssenkisme, utilisé par Staline.",
    "n": [
      "science",
      "idéologie",
      "politique"
    ]
  },
  {
    "aid": "salomon",
    "nom": "Jean-Jacques Salomon",
    "dates": "1929 – 2008",
    "courant": "Sociologie des sciences",
    "intro": "Les savants dépendent du pouvoir qui les finance.",
    "t": "La vérité pour le savant, l’utilité pour le politique",
    "col": "organiser-scientifiquement/2/0",
    "o": "Les Scientifiques entre savoir et pouvoir",
    "c": "L’idéal du scientifique renvoie à la vérité, non à l’utilité ; et le pouvoir politique ne s’intéresse à la vérité qu’en fonction de l’utilité.",
    "x": "C’est surtout pour la guerre que les politiques ont promu les savants (Lavoisier, la bombe atomique, la course à la Lune). La science peut donc être instrumentalisée malgré les savants.",
    "n": [
      "science",
      "politique",
      "guerre",
      "vérité"
    ]
  },
  {
    "aid": "stengers",
    "nom": "Isabelle Stengers",
    "dates": "née en 1949",
    "courant": "Philosophie des sciences",
    "intro": "Démoraliser le pouvoir des experts.",
    "t": "« Démoraliser le pouvoir » : science et démocratie",
    "col": "organiser-scientifiquement/2/2",
    "o": "Sciences et pouvoirs. La démocratie face à la technoscience",
    "x": "La rationalité experte peut s’opposer à la volonté de la majorité. Faire taire des questions au nom de la science court-circuite la démocratie et la mise en risque qui fait la fiabilité du savoir. Rationalité et démocratie progressent quand se constitue un collectif de citoyens jusque-là jugés incapables de faire valoir leurs intérêts.",
    "n": [
      "science",
      "démocratie",
      "politique",
      "expertise"
    ]
  },
  {
    "aid": "weber",
    "nom": "Max Weber",
    "dates": "1864 – 1920",
    "courant": "Sociologie",
    "intro": "Les formes de la domination.",
    "t": "Les trois types de domination",
    "col": "organiser-scientifiquement/0/2",
    "o": "Économie et société",
    "x": "Domination traditionnelle (coutumes), charismatique (dons) et légale-rationnelle (lois). Le pouvoir sur les hommes suppose le consentement, à la différence de la maîtrise de la nature.",
    "n": [
      "politique",
      "domination",
      "pouvoir"
    ]
  },
  {
    "aid": "erasme",
    "nom": "Érasme",
    "dates": "v. 1467 – 1536",
    "courant": "Humanisme de la Renaissance",
    "intro": "On ne naît pas homme, on le devient.",
    "t": "« On ne naît pas homme, on le devient »",
    "col": "nier-sa-nature/1/0",
    "o": "De pueris instituendis",
    "x": "Nul n’est homme immédiatement : laissé à sa nature, même l’enfant le plus doué ne s’élèverait pas seul à l’humanité. L’éducation ne détruit pas la nature, elle l’oriente par un savoir-être et des savoir-faire.",
    "n": [
      "éducation",
      "nature",
      "enfance",
      "humanité"
    ]
  },
  {
    "aid": "hegel",
    "t": "L’école, sphère médiane entre la famille et le monde",
    "col": "nier-sa-nature/1/0",
    "o": "Textes pédagogiques",
    "c": "L’école est la sphère médiane qui fait passer l’homme du cercle de la famille dans le monde.",
    "x": "Dans la famille, l’enfant obéit par amour ; à l’école, il agit selon le devoir et la loi, cesse de valoir par sa personne immédiate et vaut par ce qu’il fait. Il apprend à tenir compte d’autrui : il s’élève du particulier à l’universel.",
    "n": [
      "éducation",
      "universel",
      "enfance",
      "autrui"
    ]
  },
  {
    "aid": "rabelais",
    "nom": "Rabelais",
    "dates": "v. 1494 – 1553",
    "courant": "Humanisme de la Renaissance",
    "intro": "Socrate, Silène laid au-dehors et divin au-dedans.",
    "t": "Socrate comme les Silènes",
    "col": "nier-sa-nature/0/2",
    "o": "Gargantua, Prologue",
    "x": "Les Silènes sont des boîtes peintes de figures risibles qui contiennent de fines drogues : Socrate, laid et ridicule, cache une intelligence plus qu’humaine. La singularité de l’individu (sa laideur) n’est pas contenue dans la définition de la nature humaine.",
    "n": [
      "individu",
      "corps",
      "singularité"
    ]
  },
  {
    "aid": "anders",
    "nom": "Günther Anders",
    "dates": "1902 – 1992",
    "courant": "Philosophie de la technique",
    "intro": "La honte prométhéenne de l’homme devant ses machines.",
    "t": "La honte prométhéenne",
    "col": "nier-sa-nature/2/2",
    "o": "L’Obsolescence de l’homme",
    "c": "La honte qui s’empare de l’homme devant l’humiliante qualité des choses qu’il a lui-même fabriquées.",
    "x": "L’homme a honte d’être né et non fabriqué. Face au transhumanisme, rester humain serait peut-être avoir honte de cette honte.",
    "n": [
      "technique",
      "post-humanité",
      "nature",
      "condition humaine"
    ]
  },
  {
    "aid": "fenelon",
    "nom": "Fénelon",
    "dates": "1651 – 1715",
    "courant": "Christianisme, critique de l’absolutisme",
    "intro": "La critique des guerres de gloire au nom de l’humanité.",
    "t": "La guerre de gloire ruine le peuple",
    "col": "guerre-maladie/0/0",
    "o": "Lettre à Louis XIV",
    "c": "La France entière n’est plus qu’un grand hôpital désolé et sans provision.",
    "x": "Les guerres de Louis XIV contredisent l’Évangile et la bonne politique : terres abandonnées, commerce anéanti, peuple qui meurt de faim pour de vaines conquêtes. Fénelon en appelle à l’humanité du roi : le bonheur des peuples vaut mieux que la gloire.",
    "n": [
      "guerre",
      "politique",
      "bonheur",
      "humanité"
    ]
  },
  {
    "aid": "tite-live",
    "nom": "Tite-Live",
    "dates": "59 av. J.-C. – 17 apr. J.-C.",
    "courant": "Histoire romaine",
    "intro": "L’apologue des membres et de l’estomac.",
    "t": "L’apologue de Menenius Agrippa : les membres et l’estomac",
    "col": "guerre-maladie/0/1",
    "o": "Histoire romaine, II",
    "x": "Les membres, révoltés contre l’estomac qu’ils croient oisif, refusent de le nourrir et tombent eux-mêmes en langueur. Le corps politique ne vit que par la coopération de ses parties : la guerre civile est une maladie intestine.",
    "n": [
      "guerre",
      "société",
      "corps",
      "politique"
    ]
  },
  {
    "aid": "thomas-aquin",
    "nom": "Thomas d’Aquin",
    "dates": "1225 – 1274",
    "courant": "Scolastique",
    "intro": "Les conditions de la guerre juste.",
    "t": "Les trois conditions de la guerre juste",
    "col": "guerre-maladie/1/0",
    "o": "Somme théologique",
    "x": "Autorité légitime du prince agissant pour le bien public, cause juste, intention droite. La guerre juste n’est pas un bien, mais il est meilleur de la faire pour éviter une injustice.",
    "n": [
      "guerre",
      "justice",
      "morale",
      "politique"
    ]
  },
  {
    "aid": "hegel",
    "t": "La guerre, manifestation de la souveraineté des États",
    "col": "guerre-maladie/1/1",
    "o": "Principes de la philosophie du droit, § 333-334",
    "x": "Contre la paix perpétuelle kantienne : les États souverains restent dans l’état de nature les uns envers les autres, et leurs conflits ne peuvent être tranchés que par la guerre. On peut rendre la guerre moins inhumaine, non y renoncer. « Les peuples heureux n’ont pas d’histoire. »",
    "n": [
      "guerre",
      "État",
      "histoire",
      "paix"
    ]
  },
  {
    "aid": "clausewitz",
    "nom": "Clausewitz",
    "dates": "1780 – 1831",
    "courant": "Théorie de la guerre",
    "intro": "La guerre, continuation de la politique.",
    "t": "« La guerre est la continuation de la politique par d’autres moyens »",
    "col": "guerre-maladie/1/2",
    "o": "De la guerre",
    "c": "La guerre est la continuation de la politique par d’autres moyens.",
    "x": "La guerre n’est pas une fin mais un moyen au service d’une finalité politique : une guerre gagnée sans les moyens de faire la paix est une catastrophe (Irak). Mais l’arme nucléaire rend cette subordination problématique.",
    "n": [
      "guerre",
      "politique",
      "paix"
    ]
  },
  {
    "aid": "aron",
    "t": "« Paix impossible, guerre improbable »",
    "col": "guerre-maladie/2/0",
    "o": "Le Grand Schisme",
    "x": "Formule de la guerre froide : la paix est impossible du fait des oppositions idéologiques, la guerre improbable du fait de l’arme nucléaire, dont l’emploi signifierait l’autodestruction.",
    "n": [
      "guerre",
      "paix",
      "politique"
    ]
  },
  {
    "aid": "kagan",
    "nom": "Robert Kagan",
    "dates": "né en 1958",
    "courant": "Réalisme politique",
    "intro": "La puissance et la faiblesse : les limites de l’idéalisme juridique.",
    "t": "Les limites de l’idéalisme juridique",
    "col": "guerre-maladie/2/1",
    "o": "La Puissance et la Faiblesse",
    "x": "Le fort impose sa vision de la justice. Une application trop rigide du droit international peut entraver la poursuite de la justice (le Kosovo) : l’idéalisme qui ignore le réalisme peut produire de l’injustice au nom de la justice.",
    "n": [
      "guerre",
      "droit",
      "justice",
      "politique"
    ]
  },
  {
    "aid": "habermas",
    "t": "L’histoire n’est pas un abattoir : la primauté des normes reconnues",
    "col": "guerre-maladie/2/2",
    "o": "Entretien au Grand Continent",
    "c": "L’idée que l’histoire du monde serait un abattoir n’est pas un fait fondé dans la nature humaine.",
    "x": "Contre Weber, les normes juridiques peuvent l’emporter sur les valeurs particulières si leur validité repose sur une reconnaissance générale, fondée sur de bonnes raisons. L’ordre de l’ONU, reconnu par 193 États, en est un contre-exemple ; reste à savoir si l’on domestiquera le bellicisme des grandes puissances.",
    "n": [
      "guerre",
      "droit",
      "droits de l’homme",
      "universel"
    ]
  },
  {
    "aid": "rabelais",
    "t": "Connaître « l’autre monde qu’est l’homme »",
    "col": "homme-objet-etude/0/0",
    "o": "Pantagruel, chap. 8",
    "x": "La lettre de Gargantua à Pantagruel est le programme de l’humanisme : langues anciennes, arts libéraux, droit, médecine et dissections pour connaître « l’autre monde qu’est l’homme ». Tout le savoir encyclopédique est au service de l’étude de l’homme.",
    "n": [
      "humanisme",
      "éducation",
      "science",
      "culture"
    ]
  },
  {
    "aid": "changeux",
    "nom": "Jean-Pierre Changeux",
    "dates": "né en 1936",
    "courant": "Neurobiologie",
    "intro": "L’homme neuronal : un matérialisme cognitif.",
    "t": "L’homme neuronal",
    "col": "homme-objet-etude/0/1",
    "o": "L’Homme neuronal ; L’Homme de vérité",
    "x": "La pensée se réduit au fonctionnement des neurones, et la connaissance du cerveau favoriserait la tolérance. Objection : localiser l’activité cérébrale ne dit rien de son contenu, ni de la pluralité des cultures et des religions.",
    "n": [
      "science",
      "corps",
      "esprit",
      "sciences humaines"
    ]
  },
  {
    "aid": "spinoza",
    "t": "L’homme n’est pas « un empire dans un empire »",
    "col": "homme-objet-etude/0/2",
    "o": "Éthique, III, Préface",
    "x": "On croit que l’homme perturbe l’ordre de la nature et dispose d’une puissance absolue sur ses actions. Spinoza veut traiter les actions humaines comme des lignes, des plans et des corps : la liberté comme libre arbitre est une fiction.",
    "n": [
      "nature",
      "liberté",
      "déterminisme",
      "passions"
    ]
  },
  {
    "aid": "comte",
    "t": "Contre l’introspection : l’esprit ne peut s’observer lui-même",
    "col": "homme-objet-etude/1/0",
    "o": "Cours de philosophie positive, 1re leçon",
    "c": "L’individu pensant ne saurait se partager en deux, dont l’un raisonnerait, tandis que l’autre regarderait raisonner.",
    "x": "L’esprit observe tous les phénomènes sauf les siens. La passion est incompatible avec l’observation, et l’auto-analyse ne permet pas de passer du singulier à l’universel : il faut observer l’homme du dehors.",
    "n": [
      "méthode",
      "sciences humaines",
      "conscience",
      "connaissance"
    ]
  },
  {
    "aid": "quetelet",
    "nom": "Adolphe Quetelet",
    "dates": "1796 – 1874",
    "courant": "Statistique",
    "intro": "L’homme moyen, fiction statistique.",
    "t": "L’homme moyen",
    "col": "homme-objet-etude/2/0",
    "o": "Physique sociale (1835)",
    "x": "On ne comprend l’humanité qu’à partir de la population : le calcul des probabilités produit un homme moyen, fiction épistémologique qui permet de prévoir les comportements sans hypothèse sur la nature humaine. Mais le déterminisme statistique n’abolit pas l’initiative humaine.",
    "n": [
      "sciences humaines",
      "méthode",
      "individu",
      "société"
    ]
  },
  {
    "aid": "kant",
    "t": "Les statistiques et le dessein de la nature",
    "col": "homme-objet-etude/2/1",
    "o": "Idée d’une histoire universelle, introduction",
    "x": "Mariages, naissances et décès, qui semblent dépendre du libre vouloir, suivent des lois constantes à l’échelle d’un pays. Le philosophe cherche, dans le cours insensé des choses humaines, un dessein de la nature, comme Kepler et Newton ont trouvé les lois des planètes.",
    "n": [
      "histoire",
      "liberté",
      "nature",
      "science"
    ]
  },
  {
    "aid": "foucault",
    "t": "« Un visage de sable » : l’homme, invention récente",
    "col": "homme-objet-etude/2/2",
    "o": "Les Mots et les Choses",
    "c": "L’homme est une invention dont l’archéologie de notre pensée montre aisément la date récente. Et peut-être la fin prochaine.",
    "x": "L’ancien savoir humaniste a été remplacé par ce que les sciences humaines disent de l’homme ; si ces dispositions disparaissaient, l’homme s’effacerait « comme à la limite de la mer un visage de sable ».",
    "n": [
      "humanisme",
      "sciences humaines",
      "histoire"
    ]
  },
  {
    "aid": "aristote",
    "t": "Le bonheur, fin suprême qui se suffit à soi-même",
    "col": "humanite-faite-bonheur/0/0",
    "o": "Éthique à Nicomaque, I",
    "x": "Toutes les fins relatives sont subordonnées au bonheur, voulu pour lui-même. Objectivement, c’est le but de tous ; subjectivement, une vie active selon la vertu. On peut discuter des genres de vie, non du fait que le bonheur est la fin de l’activité humaine.",
    "n": [
      "bonheur",
      "fin",
      "vertu"
    ]
  },
  {
    "aid": "voltaire",
    "t": "Le Mondain : « Le paradis terrestre est où je suis »",
    "col": "humanite-faite-bonheur/0/1",
    "o": "Le Mondain",
    "c": "Le superflu, chose très nécessaire.",
    "x": "Éloge du luxe, de la mollesse et des plaisirs de la civilisation moderne contre les regrets de l’âge d’or et les prédicateurs de l’austérité. Mais Voltaire présuppose une harmonie entre le désir de bonheur et le monde.",
    "n": [
      "bonheur",
      "luxe",
      "progrès",
      "civilisation"
    ]
  },
  {
    "aid": "freud",
    "t": "Il n’est pas entré dans le plan de la création que l’homme soit heureux",
    "col": "humanite-faite-bonheur/1/0",
    "o": "Malaise dans la civilisation",
    "x": "Le principe de plaisir fixe le but de la vie, mais l’univers entier s’oppose à son programme : le principe de réalité dresse des obstacles. L’homme cherche à limiter la souffrance venue du corps, d’autrui et du monde (stupéfiants, maladie mentale).",
    "n": [
      "bonheur",
      "désir",
      "souffrance",
      "civilisation"
    ]
  },
  {
    "aid": "more",
    "nom": "Thomas More",
    "dates": "1478 – 1535",
    "courant": "Humanisme de la Renaissance",
    "intro": "L’Utopie : le bonheur collectif organisé.",
    "t": "L’Utopie : un bonheur collectif planifié",
    "col": "humanite-faite-bonheur/1/1",
    "o": "L’Utopie",
    "x": "Pour rendre tous les hommes heureux, il faut supprimer l’argent et planifier la vie de chacun. Les Utopiens ramènent toutes leurs actions au plaisir. Mais qu’est-ce qu’un bonheur imposé sans le consentement des individus ?",
    "n": [
      "bonheur",
      "utopie",
      "société",
      "politique"
    ]
  },
  {
    "aid": "cioran",
    "nom": "Cioran",
    "dates": "1911 – 1995",
    "courant": "Pessimisme, essai",
    "intro": "La critique des utopies.",
    "t": "L’utopie, hostile à l’anomalie",
    "col": "humanite-faite-bonheur/1/2",
    "o": "Histoire et utopie",
    "c": "On y est astreint à un bonheur fait d’idylles géométriques, d’extases réglementées.",
    "x": "L’utopie, hostile au difforme et à l’irrégulier, tend à l’homogène, à la répétition et à l’orthodoxie : elle fait du bonheur le produit d’une machine sociale et de l’homme un rouage.",
    "n": [
      "utopie",
      "bonheur",
      "individu"
    ]
  },
  {
    "aid": "pascal",
    "t": "Le divertissement, capacité d’auto-illusion",
    "col": "humanite-faite-bonheur/2/0",
    "o": "Pensées",
    "x": "L’homme prend l’objet de son agitation pour le bonheur afin de ne pas penser à sa misère. La critique du divertissement montre la vacuité des occupations humaines.",
    "n": [
      "bonheur",
      "divertissement",
      "condition humaine"
    ]
  },
  {
    "aid": "descartes",
    "t": "Le contentement de l’esprit ne dépend que de nous",
    "col": "humanite-faite-bonheur/2/1",
    "o": "Lettre à Élisabeth, 4 août 1645",
    "x": "Le bonheur ne dépend pas du rang ou de la richesse mais du bon usage de la raison et de la fermeté de la volonté. Il ne faut pas désirer ce qui est hors de notre pouvoir : maladies et infortunes sont aussi naturelles à l’homme que la santé.",
    "n": [
      "bonheur",
      "raison",
      "volonté",
      "désir"
    ]
  },
  {
    "aid": "gide",
    "nom": "André Gide",
    "dates": "1869 – 1951",
    "courant": "Littérature",
    "intro": "La ferveur et les nourritures terrestres.",
    "t": "La ferveur : le bonheur comme accueil",
    "col": "humanite-faite-bonheur/2/2",
    "o": "Les Nourritures terrestres",
    "x": "Remplacer les nourritures célestes par des nourritures terrestres : séparer chaque instant pour en faire une totalité de joie, s’émerveiller devant la diversité de la vie sans chercher à la dominer.",
    "n": [
      "bonheur",
      "désir",
      "présent"
    ]
  },
  {
    "aid": "thomas-aquin",
    "t": "L’homme, image imparfaite de Dieu",
    "col": "dieu-a-son-image/0/1",
    "o": "Somme théologique",
    "x": "Une image ne peut être égale à son modèle sans se confondre avec lui : l’homme, image de Dieu, lui est inférieur, ainsi qu’à l’ange. Place éminente et subordonnée à la fois dans la hiérarchie ontologique.",
    "n": [
      "Dieu",
      "ange",
      "religion",
      "échelle des êtres"
    ]
  },
  {
    "aid": "xenophane",
    "nom": "Xénophane",
    "dates": "v. 570 – 475 av. J.-C.",
    "courant": "Présocratique",
    "intro": "La critique de l’anthropomorphisme des dieux.",
    "t": "Si les bœufs avaient des mains, ils feraient des dieux à leur image",
    "col": "dieu-a-son-image/1/0",
    "o": "Silles",
    "c": "Les mortels s’imaginent que les dieux sont engendrés comme eux et qu’ils ont des vêtements, une voix et un corps semblables aux leurs.",
    "x": "Homère et Hésiode ont prêté aux dieux vols, adultères et tromperies. Xénophane ne nie pas les dieux, mais distingue la forme de la représentation, humaine, et le contenu divin.",
    "n": [
      "Dieu",
      "religion",
      "anthropocentrisme",
      "croyance"
    ]
  },
  {
    "aid": "feuerbach",
    "nom": "Feuerbach",
    "dates": "1804 – 1872",
    "courant": "Matérialisme, critique de la religion",
    "intro": "Dieu, projection de l’essence humaine.",
    "t": "Dieu, projection de l’essence humaine",
    "col": "dieu-a-son-image/1/1",
    "o": "L’Essence du christianisme",
    "c": "Telle est la pensée de l’homme, tels ses sentiments, tel son Dieu.",
    "x": "Les croyants adorent autre chose que ce qu’ils croient : l’homme fini et mortel projette hors de lui l’humanité, l’espèce, sous la forme d’un être supérieur. Dieu est une illusion, mais une divinisation nécessaire de l’espèce.",
    "n": [
      "Dieu",
      "religion",
      "aliénation",
      "humanité"
    ]
  },
  {
    "aid": "erasme",
    "t": "« L’homme est un dieu pour l’homme »",
    "col": "dieu-a-son-image/2/2",
    "o": "Adages",
    "x": "L’homme est capable du meilleur pour ses semblables et les générations suivantes. Être un dieu en ce sens figuré, ce n’est pas être objet d’un culte, mais incarner des valeurs (Fleming et la pénicilline).",
    "n": [
      "humanité",
      "religion",
      "altruisme"
    ]
  },
  {
    "aid": "smith",
    "t": "Nous nous adressons non à leur humanité, mais à leur égoïsme",
    "col": "insociable-sociabilite/0/1",
    "o": "Recherches sur la nature et les causes de la richesse des nations",
    "c": "Ce n’est pas de la bienveillance du boucher, du marchand de bière et du boulanger, que nous attendons notre dîner, mais bien du soin qu’ils apportent à leurs intérêts.",
    "x": "L’homme est l’animal qui échange. L’échange transforme la rivalité en concurrence utile et crée des liens plus solides que la philanthropie : l’intérêt du marchand produit la sociabilité.",
    "n": [
      "échange",
      "égoïsme",
      "société",
      "économie"
    ]
  },
  {
    "aid": "hobbes",
    "nom": "Hobbes",
    "dates": "1588 – 1679",
    "courant": "Philosophie politique, matérialisme",
    "intro": "L’homme n’est pas sociable par nature : il cherche son avantage et sa gloire.",
    "t": "Les « délices de la société » : railler les absents",
    "col": "insociable-sociabilite/1/0",
    "o": "Du citoyen, I",
    "x": "Les hommes ne sont pas philanthropes par nature : ils ne s’associent qu’en vue de leurs avantages, se plaisent à critiquer les absents et recherchent la gloire au détriment des autres. Un groupe se constitue toujours contre quelqu’un : la sociabilité dissimule une insociabilité latente.",
    "n": [
      "société",
      "égoïsme",
      "autrui",
      "conflit"
    ]
  },
  {
    "aid": "pascal",
    "t": "La comédie sociale : « nous aimons à être trompés, on nous trompe »",
    "col": "insociable-sociabilite/1/1",
    "o": "Pensées",
    "x": "L’amour-propre hait la vérité sur soi ; chacun la cache aux autres en se rendant agréable. La vie sociale est déguisement, mensonge et hypocrisie : la sociabilité repose sur des motifs antisociaux.",
    "n": [
      "société",
      "amour-propre",
      "vérité",
      "autrui"
    ]
  },
  {
    "aid": "rousseau",
    "t": "Amour de soi, pitié, amour-propre",
    "col": "insociable-sociabilite/2/0",
    "o": "Discours sur l’origine et les fondements de l’inégalité",
    "x": "L’homme n’est ni sociable ni insociable par nature. La pitié, identification à celui qui souffre, rend possible la relation à l’autre ; dans l’état social, l’amour de soi devient amour-propre, amour de son image aux yeux des autres, source de conflits.",
    "n": [
      "pitié",
      "autrui",
      "société",
      "nature"
    ]
  },
  {
    "aid": "tocqueville",
    "t": "L’individualisme démocratique",
    "col": "insociable-sociabilite/2/2",
    "o": "De la démocratie en Amérique, II, 2, 2",
    "c": "Non seulement la démocratie fait oublier à chaque homme ses aïeux, mais elle lui cache ses descendants et le sépare de ses contemporains.",
    "x": "L’égoïsme est un vice du cœur ; l’individualisme naît de l’égalisation des conditions, qui permet à chacun de se suffire et le replie sur soi. Nouvelle insociabilité, qui menace l’esprit civique : il faut des associations.",
    "n": [
      "individu",
      "démocratie",
      "société",
      "égalité"
    ]
  },
  {
    "aid": "thomas-aquin",
    "t": "L’homme agit par un jugement libre",
    "col": "liberte-essence-homme/0/0",
    "o": "Somme théologique, I, q. 83, a. 1",
    "c": "L’homme est libre : sans quoi conseils, exhortations, préceptes, interdictions, récompenses et châtiments seraient vains.",
    "x": "La pierre agit sans discernement, la brebis qui fuit le loup par un discernement naturel ; l’homme agit par un jugement de la raison, qui peut faire des choix opposés dans le domaine contingent. La liberté découle de la raison.",
    "n": [
      "liberté",
      "raison",
      "animal",
      "jugement"
    ]
  },
  {
    "aid": "descartes",
    "t": "La liberté d’indifférence, plus bas degré de la liberté",
    "col": "liberte-essence-homme/0/1",
    "o": "Méditations métaphysiques, IV",
    "x": "L’erreur naît de ce que la volonté infinie dépasse l’entendement fini. Choisir sans raison est le plus bas degré de la liberté humaine ; on est libre en suivant la lumière de la raison. La volonté illimitée traduit sur un mode déficient l’infinité divine.",
    "n": [
      "liberté",
      "volonté",
      "Dieu",
      "finitude"
    ]
  },
  {
    "aid": "descartes",
    "t": "Le roi et les duellistes : liberté et prescience divine",
    "col": "liberte-essence-homme/0/2",
    "o": "Lettre à Élisabeth, janvier 1646",
    "x": "Un roi qui défend les duels peut faire se rencontrer deux ennemis sans les contraindre à se battre. Ainsi Dieu connaît et veut d’avance nos choix sans nous y contraindre (volonté absolue / volonté relative). Mais l’humanité est-elle alors maîtresse de son destin ?",
    "n": [
      "liberté",
      "Dieu",
      "déterminisme"
    ]
  },
  {
    "aid": "spinoza",
    "t": "La « libre nécessité »",
    "col": "liberte-essence-homme/1/0",
    "o": "Lettre à Schuller",
    "c": "Les hommes ont conscience de leurs appétits et ignorent les causes qui les déterminent.",
    "x": "La pierre consciente croirait choisir de rouler. Est libre ce qui agit par la seule nécessité de sa nature : l’homme se libère en comprenant les causes qui le font agir (l’alcoolique doit comprendre ce qui le pousse à boire).",
    "n": [
      "liberté",
      "déterminisme",
      "nature",
      "connaissance"
    ]
  },
  {
    "aid": "nietzsche",
    "t": "Cause et effet, fictions conventionnelles",
    "col": "liberte-essence-homme/1/1",
    "o": "Par-delà bien et mal, § 21",
    "x": "Libre arbitre et déterminisme reposent sur un usage naïf de la causalité. Il y a de la mégalomanie à s’imputer tout ce qui vient du monde et des ancêtres. La liberté est remplacée par la volonté forte, maîtrise hiérarchique des pulsions. Objection : la disparition du lexique de la liberté dissout la dignité.",
    "n": [
      "liberté",
      "volonté",
      "déterminisme",
      "pulsion"
    ]
  },
  {
    "aid": "pic",
    "t": "L’homme, « œuvre indistinctement imagée »",
    "col": "liberte-essence-homme/2/0",
    "o": "De la dignité de l’homme",
    "x": "L’homme, oublié par Épiméthée et fait à l’image de Dieu, a une nature incomplète : il peut dégénérer en formes bestiales ou se régénérer en formes divines. La liberté est dans sa définition même : il doit achever la création.",
    "n": [
      "liberté",
      "dignité",
      "perfectibilité",
      "animal"
    ]
  },
  {
    "aid": "rousseau",
    "t": "Contre Grotius : l’homme est libre par nature",
    "col": "liberte-essence-homme/2/1",
    "o": "Du contrat social, I, 4",
    "x": "Aux conventions qui codifient l’esclavage, Rousseau oppose la liberté naturelle : se faire esclave, c’est devenir une chose, ce qui contredit l’essence de l’homme. Tout pouvoir qui limite la liberté doit dès lors se justifier.",
    "n": [
      "liberté",
      "esclavage",
      "droit",
      "dignité"
    ]
  },
  {
    "aid": "sartre",
    "t": "La liberté comme antiphysis : l’homme n’a pas d’essence",
    "col": "liberte-essence-homme/2/2",
    "o": "L’Être et le néant",
    "x": "Le pour-soi est arrachement permanent à l’en-soi : l’essence de l’homme est de ne pas en avoir, l’humanité est le produit de son activité. Mais comment concilier cette liberté absolue avec la liberté en situation ? La Critique de la raison dialectique en fera une conquête collective.",
    "n": [
      "liberté",
      "existence",
      "essence",
      "histoire"
    ]
  },
  {
    "aid": "ovide",
    "t": "Le déluge de Deucalion et Pyrrha",
    "col": "nature-horreur-humanite/0/0",
    "o": "Métamorphoses, I",
    "x": "Les dieux anéantissent par un déluge l’humanité criminelle. Le mythe exprime la subordination de l’humanité au cosmos et attribue à la nature, instrument des dieux, une intention punitive.",
    "n": [
      "mythe",
      "nature",
      "dieux",
      "origine"
    ]
  },
  {
    "aid": "lucrece",
    "t": "La peste d’Athènes : une nature sans finalité",
    "col": "nature-horreur-humanite/0/1",
    "o": "De la nature, VI",
    "x": "D’après Thucydide, Lucrèce décrit la peste sans autre cause que naturelle. L’adaptation n’est pas la finalité : la nature ne veut rien, mais la mort aveugle (« mort immortelle ») montre l’absence d’harmonie entre l’homme et la nature.",
    "n": [
      "nature",
      "finalité",
      "mort",
      "maladie"
    ]
  },
  {
    "aid": "malebranche",
    "nom": "Malebranche",
    "dates": "1638 – 1715",
    "courant": "Cartésianisme, occasionnalisme",
    "intro": "La nature réglée par les lois générales voulues par Dieu.",
    "t": "Les lois générales de la nature ne souffrent pas d’exception",
    "col": "nature-horreur-humanite/1/0",
    "o": "Traité de la nature et de la grâce",
    "x": "Tout dans la nature, l’homme compris, est déterminé par les lois générales du mouvement et de l’union de l’âme et du corps, fixées par Dieu. Seul le miracle y fait exception : une hostilité de la nature envers l’homme est inconcevable.",
    "n": [
      "nature",
      "Dieu",
      "loi",
      "déterminisme"
    ]
  },
  {
    "aid": "montaigne",
    "t": "La leçon des paysans devant la mort",
    "col": "nature-horreur-humanite/1/1",
    "o": "Essais, III, 12, « De la physionomie »",
    "x": "Les paysans acceptent la mort avec courage et silence, sans avoir lu Cicéron : la nature a mis en nous de quoi affronter les grandes épreuves. Il faut suivre ses leçons sur le plaisir et la souffrance.",
    "n": [
      "nature",
      "mort",
      "sagesse",
      "stoïcisme"
    ]
  },
  {
    "aid": "voltaire",
    "t": "Contre « Tout est bien » : le désastre de Lisbonne",
    "col": "nature-horreur-humanite/1/2",
    "o": "Poème sur le désastre de Lisbonne, Préface",
    "c": "Nous ne sommes donc que des roues qui servent à faire jouer la grande machine.",
    "x": "L’optimisme métaphysique justifie chaque mal par l’ordre général. Le tremblement de terre de Lisbonne montre qu’on ne peut passer la souffrance par pertes et profits ni se représenter la nature comme un tableau harmonieux.",
    "n": [
      "mal",
      "nature",
      "Dieu",
      "souffrance"
    ]
  },
  {
    "aid": "buffon",
    "t": "La terreur des premiers hommes devant la nature",
    "col": "nature-horreur-humanite/2/0",
    "o": "Les Époques de la nature",
    "x": "Les premiers hommes, terrifiés par les volcans, imaginaient des fables ; par l’outil, l’humanité a fini par intégrer la nature à son activité. L’horreur a changé de camp, mais la terreur initiale a forcé l’homme à agir.",
    "n": [
      "nature",
      "peur",
      "technique",
      "mythe"
    ]
  },
  {
    "aid": "sartre",
    "t": "« La nature a horreur de l’homme »",
    "col": "nature-horreur-humanite/2/1",
    "o": "Les Mouches",
    "c": "Car je suis un homme, Jupiter, et chaque homme doit inventer son chemin. La nature a horreur de l’homme.",
    "x": "Oreste rejette l’ordre des choses de Jupiter : l’humanité n’est pas une espèce naturelle, elle se définit par la négation du donné. La liberté fait de l’homme une écharde dans la chair de la nature.",
    "n": [
      "liberté",
      "nature",
      "dieux",
      "existence"
    ]
  },
  {
    "aid": "hamayon",
    "nom": "Roberte Hamayon",
    "dates": "née en 1939",
    "courant": "Anthropologie",
    "intro": "Le chamanisme de chasse sibérien.",
    "t": "Le chamanisme de chasse : négocier avec l’âme des animaux",
    "col": "science-bonheur/0/0",
    "o": "La Chasse à l’âme (1990)",
    "x": "Chez les Évenks de Sibérie, les animaux ont une âme comme les hommes ; les tuer rompt un équilibre que le chamane compense par un échange avec leurs esprits. Le désenchantement de la nature par la science rend cette négociation inutile.",
    "n": [
      "animal",
      "religion",
      "échange",
      "nature"
    ]
  },
  {
    "aid": "kant",
    "t": "Le bonheur, concept indéterminé",
    "col": "science-bonheur/0/2",
    "o": "Fondements de la métaphysique des mœurs, II",
    "c": "Le concept de bonheur est un concept si indéterminé, que, malgré le désir qu’a tout homme d’arriver à être heureux, personne ne peut jamais dire en termes précis et cohérents ce que véritablement il désire et il veut.",
    "x": "Le bonheur suppose un maximum de bien-être présent et futur, qui exigerait l’omniscience : richesse, savoir, longue vie, santé peuvent se retourner contre nous. A fortiori, nul ne peut définir le bonheur de l’humanité.",
    "n": [
      "bonheur",
      "raison",
      "désir",
      "finitude"
    ]
  },
  {
    "aid": "russell",
    "t": "De la connaissance-amour à la connaissance-pouvoir",
    "col": "science-bonheur/1/0",
    "o": "L’Esprit scientifique et la science dans le monde moderne",
    "c": "La science a peu à peu substitué à la connaissance-amour la connaissance-pouvoir.",
    "x": "L’amant de la nature est devenu son tyran : plus la substitution est complète, plus la science devient « sadique ». Les valeurs humaines sont indépendantes de la science, qui doit rester un moyen.",
    "n": [
      "science",
      "pouvoir",
      "nature",
      "technique"
    ]
  },
  {
    "aid": "rousseau",
    "t": "Les sciences et les arts corrompent les mœurs",
    "col": "science-bonheur/1/1",
    "o": "Discours sur les sciences et les arts (1750)",
    "c": "La nature a voulu vous préserver de la science, comme une mère arrache une arme dangereuse des mains de son enfant.",
    "x": "Les sciences et les arts étendent « des guirlandes de fleurs sur les chaînes de fer » des hommes. Chaque science naît d’un vice ; le luxe et l’oisiveté qui les accompagnent dissolvent les mœurs. Le progrès des sciences n’est pas celui des mœurs.",
    "n": [
      "science",
      "morale",
      "progrès",
      "luxe"
    ]
  },
  {
    "aid": "adorno",
    "nom": "Adorno et Horkheimer",
    "dates": "1903 – 1969 / 1895 – 1973",
    "courant": "École de Francfort",
    "intro": "La critique de la raison instrumentale et de l’industrie culturelle.",
    "t": "L’industrie culturelle, bonheur frelaté de la société de masse",
    "col": "science-bonheur/2/0",
    "o": "La Dialectique de la raison",
    "x": "La raison qui devait émanciper l’homme de la nature est devenue domination de l’homme. L’industrie culturelle distribue un divertissement standardisé qui fait accepter un monde administré ; même la chanson engagée peut être absorbée.",
    "n": [
      "science",
      "culture",
      "bonheur",
      "domination"
    ]
  },
  {
    "aid": "arendt",
    "t": "Une société de travailleurs sans travail",
    "col": "science-bonheur/2/1",
    "o": "Condition de l’homme moderne, prologue",
    "x": "L’automatisation va libérer l’humanité du fardeau du travail, mais une société de travailleurs ne sait plus rien des activités plus hautes : « une société de travailleurs sans travail […]. On ne peut rien imaginer de pire. »",
    "n": [
      "travail",
      "technique",
      "science"
    ]
  },
  {
    "aid": "flaubert",
    "nom": "Flaubert",
    "dates": "1821 – 1880",
    "courant": "Littérature",
    "intro": "« À mesure que l’humanité se perfectionne, l’homme se dégrade. »",
    "t": "« À mesure que l’humanité se perfectionne, l’homme se dégrade »",
    "col": "science-bonheur/2/2",
    "o": "Lettre à Louise Colet, 8 octobre 1852",
    "x": "Les sociétés de l’avenir, organisées comme des mécaniques, n’auront plus besoin d’âme ni de vertu. Le bonheur du tout n’est pas celui de la partie.",
    "n": [
      "progrès",
      "individu",
      "bonheur",
      "morale"
    ]
  },
  {
    "aid": "platon",
    "t": "Calliclès : laisser aller ses passions",
    "col": "bonheur-se-mesure/0/2",
    "o": "Gorgias",
    "x": "Selon Calliclès, le bonheur consiste à laisser croître ses passions et à les assouvir avec courage et intelligence ; la masse, incapable de vivre ainsi, loue la tempérance et la justice par faiblesse. Un tel bonheur n’est pas partageable.",
    "n": [
      "bonheur",
      "désir",
      "justice",
      "passions"
    ]
  },
  {
    "aid": "epicure",
    "nom": "Épicure",
    "dates": "341 – 270 av. J.-C.",
    "courant": "Épicurisme",
    "intro": "Le bonheur par la mesure des désirs.",
    "t": "La mesure des désirs, condition du bonheur",
    "col": "bonheur-se-mesure/1/0",
    "o": "Lettre à Ménécée",
    "c": "Le plaisir est principe et fin de la vie bienheureuse.",
    "x": "Il faut distinguer les désirs naturels et nécessaires, naturels seulement, et vains, pour rapporter tout choix à la santé du corps et à l’absence de trouble de l’âme. Le sage calcule les plaisirs et les peines et peut choisir une souffrance en vue d’un plaisir plus grand.",
    "n": [
      "bonheur",
      "désir",
      "plaisir",
      "sagesse"
    ]
  },
  {
    "aid": "mill",
    "nom": "John Stuart Mill",
    "dates": "1806 – 1873",
    "courant": "Utilitarisme",
    "intro": "Le plus grand bonheur du plus grand nombre, en quantité et en qualité.",
    "t": "Le plus grand bonheur total et général",
    "col": "bonheur-se-mesure/1/1",
    "o": "L’Utilitarisme",
    "x": "La fin dernière est une existence aussi exempte que possible de douleurs et riche en jouissances, en quantité et en qualité ; la qualité se juge par la préférence de ceux qui ont l’expérience des deux plaisirs. Le législateur réduit la souffrance du plus grand nombre.",
    "n": [
      "bonheur",
      "utilitarisme",
      "politique",
      "plaisir"
    ]
  },
  {
    "aid": "bentham",
    "nom": "Jeremy Bentham",
    "dates": "1748 – 1832",
    "courant": "Utilitarisme",
    "intro": "Le calcul des plaisirs et des peines.",
    "t": "Le calcul des plaisirs et des peines",
    "col": "bonheur-se-mesure/1/1",
    "o": "Introduction aux principes de morale et de législation",
    "x": "Sept critères mesurent plaisirs et peines : intensité, durée, certitude, proximité, fécondité, pureté, portée. Objection : le calcul suppose des unités homogènes, et l’absence de souffrance n’est pas un plaisir positif.",
    "n": [
      "bonheur",
      "utilitarisme",
      "plaisir",
      "souffrance"
    ]
  },
  {
    "aid": "baudelaire",
    "nom": "Baudelaire",
    "dates": "1821 – 1867",
    "courant": "Poésie",
    "intro": "Contre l’idée moderne de progrès.",
    "t": "Le progrès, « fanal obscur »",
    "col": "bonheur-se-mesure/1/2",
    "o": "Curiosités esthétiques",
    "x": "L’idée de progrès jette des ténèbres sur la connaissance, décharge chacun de son devoir et confond l’ordre matériel (vapeur, électricité, gaz) et l’ordre spirituel. Les progrès de la civilisation n’épargnent pas aux individus leurs souffrances.",
    "n": [
      "progrès",
      "morale",
      "bonheur"
    ]
  },
  {
    "aid": "kant",
    "t": "Le paternalisme, « le plus grand despotisme »",
    "col": "bonheur-se-mesure/2/1",
    "o": "Théorie et pratique",
    "c": "Personne ne peut me conduire à être heureux à sa manière.",
    "x": "Chacun cherche son bonheur comme il l’entend, sans nuire à la liberté d’autrui. Un gouvernement qui traite les sujets en enfants mineurs pour faire leur bonheur supprime toute liberté : on peut garantir les conditions du bonheur, non le bonheur lui-même.",
    "n": [
      "bonheur",
      "liberté",
      "politique",
      "droit"
    ]
  },
  {
    "aid": "freud",
    "t": "Le bonheur, phénomène épisodique",
    "col": "bonheur-se-mesure/2/2",
    "o": "Malaise dans la civilisation",
    "c": "Nous sommes ainsi faits que seul le contraste est capable de nous dispenser une jouissance intense.",
    "x": "Le bonheur naît de la satisfaction soudaine d’une tension et n’est qu’épisodique ; la souffrance menace du corps, du monde et des autres. La société exige que nous soyons mesurés : toute mesure est une souffrance.",
    "n": [
      "bonheur",
      "souffrance",
      "désir",
      "société"
    ]
  },
  {
    "aid": "montaigne",
    "t": "L’inconstance de nos actions : pas de « caractère universel »",
    "col": "on-devient-humain/0/0",
    "o": "Essais, II, 1, « De l’inconstance de nos actions »",
    "x": "Nos actions se contredisent au point de sembler venir de fonds différents (Néron pleurant en signant une condamnation à mort). Les auteurs veulent faire de nous un composé solide et stable selon un patron universel : mais chacun réalise son humanité par une individualité qui varie.",
    "n": [
      "inconstance",
      "individu",
      "universel",
      "identité"
    ]
  },
  {
    "aid": "comte",
    "t": "« Il n’y a de réel que l’Humanité »",
    "col": "on-devient-humain/1/2",
    "o": "Système de politique positive, conclusion",
    "c": "L’homme proprement dit n’est qu’une pure abstraction : il n’y a de réel que l’HUMANITÉ.",
    "x": "Pour Comte, l’individu n’existe pas réellement : seul existe le Grand-Être. Paradoxe : l’Humanité est faite d’individus dont d’autres cerveaux individuels se souviennent.",
    "n": [
      "individu",
      "humanité",
      "société",
      "mémoire"
    ]
  },
  {
    "aid": "palante",
    "nom": "Georges Palante",
    "dates": "1862 – 1925",
    "courant": "Individualisme",
    "intro": "La sensibilité individualiste contre le grégarisme.",
    "t": "La sensibilité individualiste",
    "col": "on-devient-humain/2/1",
    "o": "La Sensibilité individualiste",
    "x": "Devenir un être humain, c’est refuser le conformisme social : besoin d’indépendance, de sincérité, sentiment de la barrière entre les moi. Ce n’est ni narcissisme ni égoïsme, mais amour de la différence en soi et chez les autres.",
    "n": [
      "individu",
      "singularité",
      "société",
      "liberté"
    ]
  },
  {
    "aid": "durkheim",
    "t": "Le culte de l’individu, représentant de l’humanité",
    "col": "on-devient-humain/2/0",
    "o": "« L’individualisme et les intellectuels » (1898)",
    "x": "Pour les modernes, l’individu a une valeur sacrée : il est à la fois infiniment lui-même et représentant de l’humanité. Reste à articuler le singulier et l’universel.",
    "n": [
      "individu",
      "religion",
      "humanité",
      "dignité"
    ]
  },
  {
    "aid": "leibniz",
    "t": "Le principe des indiscernables",
    "col": "homme-unique/0/0",
    "o": "Discours de métaphysique",
    "x": "Corollaire du principe de raison : il n’y a pas dans le monde deux êtres absolument identiques, sans quoi Dieu n’aurait pas de raison de les traiter différemment. Chaque individu est unique par sa notion complète ; le monde serait autre si un seul grain de poussière manquait.",
    "n": [
      "individu",
      "singularité",
      "identité",
      "Dieu"
    ]
  },
  {
    "aid": "rousseau",
    "t": "« L’amour de soi-même est toujours bon »",
    "col": "homme-unique/0/1",
    "o": "Émile, IV",
    "c": "L’amour de soi-même est toujours bon, et toujours conforme à l’ordre.",
    "x": "Chacun est chargé de sa propre conservation et doit y veiller sans cesse. Passion naturelle, qui ne vient pas de l’imitation, elle s’étend à ceux qui nous secourent.",
    "n": [
      "moi",
      "nature",
      "passions",
      "individu"
    ]
  },
  {
    "aid": "ovide",
    "t": "Narcisse et Écho : l’aveuglement à l’altérité",
    "col": "homme-unique/0/2",
    "o": "Métamorphoses, III",
    "x": "Écho ne peut que répéter la parole d’autrui ; Narcisse ne voit l’autre que comme une image de soi qu’il ne reconnaît pas. Sa tragédie n’est pas l’amour de soi, mais l’aveuglement à l’altérité des autres.",
    "n": [
      "moi",
      "autrui",
      "altérité",
      "mythe"
    ]
  },
  {
    "aid": "montesquieu",
    "nom": "Montesquieu",
    "dates": "1689 – 1755",
    "courant": "Lumières",
    "intro": "Homme avant d’être Français.",
    "t": "« Je suis nécessairement homme et je ne suis Français que par hasard »",
    "col": "homme-unique/1/1",
    "o": "Pensées",
    "x": "Si une chose utile à ma nation était ruineuse à une autre, je ne la proposerais pas : l’universel, le genre humain, l’emporte sur les appartenances particulières.",
    "n": [
      "universel",
      "humanité",
      "nation",
      "cosmopolitisme"
    ]
  },
  {
    "aid": "nietzsche",
    "t": "La conscience, réseau de communications d’homme à homme",
    "col": "homme-unique/1/2",
    "o": "Le Gai Savoir, § 354",
    "x": "La conscience s’est développée parce que l’homme, l’animal le plus exposé, devait se rendre intelligible pour obtenir aide et protection. Elle n’exprime pas mon unité individuelle, mais intériorise la morale du troupeau.",
    "n": [
      "conscience",
      "langage",
      "individu",
      "société"
    ]
  },
  {
    "aid": "chateaubriand",
    "nom": "Chateaubriand",
    "dates": "1768 – 1848",
    "courant": "Romantisme",
    "intro": "La solitude de René.",
    "t": "La solitude de René, une impasse",
    "col": "homme-unique/2/0",
    "o": "René",
    "c": "Levez-vous vite, orages désirés, qui devez emporter René dans les espaces d’une autre vie !",
    "x": "L’homme seul ne découvre pas son individualité mais sa précarité, un ennui morne et une agitation stérile : il a besoin des autres pour se découvrir dans son unité.",
    "n": [
      "individu",
      "solitude",
      "autrui"
    ]
  },
  {
    "aid": "palante",
    "t": "La haine de l’unanimisme",
    "col": "homme-unique/2/1",
    "o": "La Sensibilité individualiste",
    "x": "L’individualiste aime la différence en soi et chez les autres, contre une sensibilité « chrétienne, humanitaire, solidariste et démocratique » qui voudrait effacer les distinctions entre les moi, et contre le dressage social.",
    "n": [
      "individu",
      "singularité",
      "société"
    ]
  },
  {
    "aid": "montaigne",
    "t": "« Je ne peins pas l’être. Je peins le passage »",
    "col": "homme-unique/2/2",
    "o": "Essais, III, 2, « Du repentir »",
    "x": "Le moi change de jour en jour, de minute en minute ; l’âme est « toujours en apprentissage et en épreuve ». Cette diversité interne rattache à l’humanité et rend sensible à la différence des autres.",
    "n": [
      "moi",
      "inconstance",
      "identité",
      "temps"
    ]
  }
];
