
import React from 'react';
import { CONTACT_DATA } from '../constants';

const Hero: React.FC = () => {
  const whatsappUrl = `https://wa.me/${CONTACT_DATA.whatsapp}?text=Olá!%20Gostaria%20de%20solicitar%20um%20orçamento%20de%20serigrafia.`;

  return (
    <section id="inicio" className="relative pt-32 pb-20 lg:pt-48 lg:pb-40 bg-white overflow-hidden">
      {/* Elementos Decorativos de Fundo */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-indigo-50 rounded-full blur-[120px] opacity-60"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[30%] h-[30%] bg-blue-50 rounded-full blur-[100px] opacity-60"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="lg:grid lg:grid-cols-2 lg:gap-16 items-center">
          <div>
            <div className="inline-flex items-center px-4 py-2 rounded-full bg-indigo-50 border border-indigo-100 mb-6">
              <span className="flex h-2 w-2 rounded-full bg-indigo-600 mr-2 animate-ping"></span>
              <span className="text-xs font-bold text-indigo-600 uppercase tracking-widest">Líder em Qualidade em Maputo</span>
            </div>
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-black text-slate-900 leading-[1.1] tracking-tight">
              Impressão que <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-blue-500">Impressiona.</span>
            </h1>
            <p className="mt-8 text-xl text-slate-600 max-w-lg leading-relaxed">
              Dê vida aos seus projetos com a **Serigrafia Mzungu**. Qualidade premium em tecidos, brindes e comunicação visual para empresas que não aceitam o comum.
            </p>
            <div className="mt-12 flex flex-col sm:flex-row gap-5">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center bg-indigo-600 text-white px-10 py-5 rounded-2xl font-bold text-lg hover:bg-indigo-700 transition-all shadow-2xl shadow-indigo-200 hover:-translate-y-1 active:scale-95"
              >
                Solicitar Orçamento
              </a>
              <a
                href="#portfolio"
                className="inline-flex items-center justify-center bg-white text-slate-900 border-2 border-slate-200 px-10 py-5 rounded-2xl font-bold text-lg hover:bg-slate-50 hover:border-slate-300 transition-all active:scale-95"
              >
                Ver Galeria
              </a>
            </div>
          </div>

          <div className="mt-20 lg:mt-0">
             <div className="relative group">
                <div className="absolute -inset-4 bg-gradient-to-tr from-indigo-500 to-blue-400 rounded-[3rem] blur-2xl opacity-20 group-hover:opacity-30 transition-opacity"></div>
                <div className="relative aspect-[4/5] overflow-hidden rounded-[2.5rem] shadow-2xl border-8 border-white">
                  <img 
                    src="https://images.unsplash.com/photo-1581092160562-40aa08e78837?q=80&w=1000" 
                    alt="Processo de Impressão Profissional" 
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
                  <div className="absolute bottom-8 left-8 right-8 text-white">
                    <div className="flex items-center gap-4">
                      <div className="h-12 w-12 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center">
                         <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z"/></svg>
                      </div>
                      <div>
                        <p className="font-bold text-lg">Tecnologia de Ponta</p>
                        <p className="text-sm text-white/80">Resultados vibrantes e duradouros</p>
                      </div>
                    </div>
                  </div>
                </div>
             </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
