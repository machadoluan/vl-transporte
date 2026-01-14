import React, { useState, useEffect } from 'react';
import { CarFront, ShieldCheck, Star, MapPin, ArrowRight } from './components/Icons';
import BookingModal from './components/BookingModal';

const destinations = [
  {
    city: 'São Paulo',
    image: 'https://www.gov.br/g20/pt-br/noticias/presente-e-futuro-das-cidades-maior-metropole-das-americas-sao-paulo-recebe-cupula-do-urban-20/@@images/image-2000-d280960f00b6ad7cbaae4cc620d0c389.jpeg',
    desc: 'Viagens corporativas e eventos na metrópole.'
  },
  {
    city: 'Rio de Janeiro',
    image: 'https://images.unsplash.com/photo-1483729558449-99ef09a8c325?q=80&w=1200',
    desc: 'Transporte de luxo para a Cidade Maravilhosa.'
  },
  {
    city: 'Florianópolis',
    image: '/floripa.jpg',
    desc: 'Conforto para explorar a Ilha da Magia.'
  },
  {
    city: 'Foz do Iguaçu',
    image: 'https://ambiental.tur.br/wp-content/uploads/2023/02/4c1ff55d23e0dea155cb8f82cf3970be-1-scaled.jpg',
    desc: 'Translados exclusivos para as Cataratas.'
  }
];

