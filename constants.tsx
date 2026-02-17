
import React from 'react';
import { 
  PencilRuler, 
  Building2, 
  Files, 
  HardHat, 
  Landmark, 
  Users2, 
  Hammer, 
  Layers, 
  Paintbrush, 
  Zap, 
  Droplets, 
  Home, 
  ClipboardCheck 
} from 'lucide-react';
import { Service, Project } from './types';

export const SERVICES: Service[] = [
  {
    id: 'arquitetura',
    title: 'Arquiteto & Design',
    icon: 'PencilRuler',
    description: 'Criação de espaços funcionais e estéticos que refletem sua identidade.',
    detailedDescription: 'Nossa abordagem arquitetônica une a visão artística de Mari com a precisão técnica de Junior. Desenvolvemos desde o conceito inicial até o detalhamento executivo, garantindo que cada metro quadrado seja otimizado e visualmente deslumbrante.'
  },
  {
    id: 'projetos',
    title: 'Desenvolvimento de Projetos',
    icon: 'Building2',
    description: 'Plantas baixas, cortes, fachadas e 3D de alta fidelidade.',
    detailedDescription: 'Projetos completos para residências, comércios e indústrias. Utilizamos tecnologia BIM para antecipar conflitos e garantir que a obra siga exatamente o planejado.'
  },
  {
    id: 'regularizacao',
    title: 'Regularização de Imóveis',
    icon: 'Files',
    description: 'Gestão burocrática junto à prefeitura e órgãos competentes.',
    detailedDescription: 'Eliminamos o estresse da burocracia. Cuidamos de alvarás de construção, habite-se, desmembramentos e regularização de áreas construídas com agilidade total.'
  },
  {
    id: 'execucao',
    title: 'Execução de Obras',
    icon: 'HardHat',
    description: 'Construção do alicerce ao acabamento com rigor técnico.',
    detailedDescription: 'Transformamos o papel em concreto. Nossa equipe própria e parceiros homologados garantem cronogramas cumpridos e qualidade inquestionável em cada etapa.'
  },
  {
    id: 'empreendimentos',
    title: 'Empreendimentos Imobiliários',
    icon: 'Landmark',
    description: 'Viabilidade técnica e econômica para novos negócios.',
    detailedDescription: 'Assessoria para investidores e incorporadores. Realizamos o estudo de massa, VGV e coordenação completa do produto imobiliário.'
  },
  {
    id: 'gestao',
    title: 'Gestão de Mão de Obra',
    icon: 'Users2',
    description: 'Coordenação eficiente de equipes especializadas.',
    detailedDescription: 'Selecionamos e gerenciamos os melhores profissionais do mercado. Nossa gestão foca em produtividade, segurança no trabalho e desperdício zero.'
  },
  {
    id: 'demolicao',
    title: 'Demolição',
    icon: 'Hammer',
    description: 'Desmonte seguro e sustentável de estruturas.',
    detailedDescription: 'Executamos demolições controladas, parciais ou totais, com plano de gerenciamento de resíduos e foco na preservação das estruturas vizinhas.'
  },
  {
    id: 'revestimentos',
    title: 'Pisos e Revestimentos',
    icon: 'Layers',
    description: 'Assentamento de precisão de grandes formatos e pedras.',
    detailedDescription: 'O acabamento é nossa assinatura. Especialistas em porcelanatos de grandes dimensões, pastilhas, pedras naturais e vinílicos com nivelamento perfeito.'
  },
  {
    id: 'pintura',
    title: 'Pintura',
    icon: 'Paintbrush',
    description: 'Tratamento de superfícies e acabamentos finos.',
    detailedDescription: 'Mais que cor, oferecemos proteção. Pintura mecanizada (airless), efeitos decorativos (cimento queimado, velvet) e tratamento de patologias em fachadas.'
  },
  {
    id: 'eletrica',
    title: 'Elétrica',
    icon: 'Zap',
    description: 'Instalações seguras e automação residencial.',
    detailedDescription: 'Projetos elétricos modernos que suportam as demandas atuais. Cabeamento estruturado, iluminação cenográfica e sistemas de proteção contra surtos.'
  },
  {
    id: 'hidraulica',
    title: 'Hidráulica',
    icon: 'Droplets',
    description: 'Sistemas de água, esgoto e reaproveitamento.',
    detailedDescription: 'Instalação de redes de água quente/fria, esgoto primário e secundário, além de sistemas inteligentes de captação de água pluvial.'
  },
  {
    id: 'cobertura',
    title: 'Cobertura',
    icon: 'Home',
    description: 'Telhados e impermeabilização de alta performance.',
    detailedDescription: 'Estruturas metálicas ou em madeira. Especialistas em telhas termoacústicas, cerâmicas e sistemas de impermeabilização que garantem 100% de estanqueidade.'
  },
  {
    id: 'assessoria',
    title: 'Assessoria de Obra',
    icon: 'ClipboardCheck',
    description: 'Acompanhamento técnico para quem já tem projeto.',
    detailedDescription: 'Não deixe sua obra sem supervisão. Atuamos como seus olhos no canteiro, fiscalizando materiais, técnicas e cumprimento de contrato de terceiros.'
  }
];

export const PROJECTS: Project[] = [
  {
    id: '1',
    title: 'Residência Gran Viana',
    category: 'Arquitetura & Execução',
    image: 'https://picsum.photos/seed/arch1/800/600',
    description: 'Um projeto moderno que integrou perfeitamente a área gourmet com a piscina.'
  },
  {
    id: '2',
    title: 'Edifício Infinity Blue',
    category: 'Empreendimento',
    image: 'https://picsum.photos/seed/arch2/800/600',
    description: 'Gestão completa da fundação ao acabamento deste marco urbano.'
  },
  {
    id: '3',
    title: 'Loja Conceito Minimal',
    category: 'Design de Interiores',
    image: 'https://picsum.photos/seed/arch3/800/600',
    description: 'Revestimentos e iluminação que valorizam a experiência de compra.'
  }
];

export const getIcon = (name: string) => {
  switch (name) {
    case 'PencilRuler': return <PencilRuler className="w-6 h-6" />;
    case 'Building2': return <Building2 className="w-6 h-6" />;
    case 'Files': return <Files className="w-6 h-6" />;
    case 'HardHat': return <HardHat className="w-6 h-6" />;
    case 'Landmark': return <Landmark className="w-6 h-6" />;
    case 'Users2': return <Users2 className="w-6 h-6" />;
    case 'Hammer': return <Hammer className="w-6 h-6" />;
    case 'Layers': return <Layers className="w-6 h-6" />;
    case 'Paintbrush': return <Paintbrush className="w-6 h-6" />;
    case 'Zap': return <Zap className="w-6 h-6" />;
    case 'Droplets': return <Droplets className="w-6 h-6" />;
    case 'Home': return <Home className="w-6 h-6" />;
    case 'ClipboardCheck': return <ClipboardCheck className="w-6 h-6" />;
    default: return <HardHat className="w-6 h-6" />;
  }
};
