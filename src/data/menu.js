export const MENU_CATEGORIES = [
  { id: 'todos', label: 'Todos' },
  { id: 'hamburgueres', label: 'Hambúrgueres' },
  { id: 'combos', label: 'Combos' },
  { id: 'acompanhamentos', label: 'Acompanhamentos' },
  { id: 'bebidas', label: 'Bebidas' },
];

export const MENU_ITEMS = [
  // HAMBÚRGUERES
  {
    id: 'brasa-classic',
    category: 'hamburgueres',
    name: 'Brasa Classic',
    description:
      'Blend artesanal 160g grelhado na brasa, queijo cheddar derretido, alface americana, tomate fresco e maionese da casa no pão brioche.',
    price: 26.9,
    image: '/images/brasa-classic.jpg',
    featured: true,
    badge: 'Clássico',
  },
  {
    id: 'brasa-bacon',
    category: 'hamburgueres',
    name: 'Brasa Bacon',
    description:
      'Blend 160g na brasa, fatias generosas de bacon crocante defumado, queijo cheddar, cebola caramelizada e molho especial no brioche.',
    price: 32.9,
    image: '/images/hero-burger.jpg',
    featured: true,
    badge: 'Mais pedido',
  },
  {
    id: 'smash-duplo',
    category: 'hamburgueres',
    name: 'Smash Duplo',
    description:
      'Dois smash burgers de 90g com crosta crocante na chapa, duplo queijo prato, picles artesanal e molho da casa no pão brioche.',
    price: 29.9,
    image: '/images/brasa-classic.jpg',
    featured: false,
  },
  {
    id: 'cheddar-supreme',
    category: 'hamburgueres',
    name: 'Cheddar Supreme',
    description:
      'Blend 180g suculento, creme de cheddar maturado em dobro, farofa crocante de bacon e pão brioche tostado na manteiga.',
    price: 34.9,
    image: '/images/cheddar-supreme.jpg',
    featured: true,
    badge: 'Especial',
  },
  {
    id: 'bbq-especial',
    category: 'hamburgueres',
    name: 'BBQ Especial',
    description:
      'Blend 180g na brasa, queijo cheddar, onion rings crocantes, bacon em tiras e molho barbecue defumado artesanal.',
    price: 36.9,
    image: '/images/bbq-especial.jpg',
    featured: false,
  },

  // COMBOS
  {
    id: 'combo-classic',
    category: 'combos',
    name: 'Combo Classic',
    description:
      '1 Brasa Classic + 1 Batata Frita crocante individual + 1 Refrigerante Lata 350ml bem gelado.',
    price: 36.9,
    image: '/images/combo-classic.jpg',
    featured: false,
    badge: 'Combo',
  },
  {
    id: 'combo-bacon',
    category: 'combos',
    name: 'Combo Bacon',
    description:
      '1 Brasa Bacon + 1 Batata Frita crocante individual + 1 Refrigerante Lata 350ml bem gelado.',
    price: 42.9,
    image: '/images/combo-classic.jpg',
    featured: false,
    badge: 'Combo',
  },

  // ACOMPANHAMENTOS
  {
    id: 'batata-frita',
    category: 'acompanhamentos',
    name: 'Batata Frita',
    description:
      'Porção generosa de batatas rústicas sequinhas e crocantes por fora, macias por dentro, finalizadas com flor de sal e páprica.',
    price: 12.9,
    image: '/images/batata-frita.jpg',
    featured: false,
  },
  {
    id: 'batata-suprema',
    category: 'acompanhamentos',
    name: 'Batata Suprema',
    description:
      'Nossa batata frita crocante coberta com creme de cheddar cremoso e cubos de bacon defumado.',
    price: 18.9,
    image: '/images/batata-frita.jpg',
    featured: false,
  },
  {
    id: 'onion-rings',
    category: 'acompanhamentos',
    name: 'Onion Rings',
    description:
      'Anéis de cebola empanados na farinha panko super crocantes, acompanhados de molho defumado da casa.',
    price: 16.9,
    image: '/images/batata-frita.jpg',
    featured: false,
  },

  // BEBIDAS
  {
    id: 'refrigerante-lata',
    category: 'bebidas',
    name: 'Refrigerante Lata',
    description: 'Lata 350ml bem gelada. Informe o sabor desejado nas observações do pedido.',
    price: 6.0,
    image: '/images/refrigerante-lata.svg',
    featured: false,
  },
  {
    id: 'refrigerante-600',
    category: 'bebidas',
    name: 'Refrigerante 600ml',
    description: 'Garrafa 600ml ideal para compartilhar. Informe o sabor desejado nas observações.',
    price: 9.0,
    image: '/images/refrigerante-600.svg',
    featured: false,
  },
  {
    id: 'agua-mineral',
    category: 'bebidas',
    name: 'Água Mineral',
    description: 'Garrafa 500ml gelada (com ou sem gás). Informe sua preferência nas observações.',
    price: 4.0,
    image: '/images/agua-mineral.svg',
    featured: false,
  },
];
