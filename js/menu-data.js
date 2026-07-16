// Gas Burgers menu — transcribed verbatim from their Toast online-ordering page (2026-07-15).
// Source of truth: docs/superpowers/specs/2026-07-15-gas-burgers-website-design.md §2 Menu.
const GB_MENU = [
  {
    section: "Kickstarter's",
    items: [
      { name: "Dip Stick Pretzels", price: "$9", desc: "The very unique soft pretzel sticks you never knew you were missing, grilled & butter salted served with house made honey mustard" },
      { name: "Beer Battered Onion Rings", price: "$11", desc: "Crispy Boston Lager battered onion rings, served with horseradish ranch" }
    ]
  },
  {
    section: "Burgers",
    items: [
      { name: "The Classic Cheese Burger", price: "$19", desc: "Small batch local beef, real American cheese or New England sharp cheddar, shredded lettuce, shaved onion and Gas Burgers sauce" },
      { name: "Fire Chief Bert", price: "$23", desc: "Small batch local beef patty, marbled bleu cheese, thick cut New England smokehouse bacon, caramelized onions" },
      { name: "The Veggie Eco Boost", price: "$19", desc: "Premium grain and veggie patty with real American cheese or New England sharp cheddar, shredded lettuce, shaved onion and Gas Burgers sauce" },
      { name: "The Smokey Onion Burger", price: "$20", desc: "Small batch local beef patty, real American cheese or New England sharp cheddar, caramelized onions and smokey chipotle sauce" }
    ]
  },
  {
    section: "Americana",
    items: [
      { name: "The Roadrunner", price: "$21", desc: "Fire grilled local farm raised chicken breast, choice of New England sharp cheddar or real American cheese, thick cut New England smokehouse bacon and chipotle mayo" },
      { name: "Slaw Dog", price: "$14", desc: "1/4 pound all natural Black Angus frank topped with Bay 3 Slaw, mustard, and raw onion" },
      { name: "The Melt Down", price: "$12", desc: "The beautiful classic grilled cheese, Real American & New England cheddar on thick cut fermented brioche" },
      { name: "Chop Shop Caesar", price: "$14", desc: "Chopped greens, croutons, scratch Caesar dressing, shaved parm, course black pepper" },
      { name: "The Big John Dog", price: "$20" }
    ]
  },
  {
    section: "Sides",
    items: [
      { name: "Roadside Fries", price: "$7", desc: "Seasoned crispy fries" },
      { name: "Mack Salad", price: "$8", desc: "Chopped GF high protein chickpea pasta, lemon dill sauce, onions and bell peppers with a slight sweet heat" },
      { name: "Bay 3 Slaw", price: "$6", desc: "GF southern creole slaw, tangy sweet heat (mild)" }
    ]
  },
  {
    section: "Dessert & Sweets",
    items: [
      { name: "Worlds Best Key Lime Pie (GF)", price: "$11.95", desc: "Tangy, cool creamy and perfect! This Key Lime Pie is the official East Coast Champion pie 6 years running!" },
      { name: "Soft Serve", price: "$4–$7", desc: "Kids 3oz $4 · Small 4oz $6 · Regular 5oz $7" },
      { name: "Ice Cream Sandwich", price: "$10", desc: "Banana · Chocolate · Churro" },
      { name: "Milkshakes", price: "$8", desc: "Chocolate · Vanilla · Twist" }
    ]
  },
  {
    section: "Kids",
    items: [
      { name: "Kids Grilled Cheese", price: "$12", desc: "Classic grilled cheese that all kids love!" },
      { name: "Kids Cheeseburger", price: "$12", desc: "Perfect and simple, grilled burger with American cheese on a bun" },
      { name: "Kids Hotdog", price: "$12", desc: "Kids sized hot dog on a bun" }
    ]
  },
  {
    section: "Bar Highlights",
    note: "Full bar on site — draft beer, cocktails, wine & more. A taste of the list:",
    items: [
      { name: "Gas Burgers Beer", price: "$7", desc: "Our own draft" },
      { name: "Cherry Coke Old Fashioned", price: "$13" },
      { name: "Gas Station Punch", price: "$12" },
      { name: "Espresso Martini", price: "$13" },
      { name: "Gas Burgers Bloody Mary", price: "$11" },
      { name: "Margaritas — Classic · Strawberry · Blueberry", price: "$12" },
      { name: "Bourbon Lemon Peach Tea", price: "$13" },
      { name: "The Ginger Bee", price: "$13" },
      { name: "Draft Beer", price: "$5–$9", desc: "Bud Light · Michelob Ultra · Modelo · Kona Big Wave · Goose Island Hazy Beer Hug · Space Dust IPA · Conehead Zero Gravity" },
      { name: "Seltzer Buckets", price: "$30", desc: "High Noon · Mamitas · Nutrl · Sun Cruiser" },
      { name: "Wine", price: "$9–$12", desc: "Josh Cabernet · Hob Nob Pinot Noir · Santa Marina Pinot Grigio · Josh Chardonnay · Maschio Prosecco" },
      { name: "Espresso Bar", price: "$2.75+", desc: "Espresso · Cappuccino · Latte · Mocha · Hot Chocolate" }
    ]
  }
];
