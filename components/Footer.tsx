
import React from 'react';

const Footer: React.FC = () => {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-slate-900 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="flex justify-center mb-8">
           <span className="text-2xl font-black text-white tracking-tighter">
              MZUNGU<span className="text-indigo-500">PRINT</span>
            </span>
        </div>
        <p className="text-slate-400 max-w-md mx-auto mb-8">
          Excelência em serigrafia e brindes personalizados. Sua satisfação é a nossa maior marca.
        </p>
        <div className="border-t border-slate-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-slate-500 text-sm">
            © {year} Serigrafia Mzungu. Todos os direitos reservados.
          </p>
          <div className="flex gap-6 text-slate-400 text-sm">
            <a href="#" className="hover:text-white transition-colors">Instagram</a>
            <a href="#" className="hover:text-white transition-colors">Facebook</a>
            <a href="#" className="hover:text-white transition-colors">LinkedIn</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
