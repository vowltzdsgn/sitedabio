import { useState } from "react";
import { Link } from "wouter";
import { ArrowLeft, Sparkles, Smartphone, Settings } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";

type FormType = 'visual-identity' | 'social-media' | 'other-projects' | null;

export default function Orcamento() {
  const [currentForm, setCurrentForm] = useState<FormType>(null);
  const { toast } = useToast();

  const handleFormSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    toast({
      title: "Formulário enviado!",
      description: "Entraremos em contato em breve. Obrigado!",
    });
    setCurrentForm(null);
  };

  if (currentForm === 'visual-identity') {
    return (
      <div className="container mx-auto max-w-4xl p-4 sm:p-8 my-10">
        <div className="view animate-fade-in">
          <Button
            variant="ghost"
            onClick={() => setCurrentForm(null)}
            className="mb-8 text-brand-green hover:text-brand-white transition-colors duration-300 font-semibold p-0 h-auto"
            data-testid="button-back"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Voltar
          </Button>
          
          <div className="bg-brand-white text-brand-black rounded-2xl shadow-xl p-6 sm:p-10">
            <h2 className="text-3xl font-bold text-center mb-8" data-testid="text-form-title">Orçamento: Identidade Visual</h2>
            <form onSubmit={handleFormSubmit} data-testid="form-visual-identity">
              <div className="space-y-6">
                <div>
                  <Label htmlFor="id-name" className="block mb-2 font-medium">Seu nome</Label>
                  <Input
                    id="id-name"
                    name="Nome"
                    required
                    type="text"
                    className="w-full p-3 bg-gray-100 border border-gray-300 rounded-lg focus:ring-2 ring-brand-green focus:border-transparent outline-none transition"
                    data-testid="input-name"
                  />
                </div>
                <div>
                  <Label htmlFor="id-email" className="block mb-2 font-medium">Seu E-mail</Label>
                  <Input
                    id="id-email"
                    name="E-mail"
                    required
                    type="email"
                    className="w-full p-3 bg-gray-100 border border-gray-300 rounded-lg focus:ring-2 ring-brand-green focus:border-transparent outline-none transition"
                    data-testid="input-email"
                  />
                </div>
                <div>
                  <Label htmlFor="id-company" className="block mb-2 font-medium">Nome da Empresa</Label>
                  <Input
                    id="id-company"
                    name="Empresa"
                    type="text"
                    className="w-full p-3 bg-gray-100 border border-gray-300 rounded-lg focus:ring-2 ring-brand-green focus:border-transparent outline-none transition"
                    data-testid="input-company"
                  />
                </div>
                <div>
                  <Label htmlFor="id-about" className="block mb-2 font-medium">Sobre o negócio</Label>
                  <Textarea
                    id="id-about"
                    name="Sobre o Negócio"
                    placeholder="Ex: Somos uma cafeteria artesanal com foco em cafés especiais..."
                    required
                    rows={4}
                    className="w-full p-3 bg-gray-100 border border-gray-300 rounded-lg focus:ring-2 ring-brand-green focus:border-transparent outline-none transition"
                    data-testid="textarea-business"
                  />
                </div>
                <div>
                  <Label htmlFor="id-project" className="block mb-2 font-medium">Como você imagina a identidade visual da sua marca?</Label>
                  <Textarea
                    id="id-project"
                    name="Identidade Visual Desejada"
                    placeholder="Ex: Gostaria de uma marca moderna e minimalista, que transmita confiança e tecnologia. As cores devem ser sóbrias, como azul-marinho e cinza..."
                    required
                    rows={4}
                    className="w-full p-3 bg-gray-100 border border-gray-300 rounded-lg focus:ring-2 ring-brand-green focus:border-transparent outline-none transition"
                    data-testid="textarea-vision"
                  />
                </div>
                <div className="mt-10 flex justify-center">
                  <Button
                    type="submit"
                    className="bg-green-600 text-white font-bold py-3 px-8 rounded-lg hover:bg-green-700 transition-transform transform hover:scale-105"
                    data-testid="button-submit"
                  >
                    Enviar Pedido
                  </Button>
                </div>
              </div>
            </form>
          </div>
        </div>
      </div>
    );
  }

  if (currentForm === 'social-media') {
    return (
      <div className="container mx-auto max-w-4xl p-4 sm:p-8 my-10">
        <div className="view animate-fade-in">
          <Button
            variant="ghost"
            onClick={() => setCurrentForm(null)}
            className="mb-8 text-brand-green hover:text-brand-white transition-colors duration-300 font-semibold p-0 h-auto"
            data-testid="button-back"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Voltar
          </Button>
          
          <div className="bg-brand-white text-brand-black rounded-2xl shadow-xl p-6 sm:p-10">
            <h2 className="text-3xl font-bold text-center mb-8" data-testid="text-form-title">Orçamento: Design para Redes Sociais</h2>
            <form onSubmit={handleFormSubmit} data-testid="form-social-media">
              <div className="space-y-6">
                <div>
                  <Label htmlFor="sm-name" className="block mb-2 font-medium">Seu nome</Label>
                  <Input
                    id="sm-name"
                    name="Nome"
                    required
                    type="text"
                    className="w-full p-3 bg-gray-100 border border-gray-300 rounded-lg focus:ring-2 ring-brand-green focus:border-transparent outline-none transition"
                    data-testid="input-name"
                  />
                </div>
                <div>
                  <Label htmlFor="sm-email" className="block mb-2 font-medium">Seu E-mail</Label>
                  <Input
                    id="sm-email"
                    name="E-mail"
                    required
                    type="email"
                    className="w-full p-3 bg-gray-100 border border-gray-300 rounded-lg focus:ring-2 ring-brand-green focus:border-transparent outline-none transition"
                    data-testid="input-email"
                  />
                </div>
                <div>
                  <Label htmlFor="sm-instagram" className="block mb-2 font-medium">Seu @ no Instagram</Label>
                  <Input
                    id="sm-instagram"
                    name="Instagram"
                    placeholder="Ex: @minhaloja"
                    type="text"
                    className="w-full p-3 bg-gray-100 border border-gray-300 rounded-lg focus:ring-2 ring-brand-green focus:border-transparent outline-none transition"
                    data-testid="input-instagram"
                  />
                </div>
                <div>
                  <Label htmlFor="sm-frequency" className="block mb-2 font-medium">Frequência de posts desejada</Label>
                  <Input
                    id="sm-frequency"
                    name="Frequência"
                    placeholder="Ex: 3 posts por semana, posts diários nos stories..."
                    type="text"
                    className="w-full p-3 bg-gray-100 border border-gray-300 rounded-lg focus:ring-2 ring-brand-green focus:border-transparent outline-none transition"
                    data-testid="input-frequency"
                  />
                </div>
                <div>
                  <Label htmlFor="sm-content" className="block mb-2 font-medium">Tipos de conteúdo</Label>
                  <Textarea
                    id="sm-content"
                    name="Tipos de Conteúdo"
                    placeholder="Ex: Posts de produto, dicas, vídeos curtos (Reels)..."
                    rows={3}
                    className="w-full p-3 bg-gray-100 border border-gray-300 rounded-lg focus:ring-2 ring-brand-green focus:border-transparent outline-none transition"
                    data-testid="textarea-content"
                  />
                </div>
                <div className="mt-10 flex justify-center">
                  <Button
                    type="submit"
                    className="bg-green-600 text-white font-bold py-3 px-8 rounded-lg hover:bg-green-700 transition-transform transform hover:scale-105"
                    data-testid="button-submit"
                  >
                    Enviar Pedido
                  </Button>
                </div>
              </div>
            </form>
          </div>
        </div>
      </div>
    );
  }

  if (currentForm === 'other-projects') {
    return (
      <div className="container mx-auto max-w-4xl p-4 sm:p-8 my-10">
        <div className="view animate-fade-in">
          <Button
            variant="ghost"
            onClick={() => setCurrentForm(null)}
            className="mb-8 text-brand-green hover:text-brand-white transition-colors duration-300 font-semibold p-0 h-auto"
            data-testid="button-back"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Voltar
          </Button>
          
          <div className="bg-brand-white text-brand-black rounded-2xl shadow-xl p-6 sm:p-10">
            <h2 className="text-3xl font-bold text-center mb-8" data-testid="text-form-title">Orçamento: Outros Projetos</h2>
            <form onSubmit={handleFormSubmit} data-testid="form-other-projects">
              <div className="space-y-6">
                <div>
                  <Label htmlFor="other-name" className="block mb-2 font-medium">Seu nome</Label>
                  <Input
                    id="other-name"
                    name="Nome"
                    required
                    type="text"
                    className="w-full p-3 bg-gray-100 border border-gray-300 rounded-lg focus:ring-2 ring-brand-green focus:border-transparent outline-none transition"
                    data-testid="input-name"
                  />
                </div>
                <div>
                  <Label htmlFor="other-email" className="block mb-2 font-medium">Seu E-mail</Label>
                  <Input
                    id="other-email"
                    name="E-mail"
                    required
                    type="email"
                    className="w-full p-3 bg-gray-100 border border-gray-300 rounded-lg focus:ring-2 ring-brand-green focus:border-transparent outline-none transition"
                    data-testid="input-email"
                  />
                </div>
                <div>
                  <Label htmlFor="other-project" className="block mb-2 font-medium">Descreva seu projeto</Label>
                  <Textarea
                    id="other-project"
                    name="Descrição do Projeto"
                    placeholder="Ex: Preciso do design de uma embalagem para um novo produto..."
                    required
                    rows={5}
                    className="w-full p-3 bg-gray-100 border border-gray-300 rounded-lg focus:ring-2 ring-brand-green focus:border-transparent outline-none transition"
                    data-testid="textarea-project"
                  />
                </div>
                <div>
                  <Label htmlFor="other-budget" className="block mb-2 font-medium">Orçamento estimado (Opcional)</Label>
                  <Input
                    id="other-budget"
                    name="Orçamento"
                    placeholder="Ex: R$ 1.000 - R$ 2.500"
                    type="text"
                    className="w-full p-3 bg-gray-100 border border-gray-300 rounded-lg focus:ring-2 ring-brand-green focus:border-transparent outline-none transition"
                    data-testid="input-budget"
                  />
                </div>
                <div className="mt-10 flex justify-center">
                  <Button
                    type="submit"
                    className="bg-green-600 text-white font-bold py-3 px-8 rounded-lg hover:bg-green-700 transition-transform transform hover:scale-105"
                    data-testid="button-submit"
                  >
                    Enviar Pedido
                  </Button>
                </div>
              </div>
            </form>
          </div>
        </div>
      </div>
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
        
        <h2 className="text-3xl font-bold text-brand-green mb-6 text-center" data-testid="text-services-title">Qual serviço você precisa?</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <button
            onClick={() => setCurrentForm('visual-identity')}
            className="form-trigger card block bg-brand-white rounded-xl shadow-md overflow-hidden group text-left"
            data-testid="button-visual-identity"
          >
            <div className="p-6">
              <div className="flex items-center gap-3 mb-2">
                <Sparkles className="w-8 h-8 text-brand-green flex-shrink-0" />
                <h3 className="text-2xl font-bold text-brand-black">Identidade Visual</h3>
              </div>
              <p className="text-sm text-brand-black/70">Logotipo, paleta de cores, manual da marca e branding completo.</p>
            </div>
          </button>
          
          <button
            onClick={() => setCurrentForm('social-media')}
            className="form-trigger card block bg-brand-white rounded-xl shadow-md overflow-hidden group text-left"
            data-testid="button-social-media"
          >
            <div className="p-6">
              <div className="flex items-center gap-3 mb-2">
                <Smartphone className="w-8 h-8 text-brand-green flex-shrink-0" />
                <h3 className="text-2xl font-bold text-brand-black">Redes Sociais</h3>
              </div>
              <p className="text-sm text-brand-black/70">Criação de templates e conteúdo visual para suas redes.</p>
            </div>
          </button>
          
          <button
            onClick={() => setCurrentForm('other-projects')}
            className="form-trigger card block bg-brand-white rounded-xl shadow-md overflow-hidden group text-left"
            data-testid="button-other-projects"
          >
            <div className="p-6">
              <div className="flex items-center gap-3 mb-2">
                <Settings className="w-8 h-8 text-brand-green flex-shrink-0" />
                <h3 className="text-2xl font-bold text-brand-black">Outros Projetos</h3>
              </div>
              <p className="text-sm text-brand-black/70">Para qualquer outra necessidade de design, vamos conversar.</p>
            </div>
          </button>
        </div>
        
        <footer className="text-center mt-16 text-brand-white/50">
          <p>@josmarcdsgn © 2025. Todos os direitos reservados.</p>
        </footer>
      </div>
    </div>
  );
}
