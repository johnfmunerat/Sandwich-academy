
export interface Ingredient {
  id: string;
  name: string;
  imageUrl: string;// la que se ve en el menu (shakers)
  category: 'bread' | 'sauce' | 'meat' | 'veg' | 'extra';
  scale?: number;
  visualUrl?: string;// la que se ve en el sandwich (dust)
}

export interface SandwichRecipe {
  id: string;
  name: string;
  ingredients: string[]; // List of ingredient IDs in order
}

export interface GameState {
  score: number;
  currentSandwichIndex: number;
  completedSandwiches: string[]; // IDs of 100% correctly made sandwiches
  status: 'INTRO' | 'PLAYING' | 'FEEDBACK' | 'VICTORY' | 'GAMEOVER';
  userAttempt: string[];
}
