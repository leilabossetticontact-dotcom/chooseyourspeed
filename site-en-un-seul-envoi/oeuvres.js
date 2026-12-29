// LA LISTE DES ŒUVRES. Pour en ajouter une : copie une ligne, change l'id, mets l'image à côté des autres fichiers, sous le nom oeuvre-id.jpg.
// l et h = taille de l'image oeuvre-id.jpg. hd = nom du fichier sur Wikimedia Commons (version plus nette).
// coupe = la partie de l'image HD qui correspond exactement à l'image oeuvre-id.jpg.
const OEUVRES = [
  { id: 'giotto', titre: 'Lamentation sur le Christ mort', l: 979, h: 923, hd: 'Compianto sul Cristo morto.jpg', coupe: [.0011, 0, .9979, 1] },
  { id: 'rolin', titre: 'La Vierge au chancelier Rolin', artiste: 'vaneyck', l: 893, h: 901, hd: 'La Vierge du chancelier Rolin - Jan van Eyck - Musée du Louvre Peintures INV 1271 ; MR 705.jpg', coupe: [.001, .0008, .9979, .9985] },
  { id: 'arnolfini', titre: 'Les époux Arnolfini', artiste: 'vaneyck', l: 672, h: 922, hd: 'Van Eyck - Arnolfini Portrait.jpg', coupe: [.0028, 0, .996, .9991] },
  { id: 'raphael', titre: 'Le Mariage de la Vierge', l: 641, h: 922, hd: 'Raffaello - Spozalizio - Web Gallery of Art.jpg', coupe: [.0018, 0, .9963, .9991] },
  { id: 'leonard', titre: "Sainte Anne, la Vierge et l'Enfant", l: 686, h: 922, hd: 'Leonardo da Vinci - Virgin and Child with St Anne C2RMF retouched.jpg', coupe: [.0024, 0, .9966, .9991] },
  { id: 'parmigianino', titre: 'Autoportrait au miroir convexe', l: 893, h: 892, hd: 'Parmigianino Selfportrait.jpg', coupe: [.001, .0017, .9979, .9978] },
  { id: 'titien', titre: 'Vénus et Adonis', l: 997, h: 903, hd: 'Venus and Adonis by Titian.jpg', coupe: [.0151, .0098, .9757, .9785] },
  { id: 'bruegel', titre: 'La Parabole des aveugles', l: 1191, h: 659, hd: 'Pieter Bruegel the Elder (1568) The Blind Leading the Blind.jpg', coupe: [.0009, .0023, .9982, .9957] },
  { id: 'holbein', titre: 'Les Ambassadeurs', l: 892, h: 879, hd: 'Hans Holbein the Younger - The Ambassadors - Google Art Project.jpg', coupe: [.0022, .0017, .9968, .9968] },
  { id: 'caravage', titre: 'La Mise au tombeau', l: 619, h: 922, hd: 'The Entombment of Christ-Caravaggio (c.1602-3).jpg', coupe: [.0018, 0, .9964, .9991] },
  { id: 'veronese', titre: 'Le Repas chez Lévi', l: 1189, h: 497, hd: 'The Feast in the House of Levi by Paolo Veronese (edited 2).jpg', coupe: [.0017, .0037, .9965, .9929] },
  { id: 'poussin', titre: 'Le Massacre des Innocents', l: 1058, h: 903, hd: 'Nicolas Poussin - Le massacre des Innocents - Google Art Project.jpg', coupe: [.0105, .0119, .9763, .9785] },
  { id: 'pourbus', titre: 'La Cène', l: 1189, h: 911, hd: 'La Cène - Frans Pourbus le Jeune - Musée du Louvre Peintures INV 1704 ; MR 922.jpg', coupe: [.0017, .0025, .9965, .9952] }
];
