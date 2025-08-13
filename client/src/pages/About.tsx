import { Link } from "wouter";
import { ArrowLeft } from "lucide-react";

export default function About() {
  return (
    <div className="container mx-auto max-w-4xl p-4 sm:p-8 my-10">
      <div className="view animate-fade-in">
        <Link 
          href="/" 
          className="mb-8 text-brand-green hover:text-brand-white transition-colors duration-300 font-semibold inline-flex items-center gap-2"
          data-testid="link-home"
        >
          <ArrowLeft className="w-4 h-4" />
          Voltar para o Início
        </Link>
        
        <div className="bg-brand-white text-brand-black rounded-2xl shadow-xl p-6 sm:p-10">
          <div className="text-center">
            <img 
              src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=160&h=160" 
              alt="Foto de Perfil de José Márcio" 
              className="w-40 h-40 rounded-full mx-auto mb-6 border-4 border-brand-green shadow-lg object-cover"
              data-testid="img-profile"
            />
            
            <h1 className="text-4xl font-bold" data-testid="text-name">José Márcio</h1>
            <p className="text-xl text-green-600 mt-1" data-testid="text-title">Designer Gráfico e Criador de Conteúdo</p>
          </div>
          
          <div className="mt-10 text-lg space-y-4 max-w-2xl mx-auto text-brand-black/80">
            <p data-testid="text-bio-1">Olá! Sou José Márcio, um designer apaixonado por criar soluções visuais que sejam não apenas bonitas, mas também funcionais e estratégicas. Com anos de experiência no mercado, meu foco é traduzir a essência de uma marca em uma identidade visual forte e coesa.</p>
            <p data-testid="text-bio-2">Acredito que o bom design é uma ferramenta poderosa de comunicação, capaz de construir pontes entre marcas e pessoas. Minha abordagem é minimalista e centrada no usuário, buscando sempre a clareza e o impacto em cada projeto que desenvolvo, seja um logotipo, um site ou conteúdo para redes sociais.</p>
            <p data-testid="text-bio-3">Estou sempre em busca de novos desafios e colaborações. Se você tem um projeto em mente, vamos conversar!</p>
          </div>
          
          <div className="mt-12">
            <h3 className="text-2xl font-bold text-center mb-6" data-testid="text-skills-title">Minhas Habilidades</h3>
            <div className="flex flex-wrap justify-center gap-3 sm:gap-4" data-testid="skills-container">
              <span className="bg-gray-200 text-gray-800 text-sm font-medium px-3 py-2 rounded-full">Identidade Visual</span>
              <span className="bg-gray-200 text-gray-800 text-sm font-medium px-3 py-2 rounded-full">Branding</span>
              <span className="bg-gray-200 text-gray-800 text-sm font-medium px-3 py-2 rounded-full">Design de Logotipo</span>
              <span className="bg-gray-200 text-gray-800 text-sm font-medium px-3 py-2 rounded-full">Social Media Design</span>
              <span className="bg-gray-200 text-gray-800 text-sm font-medium px-3 py-2 rounded-full">UI/UX Design</span>
              <span className="bg-gray-200 text-gray-800 text-sm font-medium px-3 py-2 rounded-full">Adobe Photoshop</span>
              <span className="bg-gray-200 text-gray-800 text-sm font-medium px-3 py-2 rounded-full">Adobe Illustrator</span>
              <span className="bg-gray-200 text-gray-800 text-sm font-medium px-3 py-2 rounded-full">Figma</span>
            </div>
          </div>
        </div>
        
        <footer className="text-center mt-16 text-brand-white/50">
          <p>@josmarcdsgn © 2025. Todos os direitos reservados.</p>
        </footer>
      </div>
    </div>
  );
}