const App: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-white text-navy-900 selection:bg-gold-200 selection:text-navy-900 overflow-x-hidden">

      <BookingModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />

      {/* Navbar */}
      <nav className={`fixed w-full z-40 transition-all duration-300 ${scrolled ? 'glass-nav py-4 shadow-sm' : 'bg-transparent py-6'}`}>
        <div className="container mx-auto px-6 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-navy-900 rounded-lg flex items-center justify-center shadow-lg shadow-navy-900/20">
              <span className="text-gold-400 font-black text-xl tracking-tighter">VL</span>
            </div>
            <div className="flex flex-col leading-none">
              <span className="text-xl font-bold tracking-tight text-navy-900">TRANSPORTE</span>
              <span className="text-xs font-medium text-gold-600 tracking-widest uppercase">Executivo</span>
            </div>
          </div>

          <div className="hidden md:flex gap-8 text-sm font-semibold text-gray-600">
            <a href="#frota" className="hover:text-navy-900 transition-colors">FROTA</a>
            <a href="#destinos" className="hover:text-navy-900 transition-colors">DESTINOS</a>
            <a href="#servicos" className="hover:text-navy-900 transition-colors">SERVIÇOS</a>
          </div>

          <button
            onClick={() => setIsModalOpen(true)}
            className="px-6 py-2.5 bg-navy-900 text-white rounded-full hover:bg-navy-800 transition-all text-sm font-bold shadow-lg shadow-navy-900/20 transform hover:translate-y-[-1px]"
          >
            Orçamento
          </button>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src="https://scontent.fnvt11-1.fna.fbcdn.net/v/t39.30808-6/487732373_1196645445801031_6010227132243092640_n.jpg?_nc_cat=108&ccb=1-7&_nc_sid=cc71e4&_nc_ohc=DHZrSegHTgIQ7kNvwH0MB03&_nc_oc=AdksVyfG5zrHYgpPp9HoPEXZn6u27wSKsc7_NjgqwTBWKTP2M8WUGd2wTe9RfC05POI&_nc_zt=23&_nc_ht=scontent.fnvt11-1.fna&_nc_gid=8iHqtjvaKb1-3CrpqkhxIw&oh=00_AfodE-p8iyWFHc7y1IIU0hppppHVUUMo50osGc63jRGAnw&oe=696DAB32"
            alt="Luxury Executive Car"
            className="w-full h-full object-cover"
          />
          {/* Gradient Overlay for Text Readability */}
          <div className="absolute inset-0 bg-gradient-to-r from-white via-white/40 to-transparent sm:from-white/95 sm:via-white/70"></div>
        </div>

        <div className="container mx-auto px-6 relative z-10 pt-20">
          <div className="max-w-2xl animate-fade-in">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-navy-900/5 border border-navy-900/10 mb-8">
              <Star className="w-4 h-4 text-gold-500 fill-gold-500" />
              <span className="text-xs font-bold text-navy-900 tracking-widest uppercase">Excelência em Mobilidade</span>
            </div>

            <h1 className="text-5xl md:text-7xl font-black leading-[1.1] mb-6 text-navy-900">
              Viaje com <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-gold-500 to-gold-600">Exclusividade</span>
            </h1>

            <p className="text-lg md:text-xl text-gray-600 mb-10 max-w-lg leading-relaxed font-medium">
              Motoristas experientes a mais de 20 anos. O conforto que você merece para os destinos mais incríveis do Brasil.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <button
                onClick={() => setIsModalOpen(true)}
                className="px-8 py-4 bg-navy-900 text-white rounded-xl font-bold hover:bg-navy-800 transition-all shadow-xl shadow-navy-900/20 flex items-center justify-center gap-2"
              >
                Reservar Agora
                <ArrowRight className="w-5 h-5" />
              </button>
              <a href="#destinos" className="px-8 py-4 bg-white text-navy-900 border border-gray-200 rounded-xl font-bold hover:bg-gray-50 transition-all text-center shadow-lg shadow-gray-200/50">
                Ver Destinos
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Strip */}
      <div className="bg-navy-900 py-12 text-white relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-gold-500/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
        <div className="container mx-auto px-6 relative z-10">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 divide-y md:divide-y-0 md:divide-x divide-white/10">
            <div className="text-center px-4 pt-4 md:pt-0">
              <div className="text-5xl font-black text-gold-400 mb-2">20+</div>
              <div className="text-sm font-medium tracking-widest uppercase text-gray-400">Anos de Estrada</div>
            </div>
            <div className="text-center px-4 pt-8 md:pt-0">
              <div className="text-5xl font-black text-gold-400 mb-2">VIP</div>
              <div className="text-sm font-medium tracking-widest uppercase text-gray-400">Atendimento Premium</div>
            </div>
            <div className="text-center px-4 pt-8 md:pt-0">
              <div className="text-5xl font-black text-gold-400 mb-2">24h</div>
              <div className="text-sm font-medium tracking-widest uppercase text-gray-400">Disponibilidade</div>
            </div>
          </div>
        </div>
      </div>

      {/* Services Section */}
      <section id="servicos" className="py-24 bg-gray-50">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-sm font-bold text-gold-600 uppercase tracking-widest mb-3">Nossos Diferenciais</h2>
            <h3 className="text-3xl md:text-4xl font-black text-navy-900">Por que escolher a VL?</h3>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-2xl shadow-lg shadow-gray-200/50 card-hover border border-gray-100">
              <div className="w-14 h-14 bg-navy-50 rounded-2xl flex items-center justify-center mb-6 text-navy-900">
                <CarFront className="w-7 h-7" />
              </div>
              <h3 className="text-xl font-bold mb-3 text-navy-900">Frota de Luxo</h3>
              <p className="text-gray-600 leading-relaxed">
                Veículos novos, higienizados e equipados. Sedans executivos e SUVs blindados para sua total segurança e conforto.
              </p>
            </div>

            <div className="bg-white p-8 rounded-2xl shadow-lg shadow-gray-200/50 card-hover border border-gray-100">
              <div className="w-14 h-14 bg-navy-50 rounded-2xl flex items-center justify-center mb-6 text-navy-900">
                <ShieldCheck className="w-7 h-7" />
              </div>
              <h3 className="text-xl font-bold mb-3 text-navy-900">Motoristas Experientes</h3>
              <p className="text-gray-600 leading-relaxed">
                Profissionais com mais de 20 anos de volante. Treinamento em direção defensiva, discrição absoluta e cordialidade.
              </p>
            </div>

            <div className="bg-white p-8 rounded-2xl shadow-lg shadow-gray-200/50 card-hover border border-gray-100">
              <div className="w-14 h-14 bg-navy-50 rounded-2xl flex items-center justify-center mb-6 text-navy-900">
                <MapPin className="w-7 h-7" />
              </div>
              <h3 className="text-xl font-bold mb-3 text-navy-900">Personalização</h3>
              <p className="text-gray-600 leading-relaxed">
                Trajetos flexíveis. Amenities a bordo como água, wi-fi e carregadores. Atendemos casamentos, aeroportos e viagens.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Destinations Section */}
      <section id="destinos" className="py-24 bg-white">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
            <div>
              <h2 className="text-sm font-bold text-gold-600 uppercase tracking-widest mb-3">Onde Atuamos</h2>
              <h3 className="text-3xl md:text-4xl font-black text-navy-900">Destinos Populares</h3>
            </div>
            <button onClick={() => setIsModalOpen(true)} className="text-navy-900 font-bold border-b-2 border-gold-500 pb-1 hover:text-gold-600 transition-colors">
              Ver todos os destinos
            </button>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {destinations.map((item, idx) => (
              <div key={idx} className="group relative h-[400px] rounded-3xl overflow-hidden cursor-pointer shadow-xl shadow-gray-200/50">
                <img
                  src={item.image}
                  alt={item.city}
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy-900/90 via-navy-900/20 to-transparent"></div>

                <div className="absolute bottom-0 left-0 p-6 w-full transform transition-transform duration-300 translate-y-2 group-hover:translate-y-0">
                  <h4 className="text-2xl font-bold text-white mb-2">{item.city}</h4>
                  <p className="text-gray-300 text-sm  group-hover:opacity-100 transition-opacity duration-300 delay-100">
                    {item.desc}
                  </p>
                  <div className="mt-4 pt-4 border-t border-white/20 flex items-center text-gold-400 text-sm font-bold group-hover:opacity-100 transition-opacity duration-300 delay-200">
                    Agendar Viagem <ArrowRight className="w-4 h-4 ml-2" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA / Booking Trigger */}
      <section className="py-20 bg-navy-900 relative overflow-hidden">
        {/* Decorative Circles */}
        <div className="absolute top-0 left-0 w-96 h-96 bg-white/5 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2"></div>
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-gold-500/10 rounded-full blur-3xl translate-x-1/2 translate-y-1/2"></div>

        <div className="container mx-auto px-6 text-center relative z-10">
          <h2 className="text-3xl md:text-5xl font-black text-white mb-6">Pronto para sua próxima viagem?</h2>
          <p className="text-gray-400 max-w-2xl mx-auto mb-10 text-lg">
            Garanta seu transporte com quem entende de excelência. Agende agora e receba um orçamento personalizado.
          </p>
          <button
            onClick={() => setIsModalOpen(true)}
            className="px-10 py-5 bg-gold-500 text-navy-900 rounded-full font-bold text-lg hover:bg-gold-400 transition-all shadow-xl shadow-gold-500/20 transform hover:-translate-y-1"
          >
            Solicitar Orçamento
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-white border-t border-gray-100 pt-16 pb-8">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-4 gap-12 mb-12">
            <div className="col-span-1 md:col-span-2">
              <div className="flex items-center gap-2 mb-6">
                <div className="w-8 h-8 bg-navy-900 rounded-lg flex items-center justify-center">
                  <span className="text-gold-400 font-black text-sm">VL</span>
                </div>
                <span className="text-xl font-bold tracking-tight text-navy-900">TRANSPORTE</span>
              </div>
              <p className="text-gray-500 max-w-sm mb-6 leading-relaxed">
                Referência em transporte executivo no Brasil. Comprometimento com pontualidade, segurança e o mais alto padrão de atendimento.
              </p>
              <div className="flex gap-4">
                {/* Social placeholders */}
                <div className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center text-navy-900 hover:bg-gold-500 transition-colors cursor-pointer">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-instagram"><rect width="20" height="20" x="2" y="2" rx="5" ry="5" /><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" /><line x1="17.5" x2="17.51" y1="6.5" y2="6.5" /></svg>
                </div>

                <div className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center text-navy-900 hover:bg-gold-500 transition-colors cursor-pointer">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-facebook"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" /></svg>
                </div>
                <div className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center text-navy-900 hover:bg-gold-500 transition-colors cursor-pointer">
                 <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-instagram"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"></line></svg>
                  
                </div>
              </div>
            </div>

            <div>
              <h4 className="text-navy-900 font-bold mb-6">Serviços</h4>
                  <ul className="space-y-4 text-gray-500 text-sm">
                    <li><a href="#" className="hover:text-gold-600 transition-colors">Translado Aeroporto</a></li>
                    <li><a href="#" className="hover:text-gold-600 transition-colors">City Tour</a></li>
                    <li><a href="#" className="hover:text-gold-600 transition-colors">Casamentos</a></li>
                    <li><a href="#" className="hover:text-gold-600 transition-colors">Viagens Estaduais</a></li>
                  </ul>
                </div>

                <div>
                  <h4 className="text-navy-900 font-bold mb-6">Contato</h4>
                  <ul className="space-y-4 text-gray-500 text-sm">
                    <li className="flex items-center gap-2"><div className="w-2 h-2 bg-gold-500 rounded-full"></div> contato@vltransporte.com.br</li>
                    <li className="flex items-center gap-2"><div className="w-2 h-2 bg-gold-500 rounded-full"></div> (11) 99999-9999</li>
                    <li className="flex items-center gap-2"><div className="w-2 h-2 bg-gold-500 rounded-full"></div> São Paulo - SP</li>
                  </ul>
                </div>
              </div>

              <div className="border-t border-gray-100 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
                <p className="text-gray-400 text-sm">© 2026 VL Transporte Executivo.</p>
                <div className="flex gap-6">
                  <a href="#" className="text-gray-400 hover:text-navy-900 transition-colors text-sm font-medium">Privacidade</a>
                  <a href="#" className="text-gray-400 hover:text-navy-900 transition-colors text-sm font-medium">Termos</a>
                </div>
              </div>
            </div>
          </footer>
        </div>
        );
};

        export default App;