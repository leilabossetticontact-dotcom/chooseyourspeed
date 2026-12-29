// LES INFOS SUR LES 13 ŒUVRES : l'identité (première page) et les petits boutons (page de l'œuvre).
// L'identité vient des sites des musées, vérifiée en décembre 2026. Les textes viennent des notes de cours.
const IDENTITE = [['auteur', 'Auteur'], ['annee', 'Date'], ['technique', 'Technique'], ['medium', 'Médium et support'], ['dimensions', 'Dimensions'], ['lieu', 'Où la voir']];
const BOUTONS = [['id', 'Identité'], ['contexte', 'Contexte'], ['commande', 'Commande'], ['artiste', 'Artiste'], ['regarder', 'À regarder'], ['sens', 'Sens'], ['anecdote', 'Anecdote']];
const VAN_EYCK = "Jan van Eyck naît vers 1390 et meurt à Bruges en 1441. Il est peintre de cour du duc de Bourgogne, Philippe le Bon. Le duc lui confie aussi des voyages et des missions diplomatiques.\n\nIl n'invente pas la peinture à l'huile, mais il la perfectionne. Il pose de fines couches transparentes, les glacis. Il signe ses œuvres : l'artiste n'est plus un simple artisan.";
const INFOS = {
  giotto: {
    auteur: "Giotto di Bondone", annee: "vers 1303-1305", technique: "Fresque", medium: "Pigments sur enduit, à même le mur", dimensions: "environ 200 × 185 cm", lieu: "Chapelle Scrovegni, Padoue (toujours à son emplacement d'origine)",
    contexte: "Au début du XIVe siècle, la peinture italienne s'éloigne peu à peu du modèle byzantin. Les ordres mendiants, surtout les franciscains, veulent une foi plus simple et plus proche des gens.\n\nLa scène n'est pas racontée directement dans les Évangiles. Elle vient de l'art byzantin et des textes de dévotion du Moyen Âge. Le but est d'aider le fidèle à partager la douleur de Marie.",
    commande: "Enrico Scrovegni, un riche banquier de Padoue, fait construire la chapelle vers 1300-1305, sur le site d'une arène romaine.\n\nOn pense souvent qu'il voulait racheter la richesse de sa famille, liée à l'usure. La chapelle sert donc à sauver son âme et à montrer son rang.\n\nLes fresques racontent la vie de Marie, puis celle du Christ, en bandes superposées. Un Jugement dernier occupe le mur de l'entrée.",
    artiste: "Giotto naît vers 1267, près de Florence, et meurt en 1337. Il travaille à Florence, à Padoue et dans d'autres villes d'Italie. On lui attribue aussi des fresques à Assise, mais les spécialistes en discutent.\n\nIl donne du poids aux corps, de l'espace aux scènes et des émotions aux visages. Vasari voit en lui celui qui fait renaître la peinture.",
    regarder: "La ligne du rocher descend vers les visages de Marie et du Christ : elle conduit le regard.\n\nDes figures assises de dos nous placent dans le cercle du deuil.\n\nMarie serre son fils contre elle. Jean écarte les bras en arrière. Une femme tient les pieds du Christ.\n\nDans le ciel bleu, chaque ange pleure à sa manière.",
    sens: "La même douleur traverse la terre et le ciel : le deuil devient universel.\n\nLe Christ est posé à même le sol, dans un décor très simple. On peut y voir l'idéal de pauvreté des franciscains.\n\nL'arbre sec renforce l'idée de mort. L'émotion devient un chemin vers la foi."
  },
  rolin: {
    auteur: "Jan van Eyck", annee: "vers 1435", technique: "Peinture à l'huile", medium: "Huile sur panneau de chêne", dimensions: "66 × 62 cm", lieu: "Musée du Louvre, Paris (aile Richelieu, salle 818)",
    contexte: "Au XVe siècle, la Flandre fait partie des terres du duc de Bourgogne. La cour est très riche et attire les artistes.\n\nLa prière devient plus personnelle. On lit et on médite chez soi, devant une image : c'est la dévotion privée.",
    commande: "Le commanditaire est Nicolas Rolin, chancelier du duc de Bourgogne et homme très puissant. Il fonde aussi l'hôpital de Beaune.\n\nLe panneau est petit, on peut le transporter. Il servait sans doute à prier, puis à garder sa mémoire après sa mort. Au XVIIIe siècle, on le voit dans l'église Notre-Dame-du-Châtel, à Autun. Il entre au Louvre en 1800.",
    artiste: VAN_EYCK,
    regarder: "À gauche, Rolin prie devant un livre ouvert. À droite, la Vierge présente l'Enfant, et un ange tient une couronne.\n\nTrois arcades ouvrent sur un paysage minuscule et très précis. Un fleuve sépare la ville en deux, et un pont relie les rives.\n\nAu fond, deux petits personnages de dos regardent le paysage, comme nous. Le carrelage conduit l'œil vers eux.",
    sens: "Rolin est seul face à la Vierge, sans saint pour le présenter. Il a presque la même taille qu'elle : c'est audacieux.\n\nÀ gauche, le monde des hommes. À droite, le monde sacré. Le pont du paysage est comme la prière : il relie les deux.\n\nRolin ne lit plus : la scène est peut-être la vision née de sa méditation."
  },
  arnolfini: {
    auteur: "Jan van Eyck", annee: "1434", technique: "Peinture à l'huile", medium: "Huile sur panneau de chêne", dimensions: "82,2 × 60 cm", lieu: "National Gallery, Londres (en ce moment dans l'exposition « Van Eyck: The Portraits », jusqu'au 11 avril 2027)",
    contexte: "Bruges est alors une grande ville de commerce. Des marchands et des banquiers italiens s'y installent.\n\nLa bourgeoisie veut elle aussi se faire peindre. Le portrait devient plus laïc : avant, un couple apparaît souvent à genoux, dans un tableau religieux. Ici, les époux sont le vrai sujet.",
    commande: "Le tableau montre sans doute Giovanni Arnolfini, un marchand italien installé à Bruges, avec sa femme. Leur identité exacte est encore discutée.\n\nIls sont dans une chambre riche, avec un lustre, des fourrures et des oranges. Le portrait montre leur réussite.",
    artiste: VAN_EYCK,
    regarder: "Le miroir bombé montre le couple de dos et deux personnes qui entrent. L'une est peut-être le peintre. Autour, dix petites scènes racontent la Passion du Christ.\n\nAu-dessus, on lit en latin « Jan van Eyck fut ici, 1434 ».\n\nLes glacis rendent la fourrure, le métal et les poils du chien.\n\nLa perspective est faite à l'œil : il y a plusieurs points de fuite.",
    sens: "Le chien peut évoquer la fidélité, les oranges la prospérité, la Passion la foi. Il faut rester prudent : tous les objets n'ont pas forcément un sens caché.\n\nPanofsky y voit un mariage devant témoins. Cette idée est célèbre, mais elle est aujourd'hui discutée.\n\nEn signant au centre du mur, l'artiste affirme aussi sa place."
  },
  raphael: {
    auteur: "Raphaël (Raffaello Sanzio)", annee: "1504", technique: "Peinture à l'huile", medium: "Huile sur panneau de bois", dimensions: "170 × 118 cm", lieu: "Pinacothèque de Brera, Milan (salle 24)",
    contexte: "On est au début de la Haute Renaissance. Les peintres cherchent l'harmonie, la clarté et une perspective parfaite.\n\nLe Pérugin, le maître de Raphaël, peint le même sujet entre 1500 et 1504, pour Pérouse. Son tableau est aujourd'hui à Caen.",
    commande: "La famille Albizzini commande ce retable pour l'église San Francesco, à Città di Castello.\n\nRaphaël a une vingtaine d'années. Il signe et date l'œuvre sur le temple, bien au centre.",
    artiste: "Raphaël naît à Urbino en 1483. Il se forme auprès du Pérugin, puis travaille à Florence.\n\nEn 1508, il part à Rome, où il travaille pour le pape Jules II. Il meurt en 1520, à 37 ans.",
    regarder: "Raphaël garde le schéma du Pérugin : la scène devant, le temple au fond.\n\nMais ses personnages forment un arc de cercle au lieu d'une ligne droite. Les gestes sont plus fluides et plus naturels.\n\nLes lignes du dallage mènent au temple, plus ample et plus aéré. Les couleurs franches se répondent.",
    sens: "Joseph passe l'anneau au doigt de Marie, devant le grand prêtre. Son bâton a fleuri : c'est le signe que Dieu l'a choisi.\n\nLe tableau montre aussi un élève qui imite son maître et le dépasse déjà."
  },
  leonard: {
    auteur: "Léonard de Vinci", annee: "vers 1503-1519", technique: "Peinture à l'huile, avec sfumato", medium: "Huile sur panneau de peuplier", dimensions: "168 × 130 cm (le panneau a été élargi : 113 cm à l'origine)", lieu: "Musée du Louvre, Paris (Grande Galerie, salle 710)",
    contexte: "Léonard commence le tableau vers 1503, à Florence. Il le garde avec lui et y travaille jusqu'à sa mort, en 1519, en France.\n\nÀ cette époque, les princes se disputent les grands artistes. Léonard va de cour en cour, puis rejoint François Ier.",
    commande: "Le commanditaire n'est pas certain. Le cours propose Louis XII : sa fille s'appelle Claude et sa femme Anne de Bretagne, ce qui expliquerait le choix de sainte Anne.\n\nLéonard ne livre jamais le tableau. Il reste inachevé et entre ensuite dans les collections royales.",
    artiste: "Léonard naît à Vinci, près de Florence, en 1452. Il se forme dans l'atelier de Verrocchio. Il travaille à Florence, à Milan, à Rome, puis en France. Il meurt à Amboise en 1519.\n\nIl est aussi savant et ingénieur. Pour lui, peindre est une recherche qui ne s'arrête jamais.",
    regarder: "Les trois personnages et l'agneau forment une pyramide. Marie est assise sur les genoux de sa mère et se penche vers Jésus.\n\nLes contours sont fondus, comme dans une fumée : c'est le sfumato, obtenu par de très fins glacis.\n\nAu loin, les montagnes deviennent bleues et floues : c'est la perspective atmosphérique.",
    sens: "L'agneau annonce le sacrifice du Christ. Marie semble vouloir retenir son fils.\n\nLes gestes s'enchaînent sur trois générations. Ils expriment l'Incarnation, c'est-à-dire Dieu fait homme.\n\nAvant, le groupe était souvent raide et vu de face. Ici, il devient une famille vivante."
  },
  parmigianino: {
    auteur: "Parmigianino (Francesco Mazzola)", annee: "vers 1523-1524", technique: "Peinture à l'huile", medium: "Huile sur bois de peuplier bombé", dimensions: "24,4 cm de diamètre", lieu: "Kunsthistorisches Museum, Vienne (cabinet 3)",
    contexte: "Après Raphaël, de jeunes artistes s'éloignent de la proportion idéale. Ils aiment la surprise, l'élégance et la virtuosité : c'est le maniérisme.\n\nL'artiste veut aussi être reconnu comme un créateur, et non comme un artisan.",
    commande: "Personne ne commande ce tableau. Parmigianino a une vingtaine d'années et veut montrer son talent.\n\nD'après Vasari, il l'emporte à Rome et l'offre au pape Clément VII, pour obtenir des commandes. C'est un peu sa carte de visite.",
    artiste: "Son vrai nom est Francesco Mazzola. Il naît à Parme en 1503, d'où son surnom, et meurt en 1540.\n\nIl travaille aussi à Rome et à Bologne. Son style est élégant, étiré et très intellectuel. Il peint aussi La Madone au long cou.",
    regarder: "Le panneau est vraiment bombé, comme le miroir. Les glacis très fins lui donnent un effet brillant.\n\nLa main, tout près du miroir, paraît énorme. La fenêtre et le plafond se courbent.\n\nAu centre, le visage reste régulier et gracieux.",
    sens: "La main est l'outil de l'artiste : il la met au premier plan, avec fierté.\n\nIl choisit la déformation au lieu de la proportion idéale. C'est un jeu entre le vrai et l'illusion : on croit regarder un miroir.\n\nVasari dit qu'il ressemble plus à un ange qu'à un homme."
  },
  titien: {
    auteur: "Titien (Tiziano Vecellio)", annee: "vers 1553-1554", technique: "Peinture à l'huile", medium: "Huile sur toile", dimensions: "186 × 207 cm", lieu: "Musée du Prado, Madrid (salle 44)",
    contexte: "À Venise, au XVIe siècle, les peintres donnent la première place à la couleur, à la lumière et à la matière.\n\nLes princes aiment les sujets mythologiques. Ils permettent de montrer sa culture, et aussi de peindre des nus.",
    commande: "Titien peint ce tableau pour le prince Philippe, futur Philippe II d'Espagne. Il fait partie des poesie, une série de tableaux mythologiques.\n\nTitien lui écrit qu'il veut varier les points de vue. Danaé était vue de face : Vénus est donc vue de dos.",
    artiste: "Titien naît vers 1488-1490 à Pieve di Cadore, dans les Alpes, et meurt à Venise en 1576.\n\nIl travaille pour Charles Quint, puis pour Philippe II. Sa touche devient de plus en plus libre avec l'âge. Il influence ensuite Rubens et Vélasquez.",
    regarder: "Vénus, assise et vue de dos, s'accroche à Adonis. Lui se tourne déjà vers la chasse, avec ses chiens et son arme.\n\nLes deux corps partent dans des sens opposés : la tension est là.\n\nAu fond, Cupidon dort sous les arbres. L'amour ne peut plus rien.",
    sens: "L'histoire vient des Métamorphoses d'Ovide. Vénus prévient Adonis du danger, mais il part et meurt, tué par un sanglier. Dans certaines versions, c'est Mars, jaloux, qui l'envoie.\n\nTitien montre l'instant juste avant le drame. Une poesia est comme un poème en peinture."
  },
  bruegel: {
    auteur: "Pieter Bruegel l'Ancien", annee: "1568", technique: "Peinture à la détrempe", medium: "Détrempe (tempera) sur toile de lin", dimensions: "86 × 154 cm", lieu: "Musée de Capodimonte, Naples (salle 17)",
    contexte: "Les Pays-Bas traversent une crise religieuse et politique. En 1566, des protestants détruisent des images dans les églises. En 1567, le duc d'Albe arrive avec l'armée espagnole.\n\nLes humanistes, comme Érasme et Sébastien Brant, se moquent de la folie des hommes.",
    commande: "On ne connaît pas le commanditaire. Au début du XVIIe siècle, le tableau est en Italie, à Parme. Il passe chez les Farnèse, puis à Naples avec leur collection.\n\nBruegel le peint un an avant sa mort.",
    artiste: "Bruegel naît vers 1525-1530 et meurt à Bruxelles en 1569. Il travaille à Anvers, puis à Bruxelles, et voyage en Italie.\n\nIl peint des paysans, des proverbes et de grands paysages. Comme Bosch, il s'intéresse à la folie humaine. Ses fils deviennent aussi peintres.",
    regarder: "Les six aveugles suivent une diagonale qui descend. Le premier est déjà tombé, vu en raccourci. Le deuxième bascule.\n\nChaque visage montre une étape de la chute, presque comme un film.\n\nDerrière, l'église et la campagne sont calmes. Ce contraste rend la scène plus cruelle.",
    sens: "Le tableau illustre une parole du Christ, dans l'évangile de Matthieu : si un aveugle guide un aveugle, ils tombent tous les deux.\n\nLes aveugles représentent les hommes qui se trompent de guide. La vision est pessimiste.\n\nOn peut la rapprocher de La Nef des fous de Brant et de l'Éloge de la folie d'Érasme."
  },
  holbein: {
    auteur: "Hans Holbein le Jeune", annee: "1533", technique: "Peinture à l'huile", medium: "Huile sur panneau de chêne", dimensions: "207 × 209,5 cm", lieu: "National Gallery, Londres (salle 4)",
    contexte: "En 1533, Henri VIII épouse Anne Boleyn et s'éloigne du pape. L'Europe se divise entre catholiques et protestants.\n\nLa France envoie des ambassadeurs à Londres pour suivre la crise.",
    commande: "À gauche, Jean de Dinteville, l'ambassadeur de France, qui commande le tableau. À droite, son ami Georges de Selve, évêque de Lavaur.\n\nDinteville emporte le tableau dans son château de Polisy, en Champagne.",
    artiste: "Holbein naît à Augsbourg vers 1497 et se forme avec son père. Il travaille à Bâle, où il rencontre Érasme.\n\nLa Réforme réduit les commandes religieuses. Il part donc en Angleterre et devient peintre de Henri VIII. Il meurt à Londres en 1543.",
    regarder: "Les deux hommes sont en pied et grandeur nature. Entre eux, un meuble porte des globes, des instruments de mesure, un luth et des livres.\n\nLa forme étrange au sol est un crâne en anamorphose. On le voit bien depuis le côté.\n\nEn haut à gauche, un petit crucifix se cache derrière le rideau vert.",
    sens: "C'est une vanité : le savoir, la richesse et le rang ne protègent pas de la mort.\n\nLe luth a une corde cassée : on y voit souvent la discorde religieuse. Le livre de chants ouvert contient des textes de Luther.\n\nQuand on voit bien le crâne, le reste devient flou, comme la vie qui passe."
  },
  caravage: {
    auteur: "Caravage (Michelangelo Merisi)", annee: "vers 1602-1604", technique: "Peinture à l'huile", medium: "Huile sur toile", dimensions: "300 × 203 cm", lieu: "Pinacothèque du Vatican, Rome (salle XII)",
    contexte: "Après le concile de Trente, terminé en 1563, l'Église catholique veut des images claires, qui touchent les fidèles.\n\nÀ Rome, les Oratoriens de Philippe Néri défendent une foi simple et proche du peuple.",
    commande: "Girolamo Vittrice commande le tableau pour la chapelle de sa famille, à la Chiesa Nuova (Santa Maria in Vallicella), l'église des Oratoriens à Rome.\n\nIl était placé au-dessus de l'autel. Pendant la messe, le corps du Christ semblait descendre vers le prêtre.",
    artiste: "Caravage naît en 1571 et arrive à Rome vers 1592. Le cardinal Del Monte le protège.\n\nIl peint d'après des modèles vivants, avec un fort clair-obscur. En 1606, il tue un homme et doit fuir : Naples, Malte, la Sicile. Il meurt en 1610.",
    regarder: "Une grande diagonale descend des femmes vers le corps du Christ.\n\nLa scène est vue d'en bas. Le coin de la dalle avance vers nous.\n\nLe fond est noir et la lumière sculpte les corps. Nicodème, qui porte les jambes, regarde vers nous.",
    sens: "Caravage réunit deux moments : on dépose le corps et on le pleure. Le Vatican appelle d'ailleurs le tableau « Déposition ».\n\nLe corps est lourd et les pieds sont nus : le sacré devient humain.\n\nLa dalle peut évoquer la pierre sur laquelle se construit l'Église."
  },
  veronese: {
    auteur: "Véronèse (Paolo Caliari)", annee: "1573", technique: "Peinture à l'huile", medium: "Huile sur toile", dimensions: "environ 555 × 1310 cm", lieu: "Gallerie dell'Accademia, Venise (salle X)",
    contexte: "Le concile de Trente se termine en 1563. L'Église catholique garde les images, mais elle les surveille.\n\nÀ Venise, l'Inquisition veut éviter tout ce qui pourrait nourrir les critiques des protestants.",
    commande: "Le tableau est peint pour le réfectoire du couvent dominicain Santi Giovanni e Paolo, à Venise. Il remplace une Cène de Titien, détruite par un incendie en 1571.\n\nC'est donc d'abord une Cène, le dernier repas du Christ.",
    artiste: "Paolo Caliari naît à Vérone en 1528, d'où son surnom. Il meurt à Venise en 1588.\n\nIl aime les couleurs claires, les tissus de luxe et les grandes fêtes. Il peint aussi Les Noces de Cana, au Louvre, et les fresques de la villa Barbaro.",
    regarder: "Trois grandes arches forment une scène de théâtre. Le Christ est au centre, sous l'arche du milieu.\n\nAutour de lui, une foule : serviteurs, bouffon avec un perroquet, soldats, nains, chien.\n\nLes vêtements et l'architecture sont ceux de la Venise de l'époque.",
    sens: "L'Inquisition convoque Véronèse en juillet 1573. Pour elle, ces figures n'ont rien à faire dans une Cène.\n\nIl se défend en artiste : il réclame la même liberté que les poètes et les fous.\n\nOn lui demande de corriger le tableau. Il change seulement le titre : Le Repas chez Lévi. L'œuvre pose donc la question de la liberté de l'artiste."
  },
  poussin: {
    auteur: "Nicolas Poussin", annee: "vers 1625-1629", technique: "Peinture à l'huile", medium: "Huile sur toile", dimensions: "147 × 171 cm", lieu: "Musée Condé, château de Chantilly",
    contexte: "Poussin arrive à Rome en 1624. La ville attire les artistes de toute l'Europe.\n\nIl regarde l'Antiquité, Raphaël et ses contemporains. Le Massacre des Innocents de Guido Reni, à Bologne, est un modèle connu du sujet.",
    commande: "Le tableau est peint pour le marquis Vincenzo Giustiniani, un grand collectionneur romain, et pour son palais.\n\nIl est prévu pour être placé au-dessus d'une porte. On le regarde donc d'en bas. Le duc d'Aumale l'achète à Londres en 1854.",
    artiste: "Poussin naît en Normandie, près des Andelys, en 1594. Il passe presque toute sa vie à Rome, où il meurt en 1665.\n\nRichelieu et Louis XIII le font revenir à Paris de 1640 à 1642. Il est ensuite un modèle pour l'Académie et pour le classicisme français.",
    regarder: "Un soldat, une mère, un enfant : trois personnages suffisent.\n\nDes diagonales se croisent sur le visage de la mère, qui crie. Elle essaie de retenir le bras du soldat.\n\nLe geste est arrêté au moment le plus tendu. Derrière, une autre mère s'éloigne avec son enfant mort.",
    sens: "Le titre annonce une foule d'enfants tués sur l'ordre d'Hérode. Poussin concentre toute l'horreur dans un seul groupe.\n\nLe regard ne se perd pas dans les détails : l'émotion est plus forte. L'ordre de la composition s'oppose à la violence du sujet."
  },
  pourbus: {
    auteur: "Frans Pourbus le Jeune", annee: "1618", technique: "Peinture à l'huile", medium: "Huile sur toile", dimensions: "287 × 370 cm", lieu: "Musée du Louvre, Paris (aile Richelieu, salle 803)",
    contexte: "Au début du XVIIe siècle, Paris se relève des guerres de Religion. On décore de nouveau les églises.\n\nBeaucoup d'artistes étrangers y travaillent, surtout des Flamands. Une colonie flamande vit à Saint-Germain-des-Prés.",
    commande: "Le tableau est peint pour le maître-autel de l'église Saint-Leu-Saint-Gilles, à Paris. Il est saisi à la Révolution et entre au Louvre.\n\nLe sujet convient bien à un autel : la Cène est l'origine de la messe.",
    artiste: "Pourbus naît à Anvers en 1569, dans une famille de peintres. Il devient maître en 1591. Il travaille à la cour de Mantoue, puis à Paris.\n\nIl est le peintre de la reine Marie de Médicis et fixe les règles du portrait d'apparat. Il meurt à Paris en 1622.",
    regarder: "Le Christ est au centre d'une composition symétrique. L'architecture est en perspective : cela vient de l'Italie.\n\nLes visages, les tissus et les objets sont très précis : cela vient de la Flandre.\n\nChaque apôtre réagit à sa manière.",
    sens: "Le tableau unit la grandeur italienne et l'exactitude flamande.\n\nLa scène est claire et ordonnée. Elle influence Poussin, par exemple pour La Mort de Germanicus, et Philippe de Champaigne. Elle annonce le classicisme français."
  }
};
