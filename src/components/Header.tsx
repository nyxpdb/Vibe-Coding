import { Button } from "@/components/ui/button";
import { Phone, MapPin, Calendar } from "lucide-react";

const Header = () => {
  return (
    <header className="bg-card/95 backdrop-blur-sm border-b border-border sticky top-0 z-50 shadow-soft">
      <div className="container mx-auto px-4">
        {/* Top bar */}
        <div className="flex items-center justify-between py-2 text-sm text-muted-foreground border-b border-border/50">
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-2">
              <Phone className="w-4 h-4" />
              <span>(11) 3456-7890</span>
            </div>
            <div className="flex items-center gap-2">
              <MapPin className="w-4 h-4" />
              <span>Rua Exemplo, 123 - São Paulo</span>
            </div>
          </div>
          <div className="hidden md:flex items-center gap-4">
            <span>Seg-Sex: 8h às 18h | Sáb: 8h às 12h</span>
          </div>
        </div>
        
        {/* Main navigation */}
        <div className="flex items-center justify-between py-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-primary rounded-lg flex items-center justify-center">
              <span className="text-primary-foreground font-bold text-lg">C</span>
            </div>
            <div>
              <h1 className="font-heading font-semibold text-xl text-foreground">Clínica Médica</h1>
              <p className="text-xs text-muted-foreground">Cuidando da sua saúde</p>
            </div>
          </div>
          
          <nav className="hidden md:flex items-center gap-8">
            <a href="#inicio" className="text-foreground hover:text-primary transition-colors font-medium">
              Início
            </a>
            <a href="#servicos" className="text-foreground hover:text-primary transition-colors font-medium">
              Serviços
            </a>
            <a href="#especialistas" className="text-foreground hover:text-primary transition-colors font-medium">
              Especialistas
            </a>
            <a href="#depoimentos" className="text-foreground hover:text-primary transition-colors font-medium">
              Depoimentos
            </a>
            <a href="#contato" className="text-foreground hover:text-primary transition-colors font-medium">
              Contato
            </a>
          </nav>
          
          <Button variant="appointment" size="lg" className="flex items-center gap-2" asChild>
            <a href="/agendamento">
              <Calendar className="w-4 h-4" />
              Agendar Consulta
            </a>
          </Button>
        </div>
      </div>
    </header>
  );
};

export default Header;