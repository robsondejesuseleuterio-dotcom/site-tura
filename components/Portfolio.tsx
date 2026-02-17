
import React from 'react';
import { PROJECTS } from '../constants';

const Portfolio: React.FC = () => {
  return (
    <section id="projetos" className="py-24 bg-neutral-900 text-white overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-8">
          <div className="max-w-2xl">
            <h2 className="text-amber-500 uppercase tracking-widest font-bold mb-4">Portfólio de Sucesso</h2>
            <h3 className="text-4xl md:text-5xl font-serif font-bold">Obras que Contam Histórias</h3>
          </div>
          <button className="text-amber-500 border-b-2 border-amber-500 pb-1 font-bold hover:text-amber-400 hover:border-amber-400 transition-all uppercase tracking-widest text-sm">
            Ver Todos os Projetos
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {PROJECTS.map((project) => (
            <div key={project.id} className="group relative overflow-hidden rounded-2xl aspect-[4/5]">
              <img 
                src={project.image} 
                alt={project.title}
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent opacity-60 group-hover:opacity-80 transition-opacity" />
              
              <div className="absolute bottom-0 left-0 p-8 w-full translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                <span className="text-amber-500 text-xs font-bold uppercase tracking-[0.2em] mb-3 block">
                  {project.category}
                </span>
                <h4 className="text-2xl font-serif font-bold mb-3">{project.title}</h4>
                <p className="text-neutral-300 text-sm opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                  {project.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Portfolio;
