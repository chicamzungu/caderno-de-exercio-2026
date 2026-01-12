
import { Service, PortfolioItem, ContactInfo } from './types';

export const CONTACT_DATA: ContactInfo = {
  phone: "+258 84 000 0000",
  whatsapp: "258840000000", 
  email: "comercial@serigrafiamzungu.com",
  address: "Av. Eduardo Mondlane, Maputo, Moçambique"
};

// Caminhos organizados como se estivessem em uma pasta /assets/images/
export const SERVICES: Service[] = [
  {
    id: 1,
    title: "Impressão Têxtil",
    description: "Serigrafia de alta precisão em algodão, poliéster e mistos. Ideal para fardamento e moda.",
    icon: "👕"
  },
  {
    id: 2,
    title: "Brindes Exclusivos",
    description: "Gravação em canecas, pen-drives e kits corporativos que elevam o valor da sua marca.",
    icon: "💎"
  },
  {
    id: 3,
    title: "Comunicação Visual",
    description: "Banners de grande formato, vinis adesivos e sinalética com durabilidade garantida.",
    icon: "📢"
  },
  {
    id: 4,
    title: "Design & Arte",
    description: "Vetorização de logotipos e criação de layouts otimizados para processos de impressão.",
    icon: "🎨"
  }
];

export const PORTFOLIO: PortfolioItem[] = [
  { id: 1, title: "Fardamento Corporativo", category: "Têxtil", imageUrl: "https://images.unsplash.com/photo-1523381210434-271e8be1f52b?q=80&w=800" },
  { id: 2, title: "Brindes de Final de Ano", category: "Brindes", imageUrl: "https://images.unsplash.com/photo-1513519245088-0e12902e35ca?q=80&w=800" },
  { id: 3, title: "Sinalética de Evento", category: "Visual", imageUrl: "https://images.unsplash.com/photo-1563986768609-322da13575f3?q=80&w=800" },
  { id: 4, title: "Edição Limitada T-shirts", category: "Têxtil", imageUrl: "https://images.unsplash.com/photo-1562157873-818bc0726f68?q=80&w=800" },
  { id: 5, title: "Personalização de Vidro", category: "Brindes", imageUrl: "https://images.unsplash.com/photo-1574633062371-951956a37b4e?q=80&w=800" },
  { id: 6, title: "Adesivos para Vitrines", category: "Visual", imageUrl: "https://images.unsplash.com/photo-1603539947678-cd3954ed515d?q=80&w=800" },
];
