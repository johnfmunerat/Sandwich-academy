
import { Ingredient, SandwichRecipe } from './types';

export const INGREDIENTS: Ingredient[] = [
  // BREADS
  { id: 'white', name: 'White', category: 'bread', imageUrl: '/images/White.png', scale:0.8 },
  { id: 'pumpernickel', name: 'Pumpernickel', category: 'bread', imageUrl: '/images/Pumpernickel.png', scale:0.8 },
  { id: 'whole_wheat', name: 'Whole Wheat', category: 'bread', imageUrl: '/images/Wheat.png', scale:0.8 },
  { id: 'rye', name: 'Rye', category: 'bread', imageUrl: '/images/Rye.png', scale:0.8 },
  { 
    id: 'cuban_bread', 
    name: 'Cuban Bread', 
    category: 'bread', 
    imageUrl: '/images/Cuban bread.png', 
    visualUrl: '/images/Cuban bread1.png', // bottom
    topImageUrl: '/images/Cuban bread2.png', // top
    scale: 2
  
  },

  // MEATS
  { id: 'corned_beef_6oz', name: 'Corned beef 6 oz', category: 'meat', imageUrl: '/images/Cornedbeef.png' },
  { id: 'roasted_pork_2oz', name: 'Roasted Pork 2 oz', category: 'meat', imageUrl: '/images/Roastpork.png' },
  { id: 'salami', name: 'Salami', category: 'meat', imageUrl: '/images/Salami.png', scale: 0.75 },
  { id: 'ham_3oz', name: 'Ham 3 oz', category: 'meat', imageUrl: '/images/Ham 3oz.png' },
  { id: 'ham_6oz', name: 'Ham 6 oz', category: 'meat', imageUrl: '/images/Ham 6oz.png' },
  { id: 'turkey_3oz', name: 'Turkey Br 3 oz', category: 'meat', imageUrl: '/images/Turkey Breast 3 oz.png' },
  { id: 'turkey_6oz', name: 'Turkey Br 6 oz', category: 'meat', imageUrl: '/images/Turkey Breast 6 oz.png' },
  { id: 'pastrami_6oz', name: 'Pastrami 6 oz', category: 'meat', imageUrl: '/images/Pastrami 6 oz.png' },
  { id: 'roast_beef_6oz', name: 'Roast Beef 6 oz', category: 'meat', imageUrl: '/images/Roast Beef.png' },
  { id: 'bacon', name: 'Bacon', category: 'meat', imageUrl: '/images/Bacon.png', scale: 0.75 },
  { id: 'tuna_salad', name: 'Tuna Salad', category: 'meat', imageUrl: '/images/Tuna Salad.png', scale: 0.60 },
  { id: 'turkey_pecan_salad', name: 'Turkey Pecan Sl', category: 'meat', imageUrl: '/images/Turkey Pecan.png', scale: 0.60 },

  // VEGETABLES / PICKLES
  { id: 'sauerkraut', name: 'Souerkraut', category: 'veg', imageUrl: '/images/Sauerkraut.png' },
  { id: 'cucumber', name: 'Cucumber', category: 'veg', imageUrl: '/images/Cucumber.png', scale: 0.60 },
  { id: 'german_pickle', name: 'german pickle', category: 'veg', imageUrl: '/images/German Pickel.png', scale: 0.60 },
  { id: 'red_onion', name: 'Red Onion', category: 'veg', imageUrl: '/images/Red Onion.png', scale: 0.60 },
  { id: 'lettuce', name: 'Lettuce', category: 'veg', imageUrl: '/images/Lettuce.png' },
  { id: 'hamburger_pickles', name: 'Hamburger pick', category: 'veg', imageUrl: '/images/Hamburger Pickel.png' },
  { id: 'tomatoes', name: 'Tomatoes', category: 'veg', imageUrl: '/images/Tomatoes.png', scale:  0.60 },

  // SAUCES
  { id: 'mustard', name: 'Mustard', category: 'sauce', imageUrl: '/images/Mustard.png', scale: 0.70 },
  { id: 'mayonnaise', name: 'Mayonnaise', category: 'sauce', imageUrl: '/images/Mayonnaise.png', scale: 0.70 },
  { id: 'mustard_sauce', name: 'Mustard Sauce', category: 'sauce', imageUrl: '/images/Mustard Sauce.png', scale: 0.70 },
  { id: 'garlic_herb_butter', name: 'Garlic Herb But', category: 'sauce', imageUrl: '/images/GHB.png', scale: 0.70 },

  // CHEESES & EXTRAS
  { id: 'Jalsberg_cheese', name: 'Jalsberg Cheese', category: 'extra', imageUrl: '/images/Jalsberg Cheese.png', scale: 0.75 },
  {
     id: 'salt_pepper', 
     name: 'Salt-Pepper', 
     category: 'extra', 
     imageUrl: '/images/Salt-Pepper-Shakers.png',
     visualUrl: '/images/Salt-Pepper-Powder.png',
     scale: 0.75
    },
  { id: 'mushrooms', name: 'Mushrooms', category: 'veg', imageUrl: '/images/Mushrooms.png', scale: 0.70 },
];

