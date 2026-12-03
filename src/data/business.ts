export interface GalleryPhoto {
  id: string;
  src: string;
  alt: string;
  caption: string;
  aspectHint: 'wide' | 'standard';
}

export interface ServiceItem {
  number: string;
  title: string;
  description: string;
  highlights: string[];
  featured?: boolean;
}

export interface TestimonialItem {
  id: string;
  name: string;
  neighborhood: string;
  vehicle: string;
  rating: number;
  text: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const BUSINESS = {
  name: 'Marcinho Lavajato Unidade 2',
  shortName: 'Marcinho Lavajato',
  unit: 'Unidade 2',
  slogan: 'Carro impecável sempre',
  niche: 'Lava-jato',
  address: 'R. Fortunato Abreu Gágno, 485 - Jardim Camburi, Vitória - ES, 29090-200',
  street: 'R. Fortunato Abreu Gágno, 485',
  neighborhoodCity: 'Jardim Camburi, Vitória - ES · CEP 29090-200',
  phoneDisplay: '(27) 99234-0665',
  phoneHref: 'tel:+5527992340665',
  whatsappNumber: '5527992340665',
  whatsappMessage: 'Olá, gostaria de agendar uma lavagem no Marcinho Lavajato Unidade 2',
  whatsappUrl: `https://wa.me/5527992340665?text=${encodeURIComponent(
    'Olá, gostaria de agendar uma lavagem no Marcinho Lavajato Unidade 2'
  )}`,
  mapsUrl:
    'https://www.google.com/maps/search/?api=1&query=R.+Fortunato+Abreu+G%C3%A1gno,+485+-+Jardim+Camburi,+Vit%C3%B3ria+-+ES,+29090-200',
};

export const GALLERY_PHOTOS: GalleryPhoto[] = [
  {
    id: 'foto-1',
    src: 'https://lh3.googleusercontent.com/grass-cs/AABkmLddL620YCYDwMbXwbGszOrXAu7U1MlS-5FNMm-9cQmkMenTCIpmcWzDZ38X0VhR6BLbQCCbDQoQpo_WjhNpjxx4Yc24b1teOSGFLKQle2dastSTNCbYUG3jYOOYsK2s5dn5-5EGBEYlJZ4=s4800-w1024',
    alt: 'Fachada e área de atendimento do Marcinho Lavajato Unidade 2 em Jardim Camburi',
    caption: 'Estrutura pronta para receber seu veículo com agilidade em Jardim Camburi.',
    aspectHint: 'wide',
  },
  {
    id: 'foto-2',
    src: 'https://lh3.googleusercontent.com/grass-cs/AABkmLcaOYHD-jSTufKYgPSe3CyM3Iumn4xpnnwJqg0Fw9sNWP44EQgQQknOTpPaykg-v0F_B46S-WJgnMCOala0Y0tLDyXjWDAdcI42eSeHmeUO9Vvgo0ALjTfmdcGn1fABY1fhG45eGMkUTenF=s4800-w1024',
    alt: 'Veículo recebendo lavagem e acabamento cuidadoso no Marcinho Lavajato Unidade 2',
    caption: 'Atenção aos detalhes na lataria, vidros e acabamento externo.',
    aspectHint: 'standard',
  },
  {
    id: 'foto-3',
    src: 'https://lh3.googleusercontent.com/grass-cs/AABkmLew2Pd9CCmNGklNflW73ORrTqlZv2vtzjPW41Z_LG4I8rWS5JTIxHJT_iw4Bl5G4CpWxEElDgJevpRxKRR9BvR542XcRd27GjtISBNvXhY8o_DQ0bnPpVFe2TCl6Vp9VdYGj4XuCzkovrlY=s4800-w1024',
    alt: 'Box de lavagem e cuidados automotivos do Marcinho Lavajato Unidade 2',
    caption: 'Limpeza minuciosa com produtos adequados para cada superfície.',
    aspectHint: 'standard',
  },
  {
    id: 'foto-4',
    src: 'https://lh3.googleusercontent.com/grass-cs/AABkmLfoTFtbjpa20m39n3ZCjoiy4KKy966nDZ11m50x8SbzndJUcLFRWtf_cZ6h5pxXXrgcOWraknhrORGxMjDqvEg2E-z1hATL0lpGZIVdQzkWD1zPJ319nlVFWQAQUhOR1mvHfRBJh7X2XX-z=s4800-w1024',
    alt: 'Resultado final de brilho e limpeza no Marcinho Lavajato Unidade 2',
    caption: 'Acabamento limpo e protegido para rodar com carro impecável sempre.',
    aspectHint: 'wide',
  },
];

export const SERVICES: ServiceItem[] = [
  {
    number: '01.',
    title: 'Lavagem Completa',
    description:
      'Limpeza externa minuciosa com shampoo automotivo neutro, secagem com panos de microfibra, aspiração interna completa, limpeza de painel e revitalização de pneus.',
    highlights: [
      'Shampoo neutro seguro para a pintura',
      'Aspiração de bancos, carpetes e porta-malas',
      'Limpeza de vidros internos e externos',
    ],
    featured: true,
  },
  {
    number: '02.',
    title: 'Higienização Interna',
    description:
      'Cuidado aprofundado para o interior do veículo, removendo sujeiras acumuladas em estofados, portas, console e saídas de ar para mais conforto no dia a dia.',
    highlights: [
      'Limpeza detalhada de painel e console',
      'Tratamento para bancos de tecido ou couro',
    ],
  },
  {
    number: '03.',
    title: 'Enceramento e Proteção',
    description:
      'Aplicação de cera protetora para realçar o brilho da pintura e criar uma camada que ajuda a repelir poeira, maresia e marcas de água.',
    highlights: [
      'Proteção extra contra sol e maresia',
      'Toque liso e brilho duradouro',
    ],
  },
  {
    number: '04.',
    title: 'Rodas, Caixas e Acabamentos',
    description:
      'Remoção de resíduos de freio, barro e oleosidade nas rodas, caixas de roda e frisos externos, garantindo um visual uniforme de ponta a ponta.',
    highlights: [
      'Limpeza segura de rodas de liga leve',
      'Revitalização de plásticos externos',
    ],
  },
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 'dep-1',
    name: 'Rafael Almeida',
    neighborhood: 'Morador de Jardim Camburi',
    vehicle: 'SUV Compacto',
    rating: 5,
    text: 'Deixei o carro bem sujo depois de uma viagem e voltou irreconhecível. O cuidado nos cantos das portas, nas rodas e na parte interna faz toda a diferença. Virei cliente fixo na Unidade 2.',
  },
  {
    id: 'dep-2',
    name: 'Camila Ferreira',
    neighborhood: 'Cliente frequente em Vitória',
    vehicle: 'Sedan',
    rating: 5,
    text: 'Atendimento direto, equipe educada e entrega no horário combinado pelo WhatsApp. A pintura fica com um brilho muito bonito e os vidros sem nenhuma mancha.',
  },
  {
    id: 'dep-3',
    name: 'Eduardo Santos',
    neighborhood: 'Morador de Jardim Camburi',
    vehicle: 'Hatch',
    rating: 5,
    text: 'A localização na Fortunato Abreu Gágno facilita muito a minha rotina. Sempre mando mensagem antes para confirmar o movimento e sou atendido rápido, com o carro impecável.',
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-1',
    question: 'Preciso agendar horário antes de levar o veículo?',
    answer:
      'Você pode ir direto até a Unidade 2 ou enviar uma mensagem rápida pelo WhatsApp (27) 99234-0665 para consultar o movimento do momento e reservar seu atendimento sem espera.',
  },
  {
    id: 'faq-2',
    question: 'Quanto tempo leva uma lavagem completa?',
    answer:
      'O tempo médio varia conforme o porte do veículo (hatch, sedan, SUV ou picape) e o nível de sujeira, geralmente entre 40 minutos e 1 hora e 15 minutos, mantendo sempre o cuidado no acabamento.',
  },
  {
    id: 'faq-3',
    question: 'Quais produtos são utilizados na pintura e no interior?',
    answer:
      'Utilizamos produtos automotivos apropriados, como shampoo de pH neutro, panos de microfibra macios para evitar micro-riscos e limpadores específicos para plásticos, vidros e estofados.',
  },
  {
    id: 'faq-4',
    question: 'Vocês atendem todos os portes de carros?',
    answer:
      'Sim. Atendemos veículos compactos, sedans, SUVs, picapes e utilitários leves, ajustando o cuidado e os equipamentos às características de cada carro.',
  },
  {
    id: 'faq-5',
    question: 'Quais são as formas de pagamento aceitas?',
    answer:
      'Aceitamos Pix, cartões de débito e crédito, além de dinheiro diretamente no local após a conclusão do serviço.',
  },
  {
    id: 'faq-6',
    question: 'Onde exatamente fica a Unidade 2?',
    answer:
      'Estamos na R. Fortunato Abreu Gágno, 485 - Jardim Camburi, Vitória - ES, CEP 29090-200. Você pode abrir a rota exata pelo botão de localização aqui na página ou chamar no WhatsApp.',
  },
];
