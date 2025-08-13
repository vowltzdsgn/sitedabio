import { useState } from "react";
import { Link } from "wouter";
import ProjectGallery from "@/components/ProjectGallery";
import { ArrowLeft } from "lucide-react";

interface Project {
  id: string;
  name: string;
  description: string;
  problem: string;
  solution: string;
  logo: string;
  typography: string;
  fontFamily: string;
  colors: string[];
  images: Array<{
    id: string;
    src: string;
    alt: string;
    description: string;
  }>;
  panoramic: {
    id: string;
    src: string;
    alt: string;
    description: string;
  };
  behanceUrl: string;
}

const projects: Project[] = [
  {
    id: "aya-cafe",
    name: "Aya Café",
    description: "Identidade visual para uma cafeteria artesanal.",
    problem: "A Aya Café precisava de uma identidade visual que transmitisse artesanalidade e qualidade, diferenciando-se das grandes redes de cafeteria.",
    solution: "Desenvolvemos uma identidade minimalista com elementos orgânicos, tipografia elegante e paleta de cores quentes que evoca aconchego e sofisticação.",
    logo: "https://i.imgur.com/GwTwMq0.png",
    typography: "Aa",
    fontFamily: "Playfair Display",
    colors: ["bg-red-400", "bg-blue-400", "bg-yellow-400", "bg-green-400"],
    behanceUrl: "https://www.behance.net/gallery/aya-cafe",
    images: [
      {
        id: "business-cards",
        src: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
        alt: "Business Cards Design",
        description: "Business cards design with consistent branding elements"
      },
      {
        id: "letterhead",
        src: "https://images.unsplash.com/photo-1586953208448-b95a79798f07?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
        alt: "Letterhead Design",
        description: "Professional letterhead design maintaining brand consistency"
      },
      {
        id: "guidelines",
        src: "https://images.unsplash.com/photo-1572044162444-ad60f128bdea?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
        alt: "Brand Guidelines",
        description: "Comprehensive brand guidelines manual"
      },
      {
        id: "logo-variations",
        src: "https://images.unsplash.com/photo-1561070791-2526d30994b5?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
        alt: "Logo Variations",
        description: "Different logo variations and applications"
      },
      {
        id: "brand-mockups",
        src: "https://images.unsplash.com/photo-1541961017774-22349e4a1262?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
        alt: "Brand Mockups",
        description: "Real-world brand application mockups"
      },
      {
        id: "brand-elements",
        src: "https://images.unsplash.com/photo-1572044162444-ad60f128bdea?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
        alt: "Brand Elements",
        description: "Color palette and typography showcase"
      }
    ],
    panoramic: {
      id: "panoramic-showcase",
      src: "https://images.unsplash.com/photo-1560472354-b33ff0c44a43?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&h=400",
      alt: "Complete Brand Showcase",
      description: "Complete brand identity showcase in panoramic format"
    }
  },
  {
    id: "studio-lumina",
    name: "Studio Lumina",
    description: "Branding para um estúdio de fotografia.",
    problem: "O Studio Lumina precisava se destacar em um mercado saturado de fotógrafos, comunicando profissionalismo e criatividade.",
    solution: "Criamos uma identidade visual elegante com tipografia moderna e elementos visuais que remetem à captura da luz, essência da fotografia.",
    logo: "https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&h=200",
    typography: "Bb",
    fontFamily: "Montserrat",
    colors: ["bg-purple-400", "bg-pink-400", "bg-orange-400", "bg-teal-400"],
    behanceUrl: "https://www.behance.net/gallery/studio-lumina",
    images: [
      {
        id: "business-cards",
        src: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
        alt: "Business Cards Design",
        description: "Elegant business cards for photography studio"
      },
      {
        id: "letterhead",
        src: "https://images.unsplash.com/photo-1586953208448-b95a79798f07?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
        alt: "Letterhead Design",
        description: "Professional letterhead design for Studio Lumina"
      },
      {
        id: "guidelines",
        src: "https://images.unsplash.com/photo-1572044162444-ad60f128bdea?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
        alt: "Brand Guidelines",
        description: "Brand guidelines for photography studio"
      },
      {
        id: "logo-variations",
        src: "https://images.unsplash.com/photo-1561070791-2526d30994b5?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
        alt: "Logo Variations",
        description: "Studio Lumina logo variations"
      },
      {
        id: "brand-mockups",
        src: "https://images.unsplash.com/photo-1541961017774-22349e4a1262?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
        alt: "Brand Mockups",
        description: "Photography studio brand mockups"
      },
      {
        id: "brand-elements",
        src: "https://images.unsplash.com/photo-1572044162444-ad60f128bdea?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
        alt: "Brand Elements",
        description: "Studio Lumina brand elements"
      }
    ],
    panoramic: {
      id: "panoramic-showcase",
      src: "https://images.unsplash.com/photo-1560472354-b33ff0c44a43?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&h=400",
      alt: "Studio Lumina Complete Showcase",
      description: "Complete Studio Lumina brand showcase"
    }
  },
  {
    id: "techverse",
    name: "TechVerse",
    description: "Design de marca para uma startup de tecnologia.",
    problem: "A TechVerse precisava de uma identidade visual que comunicasse inovação e confiabilidade para atrair investidores e talentos tech.",
    solution: "Desenvolvemos uma marca futurista com elementos geométricos, tipografia moderna e cores vibrantes que representam a energia da inovação tecnológica.",
    logo: "https://images.unsplash.com/photo-1519389950473-47ba0277781c?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&h=200",
    typography: "Cc",
    fontFamily: "Inter",
    colors: ["bg-indigo-400", "bg-lime-400", "bg-rose-400", "bg-cyan-400"],
    behanceUrl: "https://www.behance.net/gallery/techverse",
    images: [
      {
        id: "business-cards",
        src: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
        alt: "TechVerse Business Cards",
        description: "Modern business cards for tech startup"
      },
      {
        id: "letterhead",
        src: "https://images.unsplash.com/photo-1586953208448-b95a79798f07?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
        alt: "TechVerse Letterhead",
        description: "Tech startup letterhead design"
      },
      {
        id: "guidelines",
        src: "https://images.unsplash.com/photo-1572044162444-ad60f128bdea?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
        alt: "TechVerse Brand Guidelines",
        description: "Comprehensive tech brand guidelines"
      },
      {
        id: "logo-variations",
        src: "https://images.unsplash.com/photo-1561070791-2526d30994b5?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
        alt: "TechVerse Logo Variations",
        description: "TechVerse logo system and variations"
      },
      {
        id: "brand-mockups",
        src: "https://images.unsplash.com/photo-1541961017774-22349e4a1262?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
        alt: "TechVerse Brand Mockups",
        description: "Tech startup brand application mockups"
      },
      {
        id: "brand-elements",
        src: "https://images.unsplash.com/photo-1572044162444-ad60f128bdea?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
        alt: "TechVerse Brand Elements",
        description: "TechVerse color and typography system"
      }
    ],
    panoramic: {
      id: "panoramic-showcase",
      src: "https://images.unsplash.com/photo-1560472354-b33ff0c44a43?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&h=400",
      alt: "TechVerse Complete Showcase",
      description: "Complete TechVerse brand identity showcase"
    }
  },
  {
    id: "natura-verde",
    name: "Natura Verde",
    description: "Branding para uma marca de cosméticos orgânicos.",
    problem: "A Natura Verde precisava transmitir naturalidade e sustentabilidade, diferenciando-se dos cosméticos convencionais no mercado.",
    solution: "Criamos uma identidade orgânica com elementos naturais, tipografia fluida e paleta terrosa que evoca pureza e conexão com a natureza.",
    logo: "https://images.unsplash.com/photo-1556228720-195a672e8a03?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&h=200",
    typography: "Dd",
    fontFamily: "Lato",
    colors: ["bg-green-500", "bg-yellow-600", "bg-gray-400", "bg-green-800"],
    behanceUrl: "https://www.behance.net/gallery/natura-verde",
    images: [
      {
        id: "business-cards",
        src: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
        alt: "Natura Verde Business Cards",
        description: "Organic cosmetics brand business cards"
      },
      {
        id: "letterhead",
        src: "https://images.unsplash.com/photo-1586953208448-b95a79798f07?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
        alt: "Natura Verde Letterhead",
        description: "Natural brand letterhead design"
      },
      {
        id: "guidelines",
        src: "https://images.unsplash.com/photo-1572044162444-ad60f128bdea?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
        alt: "Natura Verde Brand Guidelines",
        description: "Organic brand guidelines manual"
      },
      {
        id: "logo-variations",
        src: "https://images.unsplash.com/photo-1561070791-2526d30994b5?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
        alt: "Natura Verde Logo Variations",
        description: "Natural cosmetics logo variations"
      },
      {
        id: "brand-mockups",
        src: "https://images.unsplash.com/photo-1541961017774-22349e4a1262?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
        alt: "Natura Verde Brand Mockups",
        description: "Organic cosmetics brand mockups"
      },
      {
        id: "brand-elements",
        src: "https://images.unsplash.com/photo-1572044162444-ad60f128bdea?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
        alt: "Natura Verde Brand Elements",
        description: "Natural brand color and typography"
      }
    ],
    panoramic: {
      id: "panoramic-showcase",
      src: "https://images.unsplash.com/photo-1560472354-b33ff0c44a43?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&h=400",
      alt: "Natura Verde Complete Showcase",
      description: "Complete Natura Verde brand showcase"
    }
  }
];

