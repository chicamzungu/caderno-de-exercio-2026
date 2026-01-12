
import React from 'react';
import { CONTACT_DATA } from '../constants';

const Contact: React.FC = () => {
  const whatsappUrl = `https://wa.me/${CONTACT_DATA.whatsapp}?text=Olá,%20vi%20o%20seu%20portfólio%20e%20gostaria%20de%20um%20orçamento!`;
  const emailUrl = `mailto:${CONTACT_DATA.email}?subject=Solicitação de Orçamento - Serigrafia Mzungu`;

  return (
    <section id="contato" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-indigo-900 rounded-[2.5rem] overflow-hidden shadow-2xl relative">
          <div className="absolute top-0 right-0 p-10 opacity-10">
             <svg className="w-64 h-64 text-white" fill="currentColor" viewBox="0 0 24 24">
                <path d="M21 8V7l-3 2-3-2v1l3 2 3-2zm1-5H2c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h20c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zM2 5h20v.01L12 12 2 5.01V5zm20 14H2V7l10 7 10-7v12z"/>
             </svg>
          </div>

          <div className="relative z-10 p-8 sm:p-16 flex flex-col lg:flex-row items-center justify-between gap-12">
            <div className="max-w-xl text-center lg:text-left">
              <h2 className="text-3xl sm:text-4xl font-extrabold text-white leading-tight">
                Pronto para dar vida ao seu projeto?
              </h2>
              <p className="mt-6 text-indigo-100 text-lg">
                Fale conosco agora mesmo para um orçamento personalizado. Atendimento rápido e consultivo para garantir o melhor resultado para você.
              </p>
              
              <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-green-500 hover:bg-green-600 text-white px-8 py-4 rounded-xl font-bold flex items-center justify-center transition-all shadow-lg active:scale-95"
                >
                  Chamada no WhatsApp
                </a>
                <a
                  href={emailUrl}
                  className="bg-white hover:bg-slate-100 text-indigo-900 px-8 py-4 rounded-xl font-bold flex items-center justify-center transition-all shadow-lg active:scale-95"
                >
                  Enviar E-mail
                </a>
              </div>
            </div>

            <div className="bg-white/10 backdrop-blur-md rounded-3xl p-8 border border-white/20 w-full max-w-sm">
              <h3 className="text-white font-bold text-xl mb-6">Informações Diretas</h3>
              <ul className="space-y-6 text-indigo-50">
                <li className="flex items-start gap-4">
                  <span className="w-10 h-10 bg-indigo-500/30 rounded-lg flex items-center justify-center">📍</span>
                  <div>
                    <p className="text-xs uppercase font-bold text-indigo-300">Endereço</p>
                    <p>{CONTACT_DATA.address}</p>
                  </div>
                </li>
                <li className="flex items-start gap-4">
                  <span className="w-10 h-10 bg-indigo-500/30 rounded-lg flex items-center justify-center">📧</span>
                  <div>
                    <p className="text-xs uppercase font-bold text-indigo-300">E-mail Comercial</p>
                    <p>{CONTACT_DATA.email}</p>
                  </div>
                </li>
                <li className="flex items-start gap-4">
                  <span className="w-10 h-10 bg-indigo-500/30 rounded-lg flex items-center justify-center">📞</span>
                  <div>
                    <p className="text-xs uppercase font-bold text-indigo-300">Telefone</p>
                    <p>{CONTACT_DATA.phone}</p>
                  </div>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
