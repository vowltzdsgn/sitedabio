import { useState } from "react";
import { ArrowLeft, ExternalLink } from "lucide-react";
import Lightbox from "./Lightbox";
import { Button } from "@/components/ui/button";

interface Image {
  id: string;
  src: string;
  alt: string;
  description: string;
}

interface Project {
  id: string;
  name: string;
  description: string;
  problem: string;
  solution: string;
  fontFamily: string;
  images: Image[];
  panoramic: Image;
  behanceUrl: string;
}

interface ProjectGalleryProps {
  project: Project;
  onBack: () => void;
}

export default function ProjectGallery({ project, onBack }: ProjectGalleryProps) {
  const [lightboxImage, setLightboxImage] = useState<Image | null>(null);
  const [fontWeight, setFontWeight] = useState(400);

  const alphabet = "ABCDEFGHIJKLMNOPQRSTUVWXYZ abcdefghijklmnopqrstuvwxyz 0123456789 !@#$%^&*()_+-=[]{}|;:,.<>?";

  return (
    <div className="container mx-auto max-w-4xl p-4 sm:p-8 my-10">
      <div className="view animate-fade-in">
        <button 
          onClick={onBack}
          className="mb-8 text-brand-green hover:text-brand-white transition-colors duration-300 font-semibold inline-flex items-center gap-2"
          data-testid="button-back-portfolio"
        >
          <ArrowLeft className="w-4 h-4" />
          Voltar ao Portfólio
        </button>
        
        {/* Project Title */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-brand-green mb-4" data-testid="text-project-name">{project.name}</h1>
          <p className="text-xl text-brand-white/80 max-w-2xl mx-auto" data-testid="text-project-description">{project.description}</p>
        </div>

        {/* Problem & Solution */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
          <div className="bg-brand-white/5 rounded-2xl p-8">
            <h2 className="text-2xl font-bold text-brand-green mb-4">O Problema</h2>
            <p className="text-brand-white/80 leading-relaxed" data-testid="text-project-problem">{project.problem}</p>
          </div>
          <div className="bg-brand-white/5 rounded-2xl p-8">
            <h2 className="text-2xl font-bold text-brand-green mb-4">A Solução</h2>
            <p className="text-brand-white/80 leading-relaxed" data-testid="text-project-solution">{project.solution}</p>
          </div>
        </div>

        {/* Visual Identity Section */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold text-brand-green mb-8 text-center">Identidade Visual</h2>
          
          {/* Typography Section */}
          <div className="mb-12">
            <h3 className="text-2xl font-bold text-brand-white mb-6">Tipografia</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {/* Typography Card 1 */}
              <div className="bg-brand-white rounded-xl p-6">
                <div className="mb-4">
                  <h4 className="text-lg font-bold text-brand-black mb-2">{project.name}</h4>
                  <div 
                    className="text-brand-black text-sm leading-relaxed break-all"
                    style={{ 
                      fontFamily: project.fontFamily,
                      fontWeight: fontWeight 
                    }}
                    data-testid="typography-sample-1"
                  >
                    {alphabet}
                  </div>
                </div>
                <div className="mt-4">
                  <label className="block text-brand-black text-xs mb-2">Peso da Fonte: {fontWeight}</label>
                  <input
                    type="range"
                    min="100"
                    max="900"
                    step="100"
                    value={fontWeight}
                    onChange={(e) => setFontWeight(Number(e.target.value))}
                    className="w-full h-2 bg-gray-200 rounded-lg appearance-none slider"
                    data-testid="font-weight-slider-1"
                  />
                </div>
              </div>

              {/* Typography Card 2 */}
              <div className="bg-brand-white rounded-xl p-6">
                <div className="mb-4">
                  <h4 className="text-lg font-bold text-brand-black mb-2">{project.name}</h4>
                  <div 
                    className="text-brand-black text-sm leading-relaxed break-all"
                    style={{ 
                      fontFamily: project.fontFamily,
                      fontWeight: fontWeight,
                      fontStyle: 'italic'
                    }}
                    data-testid="typography-sample-2"
                  >
                    {alphabet}
                  </div>
                </div>
                <div className="mt-4">
                  <label className="block text-brand-black text-xs mb-2">Peso da Fonte: {fontWeight}</label>
                  <input
                    type="range"
                    min="100"
                    max="900"
                    step="100"
                    value={fontWeight}
                    onChange={(e) => setFontWeight(Number(e.target.value))}
                    className="w-full h-2 bg-gray-200 rounded-lg appearance-none slider"
                    data-testid="font-weight-slider-2"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Image Gallery */}
          <div className="mb-8">
            <h3 className="text-2xl font-bold text-brand-white mb-6">Galeria de Imagens</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6" data-testid="gallery-grid">
              {project.images.map((image) => (
                <button
                  key={image.id}
                  onClick={() => setLightboxImage(image)}
                  className="gallery-item group"
                  data-testid={`button-image-${image.id}`}
                >
                  <img 
                    src={image.src} 
                    alt={image.alt} 
                    className="w-full h-64 object-cover rounded-lg shadow-md group-hover:shadow-lg transition-shadow"
                  />
                </button>
              ))}
            </div>
          </div>

          {/* Panoramic showcase image */}
          <div className="mb-8">
            <button 
              onClick={() => setLightboxImage(project.panoramic)}
              className="gallery-item group w-full"
              data-testid="button-panoramic"
            >
              <img 
                src={project.panoramic.src} 
                alt={project.panoramic.alt} 
                className="w-full h-64 lg:h-80 object-cover rounded-lg shadow-md group-hover:shadow-lg transition-shadow"
              />
            </button>
          </div>

          {/* Behance Button */}
          <div className="text-center">
            <Button
              asChild
              className="bg-brand-green text-brand-black hover:bg-brand-green/90 font-bold text-lg px-8 py-3"
              data-testid="button-behance"
            >
              <a 
                href={project.behanceUrl} 
                target="_blank" 
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2"
              >
                Ver projeto completo no Behance
                <ExternalLink className="w-5 h-5" />
              </a>
            </Button>
          </div>
        </section>
        
        <footer className="text-center mt-16 text-brand-white/50">
          <p>@josmarcdsgn © 2025. Todos os direitos reservados.</p>
        </footer>
      </div>
      
      {lightboxImage && (
        <Lightbox 
          image={lightboxImage} 
          onClose={() => setLightboxImage(null)} 
        />
      )}
    </div>
  );
}
