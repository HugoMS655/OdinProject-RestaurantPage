export function drawMenuPage(mainContent) {
  const menuContainer = document.createElement("div");
  menuContainer.classList.add("menu-container");
  drawIntro(menuContainer);
  drawStarters(menuContainer);
  drawMainCourse(menuContainer);
  drawDesserts(menuContainer);
  drawBeverages(menuContainer);
  drawBeveragesDisclaimer(menuContainer);
  mainContent.appendChild(menuContainer);
}

function drawIntro(menuContainer) {
  const menuIntro = document.createElement("section");
  menuIntro.classList.add("intro-section");
  const introTitle = document.createElement("h1");
  introTitle.textContent = "Menu";
  const introParagraph = document.createElement("p");
  introParagraph.textContent =
    "All dishes are prepared in accordance with Galactic Health Code Section 7, Subsection 4b. Mostly.";
  menuIntro.appendChild(introTitle);
  menuIntro.appendChild(introParagraph);
  menuContainer.appendChild(menuIntro);
}

function drawStarters(menuContainer) {
  const startersSection = document.createElement("section");
  startersSection.classList.add("starters-section");
  const startersTitle = document.createElement("h2");
  startersTitle.textContent = "Starters";
  const starters = [
    {
      name: "Nebula Soup",
      description:
        'A warm, glowing broth of uncertain origin. Our chefs describe it as "cosmic." Our legal team describes it as "technically food."',
      price: 7,
    },
    {
      name: "Void Bread with Asteroid Butter",
      description:
        "Baked fresh daily using NebulaFresh™ certified grain. The butter has been independently verified to contain butter.",
      price: 4,
    },
    {
      name: "Tentacle Bites",
      description:
        "Sourced from a creature discovered near Proxima Centauri. Species still unconfirmed. Delicious nonetheless.",
      price: 9,
    },
    {
      name: "Cosmic Calamari",
      description:
        'Rings of something. We\'re calling it calamari. Our supplier calls it "a misunderstanding." Both parties have agreed to move on.',
      price: 8,
    },
    {
      name: "Black Hole Bruschetta",
      description:
        "Toasted bread topped with ingredients that somehow keep disappearing before reaching your table. We've installed cameras. The footage is inconclusive.",
      price: 6,
    },
    {
      name: "Neutron Star Nachos",
      description:
        "Incredibly dense. One portion has the caloric equivalent of a small moon. Our nutritionist resigned shortly after calculating this.",
      price: 8,
    },
    {
      name: "Asteroid Soup",
      description:
        "Similar to Nebula Soup but with more texture. The chunks are minerals. Probably.",
      price: 7,
    },
    {
      name: "Cryogenic Prawns",
      description:
        "Flash frozen at -270°C and served immediately. Guests are advised to wait approximately one geological era before consuming.",
      price: 11,
    },
  ];

  const cardsContainer = document.createElement("div");
  cardsContainer.classList.add("starters-cards");

  starters.forEach(({ name, description, price }) => {
    const card = document.createElement("div");
    card.classList.add("starter-card");

    const starterName = document.createElement("h3");
    starterName.textContent = name;

    const starterDescription = document.createElement("p");
    starterDescription.textContent = description;

    const starterPrice = document.createElement("span");
    starterPrice.textContent = `${price} Credits`;
    starterPrice.classList.add("starter-price");

    card.appendChild(starterName);
    card.appendChild(starterDescription);
    card.appendChild(starterPrice);

    cardsContainer.appendChild(card);
  });

  startersSection.appendChild(startersTitle);
  startersSection.appendChild(cardsContainer);

  menuContainer.appendChild(startersSection);
}

