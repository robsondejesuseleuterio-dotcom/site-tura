
import React from 'react';
import { Instagram, Facebook, Linkedin, Mail, MapPin, Phone } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer id="contato" className="bg-neutral-50 border-t border-neutral-200 pt-20 pb-10">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Brand */}
          <div className="col-span-1 md:col-span-1 lg:col-span-1">
            <div className="flex items-center gap-2 mb-6">
              <div className="flex flex-col">
                <span className="text-3xl font-serif font-black text-amber-600 tracking-tighter leading-none">
                  TURA
                </span>
                <span className="text-[0.6rem] font-bold uppercase tracking-[0.2em] text-neutral-900">
                  Construtora
                </span>
              </div>
            </div>
            <p className="text-neutral-500 leading-relaxed mb-6">
              Excelência em arquitetura, engenharia e construção. Transformamos metros quadrados em realização pessoal e sucesso comercial.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full bg-white shadow-sm flex items-center justify-center text-neutral-600 hover:text-amber-600 hover:shadow-md transition-all">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white shadow-sm flex items-center justify-center text-neutral-600 hover:text-amber-600 hover:shadow-md transition-all">
                <Linkedin className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white shadow-sm flex items-center justify-center text-neutral-600 hover:text-amber-600 hover:shadow-md transition-all">
                <Facebook className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Links */}
          <div>
            <h4 className="font-bold text-neutral-900 mb-6 uppercase tracking-widest text-sm">Navegação</h4>
            <ul className="space-y-4">
              <li><a href="#home" className="text-neutral-500 hover:text-amber-600 transition-colors">Início</a></li>
              <li><a href="#servicos" className="text-neutral-500 hover:text-amber-600 transition-colors">Serviços</a></li>
              <li><a href="#projetos" className="text-neutral-500 hover:text-amber-600 transition-colors">Portfólio</a></li>
              <li><a href="#" className="text-neutral-500 hover:text-amber-600 transition-colors">Dúvidas Frequentes</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-bold text-neutral-900 mb-6 uppercase tracking-widest text-sm">Contato</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3 text-neutral-500">
                <MapPin className="w-5 h-5 text-amber-600 flex-shrink-0" />
                <span>Av. Arquitetura, 1000 - Centro, São Paulo - SP</span>
              </li>
              <li className="flex items-center gap-3 text-neutral-500">
                <Phone className="w-5 h-5 text-amber-600 flex-shrink-0" />
                <span>(11) 99999-9999</span>
              </li>
              <li className="flex items-center gap-3 text-neutral-500">
                <Mail className="w-5 h-5 text-amber-600 flex-shrink-0" />
                <span>contato@turaconstrutora.com.br</span>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="font-bold text-neutral-900 mb-6 uppercase tracking-widest text-sm">Dicas de Obra</h4>
            <p className="text-neutral-500 text-sm mb-4">Receba novidades e dicas para sua construção.</p>
            <div className="flex gap-2">
              <input type="email" placeholder="Seu email" className="bg-white border border-neutral-200 rounded-lg px-4 py-2 text-sm w-full outline-none focus:ring-1 focus:ring-amber-500" />
              <button className="bg-neutral-900 text-white px-4 py-2 rounded-lg text-sm font-bold">OK</button>
            </div>
          </div>
        </div>

        <div className="border-t border-neutral-200 pt-10 text-center text-neutral-400 text-sm">
          <p>© {new Date().getFullYear()} TURA CONSTRUTORA E EMPREENDIMENTOS. Todos os direitos reservados.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
