/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { 
  Instagram, 
  MessageCircle, 
  ArrowUpRight, 
  Sparkles, 
  CheckCircle2, 
  Compass, 
  Layers, 
  Target, 
  X, 
  ExternalLink,
  Award,
  BookOpen,
  Menu,
  ChevronDown,
  Building2
} from 'lucide-react';

export default function App() {
  const [selectedPreview, setSelectedPreview] = useState<{ title: string; subtitle: string; description: string; tag: string } | null>(null);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const whatsappMessage = encodeURIComponent("Olá, Paula! Conheci seu site e gostaria de conversar sobre uma consultoria de Social Media.");
  const whatsappUrl = `https://wa.me/5581999410671?text=${whatsappMessage}`;
  const instagramUrl = "https://www.instagram.com/paulla.antoni/";
  const agencyUrl = "https://www.instagram.com/hp_agenciia/";
  const logoUrl = "https://i.postimg.cc/sX72MjT0/704838899-18060326723489272-7772304446483367489-n.jpg";

  const portfolioItems = [
    {
      id: 1,
      title: "Criação & Curação de Feed",
      subtitle: "Identidade visual e posicionamento editorial",
      description: "Planejamento estético e estruturação de grades no Instagram voltadas para marcas que desejam transmitir autoridade e elegância.",
      tag: "Social Media Grid"
    },
    {
      id: 2,
      title: "Planejamento Estratégico",
      subtitle: "Arquitetura de conteúdo e metas Q4",
      description: "Desenvolvimento de linhas editoriais, cronogramas de postagem e funis de conteúdo focados em conversão e engajamento qualificado.",
      tag: "Estratégia & Planejamento"
    },
    {
      id: 3,
      title: "Direção de Conteúdo & Reels",
      subtitle: "Conexão genuína e autoridade de marca",
      description: "Roteirização e diretrizes para vídeos de alta performance que humanizam a marca sem perder a sofisticação.",
      tag: "Posicionamento & Autoridade"
    }
  ];

  return (
    <div className="min-h-screen bg-[#F2EFE9] text-[#2B0C0C] font-['Montserrat',sans-serif] selection:bg-[#2B0C0C] selection:text-[#F2EFE9] relative overflow-x-hidden">
      
      {/* Clean Header without Consultoria button */}
      <header className={`sticky top-0 z-40 transition-all duration-300 ${scrolled ? 'bg-[#F2EFE9]/95 backdrop-blur-md shadow-sm border-b border-[#2B0C0C]/10 py-3' : 'bg-[#F2EFE9] py-4 sm:py-5'} px-5 sm:px-12 lg:px-20 flex items-center justify-between`}>
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-full overflow-hidden border border-[#2B0C0C]/20 bg-white flex items-center justify-center shadow-sm shrink-0">
            <img 
              src={logoUrl} 
              alt="Paula Antonio Logo" 
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </div>
          <a href="#" className="font-editorial text-lg sm:text-2xl font-bold tracking-tight text-[#2B0C0C]">
            PAULA ANTONIO
          </a>
        </div>
        
        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8 text-xs tracking-widest uppercase font-medium text-[#2B0C0C]/80">
          <a href="#sobre" className="hover:text-[#2B0C0C] transition-colors hover:translate-y-[-1px]">Sobre</a>
          <a href="#valores" className="hover:text-[#2B0C0C] transition-colors hover:translate-y-[-1px]">Valores</a>
          <a href="#servicos" className="hover:text-[#2B0C0C] transition-colors hover:translate-y-[-1px]">Como Ajudo</a>
          <a href="#trabalho" className="hover:text-[#2B0C0C] transition-colors hover:translate-y-[-1px]">Portfólio</a>
          <a href="#agencia" className="hover:text-[#2B0C0C] transition-colors hover:translate-y-[-1px]">HP Agência</a>
        </nav>

        {/* Mobile Menu Button */}
        <button 
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          className="md:hidden p-2 rounded-xl text-[#2B0C0C] hover:bg-[#2B0C0C]/5 transition-colors"
          aria-label="Menu"
        >
          {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </header>

      {/* Mobile Dropdown Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden absolute top-full left-0 w-full bg-[#F2EFE9] border-b border-[#2B0C0C]/10 shadow-xl py-6 px-6 z-50 animate-fade-in space-y-4">
          <nav className="flex flex-col space-y-3 text-sm font-medium tracking-wider uppercase text-[#2B0C0C]">
            <a 
              href="#sobre" 
              onClick={() => setIsMobileMenuOpen(false)}
              className="py-2 border-b border-[#2B0C0C]/10 flex items-center justify-between"
            >
              <span>Sobre</span>
              <ChevronDown className="w-4 h-4 -rotate-90 text-[#2B0C0C]/50" />
            </a>
            <a 
              href="#valores" 
              onClick={() => setIsMobileMenuOpen(false)}
              className="py-2 border-b border-[#2B0C0C]/10 flex items-center justify-between"
            >
              <span>Valores</span>
              <ChevronDown className="w-4 h-4 -rotate-90 text-[#2B0C0C]/50" />
            </a>
            <a 
              href="#servicos" 
              onClick={() => setIsMobileMenuOpen(false)}
              className="py-2 border-b border-[#2B0C0C]/10 flex items-center justify-between"
            >
              <span>Como Ajudo</span>
              <ChevronDown className="w-4 h-4 -rotate-90 text-[#2B0C0C]/50" />
            </a>
            <a 
              href="#trabalho" 
              onClick={() => setIsMobileMenuOpen(false)}
              className="py-2 border-b border-[#2B0C0C]/10 flex items-center justify-between"
            >
              <span>Portfólio</span>
              <ChevronDown className="w-4 h-4 -rotate-90 text-[#2B0C0C]/50" />
            </a>
            <a 
              href="#agencia" 
              onClick={() => setIsMobileMenuOpen(false)}
              className="py-2 flex items-center justify-between"
            >
              <span>HP Agência</span>
              <ChevronDown className="w-4 h-4 -rotate-90 text-[#2B0C0C]/50" />
            </a>
          </nav>

          <div className="pt-2">
            <a 
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full bg-[#2B0C0C] text-[#F2EFE9] py-3 rounded-xl font-medium text-xs tracking-wider uppercase flex items-center justify-center gap-2"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Falar no WhatsApp</span>
            </a>
          </div>
        </div>
      )}

      {/* SEÇÃO 1 — APRESENTAÇÃO / HERO */}
      <section className="relative px-5 sm:px-12 lg:px-20 pt-8 sm:pt-16 pb-20 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Text Column */}
          <div className="lg:col-span-7 space-y-6 sm:space-y-8">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#E8E2DC] border border-[#2B0C0C]/10 text-xs tracking-widest uppercase text-[#2B0C0C] font-medium shadow-2xs">
              <span>Social Media & Estratégia Digital</span>
            </div>

            <h1 className="font-editorial text-4xl sm:text-6xl lg:text-7xl font-bold tracking-tight text-[#2B0C0C] leading-[1.08]">
              ESTRATÉGIA POR TRÁS DO QUE PERFORMA.
            </h1>

            <p className="font-editorial italic text-xl sm:text-2xl text-[#2B0C0C]/85">
              "Não é sobre postar. É sobre posicionar."
            </p>

            <p className="text-[#2B0C0C]/80 text-sm sm:text-base leading-relaxed max-w-xl font-light">
              Transformo presença digital em posicionamento estratégico, conectando marcas às pessoas certas através de comunicação, criatividade e intenção.
            </p>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-2">
              <a 
                href={whatsappUrl} 
                target="_blank" 
                rel="noopener noreferrer"
                className="bg-[#2B0C0C] text-[#F2EFE9] px-8 py-4 rounded-xl font-medium text-xs sm:text-sm tracking-wider uppercase text-center hover:bg-[#3E1212] transition-all duration-300 flex items-center justify-center gap-3 shadow-lg shadow-[#2B0C0C]/10 group hover:scale-[1.02]"
              >
                <MessageCircle className="w-4 h-4 text-[#25D366] fill-current" />
                <span>Agendar Consultoria</span>
                <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>

              <a 
                href="#sobre" 
                className="border border-[#2B0C0C]/25 text-[#2B0C0C] px-7 py-4 rounded-xl font-medium text-xs sm:text-sm tracking-wider uppercase text-center hover:bg-[#2B0C0C]/5 transition-all duration-300 flex items-center justify-center gap-2 hover:border-[#2B0C0C]"
              >
                <span>Conhecer Meu Trabalho</span>
              </a>
            </div>

            <div className="pt-6 border-t border-[#2B0C0C]/15 flex flex-wrap items-center gap-4 sm:gap-6 text-xs tracking-wider uppercase text-[#2B0C0C]/70 font-medium">
              <div>
                <span className="font-bold text-[#2B0C0C]">Instagram:</span> <a href={instagramUrl} target="_blank" rel="noopener noreferrer" className="underline hover:text-[#2B0C0C]">@paulla.antoni</a>
              </div>
              <div className="hidden sm:inline">·</div>
              <div>
                <span className="font-bold text-[#2B0C0C]">Parceria:</span> <a href={agencyUrl} target="_blank" rel="noopener noreferrer" className="underline hover:text-[#2B0C0C]">@hp_agenciia</a>
              </div>
            </div>
          </div>

          {/* Right Editorial Graphic Card */}
          <div className="lg:col-span-5 flex justify-center">
            <div className="relative w-full max-w-md">
              <div className="absolute -inset-4 bg-[#E8E2DC] rounded-3xl -rotate-2 border border-[#2B0C0C]/10 shadow-sm"></div>
              
              <div className="relative bg-[#2B0C0C] text-[#F2EFE9] p-8 sm:p-10 rounded-2xl shadow-2xl border border-[#F2EFE9]/20 flex flex-col items-center text-center space-y-6">
                <div className="w-24 h-24 rounded-full overflow-hidden border-2 border-[#F2EFE9]/30 bg-white p-1 shadow-lg">
                  <img 
                    src={logoUrl} 
                    alt="Paula Antonio Logo" 
                    className="w-full h-full object-cover rounded-full"
                    referrerPolicy="no-referrer"
                  />
                </div>
                
                <div className="space-y-2">
                  <h3 className="font-editorial text-2xl font-bold tracking-wide">PAULA ANTONIO</h3>
                  <p className="text-xs tracking-[0.2em] uppercase text-[#F2EFE9]/70">Social Media & Estrategista</p>
                </div>

                <div className="w-16 h-[1px] bg-[#F2EFE9]/30 my-2"></div>

                <p className="font-editorial italic text-sm text-[#F2EFE9]/90 max-w-xs">
                  "Estratégia por trás do que performa. Não é sobre postar. É sobre posicionar."
                </p>

                <div className="pt-2 text-[10px] tracking-widest uppercase text-[#F2EFE9]/50 font-mono">
                  PE · Brasil · @hp_agenciia
                </div>
              </div>
            </div>
          </div>

        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 hidden md:flex flex-col items-center gap-1 opacity-60 hover:opacity-100 transition-opacity">
          <span className="text-[10px] tracking-widest uppercase font-mono">Role para explorar</span>
          <ChevronDown className="w-4 h-4 animate-bounce" />
        </div>
      </section>

      {/* SEÇÃO 2 — SOBRE MIM */}
      <section id="sobre" className="bg-[#E8E2DC] py-20 px-5 sm:px-12 lg:px-20 border-y border-[#2B0C0C]/10">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            <div className="lg:col-span-6 relative flex justify-center">
              <div className="relative w-full max-w-lg bg-white p-8 sm:p-12 rounded-2xl shadow-xl border border-[#2B0C0C]/10 space-y-6">
                <div className="flex items-center justify-between border-b border-[#2B0C0C]/10 pb-4">
                  <span className="text-xs uppercase tracking-widest text-[#2B0C0C]/60 font-mono">Manifesto Editorial</span>
                  <BookOpen className="w-5 h-5 text-[#2B0C0C]" />
                </div>
                <blockquote className="font-editorial italic text-2xl text-[#2B0C0C] leading-snug">
                  "O design vai além da estética: ele fortalece presença, transmite valor e cria conexões genuínas."
                </blockquote>
                <div className="pt-4 flex items-center justify-between">
                  <div>
                    <p className="font-bold text-xs uppercase tracking-wider text-[#2B0C0C]">Paula Antonio</p>
                    <p className="text-[10px] text-[#2B0C0C]/60">Social Media Specialist</p>
                  </div>
                  <div className="w-10 h-10 rounded-full border border-[#2B0C0C]/20 overflow-hidden bg-white">
                    <img src={logoUrl} alt="Logo" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6 space-y-6">
              <span className="text-xs uppercase tracking-widest text-[#2B0C0C]/60 font-semibold block">
                Sobre Mim
              </span>

              <h2 className="font-editorial text-3xl sm:text-5xl font-bold tracking-tight text-[#2B0C0C] leading-[1.15]">
                PERFECCIONISTA, OBSERVADORA E MUITO VISUAL.
              </h2>

              <div className="space-y-4 text-[#2B0C0C]/80 text-sm sm:text-base leading-relaxed font-light">
                <p>
                  Passei por diferentes áreas até entender onde realmente me encontro. <strong className="font-semibold text-[#2B0C0C]">Hoje atuo como Social Media</strong>, dedicada a transformar presença digital em resultados reais para marcas e negócios.
                </p>
                <p>
                  Acredito que cada detalhe visual e cada escolha de conteúdo deve refletir a verdadeira essência da marca, gerando valor legítimo e conexões profundas com o público.
                </p>
              </div>

              <div className="pt-4 flex items-center gap-4">
                <div className="h-[1px] w-16 bg-[#2B0C0C]/30"></div>
                <span className="font-editorial italic text-[#2B0C0C] text-lg">Comunicação com propósito</span>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* SEÇÃO 3 — MEUS VALORES */}
      <section id="valores" className="py-24 px-5 sm:px-12 lg:px-20 max-w-6xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          <div className="lg:col-span-6 space-y-6">
            <span className="text-xs uppercase tracking-widest text-[#2B0C0C]/60 font-semibold block">
              Princípios & Filosofia
            </span>

            <h2 className="font-editorial text-4xl sm:text-5xl font-bold tracking-tight text-[#2B0C0C]">
              MEUS VALORES.
            </h2>

            <div className="space-y-4 text-[#2B0C0C]/80 text-sm sm:text-base leading-relaxed font-light">
              <p>
                Acredito em uma comunicação clara, estratégias construídas com intenção e processos conduzidos com leveza.
              </p>
              <p className="text-base sm:text-lg font-medium text-[#2B0C0C] bg-[#E8E2DC]/60 p-4 rounded-xl border-l-2 border-[#2B0C0C]">
                "Valorizo a liberdade de criar com autenticidade, propósito e autonomia, sempre alinhando essência, posicionamento e visão de longo prazo."
              </p>
              <p>
                Para mim, o design vai além da estética: ele fortalece presença, transmite valor e cria conexões genuínas.
              </p>
            </div>
          </div>

          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="bg-[#E8E2DC]/50 p-6 rounded-2xl border border-[#2B0C0C]/10 space-y-3">
              <Compass className="w-6 h-6 text-[#2B0C0C]" />
              <h3 className="font-editorial font-bold text-lg text-[#2B0C0C]">Intenção & Clareza</h3>
              <p className="text-xs text-[#2B0C0C]/70 leading-relaxed">Cada post, legenda e diretriz tem um propósito claro no funil da marca.</p>
            </div>

            <div className="bg-[#E8E2DC]/50 p-6 rounded-2xl border border-[#2B0C0C]/10 space-y-3 sm:translate-y-6">
              <Layers className="w-6 h-6 text-[#2B0C0C]" />
              <h3 className="font-editorial font-bold text-lg text-[#2B0C0C]">Estética & Funcionalidade</h3>
              <p className="text-xs text-[#2B0C0C]/70 leading-relaxed">Beleza visual alinhada à conversão e posicionamento de autoridade.</p>
            </div>
          </div>

        </div>
      </section>

      {/* SEÇÃO 4 — COMO POSSO AJUDAR */}
      <section id="servicos" className="bg-[#2B0C0C] text-[#F2EFE9] py-24 px-5 sm:px-12 lg:px-20">
        <div className="max-w-6xl mx-auto space-y-16">
          
          <div className="text-center max-w-2xl mx-auto space-y-4">
            <span className="text-xs uppercase tracking-widest text-[#F2EFE9]/60 font-semibold block">
              Serviços & Consultoria
            </span>
            <h2 className="font-editorial text-4xl sm:text-6xl font-bold tracking-tight">
              TE AJUDO A
            </h2>
            <p className="text-[#F2EFE9]/80 text-sm font-light">
              Soluções direcionadas para elevar o nível da sua presença nas redes sociais.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            
            <div className="bg-[#F2EFE9]/5 border border-[#F2EFE9]/15 p-8 rounded-2xl space-y-4 hover:bg-[#F2EFE9]/10 transition-all group">
              <div className="w-10 h-10 rounded-full bg-[#F2EFE9]/10 flex items-center justify-center text-[#F2EFE9] group-hover:scale-110 transition-transform">
                <Target className="w-5 h-5" />
              </div>
              <h3 className="font-editorial font-bold text-xl text-[#F2EFE9]">Organização Estratégica</h3>
              <p className="text-xs text-[#F2EFE9]/70 leading-relaxed font-light">
                Ter um perfil organizado de forma estratégica, transmitindo profissionalismo desde o primeiro olhar.
              </p>
            </div>

            <div className="bg-[#F2EFE9]/5 border border-[#F2EFE9]/15 p-8 rounded-2xl space-y-4 hover:bg-[#F2EFE9]/10 transition-all group">
              <div className="w-10 h-10 rounded-full bg-[#F2EFE9]/10 flex items-center justify-center text-[#F2EFE9] group-hover:scale-110 transition-transform">
                <Award className="w-5 h-5" />
              </div>
              <h3 className="font-editorial font-bold text-xl text-[#F2EFE9]">Posicionamento de Autoridade</h3>
              <p className="text-xs text-[#F2EFE9]/70 leading-relaxed font-light">
                Posicionar sua marca com autoridade e diferenciação clara no seu nicho de mercado.
              </p>
            </div>

            <div className="bg-[#F2EFE9]/5 border border-[#F2EFE9]/15 p-8 rounded-2xl space-y-4 hover:bg-[#F2EFE9]/10 transition-all group">
              <div className="w-10 h-10 rounded-full bg-[#F2EFE9]/10 flex items-center justify-center text-[#F2EFE9] group-hover:scale-110 transition-transform">
                <Sparkles className="w-5 h-5" />
              </div>
              <h3 className="font-editorial font-bold text-xl text-[#F2EFE9]">Essência & Consistência</h3>
              <p className="text-xs text-[#F2EFE9]/70 leading-relaxed font-light">
                Comunicar sua essência com consistência através de narrativas envolventes e autênticas.
              </p>
            </div>

            <div className="bg-[#F2EFE9]/5 border border-[#F2EFE9]/15 p-8 rounded-2xl space-y-4 hover:bg-[#F2EFE9]/10 transition-all group">
              <div className="w-10 h-10 rounded-full bg-[#F2EFE9]/10 flex items-center justify-center text-[#F2EFE9] group-hover:scale-110 transition-transform">
                <CheckCircle2 className="w-5 h-5" />
              </div>
              <h3 className="font-editorial font-bold text-xl text-[#F2EFE9]">Atração de Clientes</h3>
              <p className="text-xs text-[#F2EFE9]/70 leading-relaxed font-light">
                Atrair clientes certos e qualificados para o seu negócio através de conteúdo intencional.
              </p>
            </div>

          </div>

          <div className="text-center pt-8">
            <a 
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-[#F2EFE9] text-[#2B0C0C] px-8 py-4 rounded-xl font-medium text-xs tracking-wider uppercase hover:bg-[#E8E2DC] transition-all shadow-md"
            >
              <MessageCircle className="w-4 h-4 text-[#25D366] fill-current" />
              <span>Agendar Minha Consultoria</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>

        </div>
      </section>

      {/* SEÇÃO 5 — MEU TRABALHO */}
      <section id="trabalho" className="py-24 px-5 sm:px-12 lg:px-20 max-w-7xl mx-auto">
        <div className="space-y-12">
          
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="space-y-3">
              <span className="text-xs uppercase tracking-widest text-[#2B0C0C]/60 font-semibold block">
                Portfólio Visual
              </span>
              <h2 className="font-editorial text-4xl sm:text-5xl font-bold tracking-tight text-[#2B0C0C]">
                ESTRATÉGIA, CRIATIVIDADE E POSICIONAMENTO.
              </h2>
            </div>
            <p className="text-xs text-[#2B0C0C]/70 max-w-xs font-light">
              Clique em qualquer card para visualizar os detalhes da entrega estratégica.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {portfolioItems.map((item) => (
              <div 
                key={item.id}
                onClick={() => setSelectedPreview(item)}
                className="group bg-white p-8 rounded-2xl shadow-md border border-[#2B0C0C]/10 cursor-pointer hover:shadow-xl transition-all duration-300 flex flex-col justify-between space-y-6 hover:-translate-y-1"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] tracking-widest uppercase font-mono font-semibold px-2.5 py-1 rounded bg-[#E8E2DC] text-[#2B0C0C]">
                      {item.tag}
                    </span>
                    <div className="w-8 h-8 rounded-full bg-[#2B0C0C]/5 flex items-center justify-center group-hover:bg-[#2B0C0C] group-hover:text-white transition-colors">
                      <ArrowUpRight className="w-4 h-4" />
                    </div>
                  </div>
                  <h3 className="font-editorial font-bold text-2xl text-[#2B0C0C]">{item.title}</h3>
                  <p className="text-xs font-medium text-[#2B0C0C]/80">{item.subtitle}</p>
                </div>
                
                <div className="pt-4 border-t border-[#2B0C0C]/10 flex items-center justify-between text-xs text-[#2B0C0C]/60">
                  <span>Paula Antonio · Social Media</span>
                  <span className="underline">Ver detalhes</span>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* SEÇÃO — HP AGÊNCIA (PARCERIA) */}
      <section id="agencia" className="bg-[#E8E2DC] py-20 px-5 sm:px-12 lg:px-20 border-y border-[#2B0C0C]/10 text-center">
        <div className="max-w-3xl mx-auto space-y-6">
          <div className="w-14 h-14 bg-white rounded-full p-2.5 flex items-center justify-center mx-auto shadow-md border border-[#2B0C0C]/10">
            <Building2 className="w-6 h-6 text-[#2B0C0C]" />
          </div>

          <span className="text-xs uppercase tracking-widest text-[#2B0C0C]/60 font-semibold block">
            Rede de Criatividade & Estratégia
          </span>

          <h2 className="font-editorial text-3xl sm:text-5xl font-bold tracking-tight text-[#2B0C0C]">
            FAÇO PARTE DE UMA REDE DE CRIATIVIDADE E ESTRATÉGIA.
          </h2>

          <p className="text-xs sm:text-sm text-[#2B0C0C]/80 font-light max-w-lg mx-auto">
            Conheça também a HP Agência, parceira em projetos de alta performance e posicionamento digital.
          </p>

          <div className="pt-2">
            <a 
              href={agencyUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-[#2B0C0C] text-[#F2EFE9] px-8 py-4 rounded-xl font-medium text-xs tracking-wider uppercase hover:bg-[#3E1212] transition-all shadow-lg"
            >
              <span>Conhecer HP Agência</span>
              <ExternalLink className="w-4 h-4" />
            </a>
          </div>
        </div>
      </section>

      {/* SEÇÃO 6 — CONEXÃO COM INSTAGRAM */}
      <section className="py-20 px-5 sm:px-12 lg:px-20 text-center max-w-3xl mx-auto space-y-6">
        <div className="w-16 h-16 bg-white rounded-full p-2 flex items-center justify-center mx-auto shadow-md border border-[#2B0C0C]/10">
          <img src={logoUrl} alt="Logo" className="w-full h-full object-cover rounded-full" referrerPolicy="no-referrer" />
        </div>

        <h2 className="font-editorial text-3xl sm:text-5xl font-bold tracking-tight text-[#2B0C0C]">
          VAMOS CONSTRUIR UMA PRESENÇA DIGITAL COM INTENÇÃO?
        </h2>

        <div className="space-y-1">
          <p className="font-bold text-base text-[#2B0C0C]">@paulla.antoni</p>
          <p className="text-xs tracking-widest uppercase text-[#2B0C0C]/60">PAULA A. | SOCIAL MÍDIA</p>
        </div>

        <div className="pt-4">
          <a 
            href={instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-[#2B0C0C] text-[#F2EFE9] px-8 py-4 rounded-xl font-medium text-xs tracking-wider uppercase hover:bg-[#3E1212] transition-all shadow-lg"
          >
            <span>Acompanhe Meu Trabalho</span>
            <ExternalLink className="w-4 h-4" />
          </a>
        </div>
      </section>

      {/* SEÇÃO 7 — CONTATO / CTA FINAL */}
      <footer className="bg-[#2B0C0C] text-[#F2EFE9] py-24 px-5 sm:px-12 lg:px-20">
        <div className="max-w-4xl mx-auto text-center space-y-8">
          
          <div className="w-14 h-14 rounded-full overflow-hidden mx-auto border border-[#F2EFE9]/30 bg-white p-1">
            <img src={logoUrl} alt="Logo" className="w-full h-full object-cover rounded-full" referrerPolicy="no-referrer" />
          </div>

          <span className="text-xs uppercase tracking-widest text-[#F2EFE9]/60 font-semibold block">
            Pronta para transformar sua marca?
          </span>

          <h2 className="font-editorial text-4xl sm:text-6xl font-bold tracking-tight">
            SUA MARCA MERECE SER BEM POSICIONADA.
          </h2>

          <p className="text-[#F2EFE9]/80 text-sm sm:text-base max-w-xl mx-auto font-light leading-relaxed">
            Vamos conversar sobre como fortalecer sua presença digital e construir uma comunicação que represente a essência do seu negócio?
          </p>

          <div className="pt-4">
            <a 
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 bg-[#F2EFE9] text-[#2B0C0C] px-9 py-4 rounded-xl font-medium text-xs tracking-wider uppercase hover:bg-[#E8E2DC] transition-all shadow-xl group"
            >
              <MessageCircle className="w-4 h-4 text-[#25D366] fill-current" />
              <span>Agendar Minha Consultoria</span>
              <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          </div>

          <div className="pt-16 border-t border-[#F2EFE9]/15 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#F2EFE9]/60">
            <div>
              <p className="font-bold text-[#F2EFE9]">PAULA ANTONIO | SOCIAL MEDIA</p>
              <p className="font-editorial italic mt-0.5">Estratégia por trás do que performa.</p>
            </div>
            
            <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-6">
              <a href={instagramUrl} target="_blank" rel="noopener noreferrer" className="hover:text-[#F2EFE9] transition-colors">@paulla.antoni</a>
              <span>·</span>
              <a href={agencyUrl} target="_blank" rel="noopener noreferrer" className="hover:text-[#F2EFE9] transition-colors">HP Agência</a>
              <span>·</span>
              <span>WhatsApp: 81 99941-0671</span>
            </div>
          </div>

        </div>
      </footer>

      {/* Floating WhatsApp Button with Tooltip and Pulse Animation */}
      <div className="fixed bottom-6 right-6 z-50 flex items-center gap-3 group">
        <div className="hidden sm:block bg-white text-[#2B0C0C] px-3.5 py-2 rounded-xl text-xs font-medium shadow-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none translate-y-1 group-hover:translate-y-0 border border-[#2B0C0C]/10">
          Fale comigo pelo WhatsApp
        </div>

        <a 
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="relative bg-[#25D366] text-white p-4 rounded-full shadow-2xl hover:scale-110 active:scale-95 transition-all duration-300 flex items-center justify-center group/btn"
          aria-label="Contato WhatsApp"
        >
          <span className="absolute -top-1 -right-1 w-3.5 h-3.5 bg-red-500 rounded-full border-2 border-white animate-pulse"></span>
          <MessageCircle className="w-7 h-7 fill-current" />
        </a>
      </div>

      {/* Detail Preview Modal */}
      {selectedPreview && (
        <div 
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 sm:p-8 animate-fade-in"
          onClick={() => setSelectedPreview(null)}
        >
          <div 
            className="relative bg-white rounded-2xl overflow-hidden max-w-xl w-full p-6 sm:p-8 shadow-2xl space-y-6"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between">
              <span className="text-xs uppercase tracking-widest font-mono font-semibold px-3 py-1 rounded bg-[#E8E2DC] text-[#2B0C0C]">
                {selectedPreview.tag}
              </span>
              <button 
                onClick={() => setSelectedPreview(null)}
                className="w-8 h-8 rounded-full bg-[#E8E2DC] text-[#2B0C0C] flex items-center justify-center hover:bg-[#2B0C0C] hover:text-[#F2EFE9] transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="space-y-3">
              <h3 className="font-editorial font-bold text-2xl text-[#2B0C0C]">{selectedPreview.title}</h3>
              <p className="text-sm font-medium text-[#2B0C0C]/80">{selectedPreview.subtitle}</p>
              <p className="text-xs sm:text-sm text-[#2B0C0C]/70 leading-relaxed font-light pt-2 border-t border-[#2B0C0C]/10">
                {selectedPreview.description}
              </p>
            </div>

            <div className="pt-4 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="w-6 h-6 rounded-full overflow-hidden border border-[#2B0C0C]/20">
                  <img src={logoUrl} alt="Logo" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                </div>
                <span className="text-xs text-[#2B0C0C]/60">Paula Antonio · Social Media</span>
              </div>
              <a 
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-[#2B0C0C] text-[#F2EFE9] px-5 py-2.5 rounded-xl text-xs font-medium tracking-wider uppercase hover:bg-[#3E1212] transition-all"
              >
                <MessageCircle className="w-3.5 h-3.5 text-[#25D366] fill-current" />
                <span>Solicitar Proposta</span>
              </a>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
