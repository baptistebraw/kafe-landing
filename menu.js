/* ============================================================
   KAFÉ — Menu (single source of truth)
   Edit prices / items here. The site renders from this file.
   Prices in euros. Use "" for items without a fixed price.
   Carte alignée sur apps/menu.html (pivot healthy du 11/07/2026).
   ============================================================ */

const KAFE_MENU = {
  updated: "2026-12",

  food: {
    label: "Food",
    groups: [
      {
        title: "Winter specials",
        note: "Le temps de l'hiver",
        sub: [
          {
            title: "Savoury",
            items: [
              { name: "Spiced soup", desc: "Carotte, butternut, lait de coco, épices", price: "5.0" },
              { name: "Toasted sourdough", desc: "Carottes rôties au cumin, comté, oignon rouge", price: "8.5" },
              { name: "Scone tome de Savoie", desc: "Compotée maison", price: "5.0" },
            ],
          },
          {
            title: "Sweet treats",
            items: [
              { name: "Fudgy brownie", desc: "Chocolat, noix de pécan", price: "5.0" },
              { name: "Apple cider cake", desc: "Pomme, cidre", price: "5.0" },
              { name: "Cinnamon roll cookie", desc: "", price: "4.0" },
            ],
          },
        ],
      },
      {
        title: "Breakfast & snack",
        note: "Fait maison, chaque matin rue Martel",
        items: [
          { name: "Assiette Kafé", desc: "Pain aux graines maison toasté, beurre salé, œuf mimosa, peanut butter, compotée de fruits de saison", price: "8.5", tag: "v gf" },
          { name: "Granola bowl de saison", desc: "Yaourt grec, granola maison, fruits de saison, herbes fraîches", price: "9.0", tag: "v" },
          { name: "Chia pudding", desc: "Lait végétal, graines de chia, fruits de saison", price: "6.0", tag: "v" },
          { name: "Overnight oats", desc: "Avoine, yaourt végétal, fruits de saison, compotée maison, purée de noisette", price: "6.0", tag: "v" },
          { name: "Skyr granola", desc: "Skyr, granola maison", price: "5.0", tag: "v" },
          { name: "Scone salé", desc: "Comté 6 mois, ciboulette, sauce cottage cheese", price: "5.0", tag: "v" },
          { name: "Œufs durs", desc: "Pousses d'épinard, piment d'Espelette", price: "5.0", tag: "v" },
          { name: "Dattes", desc: "Medjool fourrées au beurre de cacahuète", price: "5.0", tag: "v" },
          { name: "Energy balls", desc: "Datte Medjool, cajou, matcha, pistache, chocolat blanc", price: "6.5", tag: "v" },
        ],
      },
      {
        title: "Lunch",
        note: "Bowl set 18 € : un bowl + une pâtisserie, de 12h à 15h",
        sub: [
          {
            title: "Healthy bowls",
            items: [
              { name: "Umami Soba", desc: "Soba, tofu mariné, pois gourmands, brocoli, edamame, sauce asiatique", price: "14.5", tag: "v" },
              { name: "Banh-Mi Poulet", desc: "Quinoa, poulet mariné, épinard, carotte, radis pickles, coriandre, menthe", price: "14.5" },
              { name: "Green Goddess", desc: "Quinoa citronné aux herbes, tofu rôti, haricots verts, courgette rôtie", price: "14.5", tag: "v" },
            ],
          },
          {
            title: "Au levain",
            items: [
              { name: "Croque-monsieur", desc: "Levain Archibald, jambon Prince de Paris, comté, emmental", price: "8.5" },
              { name: "Sandwich de saison", desc: "Toast scamorza", price: "8.5", tag: "v" },
              { name: "Salade Parisienne", desc: "Laitue, jambon Prince de Paris, comté, œuf mollet, croûtons au levain", price: "10.5" },
            ],
          },
        ],
      },
      {
        title: "Pâtisseries maison",
        items: [
          { name: "Barre de granola", desc: "Avoine, noisette, cranberries, miel", price: "3.5" },
          { name: "Cookie", desc: "Chocolat, matcha, pistache ou sésame noir", price: "4.0" },
          { name: "Gâteau du moment", desc: "Banana bread, carrot cake, torta di queso…", price: "5.0" },
        ],
      },
    ],
  },

  drinks: {
    label: "Drinks",
    groups: [
      {
        title: "Winter specials",
        note: "Le temps de l'hiver",
        items: [
          { name: "Hot lemon & ginger", desc: "Avec OyeYaar", price: "6.0" },
          { name: "Salted maple cinnamon latte", desc: "Sirop d'érable, sel, cannelle", price: "7.0" },
          { name: "Homemade spiced chai", desc: "Chaï maison aux épices", price: "5.0" },
        ],
      },
      {
        title: "Coffee",
        note: "Torréfié par Fève",
        items: [
          { name: "Espresso", desc: "", price: "2.5" },
          { name: "Noisette", desc: "", price: "3.0" },
          { name: "Double / Americano", desc: "", price: "4.0" },
          { name: "Filtre du moment", desc: "", price: "4.0" },
          { name: "Cortado", desc: "", price: "4.5" },
          { name: "Cappuccino", desc: "", price: "4.5" },
          { name: "Latte", desc: "", price: "5.5" },
          { name: "Flat white", desc: "", price: "5.5" },
          { name: "Cold brew / Tonic", desc: "", price: "6.0" },
          { name: "Lait végétal", desc: "", price: "+0.5" },
        ],
      },
      {
        title: "Not coffee",
        items: [
          { name: "Thé / Infusion", desc: "", price: "4.5" },
          { name: "Hojicha latte", desc: "", price: "5.0" },
          { name: "Chaï latte", desc: "", price: "5.0" },
          { name: "Dirty chaï", desc: "", price: "6.0" },
          { name: "Matcha latte", desc: "", price: "6.0" },
          { name: "Golden latte", desc: "", price: "6.0" },
          { name: "Chocolat chaud", desc: "", price: "6.0" },
          { name: "Matcha fruit", desc: "", price: "7.0" },
          { name: "Shake", desc: "", price: "8.5" },
        ],
      },
      {
        title: "Frais",
        items: [
          { name: "Jus de fruit pressé", desc: "", price: "6.5" },
          { name: "Limonade", desc: "", price: "6.5" },
        ],
      },
    ],
  },
};

