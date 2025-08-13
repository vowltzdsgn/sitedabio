import { Link } from "wouter";
import Header from "@/components/Header";
import ServiceCard from "@/components/ServiceCard";
import { MessageSquare, Mail, Briefcase, User } from "lucide-react";

export default function Home() {
  const handleEmailClick = () => {
    const isMobile = /Mobi|Android/i.test(navigator.userAgent);
    const email = "josmarc@example.com";
    
    if (isMobile) {
      window.location.href = `mailto:${email}`;
    } else {
      window.open(`mailto:${email}`, '_blank');
    }
  };

  return (
    <div className="container mx-auto max-w-4xl p-4 sm:p-8 my-10">
      <div className="view animate-fade-in">
        <Header />
        
        <main className="space-y-12">
          <div>
            <h2 className="text-2xl font-bold text-brand-green mb-6">Comece por Aqui</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <ServiceCard
                as={Link}
                href="/orcamento"
                icon={<Briefcase className="w-8 h-8 text-brand-green flex-shrink-0" />}
                title="Orçamento de Projeto"
                description="Tem um projeto em mente? Preencha o formulário detalhado."
                actionText="Pedir orçamento →"
                data-testid="link-orcamento"
              />
              
              <ServiceCard
                as={Link}
                href="/sobre"
                icon={<User className="w-8 h-8 text-brand-green flex-shrink-0" />}
                title="Sobre Mim"
                description="Conheça um pouco sobre mim e minha trajetória no design."
                actionText="Ler mais →"
                data-testid="link-sobre"
              />
              
              <ServiceCard
                as="a"
                href="https://wa.me/5581996509260"
                target="_blank"
                icon={<MessageSquare className="w-8 h-8 text-brand-green flex-shrink-0" />}
                title="Fale no WhatsApp"
                description="Para uma resposta rápida ou para tirar dúvidas pontuais."
                actionText="Iniciar conversa →"
                data-testid="link-whatsapp"
              />
              
              <ServiceCard
                as="button"
                onClick={handleEmailClick}
                icon={<Mail className="w-8 h-8 text-brand-green flex-shrink-0" />}
                title="Me envie um e-mail"
                description="Clique aqui para entrar em contato diretamente comigo por e-mail."
                actionText="Enviar e-mail →"
                data-testid="button-email"
              />
            </div>
          </div>
          
          <div>
            <h2 className="text-2xl font-bold text-brand-green mb-6">Portfólio</h2>
            
            <div className="mb-8">
              <h3 className="text-xl font-semibold text-brand-white mb-6">Principais Cases</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
                {/* Aya Café */}
                <Link href="/portfolio" className="case-trigger card block bg-brand-white rounded-xl shadow-md overflow-hidden group" data-testid="card-project-aya-cafe">
                  <div className="p-4">
                    <div className="grid grid-cols-3 grid-rows-2 gap-2 h-48">
                      <div className="col-span-2 row-span-2 bg-gray-200 rounded-lg flex items-center justify-center p-2">
                        <img 
                          src="https://i.imgur.com/GwTwMq0.png"
                          alt="Aya Café Logo" 
                          className="max-h-full max-w-full object-contain"
                        />
                      </div>
                      <div className="col-span-1 row-span-1 bg-gray-200 rounded-lg flex items-center justify-center p-2">
                        <p className="text-brand-black text-4xl font-serif">Aa</p>
                      </div>
                      <div className="col-span-1 row-span-1 bg-gray-200 rounded-lg p-1 grid grid-cols-2 gap-1">
                        <div className="bg-red-400 rounded"></div>
                        <div className="bg-blue-400 rounded"></div>
                        <div className="bg-yellow-400 rounded"></div>
                        <div className="bg-green-400 rounded"></div>
                      </div>
                    </div>
                    <h3 className="text-xl font-bold mt-4 text-brand-black">Aya Café</h3>
                    <p className="text-sm text-brand-black/70">Identidade visual para uma cafeteria artesanal.</p>
                  </div>
                </Link>

                {/* Studio Lumina */}
                <Link href="/portfolio" className="case-trigger card block bg-brand-white rounded-xl shadow-md overflow-hidden group" data-testid="card-project-studio-lumina">
                  <div className="p-4">
                    <div className="grid grid-cols-3 grid-rows-2 gap-2 h-48">
                      <div className="col-span-2 row-span-2 bg-gray-200 rounded-lg flex items-center justify-center p-2">
                        <img 
                          src="https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&h=200"
                          alt="Studio Lumina Logo" 
                          className="max-h-full max-w-full object-contain"
                        />
                      </div>
                      <div className="col-span-1 row-span-1 bg-gray-200 rounded-lg flex items-center justify-center p-2">
                        <p className="text-brand-black text-4xl font-sans">Bb</p>
                      </div>
                      <div className="col-span-1 row-span-1 bg-gray-200 rounded-lg p-1 grid grid-cols-2 gap-1">
                        <div className="bg-purple-400 rounded"></div>
                        <div className="bg-pink-400 rounded"></div>
                        <div className="bg-orange-400 rounded"></div>
                        <div className="bg-teal-400 rounded"></div>
                      </div>
                    </div>
                    <h3 className="text-xl font-bold mt-4 text-brand-black">Studio Lumina</h3>
                    <p className="text-sm text-brand-black/70">Branding para um estúdio de fotografia.</p>
                  </div>
                </Link>

                {/* TechVerse */}
                <Link href="/portfolio" className="case-trigger card block bg-brand-white rounded-xl shadow-md overflow-hidden group" data-testid="card-project-techverse">
                  <div className="p-4">
                    <div className="grid grid-cols-3 grid-rows-2 gap-2 h-48">
                      <div className="col-span-2 row-span-2 bg-gray-200 rounded-lg flex items-center justify-center p-2">
                        <img 
                          src="https://images.unsplash.com/photo-1519389950473-47ba0277781c?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&h=200"
                          alt="TechVerse Logo" 
                          className="max-h-full max-w-full object-contain"
                        />
                      </div>
                      <div className="col-span-1 row-span-1 bg-gray-200 rounded-lg flex items-center justify-center p-2">
                        <p className="text-brand-black text-4xl font-mono">Cc</p>
                      </div>
                      <div className="col-span-1 row-span-1 bg-gray-200 rounded-lg p-1 grid grid-cols-2 gap-1">
                        <div className="bg-indigo-400 rounded"></div>
                        <div className="bg-lime-400 rounded"></div>
                        <div className="bg-rose-400 rounded"></div>
                        <div className="bg-cyan-400 rounded"></div>
                      </div>
                    </div>
                    <h3 className="text-xl font-bold mt-4 text-brand-black">TechVerse</h3>
                    <p className="text-sm text-brand-black/70">Design de marca para uma startup de tecnologia.</p>
                  </div>
                </Link>

                {/* Natura Verde */}
                <Link href="/portfolio" className="case-trigger card block bg-brand-white rounded-xl shadow-md overflow-hidden group" data-testid="card-project-natura-verde">
                  <div className="p-4">
                    <div className="grid grid-cols-3 grid-rows-2 gap-2 h-48">
                      <div className="col-span-2 row-span-2 bg-gray-200 rounded-lg flex items-center justify-center p-2">
                        <img 
                          src="https://images.unsplash.com/photo-1556228720-195a672e8a03?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&h=200"
                          alt="Natura Verde Logo" 
                          className="max-h-full max-w-full object-contain"
                        />
                      </div>
                      <div className="col-span-1 row-span-1 bg-gray-200 rounded-lg flex items-center justify-center p-2">
                        <p className="text-brand-black text-4xl" style={{fontFamily: 'Lato, sans-serif'}}>Dd</p>
                      </div>
                      <div className="col-span-1 row-span-1 bg-gray-200 rounded-lg p-1 grid grid-cols-2 gap-1">
                        <div className="bg-green-500 rounded"></div>
                        <div className="bg-yellow-600 rounded"></div>
                        <div className="bg-gray-400 rounded"></div>
                        <div className="bg-green-800 rounded"></div>
                      </div>
                    </div>
                    <h3 className="text-xl font-bold mt-4 text-brand-black">Natura Verde</h3>
                    <p className="text-sm text-brand-black/70">Branding para uma marca de cosméticos orgânicos.</p>
                  </div>
                </Link>
              </div>
            </div>

            <div className="text-center">
              <ServiceCard
                as={Link}
                href="/portfolio"
                icon={<Briefcase className="w-8 h-8 text-brand-green flex-shrink-0" />}
                title="Ver Portfólio Completo"
                description="Explore todos os projetos e estudos de caso detalhados."
                actionText="Ver todos os projetos →"
                data-testid="link-portfolio-complete"
                className="max-w-md mx-auto"
              />
            </div>
          </div>
        </main>
        
        <footer className="text-center mt-16 text-brand-white/50">
          <p>@josmarcdsgn © 2025. Todos os direitos reservados.</p>
        </footer>
      </div>
    </div>
  );
}
