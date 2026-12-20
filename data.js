// =====================================================================
//  Pour modifier le site, changez SEULEMENT ce fichier (data.js)
//  1) Infos du commerce  2) Horaires de commande  3) Images  4) La carte
// =====================================================================
globalThis.SITE = {

  // ---------- 1) INFOS ----------
  name: "Le Food'Éric",
  phone: "06 71 75 12 11",          // affiché sur le site
  intl: "+33671751211",             // utilisé pour SMS et appel (sans espaces)
  supplement: 2,                    // prix d'un supplément en €
  validity: "",                     // ex : "Carte valable jusqu'au 31 mars" (vide = masqué)
  towns: ["Archiac", "Jonzac", "Barbezieux"],
  machines: ["Saint-Fort-sur-le-Né", "Arthenac"],
  // Jours du camion, ex : ["Mardi", "Archiac, place de la mairie"]. Vide = masqué.
  schedule: [],

  // ---------- COMMANDE EN LIGNE ----------
  order: {
    delivery: true,        // true = le client choisit Retrait ou Livraison (adresse demandée). false = retrait seulement
    enforceHours: false,   // true = SMS/appel bloqués en dehors des horaires ci-dessous
    telegram: {
      // MODE 1 (simple) : token + chat id. Attention : visibles dans le code du site.
      botToken: "",
      chatId: "",
      // MODE 2 (recommandé) : adresse de votre Worker (voir telegram-worker.js). Si rempli, le token n'est pas utilisé.
      endpoint: ""
    }
  },

  // ---------- TEXTES ACCUEIL ----------
  hero: { title: ["Pâte fine,", "fermentée 72h"], text: "Élaborée pour les gourmands, à emporter à" },
  truck: { title: "Le camion", text: "Retrouvez-nous à Archiac, Jonzac et Barbezieux. Appelez-nous pour connaître l’emplacement du jour." },

  // Pizzas mises en avant sur l'accueil (numéros id de la carte, avec photo)
  featured: [1, 7, 5],
  // Bandeau d'atouts : [titre, texte]
  features: [
    ["Pâte fine", "Fermentée 72h, élaborée pour les gourmands."],
    ["À emporter", "À Archiac, Jonzac et Barbezieux."],
    ["24h/24", "Distributeurs à Saint-Fort-sur-le-Né et Arthenac."]
  ],

  // ---------- 2) HORAIRES DE COMMANDE (heure de France, 0-24) ----------
  hours: { sms: [14, 18], call: [18, 21] },

  // ---------- 3) IMAGES : [fichier, texte alternatif] ----------
  // Pour changer une photo : remplacez le fichier dans le dossier img/ (même nom) ou changez le nom ici.
  images: {
    hero:  ["img/accueil-saumon.webp", "Pizza au saumon fumé et mozzarella"],
    truck: ["img/truck.webp",  "Le camion pizza Le Food’Éric"],
  },
  // Galerie « Sorties du four » (la dernière photo est affichée en grand)
  gallery: [
    ["img/l-olivia.webp",   "Pizza aux olives noires et poivron"],
    ["img/la-chorizo.webp",      "Deux pizzas sorties du four"],
    ["img/la-raclette.webp", "Pizza raclette, pommes de terre et coppa"],
    ["img/four.webp",     "Préparation d’une pizza"],
    ["img/chef.webp",     "Notre pizzaïolo au comptoir"]
  ],

  // ---------- 4) LA CARTE ----------
  // category : saison | classique | petite
  // image    : "img/nom-de-la-pizza.webp"  (laisser "" s'il n'y a pas de photo)
  // available: false = affichée « Épuisée », non commandable
  categories: { saison: "Nouvelle carte", classique: "Les classiques", petite: "Petite faim (25 cm)" },
  menu: [

    // ===== NOUVELLE CARTE =====
    {
      id: 1, category: "saison", available: true,
      name: "La Raclette",
      ingredients: "Crème mozzarella, coppa, jambon blanc supérieur, lard fumé, écrasé de pommes de terre et fromage à raclette",
      price: 14,
      image: "img/la-raclette.webp"
    },
    {
      id: 2, category: "saison", available: true,
      name: "La Sud-Ouest",
      ingredients: "Pulpe de tomate, mozzarella, écrasé de pommes de terre, chèvre frais, magret de canard, pignons de pin torréfiés et miel",
      price: 15,
      image: ""
    },
    {
      id: 3, category: "saison", available: true,
      name: "La Gourmande",
      ingredients: "Crème de poireaux, mozzarella, lard fumé, jambon blanc supérieur, mozzarella di bufala et oignons frits",
      price: 13,
      image: ""
    },
    {
      id: 4, category: "saison", available: true,
      name: "La Bonne Pêche",
      ingredients: "Crème de poireaux, mozzarella, crevettes, noix de Saint-Jacques et laitue de mer",
      price: 15,
      image: ""
    },
    {
      id: 5, category: "saison", available: true,
      name: "La Chorizo",
      ingredients: "Pulpe de tomate, mozzarella, champignons frais, chorizo et oignons frits",
      price: 12,
      image: "img/la-chorizo.webp"
    },
    {
      id: 6, category: "saison", available: true,
      name: "La Tartufo",
      ingredients: "Crème à la truffe, champignons frais, gorgonzola, coppa, mozzarella di bufala et oignons frits",
      price: 14,
      image: ""
    },
    {
      id: 7, category: "saison", available: true,
      name: "La Burger",
      ingredients: "Pulpe de tomate, mozzarella, viande de bœuf hachée, cheddar râpé, pickles de cornichons, oignons frits et sauce burger",
      price: 13,
      image: "img/la-burger.webp"
    },
    {
      id: 8, category: "saison", available: true,
      name: "La 4 Fromages",
      ingredients: "Crème à la truffe, mozzarella, gorgonzola, chèvre, parmesan et pignons de pin torréfiés",
      price: 14,
      image: ""
    },

    // ===== LES CLASSIQUES =====
    {
      id: 9, category: "classique", available: true,
      name: "La Végane",
      ingredients: "Pulpe de tomate, écrasé de pommes de terre, champignons frais, oignons frits, olives noires et pignons de pin torréfiés",
      price: 12,
      image: "img/la-vegane.webp"
    },
    {
      id: 10, category: "classique", available: true,
      name: "La Reine",
      ingredients: "Pulpe de tomate, mozzarella, champignons frais, jambon blanc supérieur et origan/basilic",
      price: 11,
      image: ""
    },
    {
      id: 11, category: "classique", available: true,
      name: "La Royale",
      ingredients: "Pulpe de tomate, mozzarella, champignons frais, jambon blanc supérieur, origan/basilic, œuf et olives noires",
      price: 12,
      image: ""
    },
    {
      id: 12, category: "classique", available: true,
      name: "La Calzone",
      ingredients: "Pulpe de tomate, mozzarella, champignons frais, jambon blanc supérieur, œuf et origan/basilic",
      price: 12,
      image: ""
    },
    {
      id: 13, category: "classique", available: true,
      name: "La Margherita",
      ingredients: "Pulpe de tomate, mozzarella fior di latte et origan/basilic",
      price: 8,
      image: ""
    },
    {
      id: 14, category: "classique", available: true,
      name: "La Chèvre-miel",
      ingredients: "Crème mozzarella, chèvre et miel",
      price: 11,
      image: ""
    },
    {
      id: 15, category: "classique", available: true,
      name: "L’Olivia",
      ingredients: "Pulpe de tomate, mozzarella et olives noires",
      price: 10,
      image: "img/l-olivia.webp"
    },

    // ===== PETITE FAIM (25 cm) =====
    {
      id: 16, category: "petite", available: true,
      name: "La Bambino",
      ingredients: "Pulpe de tomate, mozzarella, jambon blanc supérieur",
      price: 9,
      image: ""
    },
    {
      id: 17, category: "petite", available: true,
      name: "La Frimousse",
      ingredients: "Crème mozzarella et blanc de poulet",
      price: 9,
      image: ""
    }
  ]
};
