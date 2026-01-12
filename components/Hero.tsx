
import React from 'react';
import { CONTACT_DATA } from '../constants';

const Hero: React.FC = () => {
  const whatsappUrl = `https://wa.me/${CONTACT_DATA.whatsapp}?text=Olá,%20vi%20o%20seu%20portfólio%20e%20gostaria%20de%20um%20orçamento!`;

  return (
    <section id="inicio" className="pt-32 pb-20 lg:pt-48 lg:pb-32 bg-gradient-to-b from-slate-50 to-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="lg:grid lg:grid-cols-2 lg:gap-12 items-center">
          <div className="z-10 relative">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-slate-900 leading-tight">
              Sua Marca com <span className="text-indigo-600">Qualidade</span> e Estilo.
            </h1>
            <p className="mt-6 text-lg text-slate-600 max-w-xl">
              Na Serigrafia Mzungu, transformamos suas ideias em impressões vibrantes. Especialistas em têxteis, brindes e comunicação visual de alta performance.
            </p>
            <div className="mt-10 flex flex-col sm:flex-row gap-4">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center bg-green-500 text-white px-8 py-4 rounded-xl font-bold text-lg hover:bg-green-600 transition-all shadow-xl hover:-translate-y-1 active:scale-95"
              >
                <svg className="w-6 h-6 mr-2" fill="currentColor" viewBox="0 0 24 24">
                   <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884 0 2.225.569 3.961 1.694 5.854l-.993 3.629 3.788-.982z"/>
                   <path d="M8.523 6.774c-.19-.426-.393-.435-.574-.442-.148-.006-.32-.006-.492-.006-.172 0-.451.065-.688.322-.238.258-.902.883-.902 2.15s.922 2.492 1.05 2.664c.128.172 1.815 2.774 4.397 3.891 2.147.928 2.585.744 3.047.701.463-.043 1.492-.61 1.703-1.201.21-.591.21-1.097.147-1.201-.064-.103-.236-.165-.504-.294s-1.591-.785-1.838-.875c-.247-.09-.427-.135-.61.141-.183.276-.708.875-.867 1.056-.159.181-.318.204-.587.076-.269-.128-1.138-.419-2.167-1.338-.8-.713-1.34-1.594-1.497-1.864-.158-.27-.017-.417.118-.551.121-.12.269-.313.403-.47.135-.157.179-.265.269-.441.09-.176.045-.331-.022-.46-.067-.129-.574-1.383-.787-1.864z"/>
                </svg>
                WhatsApp Direto
              </a>
              <a
                href="#servicos"
                className="inline-flex items-center justify-center bg-slate-100 text-slate-800 px-8 py-4 rounded-xl font-bold text-lg hover:bg-slate-200 transition-all active:scale-95"
              >
                Ver Serviços
              </a>
            </div>
            
            <div className="mt-12 flex items-center gap-6">
              <div className="flex -space-x-2">
                {[1,2,3,4].map(i => (
                  <img key={i} className="w-10 h-10 rounded-full border-2 border-white" src={`https://picsum.photos/seed/face${i}/100/100`} alt="Cliente" />
                ))}
              </div>
              <p className="text-sm text-slate-500">
                <span className="text-slate-900 font-bold">+500</span> Clientes Satisfeitos
              </p>
            </div>
          </div>

          <div className="mt-16 lg:mt-0 relative">
             <div className="absolute -top-10 -left-10 w-40 h-40 bg-indigo-200 rounded-full mix-blend-multiply filter blur-3xl opacity-70 animate-pulse"></div>
             <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-purple-200 rounded-full mix-blend-multiply filter blur-3xl opacity-70 animate-pulse"></div>
             <img 
               src="https://picsum.photos/seed/printing-hero/800/600" 
               alt="Processo de Serigrafia" 
               className="rounded-3xl shadow-2xl relative z-10 w-full object-cover aspect-[4/3]"
             />
             <div className="absolute -bottom-6 -left-6 bg-white p-6 rounded-2xl shadow-xl z-20 flex items-center gap-4 hidden sm:flex">
                <div className="w-12 h-12 bg-indigo-100 rounded-full flex items-center justify-center text-indigo-600">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg>
                </div>
                <div>
                  <p className="font-bold text-slate-900">Entrega Rápida</p>
                  <p className="text-xs text-slate-500">Para toda Maputo e arredores</p>
                </div>
             </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
