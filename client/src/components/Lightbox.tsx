import { useEffect } from "react";
import { X } from "lucide-react";

interface Image {
  id: string;
  src: string;
  alt: string;
  description: string;
}

interface LightboxProps {
  image: Image;
  onClose: () => void;
}

export default function Lightbox({ image, onClose }: LightboxProps) {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };

    const handleClickOutside = (e: MouseEvent) => {
      if ((e.target as HTMLElement).id === 'lightbox') {
        onClose();
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    document.addEventListener('click', handleClickOutside);
    document.body.style.overflow = 'hidden';

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('click', handleClickOutside);
      document.body.style.overflow = '';
    };
  }, [onClose]);

  return (
    <div className="lightbox open" id="lightbox" data-testid="lightbox">
      <div className="lightbox-content">
        <button 
          onClick={onClose}
          className="lightbox-close"
          data-testid="button-close-lightbox"
        >
          <X size={16} />
        </button>
        <div className="lightbox-image-container">
          <img 
            src={image.src} 
            alt={image.alt} 
            className="lightbox-image"
            data-testid="img-lightbox"
          />
        </div>
        <div className="lightbox-description" data-testid="text-lightbox-description">
          {image.description}
        </div>
      </div>
    </div>
  );
}
