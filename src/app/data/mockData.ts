export interface FoodItem {
  id: string;
  name: string;
  category: string;
  quantity: number;
  unit: string;
  expiryDate: Date;
  daysUntilExpiry: number;
  addedDate: Date;
  price: number;
}

export interface Recipe {
  id: string;
  name: string;
  ingredients: string[];
  expiringIngredients: string[];
  prepTime: number;
  difficulty: string;
  image: string;
  instructions: string[];
}

export interface MonthlyMetrics {
  month: string;
  saved: number;
  wasted: number;
  savings: number;
}

// Función helper para calcular días hasta expiración
const daysUntil = (date: Date) => {
  const today = new Date();
  const expiry = new Date(date);
  const diffTime = expiry.getTime() - today.getTime();
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  return diffDays;
};

// Inventario de alimentos
export const foodInventory: FoodItem[] = [
  {
    id: '1',
    name: 'Leche Entera',
    category: 'Lácteos',
    quantity: 1,
    unit: 'litro',
    expiryDate: new Date(2026, 4, 20), // Mañana
    daysUntilExpiry: 1,
    addedDate: new Date(2026, 4, 15),
    price: 2.50
  },
  {
    id: '2',
    name: 'Yogur Natural',
    category: 'Lácteos',
    quantity: 4,
    unit: 'unidades',
    expiryDate: new Date(2026, 4, 19), // Hoy
    daysUntilExpiry: 0,
    addedDate: new Date(2026, 4, 12),
    price: 3.20
  },
  {
    id: '3',
    name: 'Pollo',
    category: 'Carnes',
    quantity: 500,
    unit: 'gramos',
    expiryDate: new Date(2026, 4, 21), // 2 días
    daysUntilExpiry: 2,
    addedDate: new Date(2026, 4, 17),
    price: 5.80
  },
  {
    id: '4',
    name: 'Espinacas',
    category: 'Verduras',
    quantity: 200,
    unit: 'gramos',
    expiryDate: new Date(2026, 4, 19), // Hoy
    daysUntilExpiry: 0,
    addedDate: new Date(2026, 4, 16),
    price: 1.50
  },
  {
    id: '5',
    name: 'Tomates',
    category: 'Verduras',
    quantity: 6,
    unit: 'unidades',
    expiryDate: new Date(2026, 4, 22), // 3 días
    daysUntilExpiry: 3,
    addedDate: new Date(2026, 4, 18),
    price: 2.40
  },
  {
    id: '6',
    name: 'Manzanas',
    category: 'Frutas',
    quantity: 8,
    unit: 'unidades',
    expiryDate: new Date(2026, 4, 26), // 7 días
    daysUntilExpiry: 7,
    addedDate: new Date(2026, 4, 18),
    price: 3.60
  },
  {
    id: '7',
    name: 'Queso Cheddar',
    category: 'Lácteos',
    quantity: 250,
    unit: 'gramos',
    expiryDate: new Date(2026, 5, 2), // 14 días
    daysUntilExpiry: 14,
    addedDate: new Date(2026, 4, 18),
    price: 4.20
  },
  {
    id: '8',
    name: 'Carne Molida',
    category: 'Carnes',
    quantity: 400,
    unit: 'gramos',
    expiryDate: new Date(2026, 4, 20), // 1 día
    daysUntilExpiry: 1,
    addedDate: new Date(2026, 4, 18),
    price: 6.50
  },
  {
    id: '9',
    name: 'Plátanos',
    category: 'Frutas',
    quantity: 5,
    unit: 'unidades',
    expiryDate: new Date(2026, 4, 21), // 2 días
    daysUntilExpiry: 2,
    addedDate: new Date(2026, 4, 17),
    price: 1.80
  },
  {
    id: '10',
    name: 'Zanahorias',
    category: 'Verduras',
    quantity: 10,
    unit: 'unidades',
    expiryDate: new Date(2026, 4, 30), // 11 días
    daysUntilExpiry: 11,
    addedDate: new Date(2026, 4, 18),
    price: 2.00
  }
];

// Recetas sugeridas basadas en ingredientes próximos a caducar
export const suggestedRecipes: Recipe[] = [
  {
    id: '1',
    name: 'Batido Verde Energético',
    ingredients: ['Espinacas', 'Plátanos', 'Yogur Natural', 'Miel'],
    expiringIngredients: ['Espinacas', 'Yogur Natural', 'Plátanos'],
    prepTime: 5,
    difficulty: 'Fácil',
    image: 'green smoothie healthy',
    instructions: [
      'Lava las espinacas frescas',
      'Pela los plátanos y córtalos en trozos',
      'Agrega todos los ingredientes a la licuadora',
      'Licúa hasta obtener una mezcla suave',
      'Sirve inmediatamente'
    ]
  },
  {
    id: '2',
    name: 'Pollo Salteado con Espinacas',
    ingredients: ['Pollo', 'Espinacas', 'Tomates', 'Aceite de oliva', 'Ajo'],
    expiringIngredients: ['Pollo', 'Espinacas'],
    prepTime: 25,
    difficulty: 'Media',
    image: 'chicken spinach stir fry',
    instructions: [
      'Corta el pollo en cubos pequeños',
      'Calienta aceite de oliva en un sartén',
      'Saltea el pollo hasta que esté dorado',
      'Agrega las espinacas y tomates',
      'Cocina por 5 minutos más y sirve caliente'
    ]
  },
  {
    id: '3',
    name: 'Hamburguesas Caseras',
    ingredients: ['Carne Molida', 'Tomates', 'Queso Cheddar', 'Pan', 'Lechuga'],
    expiringIngredients: ['Carne Molida'],
    prepTime: 20,
    difficulty: 'Fácil',
    image: 'homemade burger fresh',
    instructions: [
      'Forma las hamburguesas con la carne molida',
      'Sazona con sal y pimienta',
      'Cocina en sartén 4 minutos por lado',
      'Agrega el queso en el último minuto',
      'Sirve con tomates y lechuga'
    ]
  },
  {
    id: '4',
    name: 'Smoothie Bowl de Frutas',
    ingredients: ['Plátanos', 'Yogur Natural', 'Manzanas', 'Granola', 'Miel'],
    expiringIngredients: ['Plátanos', 'Yogur Natural'],
    prepTime: 10,
    difficulty: 'Fácil',
    image: 'smoothie bowl colorful',
    instructions: [
      'Congela los plátanos por 1 hora',
      'Licúa con yogur hasta obtener consistencia cremosa',
      'Vierte en un bowl',
      'Decora con manzanas en rodajas y granola',
      'Agrega un toque de miel'
    ]
  }
];

// Métricas mensuales
export const monthlyMetrics: MonthlyMetrics[] = [
  { month: 'Ene', saved: 15, wasted: 5, savings: 45 },
  { month: 'Feb', saved: 18, wasted: 4, savings: 54 },
  { month: 'Mar', saved: 22, wasted: 3, savings: 66 },
  { month: 'Abr', saved: 25, wasted: 2, savings: 75 },
  { month: 'May', saved: 28, wasted: 2, savings: 84 }
];

// Resumen del mes actual
export const currentMonthSummary = {
  totalItemsSaved: 28,
  totalItemsWasted: 2,
  moneySaved: 84.50,
  co2Reduced: 42.5, // kg
  itemsExpiringSoon: foodInventory.filter(item => item.daysUntilExpiry <= 3).length
};
