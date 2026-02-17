
import React from 'react';
import { SERVICES, getIcon } from '../constants';

const Services: React.FC = () => {
  return (
    <section id="servicos" className="py-24 bg-white">
      <div className="container mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <h2 className="text-amber-600 uppercase tracking-widest font-bold mb-4">Nossa Expertise</h2>
          <h3 className="text-4xl md:text-5xl font-serif font-bold mb-6 text-neutral-900">Soluções Completas para sua Obra</h3>
          <p className="text-neutral-600 text-lg">
            Da concepção à finalização, oferecemos um ecossistema completo de serviços para garantir que seu projeto seja um sucesso absoluto.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {SERVICES.map((service) => (
            <div 
              key={service.id} 
              className="group p-8 rounded-2xl border border-neutral-100 bg-neutral-50 hover:bg-white hover:shadow-2xl hover:shadow-amber-900/10 transition-all duration-300"
            >
              <div className="w-14 h-14 bg-amber-100 text-amber-700 rounded-xl flex items-center justify-center mb-6 group-hover:bg-amber-600 group-hover:text-white transition-colors duration-300">
                {getIcon(service.icon)}
              </div>
              <h4 className="text-xl font-bold mb-4 text-neutral-900">{service.title}</h4>
              <p className="text-neutral-600 mb-6 leading-relaxed">
                {service.description}
              </p>
              <div className="border-t border-neutral-200 pt-6 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <p className="text-sm text-neutral-500 italic">
                  {service.detailedDescription}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Highlights Section */}
        <div className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-12 text-center border-t border-neutral-100 pt-20">
          <div>
            <div className="text-4xl font-serif font-bold text-amber-600 mb-2">150+</div>
            <div className="text-neutral-500 uppercase tracking-widest text-sm font-semibold">Obras Concluídas</div>
          </div>
          <div>
            <div className="text-4xl font-serif font-bold text-amber-600 mb-2">15 Anos</div>
            <div className="text-neutral-500 uppercase tracking-widest text-sm font-semibold">De Experiência</div>
          </div>
          <div>
            <div className="text-4xl font-serif font-bold text-amber-600 mb-2">100%</div>
            <div className="text-neutral-500 uppercase tracking-widest text-sm font-semibold">Satisfação dos Clientes</div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Services;
