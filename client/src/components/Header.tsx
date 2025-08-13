import LogoCarousel from "./LogoCarousel";

export default function Header() {
  return (
    <header className="text-center mb-16" data-testid="header-main">
      <img 
        src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=256&h=256" 
        alt="Foto de Perfil de José Márcio" 
        className="w-32 h-32 rounded-full mx-auto mb-4 border-4 border-brand-green shadow-lg object-cover"
        data-testid="img-profile"
      />
      
      <div className="inline-block mb-2">
        <p className="bg-brand-white text-brand-black text-xs font-semibold py-0.5 px-2 rounded-full" data-testid="text-username">@josmarcdsgn</p>
      </div>
      
      <div className="flex flex-col sm:flex-row justify-center items-center sm:items-baseline gap-2">
        <h1 className="text-4xl font-bold text-brand-white" data-testid="text-name">José Márcio</h1>
        <div className="relative group">
          <img 
            src="https://i.imgur.com/QEWzby4.png" 
            alt="Logo JM" 
            className="h-6 w-auto"
            data-testid="img-logo"
          />
          <div className="absolute bottom-full right-0 sm:right-1/2 sm:translate-x-1/2 mb-2 w-56 bg-brand-black text-brand-white text-xs px-3 py-1.5 rounded-lg shadow-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none whitespace-normal text-center break-words" data-testid="tooltip-message">
            Você pode pensar que chegou ao final, mas as vezes é só um recomeço!
            <div className="absolute left-1/2 -translate-x-1/2 top-full w-0 h-0 border-x-4 border-x-transparent border-t-4 border-t-brand-black"></div>
          </div>
        </div>
      </div>
      
      <p className="text-xl text-brand-green mt-1" data-testid="text-title">Designer Gráfico e Criador de Conteúdo</p>
      <p className="max-w-xl mx-auto mt-6 text-brand-white/80" data-testid="text-description">
        Transformo marcas através de um design minimalista e funcional, criando identidades visuais que comunicam com clareza e impacto.
      </p>
      
      <LogoCarousel />
    </header>
  );
}
