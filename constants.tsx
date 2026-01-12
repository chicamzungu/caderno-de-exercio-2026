
import React from 'react';
import { Service, PortfolioItem, ContactInfo } from './types';

export const CONTACT_DATA: ContactInfo = {
  phone: "+258 84 000 0000",
  whatsapp: "258840000000", // Format for API: countrycode+number
  email: "contato@serigrafiamzungu.com",
  address: "Cidade de Maputo, Moçambique"
};

export const SERVICES: Service[] = [
  {
    id: 1,
    title: "Impressão Têxtil",
    description: "Personalização de camisetas, uniformes e bonés com tintas de alta durabilidade.",
    icon: "👕"
  },
  {
    id: 2,
    title: "Brindes Corporativos",
    description: "Canecas, canetas e agendas personalizadas para destacar a sua marca.",
    icon: "🎁"
  },
  {
    id: 3,
    title: "Comunicação Visual",
    description: "Banners, adesivos e placas com acabamento profissional e cores vibrantes.",
    icon: "🎨"
  },
  {
    id: 4,
    title: "Design Gráfico",
    description: "Criação de logotipos e artes exclusivas prontas para a impressão.",
    icon: "✏️"
  }
];

export const PORTFOLIO: PortfolioItem[] = [
  { id: 1, title: "Camisetas Evento Tech", category: "Têxtil", imageUrl: "https://picsum.photos/seed/print1/600/400" },
  { id: 2, title: "Canecas Personalizadas", category: "Brindes", imageUrl: "https://picsum.photos/seed/print2/600/400" },
  { id: 3, title: "Banner Promocional", category: "Visual", imageUrl: "https://picsum.photos/seed/print3/600/400" },
  { id: 4, title: "Uniformes Escolares", category: "Têxtil", imageUrl: "https://picsum.photos/seed/print4/600/400" },
  { id: 5, title: "Adesivos para Frota", category: "Visual", imageUrl: "https://picsum.photos/seed/print5/600/400" },
  { id: 6, title: "Sacolas Ecológicas", category: "Brindes", imageUrl: "https://picsum.photos/seed/print6/600/400" },
];
