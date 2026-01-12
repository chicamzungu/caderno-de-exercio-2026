
import React from 'react';
import { SERVICES } from '../constants';

const Services: React.FC = () => {
  return (
    <section id="servicos" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto">
          <h2 className="text-indigo-600 font-semibold tracking-wide uppercase text-sm">O Que Fazemos</h2>
          <p className="mt-2 text-3xl sm:text-4xl font-extrabold text-slate-900">
            Serviços de Impressão Profissionais
          </p>
          <p className="mt-4 text-lg text-slate-600">
            Oferecemos uma gama completa de soluções em serigrafia e brindes personalizados com foco em qualidade técnica e agilidade.
          </p>
        </div>

        <div className="mt-20 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {SERVICES.map((service) => (
            <div 
              key={service.id} 
              className="group p-8 bg-slate-50 rounded-2xl border border-slate-100 hover:border-indigo-200 hover:shadow-xl transition-all duration-300"
            >
              <div className="text-4xl mb-4 bg-white w-16 h-16 flex items-center justify-center rounded-xl shadow-sm group-hover:scale-110 transition-transform">
                {service.icon}
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">{service.title}</h3>
              <p className="text-slate-600 leading-relaxed">
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
