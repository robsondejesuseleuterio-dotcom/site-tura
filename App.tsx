
import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Services from './components/Services';
import Portfolio from './components/Portfolio';
import AIAssistant from './components/AIAssistant';
import Footer from './components/Footer';

const App: React.FC = () => {
  return (
    <div className="min-h-screen">
      <Header />
      <main>
        <Hero />

        {/* About Intro Section */}
        <section id="sobre" className="py-24 bg-neutral-50">
          <div className="container mx-auto px-6">
            <div className="flex flex-col items-center gap-12">
              <div className="w-full max-w-4xl relative">
                <div className="relative z-10 rounded-2xl overflow-hidden shadow-2xl">
                  <img src="/arquivos%20Junior_page-0017.jpg" alt="Equipe Tura Construtora" className="w-full h-auto object-contain" />
                </div>
                <div className="absolute -bottom-4 -right-4 w-full h-full border-4 border-amber-600 rounded-2xl -z-0 hidden md:block translate-x-4 translate-y-4" />
              </div>

              <div className="w-full max-w-4xl">
                <h2 className="text-amber-600 uppercase tracking-widest font-bold mb-4">Sobre Nós</h2>
                <h3 className="text-4xl md:text-5xl font-serif font-bold mb-8 text-neutral-900 leading-tight">Onde a Paixão pelo Design encontra o Rigor da Engenharia</h3>
                <p className="text-neutral-600 text-lg leading-relaxed mb-6">
                  Fundada pela arquiteta <strong>Mari</strong> e pelo engenheiro/gestor de obras <strong>Junior</strong>, nossa empresa nasceu da percepção de que o mercado precisava de um elo mais forte entre o papel e o canteiro de obras.
                </p>
                <p className="text-neutral-600 text-lg leading-relaxed mb-8">
                  Mari traz o olhar sensível para o bem-estar humano, estética e funcionalidade. Junior traz a expertise em cronogramas, orçamentos precisos e execução impecável. Juntos, entregamos o que chamamos de <strong>Obra Sem Stress</strong>.
                </p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="p-6 bg-white rounded-xl shadow-sm border-l-4 border-amber-600">
                    <h5 className="font-bold text-neutral-900 mb-1">Visão Criativa</h5>
                    <p className="text-sm text-neutral-500">Projetos que inspiram e duram gerações.</p>
                  </div>
                  <div className="p-6 bg-white rounded-xl shadow-sm border-l-4 border-amber-600">
                    <h5 className="font-bold text-neutral-900 mb-1">Rigor Técnico</h5>
                    <p className="text-sm text-neutral-500">Segurança e precisão em cada detalhe.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <Services />
        <Portfolio />

        {/* Testimonial Section */}
        <section className="py-24 bg-amber-600 text-white">
          <div className="container mx-auto px-6 text-center max-w-4xl">
            <div className="mb-10 inline-block px-4 py-1 rounded-full bg-white/20 backdrop-blur-md text-sm font-bold uppercase tracking-widest">
              Depoimentos
            </div>
            <h3 className="text-3xl md:text-5xl font-serif italic mb-12 leading-relaxed">
              "A Mari e o Junior transformaram nossa casa num refúgio. O acompanhamento foi tão detalhado que não precisamos nos preocupar com nada. A obra terminou exatamente no prazo e o acabamento está impecável."
            </h3>
            <div className="flex items-center justify-center gap-4">
              <div className="w-16 h-16 rounded-full overflow-hidden border-2 border-white/50">
                <img src="https://picsum.photos/seed/client1/100/100" alt="Cliente" />
              </div>
              <div className="text-left">
                <h5 className="font-bold text-xl">Família Oliveira</h5>
                <p className="text-amber-100 opacity-80 uppercase tracking-widest text-xs">Proprietários - Residência Gran Viana</p>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-24 bg-white relative overflow-hidden">
          <div className="container mx-auto px-6 text-center">
            <div className="max-w-3xl mx-auto">
              <h2 className="text-4xl md:text-6xl font-serif font-bold text-neutral-900 mb-8">Pronto para começar seu projeto de sucesso?</h2>
              <p className="text-neutral-500 text-lg mb-12">
                Agende uma consultoria inicial e descubra como podemos tornar sua obra uma experiência prazerosa e com retorno garantido.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <a
                  href="https://wa.me/5511989058161?text=Ol%C3%A1%2C%20Gostaria%20de%20fazer%20um%20or%C3%A7amento.%20EStou%20falando%20como%20Junior%20Tura%3F"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-amber-600 hover:bg-amber-700 text-white px-10 py-4 rounded-full font-bold shadow-xl transition-all inline-block"
                >
                  Falar no WhatsApp
                </a>
                <a
                  href="https://wa.me/5511989058161?text=Ol%C3%A1%2C%20Gostaria%20de%20fazer%20um%20or%C3%A7amento.%20EStou%20falando%20como%20Junior%20Tura%3F"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-neutral-900 hover:bg-black text-white px-10 py-4 rounded-full font-bold shadow-xl transition-all inline-block"
                >
                  Solicitar Orçamento
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
      <AIAssistant />
    </div>
  );
};

export default App;