export const SANDWICHES: SandwichRecipe[] = [
  { id: 'reuben', name: 'REUBEN', ingredients: ['pumpernickel', 'mustard_sauce', 'corned_beef_6oz', 'sauerkraut', 'Jalsberg_cheese', 'mustard_sauce', 'pumpernickel'] },
  { id: 'monte_cristo', name: 'MONTE CRISTO', ingredients: ['pumpernickel', 'mustard_sauce', 'ham_3oz', 'salami', 'salami', 'salami', 'mustard_sauce', 'pumpernickel', 'mustard_sauce', 'turkey_3oz', 'german_pickle', 'german_pickle', 'Jalsberg_cheese', 'mustard_sauce', 'pumpernickel'] },
  { id: 'roast_beef', name: 'ROAST BEEF', ingredients: ['pumpernickel', 'mustard_sauce', 'roast_beef_6oz', 'salt_pepper', 'mustard_sauce', 'pumpernickel'] },
  { id: 'turkey_breast', name: 'TURKEY BREAST', ingredients: ['pumpernickel', 'mayonnaise', 'turkey_6oz', 'salt_pepper', 'lettuce', 'mayonnaise', 'pumpernickel'] },
  { id: 'turkey_pecan', name: 'TURKEY PECAN', ingredients: ['pumpernickel', 'mayonnaise', 'turkey_pecan_salad', 'turkey_pecan_salad', 'mayonnaise', 'pumpernickel'] },
  { id: 'tuna', name: 'TUNA', ingredients: ['pumpernickel', 'mayonnaise', 'tuna_salad', 'tuna_salad', 'mayonnaise', 'pumpernickel'] },
  { id: 'ham_cheese', name: 'HAM AND CHEESE', ingredients: ['pumpernickel', 'mustard_sauce', 'ham_6oz', 'Jalsberg_cheese', 'mustard_sauce', 'pumpernickel'] },
  { id: 'corned_beef', name: 'CORNED BEEF',  ingredients: ['pumpernickel', 'mustard_sauce', 'corned_beef_6oz', 'mustard_sauce', 'pumpernickel'] },
  { id: 'veggie', name: 'VEGGIE', ingredients: ['pumpernickel', 'mustard_sauce', 'Jalsberg_cheese', 'Jalsberg_cheese', 'tomatoes', 'tomatoes', 'tomatoes', 'tomatoes', 'salt_pepper',  'cucumber', 'cucumber', 'cucumber', 'german_pickle', 'german_pickle', 'german_pickle', 'red_onion', 'lettuce', 'Jalsberg_cheese', 'mustard_sauce', 'pumpernickel'] },
  { id: 'club', name: 'CLUB', ingredients: ['pumpernickel', 'mustard_sauce', 'ham_3oz', 'bacon', 'bacon', 'mayonnaise', 'pumpernickel', 'mayonnaise', 'turkey_3oz', 'tomatoes', 'tomatoes', 'tomatoes', 'salt_pepper', 'lettuce', 'Jalsberg_cheese', 'mayonnaise', 'pumpernickel'] },
  { id: 'turkey_club', name: 'TURKEY CLUB', ingredients: ['pumpernickel', 'mustard_sauce', 'turkey_3oz', 'bacon', 'bacon', 'mayonnaise', 'pumpernickel', 'mayonnaise', 'turkey_3oz', 'tomatoes', 'tomatoes', 'tomatoes', 'salt_pepper', 'lettuce', 'Jalsberg_cheese', 'mayonnaise', 'pumpernickel'] },
  { id: 'beef_martini', name: 'BEEF MARTINI', ingredients: ['white', 'garlic_herb_butter', 'roast_beef_6oz', 'salt_pepper', 'mushrooms', 'bacon', 'bacon', 'garlic_herb_butter', 'white'] },
  { id: 'pastrami', name: 'PASTRAMI', ingredients: ['pumpernickel', 'mustard_sauce', 'pastrami_6oz', 'mustard_sauce', 'pumpernickel'] },
  { id: 'blt', name: 'BLT', ingredients: ['white', 'mayonnaise', 'bacon', 'bacon', 'bacon', 'bacon', 'bacon', 'bacon', 'bacon', 'bacon', 'tomatoes', 'tomatoes', 'tomatoes', 'tomatoes', 'salt_pepper', 'lettuce', 'mayonnaise', 'white'] },
  { id: 'cuban', name: 'CUBAN', ingredients: ['cuban_bread', 'mustard', 'salami', 'salami', 'salami', 'roasted_pork_2oz', 'ham_3oz', 'hamburger_pickles', 'hamburger_pickles', 'hamburger_pickles', 'hamburger_pickles', 'Jalsberg_cheese', 'mustard', 'cuban_bread'] },
];
