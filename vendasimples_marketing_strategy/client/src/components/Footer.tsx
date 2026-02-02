import { Mail, MapPin, Phone } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-foreground text-white py-16">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div className="flex flex-col gap-4">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center font-bold">
                VS
              </div>
              <span className="font-bold text-lg">VendaSimples</span>
            </div>
            <p className="text-white/70 text-sm">
              Planejamento Estratégico de Marketing para transformar a presença digital.
            </p>
          </div>

          {/* Quick Links */}
          <div className="flex flex-col gap-4">
            <h3 className="font-semibold text-lg">Navegação</h3>
            <ul className="space-y-2 text-sm text-white/70">
              <li>
                <a href="#analise" className="hover:text-primary transition-colors">
                  Análise
                </a>
              </li>
              <li>
                <a href="#branding" className="hover:text-primary transition-colors">
                  Branding
                </a>
              </li>
              <li>
                <a href="#seo" className="hover:text-primary transition-colors">
                  SEO Técnico
                </a>
              </li>
              <li>
                <a href="#conteudo" className="hover:text-primary transition-colors">
                  Conteúdo
                </a>
              </li>
            </ul>
          </div>

          {/* More Links */}
          <div className="flex flex-col gap-4">
            <h3 className="font-semibold text-lg">Recursos</h3>
            <ul className="space-y-2 text-sm text-white/70">
              <li>
                <a href="#redes-sociais" className="hover:text-primary transition-colors">
                  Redes Sociais
                </a>
              </li>
              <li>
                <a href="#trafego-pago" className="hover:text-primary transition-colors">
                  Tráfego Pago
                </a>
              </li>
              <li>
                <a href="https://vendasimples.com.br" target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors">
                  VendaSimples.com.br
                </a>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div className="flex flex-col gap-4">
            <h3 className="font-semibold text-lg">Contato</h3>
            <ul className="space-y-3 text-sm text-white/70">
              <li className="flex items-start gap-2">
                <Phone size={16} className="mt-1 flex-shrink-0" />
                <span>0800 590 0208</span>
              </li>
              <li className="flex items-start gap-2">
                <Mail size={16} className="mt-1 flex-shrink-0" />
                <span>contato@vendasimples.com.br</span>
              </li>
              <li className="flex items-start gap-2">
                <MapPin size={16} className="mt-1 flex-shrink-0" />
                <span>Marília, SP - Brasil</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-white/10 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-white/60">
            <p>&copy; 2026 VendaSimples. Todos os direitos reservados.</p>
            <div className="flex gap-6">
              <a href="#" className="hover:text-primary transition-colors">
                Política de Privacidade
              </a>
              <a href="#" className="hover:text-primary transition-colors">
                Termos de Serviço
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