function drawMainCourse(menuContainer) {
  const mainCourseSection = document.createElement("section");
  mainCourseSection.classList.add("mainmenu-section");
  const mainCourseTitle = document.createElement("h2");
  mainCourseTitle.textContent = "Main Course";
  const mainCourse = [
    {
      name: "Quantum Steak",
      description:
        "Exists in two states simultaneously: well done and medium rare. We cannot guarantee which one arrives at your table.",
      price: 18,
    },
    {
      name: "Warp Speed Wings",
      description:
        "Consumed best before they consume you. Mildly spicy. Severely addictive.",
      price: 14,
    },
    {
      name: "Singularity Burger",
      description: "Everything goes into it. Nothing comes out.",
      price: 12,
    },
    {
      name: "Martian Risotto",
      description: "A fan favourite since 2249, when Mars still existed.",
      price: 15,
    },
    {
      name: "Pulsar Pasta",
      description: "Rotates at 716 times per second. We recommend a fork.",
      price: 13,
    },
    {
      name: "Dark Energy Risotto",
      description:
        "Expands continuously after being served. Order one portion between two guests. We're serious.",
      price: 14,
    },
    {
      name: "Cyborg Chicken",
      description:
        "Free range, partially synthetic, fully delicious. The ratio of organic to synthetic material is disclosed upon request and immediately classified.",
      price: 16,
    },
    {
      name: "Wormhole Wellington",
      description:
        "A classic dish with a twist — specifically, a twist through the fabric of spacetime. The inside is larger than the outside. Our chefs refuse to explain how.",
      price: 22,
    },
    {
      name: "Nebula Noodles",
      description:
        "Hand pulled across three star systems. Served in a broth that glows faintly in the dark. We consider this a feature.",
      price: 15,
    },
    {
      name: "Blackout Steak",
      description:
        "Cooked beyond the event horizon of our grill. No light escapes it. No flavour escapes it either, which we maintain is a positive.",
      price: 20,
    },
  ];

  const cardsContainer = document.createElement("div");
  cardsContainer.classList.add("maincourse-cards");

  mainCourse.forEach(({ name, description, price }) => {
    const card = document.createElement("div");
    card.classList.add("maindish-card");

    const mainDishName = document.createElement("h3");
    mainDishName.textContent = name;

    const mainDishDescription = document.createElement("p");
    mainDishDescription.textContent = description;

    const mainDishPrice = document.createElement("span");
    mainDishPrice.textContent = `${price} Credits`;
    mainDishPrice.classList.add("maindish-price");

    card.appendChild(mainDishName);
    card.appendChild(mainDishDescription);
    card.appendChild(mainDishPrice);

    cardsContainer.appendChild(card);
  });

  mainCourseSection.appendChild(mainCourseTitle);
  mainCourseSection.appendChild(cardsContainer);

  menuContainer.appendChild(mainCourseSection);
}

function drawDesserts(menuContainer) {
  const dessertsSection = document.createElement("section");
  dessertsSection.classList.add("desserts-section");

  const dessertsTitle = document.createElement("h2");
  dessertsTitle.textContent = "Desserts";

  const desserts = [
    {
      name: "Dark Matter Brownie",
      description:
        "Dense, mysterious, and impossible to fully explain. Pairs well with existential dread.",
      price: 6,
    },
    {
      name: "Supernova Soufflé",
      description:
        "Best ordered early. Like all supernovas, timing is everything.",
      price: 8,
    },
    {
      name: "Event Horizon Sundae",
      description:
        "Our signature dessert. Guests report it is the last thing they order. We consider this a compliment.",
      price: 7,
    },
    {
      name: "Frozen Void Gelato",
      description:
        'Three scoops of flavours that defy description. Guests have used the words "haunting", "transcendent", and "why is it moving".',
      price: 7,
    },
    {
      name: "Relativity Cheesecake",
      description:
        "Tastes different depending on how fast you're travelling. Best enjoyed at sublight speeds.",
      price: 8,
    },
    {
      name: "Pulsar Pudding",
      description:
        "Pulsates gently on the plate. Our pastry chef insists this is intentional.",
      price: 6,
    },
    {
      name: "Antimatter Mousse",
      description:
        "Do not combine with the Quantum Steak. We cannot stress this enough.",
      price: 7,
    },
    {
      name: "The Last Slice",
      description:
        "A rotating selection of whatever our chef feels the universe deserves today. Cannot be ordered. Appears when it decides you are ready.",
      price: null,
    },
  ];

  const cardsContainer = document.createElement("div");
  cardsContainer.classList.add("desserts-cards");

  desserts.forEach(({ name, description, price }) => {
    const card = document.createElement("div");
    card.classList.add("dessert-card");

    const dessertName = document.createElement("h3");
    dessertName.textContent = name;

    const dessertDescription = document.createElement("p");
    dessertDescription.textContent = description;

    const dessertPrice = document.createElement("span");
    dessertPrice.textContent =
      price === null ? "Price Unknown" : `${price} Credits`;
    dessertPrice.classList.add("dessert-price");

    card.appendChild(dessertName);
    card.appendChild(dessertDescription);
    card.appendChild(dessertPrice);

    cardsContainer.appendChild(card);
  });

  dessertsSection.appendChild(dessertsTitle);
  dessertsSection.appendChild(cardsContainer);

  menuContainer.appendChild(dessertsSection);
}