export default function Portfolio() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  if (selectedProject) {
    return (
      <ProjectGallery 
        project={selectedProject} 
        onBack={() => setSelectedProject(null)} 
      />
    );
  }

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
        
        <section className="mb-12">
          <h2 className="text-3xl font-bold text-brand-green mb-6">Principais Cases</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {projects.map((project) => (
              <button
                key={project.id}
                onClick={() => setSelectedProject(project)}
                className="case-trigger card block bg-brand-white rounded-xl shadow-md overflow-hidden group text-left"
                data-testid={`button-project-${project.id}`}
              >
                <div className="p-4">
                  <div className="grid grid-cols-3 grid-rows-2 gap-2 h-48">
                    <div className="col-span-2 row-span-2 bg-gray-200 rounded-lg flex items-center justify-center p-2">
                      <img 
                        src={project.logo} 
                        alt={`${project.name} Logo`} 
                        className="max-h-full max-w-full object-contain"
                      />
                    </div>
                    <div className="col-span-1 row-span-1 bg-gray-200 rounded-lg flex items-center justify-center p-2">
                      <p className="text-brand-black text-4xl font-serif">{project.typography}</p>
                    </div>
                    <div className="col-span-1 row-span-1 bg-gray-200 rounded-lg p-1 grid grid-cols-2 gap-1">
                      {project.colors.map((color, index) => (
                        <div key={index} className={`${color} rounded`}></div>
                      ))}
                    </div>
                  </div>
                  <h3 className="text-xl font-bold mt-4 text-brand-black">{project.name}</h3>
                  <p className="text-sm text-brand-black/70">{project.description}</p>
                </div>
              </button>
            ))}
          </div>
        </section>
        
        <section className="mt-16">
          <h2 className="text-3xl font-bold text-brand-green mb-6">Veja mais em minhas redes</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <a 
              className="card block bg-brand-white rounded-xl shadow-md overflow-hidden group" 
              href="https://www.behance.net/" 
              target="_blank"
              rel="noopener noreferrer"
              data-testid="link-behance"
            >
              <div className="p-6 flex flex-col h-full items-center text-center">
                <svg className="w-10 h-10 text-brand-black" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M8.283 10.6H11.7v1.133H8.283z"/>
                  <path d="M16.05 7.567c0-2.333-1.43-3.6-3.716-3.6h-5.25v10.8h5.333c2.35 0 3.633-1.366 3.633-3.667zm-1.8 0c0 1.3-.65 1.933-1.833 1.933H9.9v-3.8h1.567c1.15 0 1.766.6 1.766 1.867z"/>
                  <path d="M8.399 14.533h3.197c.886 0 1.396-.443 1.396-1.21 0-.766-.51-1.21-1.396-1.21H8.399zM15.4 6H8.6v1.1h6.8z"/>
                </svg>
                <h3 className="text-xl font-bold mt-4 text-brand-black">Behance</h3>
                <p className="mt-2 text-sm text-brand-black/70">Projetos completos e estudos de caso detalhados.</p>
                <div className="mt-auto pt-4">
                  <span className="font-semibold card-action-text">Visitar perfil →</span>
                </div>
              </div>
            </a>
            
            <a 
              className="card block bg-brand-white rounded-xl shadow-md overflow-hidden group" 
              href="https://www.instagram.com/" 
              target="_blank"
              rel="noopener noreferrer"
              data-testid="link-instagram"
            >
              <div className="p-6 flex flex-col h-full items-center text-center">
                <svg className="w-10 h-10 text-brand-black" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.85s-.012 3.584-.07 4.85c-.148 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07s-3.584-.012-4.85-.07c-3.252-.148-4.771-1.691-4.919-4.919-.058-1.265-.069-1.645-.069-4.85s.012-3.584.07-4.85c.148-3.225 1.664-4.771 4.919-4.919C8.416 2.175 8.796 2.163 12 2.163zm0 5.838a3.999 3.999 0 100 7.998 3.999 3.999 0 000-7.998zM16.5 6.75a1.44 1.44 0 11-2.88 0 1.44 1.44 0 012.88 0z"/>
                </svg>
                <h3 className="text-xl font-bold mt-4 text-brand-black">Instagram</h3>
                <p className="mt-2 text-sm text-brand-black/70">Bastidores, dicas rápidas e novidades do dia a dia.</p>
                <div className="mt-auto pt-4">
                  <span className="font-semibold card-action-text">Seguir →</span>
                </div>
              </div>
            </a>
            
            <a 
              className="card block bg-brand-white rounded-xl shadow-md overflow-hidden group" 
              href="https://www.linkedin.com/" 
              target="_blank"
              rel="noopener noreferrer"
              data-testid="link-linkedin"
            >
              <div className="p-6 flex flex-col h-full items-center text-center">
                <svg className="w-10 h-10 text-brand-black" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
                </svg>
                <h3 className="text-xl font-bold mt-4 text-brand-black">LinkedIn</h3>
                <p className="mt-2 text-sm text-brand-black/70">Conexões profissionais e artigos sobre design.</p>
                <div className="mt-auto pt-4">
                  <span className="font-semibold card-action-text">Conectar →</span>
                </div>
              </div>
            </a>
          </div>
        </section>
        
        <footer className="text-center mt-16 text-brand-white/50">
          <p>@josmarcdsgn © 2025. Todos os direitos reservados.</p>
        </footer>
      </div>
    </div>
  );
}
