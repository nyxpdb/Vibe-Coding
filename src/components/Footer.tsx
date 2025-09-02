import { Phone, Mail, MapPin, Clock, Facebook, Instagram, Twitter } from "lucide-react";

const Footer = () => {
  return (
    <footer id="contato" className="bg-primary text-primary-foreground">
      <div className="container mx-auto px-4">
        {/* Main footer content */}
        <div className="py-16 grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company info */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-primary-foreground/20 rounded-lg flex items-center justify-center">
                <span className="text-primary-foreground font-bold text-lg">C</span>
              </div>
              <div>
                <h3 className="font-heading font-semibold text-xl">Clínica Médica</h3>
                <p className="text-primary-foreground/80 text-sm">Cuidando da sua saúde</p>
              </div>
            </div>
            <p className="text-primary-foreground/80 leading-relaxed">
              Oferecemos atendimento médico de qualidade há mais de 15 anos, 
              com profissionais especializados e tecnologia moderna.
            </p>
            <div className="flex gap-4">
              <button className="w-10 h-10 bg-primary-foreground/20 rounded-lg flex items-center justify-center hover:bg-primary-foreground/30 transition-colors">
                <Facebook className="w-5 h-5" />
              </button>
              <button className="w-10 h-10 bg-primary-foreground/20 rounded-lg flex items-center justify-center hover:bg-primary-foreground/30 transition-colors">
                <Instagram className="w-5 h-5" />
              </button>
              <button className="w-10 h-10 bg-primary-foreground/20 rounded-lg flex items-center justify-center hover:bg-primary-foreground/30 transition-colors">
                <Twitter className="w-5 h-5" />
              </button>
            </div>
          </div>
          
          {/* Contact info */}
          <div className="space-y-4">
            <h4 className="font-heading font-semibold text-lg mb-6">Contato</h4>
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-primary-foreground/60" />
                <div>
                  <div className="font-medium">(11) 3456-7890</div>
                  <div className="text-sm text-primary-foreground/60">WhatsApp disponível</div>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-primary-foreground/60" />
                <div>
                  <div className="font-medium">contato@clinicamedica.com.br</div>
                  <div className="text-sm text-primary-foreground/60">Resposta em até 24h</div>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <MapPin className="w-5 h-5 text-primary-foreground/60" />
                <div>
                  <div className="font-medium">Rua Exemplo, 123</div>
                  <div className="text-sm text-primary-foreground/60">Centro - São Paulo/SP</div>
                </div>
              </div>
            </div>
          </div>
          
          {/* Opening hours */}
          <div className="space-y-4">
            <h4 className="font-heading font-semibold text-lg mb-6">Horários</h4>
            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <Clock className="w-5 h-5 text-primary-foreground/60" />
                <div>
                  <div className="font-medium">Segunda à Sexta</div>
                  <div className="text-sm text-primary-foreground/60">08:00 às 18:00</div>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Clock className="w-5 h-5 text-primary-foreground/60" />
                <div>
                  <div className="font-medium">Sábado</div>
                  <div className="text-sm text-primary-foreground/60">08:00 às 12:00</div>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Clock className="w-5 h-5 text-primary-foreground/60" />
                <div>
                  <div className="font-medium">Domingo</div>
                  <div className="text-sm text-primary-foreground/60">Fechado</div>
                </div>
              </div>
            </div>
          </div>
          
          {/* Quick links */}
          <div className="space-y-4">
            <h4 className="font-heading font-semibold text-lg mb-6">Links Úteis</h4>
            <div className="space-y-3">
              <a href="#inicio" className="block text-primary-foreground/80 hover:text-primary-foreground transition-colors">
                Início
              </a>
              <a href="#servicos" className="block text-primary-foreground/80 hover:text-primary-foreground transition-colors">
                Serviços
              </a>
              <a href="#especialistas" className="block text-primary-foreground/80 hover:text-primary-foreground transition-colors">
                Especialistas
              </a>
              <a href="#agendamento" className="block text-primary-foreground/80 hover:text-primary-foreground transition-colors">
                Agendamento
              </a>
              <a href="#depoimentos" className="block text-primary-foreground/80 hover:text-primary-foreground transition-colors">
                Depoimentos
              </a>
              <button className="text-primary-foreground/80 hover:text-primary-foreground transition-colors">
                Política de Privacidade
              </button>
            </div>
          </div>
        </div>
        
        {/* Bottom bar */}
        <div className="border-t border-primary-foreground/20 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="text-primary-foreground/60 text-sm">
              © 2024 Clínica Médica. Todos os direitos reservados.
            </div>
            <div className="text-primary-foreground/60 text-sm">
              CRM: 12345 | CNES: 7890123 | Anvisa: 9876543210
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;