/* ============================================================
   KAFÉ OFFICE — offre entreprises (page office.html)
   Formules reprises de apps/traiteur.html, prix de apps/menu.html.
   unit: "pers" = prix par personne · "pièce" = prix unitaire.
   price "" = sur devis.
   ============================================================ */
const KAFE_OFFICE = {
  minPeople: 8,
  formats: [
    {
      id: "breakfast",
      name: "Petit-déj",
      price: "12", unit: "pers",
      photo: "assets/office/chia.jpg",
      alt: "Chia puddings et overnight oats en bocaux, fruits de saison",
      lead: "Pour la réunion de 9h ou l'arrivée d'une nouvelle recrue.",
      items: [
        "Chia pudding et skyr en assortiment, granola et fruits frais à côté",
        "Scones salés et sucrés du matin",
        "Œufs durs fermiers, fleur de sel, piment d'Espelette",
        "Jus pressés du jour, shot curcuma gingembre",
      ],
    },
    {
      id: "bowls",
      name: "Bowls",
      price: "18", unit: "pers",
      photo: "assets/office/bowl.jpg",
      alt: "Bowl Kafé à emporter, œuf mollet, salade, croûtons au levain",
      lead: "Le déjeuner d'équipe, un bowl par personne, une pâtisserie en plus.",
      items: [
        "Trois bowls au choix : Umami Soba, Banh-Mi Poulet, Green Goddess",
        "Une pâtisserie maison par personne",
        "Eau plate ou pétillante",
        "Option végétarienne dans chaque commande",
      ],
    },
    {
      id: "pastries",
      name: "Pastries",
      price: "12", unit: "pers",
      photo: "assets/office/cookies.jpg",
      alt: "Cookies matcha et pistache sur un plateau en bois",
      lead: "La pause de 16h, quand l'atelier dure tout l'après-midi.",
      items: [
        "Torta di queso, fondant chocolat, gâteau à l'orange, banana bread",
        "Cookies chocolat, matcha, pistache, sésame noir",
        "Madeleines, barres de granola maison",
        "Jus pressés du jour",
      ],
    },
    {
      id: "meeting",
      name: "Breakfast & meeting",
      price: "", unit: "pers",
      photo: "assets/office/meeting.jpg",
      alt: "Cappuccino et cookie sur une table de Kafé",
      lead: "Petit-déj et café de spécialité pour une matinée de travail, chez vous ou chez nous.",
      items: [
        "La formule Petit-déj",
        "Thermos de 2 L de filtre Fève, préparé le matin même",
        "Pâtisseries pour la fin de matinée",
        "Possible dans le café, rue Martel, avant l'ouverture",
      ],
    },
  ],
  extras: [
    { id: "thermos", name: "Thermos filtre Fève, 2 L", price: "" },
    { id: "jus", name: "Jus pressé du jour", price: "6.5" },
    { id: "energy", name: "Energy balls", price: "6.5" },
    { id: "cookie", name: "Cookie", price: "4.0" },
    { id: "gateau", name: "Part de gâteau du moment", price: "5.0" },
    { id: "granola", name: "Barre de granola", price: "3.5" },
  ],
  // Logos blancs (fond rouge). k = facteur de hauteur pour équilibrer optiquement.
  clients: [
    { name: "COSMO5", logo: "assets/clients/cosmo5.png", k: 1.25, tint: true },
    { name: "Monks", logo: "assets/clients/monks.svg", k: 1.05 },
    { name: "Hexa", logo: "assets/clients/hexa.svg", k: 1.0 },
    { name: "Rune", logo: "assets/clients/rune.png", k: 0.95, tint: true },
  ],
};

/* Business info — also single source of truth */
const KAFE_INFO = {
  name: "Kafé",
  tagline: "Specialty Coffee & Healthy Food",
  address: "12 rue Martel, 75010 Paris",
  hours: "Lundi au vendredi, 8h à 17h",
  modes: "Eat in · Take away · Pick up",
  whatsapp: "https://wa.me/33626092869",
  officeWhatsapp: "https://wa.me/33664976390", // numéro du menu traiteur (apps/traiteur.html) : à confirmer
  email: "hello@kafe.paris",
  order: "https://wa.me/33626092869",
  instagram: "https://www.instagram.com/kafe_martel",
  loyalty: "https://loyalty.kafe.paris/join.html",
};
