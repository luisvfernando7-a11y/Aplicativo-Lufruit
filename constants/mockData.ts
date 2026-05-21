// constants/mockData.ts
export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  category: 'featured' | 'protein' | 'salads';
  kcal: number;
  protein: number;
  carbs: number;
  fat: number;
  image: string;
  tag?: string;
}

export const PRODUCTS: Product[] = [
  {
    id: '1',
    name: 'Greens Bowl',
    description: 'Brócolis, Espinafre, Sal, Black pepper, Springome Green',
    price: 32.9,
    category: 'salads',
    kcal: 280,
    protein: 18,
    carbs: 24,
    fat: 8,
    image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=400&q=80',
    tag: 'Leve',
  },
  {
    id: '2',
    name: 'Rainbow Veggie',
    description: 'Quinoa ervas, couve desfiada, frango grelhado, brócolis picante, abacate',
    price: 38.9,
    category: 'featured',
    kcal: 420,
    protein: 32,
    carbs: 38,
    fat: 12,
    image: 'https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?w=400&q=80',
    tag: 'IA Pick',
  },
  {
    id: '3',
    name: 'Protein Plate',
    description: 'Frango, arroz integral, feijão carioca, legumes grelhados',
    price: 42.9,
    category: 'protein',
    kcal: 580,
    protein: 48,
    carbs: 52,
    fat: 14,
    image: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=400&q=80',
    tag: 'High Protein',
  },
  {
    id: '4',
    name: 'Broccoli Delight',
    description: 'Brócolis no vapor, quinoa, molho tahine, castanhas',
    price: 29.9,
    category: 'salads',
    kcal: 310,
    protein: 14,
    carbs: 28,
    fat: 16,
    image: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=400&q=80',
  },
  {
    id: '5',
    name: 'Herb Bean Patty',
    description: 'Hambúrguer de grão-de-bico, alface, tomate, molho verde',
    price: 35.9,
    category: 'featured',
    kcal: 390,
    protein: 22,
    carbs: 44,
    fat: 10,
    image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=400&q=80',
  },
  {
    id: '6',
    name: 'Springome Bowl',
    description: 'Mix de grãos, edamame, cenoura ralada, molho missô',
    price: 31.9,
    category: 'protein',
    kcal: 350,
    protein: 20,
    carbs: 40,
    fat: 9,
    image: 'https://images.unsplash.com/photo-1551326844-4df70f978d18?w=400&q=80',
  },
];

export const CATEGORIES = [
  { key: 'featured', label: 'Em Destaque' },
  { key: 'protein', label: 'Protein Plates' },
  { key: 'salads', label: 'Salads' },
];
