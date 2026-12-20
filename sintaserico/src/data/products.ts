export interface Product {
  id: string;
  slug: string;
  name: string;
  category: 'homens' | 'mulheres' | 'acessorios';
  price: number; // AOA
  description: string;
  images: string[];
  colors: string[];
  sizes: string[];
  featured?: boolean;
  tag?: string;
}

export const products: Product[] = [
  // Homens
  {
    id: 'm01',
    slug: 'tshirt-riqueza-preta',
    name: 'T-Shirt Riqueza Preta',
    category: 'homens',
    price: 12500,
    description: 'Camiseta premium em algodão de alta qualidade com o icónico logótipo da cabra e a palavra RIQUEZA. Corte regular, ideal para o dia a dia com atitude.',
    images: ['/images/men-01.png', '/images/men-02.png', '/images/men-03.png'],
    colors: ['Preto'],
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    featured: true,
  },
  {
    id: 'm02',
    slug: 'tshirt-riqueza-branca',
    name: 'T-Shirt Riqueza Branca',
    category: 'homens',
    price: 12500,
    description: 'Versão branca clássica da nossa T-Shirt Riqueza. Logótipo preto de alto contraste. Minimalismo com poder.',
    images: ['/images/men-04.png', '/images/men-05.png', '/images/men-06.png'],
    colors: ['Branco'],
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    featured: true,
  },
  {
    id: 'm03',
    slug: 'hoodie-riqueza-preto',
    name: 'Hoodie Riqueza Preto',
    category: 'homens',
    price: 28500,
    description: 'Hoodie oversized em moletom premium. Logótipo branco na frente e na costas com a frase “Sinta-se rico”. Conforto e presença.',
    images: ['/images/men-13.png', '/images/men-14.png', '/images/men-07.png'],
    colors: ['Preto'],
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    featured: true,
    tag: 'Best Seller',
  },
  {
    id: 'm04',
    slug: 'hoodie-riqueza-branco',
    name: 'Hoodie Riqueza Branco',
    category: 'homens',
    price: 28500,
    description: 'Hoodie branco limpo com logótipo preto. Peça versátil para qualquer estação.',
    images: ['/images/men-10.png', '/images/men-11.png'],
    colors: ['Branco'],
    sizes: ['S', 'M', 'L', 'XL'],
  },
  {
    id: 'm05',
    slug: 'tshirt-sinta-se-rico-dourado',
    name: 'T-Shirt Sinta-se Rico Dourado',
    category: 'homens',
    price: 13500,
    description: 'T-shirt preta com tipografia dourada “SINTA-SE RICO” e detalhe da cabra. Declaração de atitude.',
    images: ['/images/men-08.png', '/images/men-24.png'],
    colors: ['Preto'],
    sizes: ['S', 'M', 'L', 'XL'],
    featured: true,
  },
  {
    id: 'm06',
    slug: 'tshirt-eu-quero-ficar-rico',
    name: 'T-Shirt Eu Quero Ficar Rico',
    category: 'homens',
    price: 13500,
    description: 'Mensagem direta e poderosa em dourado. Para quem não esconde a ambição.',
    images: ['/images/men-25.png'],
    colors: ['Preto'],
    sizes: ['S', 'M', 'L', 'XL'],
  },
  {
    id: 'm07',
    slug: 'calcas-joggers-riqueza',
    name: 'Joggers Riqueza',
    category: 'homens',
    price: 19500,
    description: 'Calças de treino/joggers com logótipo RIQUEZA. Corte confortável, elastano e bolsos.',
    images: ['/images/men-17.png', '/images/men-18.png', '/images/men-26.png'],
    colors: ['Preto', 'Cinza'],
    sizes: ['S', 'M', 'L', 'XL'],
  },
  {
    id: 'm08',
    slug: 'hoodie-zip-ricosinta',
    name: 'Hoodie Zip Ricosinta',
    category: 'homens',
    price: 29500,
    description: 'Hoodie com fecho e logótipo circular RICOSINTA-SE. Estilo street premium.',
    images: ['/images/men-19.png'],
    colors: ['Preto'],
    sizes: ['S', 'M', 'L', 'XL'],
  },
  // Mulheres
  {
    id: 'w01',
    slug: 'tshirt-riqueza-mulher-branca',
    name: 'T-Shirt Riqueza Feminina Branca',
    category: 'mulheres',
    price: 11500,
    description: 'Corte feminino ajustado. Logótipo RIQUEZA no peito. Combina perfeitamente com as nossas leggings.',
    images: ['/images/women-02.png', '/images/women-05.png'],
    colors: ['Branco'],
    sizes: ['XS', 'S', 'M', 'L'],
    featured: true,
  },
  {
    id: 'w02',
    slug: 'tshirt-riqueza-mulher-preta',
    name: 'T-Shirt Riqueza Feminina Preta',
    category: 'mulheres',
    price: 11500,
    description: 'T-shirt preta com logótipo branco. Peça essencial do guarda-roupa Riqueza.',
    images: ['/images/women-04.png', '/images/women-18.png'],
    colors: ['Preto'],
    sizes: ['XS', 'S', 'M', 'L'],
  },
  {
    id: 'w03',
    slug: 'hoodie-riqueza-feminino',
    name: 'Hoodie Riqueza Feminino',
    category: 'mulheres',
    price: 27500,
    description: 'Hoodie oversized feminino. Conforto máximo com presença de marca.',
    images: ['/images/women-07.png', '/images/women-10.png'],
    colors: ['Branco', 'Preto'],
    sizes: ['XS', 'S', 'M', 'L'],
    featured: true,
  },
  {
    id: 'w04',
    slug: 'conjunto-treino-riqueza',
    name: 'Conjunto Treino Riqueza',
    category: 'mulheres',
    price: 24500,
    description: 'Top + Leggings com logótipo. Ideal para treino ou street style. Tecido de alta compressão e respirabilidade.',
    images: ['/images/women-11.png', '/images/women-12.png', '/images/left-baner-image-01.jpeg'],
    colors: ['Branco', 'Preto', 'Salmão'],
    sizes: ['XS', 'S', 'M', 'L'],
    tag: 'Novo',
  },
  // Acessórios
  {
    id: 'a01',
    slug: 'pulseira-sinta-se-rico',
    name: 'Pulseira Sinta-se Rico',
    category: 'acessorios',
    price: 8500,
    description: 'Pulseira em aço inoxidável com gravação “Sinta-se rico”. Fecho seguro. Unissexo.',
    images: ['/images/accessories-01.jpeg', '/images/accessories-09.png', '/images/accessories-10.png'],
    colors: ['Prata'],
    sizes: ['Único'],
    featured: true,
  },
  {
    id: 'a02',
    slug: 'colar-dogtag-sinta-se-rico',
    name: 'Colar Dog Tag Sinta-se Rico',
    category: 'acessorios',
    price: 9500,
    description: 'Dog tag em aço com gravação elegante. Corrente inclusa.',
    images: ['/images/accessories-07.png'],
    colors: ['Prata'],
    sizes: ['Único'],
  },
  {
    id: 'a03',
    slug: 'colar-dogtag-riqueza',
    name: 'Colar Dog Tag Riqueza',
    category: 'acessorios',
    price: 9500,
    description: 'Dog tag com o logótipo da cabra e a palavra RIQUEZA. Peça de identidade.',
    images: ['/images/accessories-08.png'],
    colors: ['Prata'],
    sizes: ['Único'],
  },
  {
    id: 'a04',
    slug: 'caneca-ricosinta',
    name: 'Caneca Ricosinta',
    category: 'acessorios',
    price: 6500,
    description: 'Caneca preta ou branca com o logótipo circular RICOSINTA-SE. Cerâmica de qualidade.',
    images: ['/images/accessories-02.png', '/images/accessories-05.png', '/images/accessories-03.png', '/images/accessories-06.png', '/images/accessories-04.png'],
    colors: ['Preto', 'Branco'],
    sizes: ['Único'],
  },
];

export function getProductBySlug(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}

export function getProductsByCategory(category: string): Product[] {
  return products.filter((p) => p.category === category);
}

export function getFeaturedProducts(): Product[] {
  return products.filter((p) => p.featured);
}

export function formatPrice(aoa: number): string {
  return new Intl.NumberFormat('pt-AO', {
    style: 'currency',
    currency: 'AOA',
    minimumFractionDigits: 0,
  }).format(aoa);
}
