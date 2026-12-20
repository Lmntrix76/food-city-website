import { IMAGES } from './images';

export const MENU_ITEMS = [
  // SMASH BURGERS
  { id: 'og-burger', category: 'Smash Burgers', name: 'The O.G. Burger', price: 100, image: IMAGES.OG_BURGER, description: 'Double smash patty, American cheese, our secret smash sauce, crispy lettuce, fresh tomato.', popular: true, rating: 4.9, reviews: 142 },
  { id: 'chilli-cheese', category: 'Smash Burgers', name: 'Chilli Cheese Burger', price: 110, image: IMAGES.CHILLI_CHEESE, description: 'Double beef, double cheese, grilled onion, gherkin, jalapeño and our in-house chilli & secret sauce.', popular: false, rating: 4.8, reviews: 87 },
  { id: 'jalapeno-smasher', category: 'Smash Burgers', name: 'Jalapeño Smasher', price: 110, image: IMAGES.JALAPENO_SMASHER, description: 'Double beef smashed with jalapeño & onion, double cheese, gherkin and our secret sauce.', popular: false, rating: 4.7, reviews: 64 },
  { id: 'italian-burger', category: 'Smash Burgers', name: 'Italian Burger', price: 130, image: IMAGES.ITALIAN_BURGER, description: 'Double beef, cheddar, mozzarella, creamy garlic mushroom, onion, gherkin and secret sauce.', popular: false, rating: 4.8, reviews: 53 },
  { id: 'super-smash', category: 'Smash Burgers', name: 'Super Smash Burger', price: 150, image: IMAGES.SUPER_SMASH, description: 'Triple beef, triple cheese, grilled onion, gherkin and our secret sauce.', popular: true, rating: 4.9, reviews: 98 },
  { id: 'smokey-brisket', category: 'Smash Burgers', name: 'Smokey Brisket Burger', price: 150, image: IMAGES.SMOKEY_BRISKET, description: 'Double beef, double cheese, topped with smokey brisket, grilled onion, gherkin & our secret sauce.', popular: false, rating: 4.8, reviews: 71 },

  // OLD SCHOOL BURGERS
  { id: 'old-school-mutton', category: 'Old School Burgers', name: 'Old School Jumbo Mutton', price: 80, image: IMAGES.OLD_SCHOOL_MUTTON, description: 'Jumbo mutton patty, lettuce, tomato & cheese in a classic bun.', popular: false, rating: 4.6, reviews: 112 },
  { id: 'original-cheese', category: 'Old School Burgers', name: 'Original Cheese Burger', price: 100, image: IMAGES.ORIGINAL_CHEESE, description: 'Classic beef patty with American cheese, fresh lettuce, tomato and our house sauce.', popular: false, rating: 4.7, reviews: 89 },
  { id: 'spicy-chicken', category: 'Old School Burgers', name: 'Spicy Chicken Cruncher', price: 95, image: IMAGES.SPICY_CHICKEN, description: 'Crispy spiced chicken fillet, fresh slaw, pickles and signature perinaise sauce.', popular: false, rating: 4.7, reviews: 76 },
  { id: 'fully-loaded', category: 'Old School Burgers', name: 'Fully Loaded Burger', price: 145, image: IMAGES.FULLY_LOADED_BURGER, description: 'Everything on it. Beef, cheese, jalapeños, onion rings, special sauce — the whole nine yards.', popular: false, rating: 4.8, reviews: 45 },

  // BUNNY CHOW
  { id: 'bean-bunny', category: 'Bunny Chow', name: 'Bean Bunny Chow', price: 55, image: IMAGES.BUNNY_01, description: 'Traditional Durban beans curry poured into a hollowed-out loaf of bread.', popular: false, rating: 4.6, reviews: 67 },
  { id: 'chicken-bunny', category: 'Bunny Chow', name: 'Chicken Bunny Chow', price: 95, image: IMAGES.BUNNY_02, description: 'Durban-spiced chicken curry in a loaf. Served with sambals.', popular: false, rating: 4.7, reviews: 83 },
  { id: 'mutton-bunny', category: 'Bunny Chow', name: 'Mutton Bunny Chow', price: 115, image: IMAGES.BUNNY_03, description: 'Rich mutton curry slow-cooked with Durban spices, served in a bread loaf.', popular: true, rating: 4.9, reviews: 156 },
  { id: 'beans-cheese-mutton', category: 'Bunny Chow', name: 'Beans Cheese & Mutton Gravy', price: 75, image: IMAGES.BUNNY_01, description: 'Beans curry topped with melted cheese and rich mutton gravy.', popular: false, rating: 4.7, reviews: 44 },

  // WRAPS
  { id: 'chicken-wrap', category: 'Wraps', name: 'Chicken Wrap', price: 50, image: IMAGES.WRAP_01, description: 'Spiced chicken with lettuce, chips and creamy perinaise in a toasted tortilla.', popular: false, rating: 4.6, reviews: 93 },
  { id: 'philly-steak-wrap', category: 'Wraps', name: 'Philly Steak Wrap', price: 90, image: IMAGES.WRAP_02, description: 'Tender steak strips, peppers, onions and house sauce wrapped in a warm tortilla.', popular: false, rating: 4.8, reviews: 61 },

  // GATSBYS
  { id: 'chip-gatsby', category: 'Gatsbys', name: 'Chip Gatsby', price: 150, image: IMAGES.GATSBY_01, description: 'The Cape Town classic — a full loaf loaded with chips, sauces and flavour.', popular: false, rating: 4.7, reviews: 38 },
  { id: 'chicken-gatsby', category: 'Gatsbys', name: 'Chicken Gatsby', price: 180, image: IMAGES.GATSBY_01, description: 'Fried chicken strips, chips and sauces stuffed into a full French loaf.', popular: false, rating: 4.8, reviews: 52 },
  { id: 'steak-gatsby', category: 'Gatsbys', name: 'Steak Gatsby', price: 230, image: IMAGES.GATSBY_01, description: 'Tender steak, chips and sauces in a full French loaf. A Durban legend.', popular: true, rating: 4.9, reviews: 74 },

  // WINGS
  { id: 'wings', category: 'Wings', name: 'Wings', price: 80, image: IMAGES.WINGS_01, description: 'Crispy on the outside, juicy inside. Spiced with our special seasoning blend.', popular: true, rating: 4.9, reviews: 204 },

  // SHAWARMAS
  { id: 'chicken-shawarma', category: 'Shawarmas', name: 'Chicken Shawarma', price: 85, image: IMAGES.SHAWARMA_01, description: 'Grilled chicken with salad, green peppers, tomatoes and house sauce.', popular: false, rating: 4.7, reviews: 88 },
  { id: 'steak-shawarma', category: 'Shawarmas', name: 'Steak Shawarma', price: 95, image: IMAGES.SHAWARMA_02, description: 'Tender steak strips grilled with salad, green peppers and tomatoes.', popular: false, rating: 4.8, reviews: 72 },

  // SANDWICHES
  { id: 'chicken-mayo', category: 'Sandwiches', name: 'Chicken & Mayo', price: 60, image: IMAGES.SANDWICH_01, description: 'Grilled chicken with creamy mayo on toasted bread.', popular: false, rating: 4.5, reviews: 55 },
  { id: 'grilled-steak-sandwich', category: 'Sandwiches', name: 'Grilled Steak Sandwich', price: 90, image: IMAGES.SANDWICH_02, description: 'Juicy grilled steak strips on toasted bread with peppers and sauce.', popular: false, rating: 4.7, reviews: 48 },
  { id: 'cheesy-jalapeno-steak', category: 'Sandwiches', name: 'Cheesy Jalapeño Steak', price: 100, image: IMAGES.SANDWICH_02, description: 'Steak with melted cheese and jalapeños. For those who like it hot.', popular: false, rating: 4.8, reviews: 39 },
  { id: 'texan-steak', category: 'Sandwiches', name: 'Texan Steak Sandwich', price: 130, image: IMAGES.SANDWICH_01, description: 'Big, bold, and unapologetic. Thick-cut steak with all the trimmings.', popular: false, rating: 4.8, reviews: 31 },

  // FRIES
  { id: 'small-fries', category: 'Fries', name: 'Small Fries', price: 40, image: IMAGES.FRIES_01, description: 'Golden crispy fries, seasoned to perfection.', popular: false, rating: 4.5, reviews: 210 },
  { id: 'medium-fries', category: 'Fries', name: 'Medium Fries', price: 50, image: IMAGES.FRIES_01, description: 'Golden crispy fries, seasoned to perfection.', popular: false, rating: 4.5, reviews: 185 },
  { id: 'large-fries', category: 'Fries', name: 'Large Fries', price: 60, image: IMAGES.FRIES_02, description: 'A generous portion of seasoned crispy fries.', popular: false, rating: 4.6, reviews: 173 },
  { id: 'chips-parcel', category: 'Fries', name: 'Chips Parcel', price: 75, image: IMAGES.FRIES_02, description: 'A loaded parcel of chips with sauces drizzled on top. Shareable (or not).', popular: false, rating: 4.7, reviews: 127 },

  // PIZZA
  { id: 'margherita', category: 'Pizza', name: 'Margherita Pizza', price: 75, image: IMAGES.PIZZA_01, description: 'Tomato base, mozzarella, fresh herbs. Simple. Perfect.', popular: false, rating: 4.5, reviews: 66 },
  { id: 'veg-supreme', category: 'Pizza', name: 'Veg Supreme Pizza', price: 100, image: IMAGES.PIZZA_02, description: 'Loaded with fresh vegetables, mushrooms, peppers and melted cheese.', popular: false, rating: 4.6, reviews: 54 },
  { id: 'chicken-mayo-pizza', category: 'Pizza', name: 'Chicken & Mayo Pizza', price: 95, image: IMAGES.PIZZA_03, description: 'Tender chicken pieces with creamy mayo on a golden base.', popular: false, rating: 4.7, reviews: 78 },
  { id: 'peri-peri-pizza', category: 'Pizza', name: 'Peri Peri Chicken Pizza', price: 95, image: IMAGES.PIZZA_03, description: 'Peri peri marinated chicken with peppers and melted cheese.', popular: false, rating: 4.7, reviews: 69 },
  { id: 'creamy-jalapeno-pizza', category: 'Pizza', name: 'Creamy Jalapeño Pizza', price: 95, image: IMAGES.PIZZA_04, description: 'Creamy jalapeño sauce, chicken, melted mozzarella. Pull-worthy cheese guaranteed.', popular: false, rating: 4.8, reviews: 91 },
  { id: 'chicken-mushroom-pizza', category: 'Pizza', name: 'Chicken Mushroom Pizza', price: 100, image: IMAGES.PIZZA_02, description: 'Succulent chicken with earthy mushrooms and creamy cheese blend.', popular: false, rating: 4.7, reviews: 57 },
  { id: 'bbq-steak-pizza', category: 'Pizza', name: 'BBQ Steak Pizza', price: 100, image: IMAGES.PIZZA_07, description: 'Tender steak strips, BBQ sauce, onions and melted cheese.', popular: false, rating: 4.8, reviews: 82 },
  { id: 'chilli-steak-pizza', category: 'Pizza', name: 'Chilli Steak Pizza', price: 100, image: IMAGES.PIZZA_05, description: 'Spicy steak with chilli sauce, peppers and cheese.', popular: false, rating: 4.8, reviews: 63 },
  { id: 'steak-mushroom-pizza', category: 'Pizza', name: 'Steak Mushroom Pizza', price: 110, image: IMAGES.PIZZA_02, description: 'Steak strips with mushrooms, herbs and melted cheese.', popular: false, rating: 4.7, reviews: 47 },
  { id: 'steak-supreme-pizza', category: 'Pizza', name: 'Steak Supreme Pizza', price: 120, image: IMAGES.PIZZA_06, description: 'The ultimate steak pizza — fully loaded, generously topped.', popular: true, rating: 4.9, reviews: 119 },
  { id: 'fully-loaded-pizza', category: 'Pizza', name: 'Fully Loaded Pizza', price: 230, image: IMAGES.PIZZA_FULL, description: 'Everything on it. The grandest pizza we make.', popular: true, rating: 4.9, reviews: 88 },
];

export const CATEGORIES = ['All', 'Smash Burgers', 'Old School Burgers', 'Bunny Chow', 'Wraps', 'Gatsbys', 'Wings', 'Shawarmas', 'Sandwiches', 'Fries', 'Pizza'];