function drawBeverages(menuContainer) {
  const beveragesSection = document.createElement("section");
  beveragesSection.classList.add("beverages-section");

  const beveragesTitle = document.createElement("h2");
  beveragesTitle.textContent = "Beverages";

  const beverages = [
    {
      name: "Supernova Cocktail",
      description: "Shaken, not stirred, in zero gravity.",
      price: 10,
    },
    {
      name: "NebulaFresh™ Water",
      description: "Hydration, guaranteed†",
      price: 3,
    },
    {
      name: "Dark Side Espresso",
      description:
        "We don't ask where the beans come from. Neither should you.",
      price: 5,
    },
    {
      name: "Cygnus Sunrise",
      description:
        "A layered cocktail best observed, then consumed. The colours are not artificial. We don't know what they are.",
      price: 11,
    },
    {
      name: "Void Martini",
      description:
        "Contains nothing. Tastes like everything. Our most philosophically divisive drink.",
      price: 9,
    },
    {
      name: "Pulsar Pale Ale",
      description:
        "Brewed under intense rotational pressure. Arrives slightly dizzy.",
      price: 8,
    },
    {
      name: "Synthetic Lemonade",
      description:
        "NebulaFresh™ certified. Contains lemon flavouring and the memory of lemon.",
      price: 4,
    },
    {
      name: "The Anomaly",
      description:
        "We don't know what it is. It was here when we arrived. Several guests have ordered it. None have been able to describe it afterwards.",
      price: null,
    },
  ];

  const cardsContainer = document.createElement("div");
  cardsContainer.classList.add("beverages-cards");

  beverages.forEach(({ name, description, price }) => {
    const card = document.createElement("div");
    card.classList.add("beverage-card");

    const beverageName = document.createElement("h3");
    beverageName.textContent = name;

    const beverageDescription = document.createElement("p");
    beverageDescription.textContent = description;

    const beveragePrice = document.createElement("span");
    beveragePrice.textContent =
      price === null ? "Price Unknown" : `${price} Credits`;
    beveragePrice.classList.add("beverage-price");

    card.appendChild(beverageName);
    card.appendChild(beverageDescription);
    card.appendChild(beveragePrice);

    cardsContainer.appendChild(card);
  });

  beveragesSection.appendChild(beveragesTitle);
  beveragesSection.appendChild(cardsContainer);
  menuContainer.appendChild(beveragesSection);
}

function drawBeveragesDisclaimer(menuContainer) {
  const beveragesDisclaimer = document.createElement("section");
  beveragesDisclaimer.classList.add("menu-disclaimer");

  const disclaimerTitle = document.createElement("h2");
  disclaimerTitle.textContent = "Note:";
  const beveragesParagraph = document.createElement("p");
  beveragesParagraph.textContent =
    "NebulaFresh™ Water hydration guarantee valid in select star systems only. Cygnus X-1 not included. Prices subject to change based on current galactic inflation rates. Event Horizon Eatery reserves the right to adjust pricing without notice, reason, or remorse.";

  beveragesDisclaimer.appendChild(disclaimerTitle);
  beveragesDisclaimer.appendChild(beveragesParagraph);

  menuContainer.appendChild(beveragesDisclaimer);
}
