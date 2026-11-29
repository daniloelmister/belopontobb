export type GalleryCategory = 'todos' | 'enxoval' | 'toalhas' | 'tematicos';

export interface EmbroideryService {
  id: string;
  number: string;
  category: Exclude<GalleryCategory, 'todos'>;
  categoryLabel: string;
  title: string;
  shortDescription: string;
  workNote: string;
  detailText: string;
  image: string;
  imageAlt: string;
  whatsappMessage: string;
}

export interface GalleryWork {
  id: string;
  category: Exclude<GalleryCategory, 'todos'>;
  categoryLabel: string;
  title: string;
  workNote: string;
  detailText: string;
  image: string;
  imageAlt: string;
  whatsappMessage: string;
}

export const BUSINESS_INFO = {
  name: 'Ateliê Marcia Faganello',
  address: 'R. 13 de Maio, 2295 - Jardim Colibri',
  phoneDisplay: '(44) 99850-4663',
  phoneRaw: '44998504663',
  whatsappNumber: '5544998504663',
  defaultWhatsappMessage:
    'Olá! Gostaria de solicitar um orçamento de bordado personalizado no Ateliê Marcia Faganello.',
};

export function buildWhatsappUrl(message: string = BUSINESS_INFO.defaultWhatsappMessage): string {
  return `https://wa.me/${BUSINESS_INFO.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export const HERO_MEDIA = {
  image: '/assets/aistudio/image_3401c8b3.png',
  alt: 'Ateliê de bordados equipado com três máquinas computadorizadas bordando flores e personagens em bastidores sobre bancada iluminada',
};

export const ABOUT_MEDIA = {
  image: '/assets/aistudio/WhatsApp_Image_2026-11-29_at_17.40.00__1__4acf16ba.jpeg',
  alt: 'Dupla de toalhas bordadas com flores delicadas, borboletas em relevo, renda e barrado rosa',
};

export const GALLERY_FILTERS: Array<{ id: GalleryCategory; label: string }> = [
  { id: 'todos', label: 'Todos' },
  { id: 'enxoval', label: 'Enxoval Bebê' },
  { id: 'toalhas', label: 'Toalhas' },
  { id: 'tematicos', label: 'Panos e Temáticos' },
];

export const EMBROIDERY_SERVICES: EmbroideryService[] = [
  {
    id: 'fraldas-e-paninhos',
    number: '01',
    category: 'enxoval',
    categoryLabel: 'Enxoval do bebê',
    title: 'Fraldas e Paninhos de Boca',
    shortDescription:
      'Bordado delicado com nome, barrado em tricoline e renda para acompanhar cada fase do bebê.',
    workNote: 'Fraldinhas bordadas com ursinha, borboletas e barrado xadrez rosa',
    detailText:
      'Peças macias com avesso protegido, barra aplicada em tecido 100% algodão e acabamento em passa-fita ou renda.',
    image: '/assets/aistudio/WhatsApp_Image_2026-11-29_at_17.39.57_f79929c4.jpeg',
    imageAlt: 'Par de fraldas bordadas com ursinha dormindo, borboletas, nome e barrado xadrez rosa com renda',
    whatsappMessage:
      'Olá! Gostaria de pedir um orçamento para fraldas e paninhos de boca bordados.',
  },
  {
    id: 'kits-de-enxoval',
    number: '02',
    category: 'enxoval',
    categoryLabel: 'Conjuntos coordenados',
    title: 'Kits Completos de Enxoval',
    shortDescription:
      'Toalha com capuz, cueiros e fraldas combinando tema, paleta de cores e monograma.',
    workNote: 'Conjunto com toalha de capuz e fraldas no tema cavalinho em azul-marinho',
    detailText:
      'Composição harmônica entre todas as peças do enxoval, com escolha personalizada de desenho, fonte e aviamentos.',
    image: '/assets/aistudio/WhatsApp_Image_2026-11-29_at_17.39.58_8a16cc86.jpeg',
    imageAlt: 'Kit de enxoval branco e azul-marinho com toalha de capuz e fraldas bordadas com cavalinho e renda guipir',
    whatsappMessage:
      'Olá! Gostaria de pedir um orçamento para um kit completo de enxoval bordado.',
  },
  {
    id: 'toalhas-personalizadas',
    number: '03',
    category: 'toalhas',
    categoryLabel: 'Banho e lavabo',
    title: 'Toalhas de Banho e Rosto',
    shortDescription:
      'Toalhas personalizadas com bordado em relevo, poás, renda guipir e barrado sob medida.',
    workNote: 'Jogo de toalhas com ursinha, poás bordados e barrado rosa',
    detailText:
      'Acabamento limpo e resistente às lavagens, ideal para presentear ou compor o enxoval infantil e adulto.',
    image: '/assets/aistudio/WhatsApp_Image_2026-11-29_at_17.39.58__3__f5e6d1ed.jpeg',
    imageAlt: 'Toalha de banho e toalha de rosto brancas bordadas com ursinha, poás e barrado rosa com renda',
    whatsappMessage:
      'Olá! Gostaria de pedir um orçamento para toalhas de banho e rosto bordadas.',
  },
  {
    id: 'panos-de-prato-tematicos',
    number: '04',
    category: 'tematicos',
    categoryLabel: 'Casa e datas especiais',
    title: 'Panos de Prato e Temáticos',
    shortDescription:
      'Panos de copa e peças comemorativas com bordado rico em cores, renda e barrados exclusivos.',
    workNote: 'Dupla de panos de prato natalinos com renda e barrado estampado',
    detailText:
      'Desenhos detalhados para cozinha, mesa posta e presentes sazonais com combinação de tecidos e rendas artesanais.',
    image: '/assets/aistudio/WhatsApp_Image_2026-11-29_at_17.40.00_d9652552.jpeg',
    imageAlt: 'Dois panos de prato brancos com bordados temáticos de Natal, guirlanda, biscoito e barrado verde com renda',
    whatsappMessage:
      'Olá! Gostaria de pedir um orçamento para panos de prato e bordados temáticos.',
  },
];

export const GALLERY_WORKS: GalleryWork[] = [
  {
    id: 'enxoval-henrique',
    category: 'enxoval',
    categoryLabel: 'Enxoval personalizado',
    title: 'Monograma e Ursinho Clássico',
    workNote: 'Toalhinhas em fustão com trenzinho, ursinho, inicial em dourado e renda guipir',
    detailText:
      'Combinação de bordado figurativo com inicial em ponto preenchido, finalizado com barrado listrado bege e pompom.',
    image: '/assets/aistudio/WhatsApp_Image_2026-11-29_at_17.39.58__2__7cdfe774.jpeg',
    imageAlt: 'Duas toalhinhas personalizadas com nome, trenzinho, ursinho, monograma dourado e barrado listrado com renda',
    whatsappMessage:
      'Olá! Vi o trabalho de monograma e ursinho clássico na galeria e quero um orçamento parecido.',
  },
  {
    id: 'kit-leon-carrinhos',
    category: 'toalhas',
    categoryLabel: 'Toalhas infantis',
    title: 'Tema Carrinhos e Ponto Festonê',
    workNote: 'Conjunto azul listrado com lua, estrelas, monograma e barra escalopada',
    detailText:
      'Bordado temático delicado acompanhado de recorte festonado contornado em linha azul e faixa coordenada.',
    image: '/assets/aistudio/WhatsApp_Image_2026-11-29_at_17.39.58__1__6eb23ef2.jpeg',
    imageAlt: 'Conjunto de toalhas azul e branco bordado com carrinhos, lua, estrelas e barrado escalopado',
    whatsappMessage:
      'Olá! Vi o conjunto de toalhas com carrinhos e ponto festonê na galeria e gostaria de um orçamento.',
  },
  {
    id: 'enxoval-heitor-gael',
    category: 'enxoval',
    categoryLabel: 'Kit maternidade',
    title: 'Enxoval Branco com Poás em Relevo',
    workNote: 'Toalha com capuz e fraldas em paleta neutra com ursinho e laço azul',
    detailText:
      'Visual leve e atemporal em branco e bege claro, com pontos de poá distribuídos ao redor do bordado principal.',
    image: '/assets/aistudio/WhatsApp_Image_2026-11-29_at_17.39.59_893b3b60.jpeg',
    imageAlt: 'Kit de enxoval branco com toalha de capuz e fraldinhas bordadas com ursinho de laço azul e poás',
    whatsappMessage:
      'Olá! Vi o kit branco com poás e ursinho na galeria e gostaria de solicitar um orçamento.',
  },
  {
    id: 'kit-berco-ursinhos',
    category: 'enxoval',
    categoryLabel: 'Conjunto completo',
    title: 'Enxoval Completo Ursinho e Trenzinho',
    workNote: 'Fraldas e toalhinhas coordenadas em bege e listrado com bordado detalhado',
    detailText:
      'Conjunto coordenado para berço e passeio com ursinhos, passarinho e trenzinho bordados em tons suaves.',
    image: '/assets/aistudio/WhatsApp_Image_2026-11-29_at_17.39.56_8ec2d3cf.jpeg',
    imageAlt: 'Kit de enxoval bordado com ursinhos, trenzinho, passarinho e nome personalizado sobre berço infantil',
    whatsappMessage:
      'Olá! Vi o enxoval completo de ursinho e trenzinho na galeria e quero pedir um orçamento.',
  },
];

export const FORM_SERVICE_OPTIONS = [
  'Fraldas e Paninhos de Boca',
  'Kits Completos de Enxoval',
  'Toalhas de Banho e Rosto',
  'Panos de Prato e Temáticos',
  'Outro bordado personalizado',
];

export const ABOUT_HIGHLIGHTS = [
  {
    title: 'Personalização completa',
    description: 'Nome, tema, fontes e cores das linhas escolhidos junto com você.',
  },
  {
    title: 'Barrados e rendas',
    description: 'Acabamento com tricoline, fustão, guipir, passa-fita e ponto festonê.',
  },
  {
    title: 'Pontos bem definidos',
    description: 'Bordado uniforme e macio ao toque, pensado para durar no uso diário.',
  },
];
