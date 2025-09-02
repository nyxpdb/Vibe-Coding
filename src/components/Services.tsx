import { Heart, Eye, Bone, Stethoscope, Brain, Baby } from "lucide-react";

const services = [
  {
    icon: Heart,
    title: "Cardiologia",
    description: "Cuidados especializados para seu coração com exames preventivos e tratamentos avançados."
  },
  {
    icon: Eye,
    title: "Oftalmologia",
    description: "Exames de vista completos, cirurgias e tratamentos para preservar sua visão."
  },
  {
    icon: Bone,
    title: "Ortopedia",
    description: "Tratamento de lesões, fraturas e problemas do sistema musculoesquelético."
  },
  {
    icon: Stethoscope,
    title: "Clínica Geral",
    description: "Atendimento médico completo para toda a família com foco na prevenção."
  },
  {
    icon: Brain,
    title: "Neurologia",
    description: "Diagnóstico e tratamento de doenças do sistema nervoso central e periférico."
  },
  {
    icon: Baby,
    title: "Pediatria",
    description: "Cuidado especializado para crianças e adolescentes desde o nascimento."
  }
];

const Services = () => {
  return (
    <section id="servicos" className="py-20 bg-secondary/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-foreground mb-4">
            Nossos Serviços
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Oferecemos uma ampla gama de especialidades médicas com profissionais 
            qualificados e tecnologia de ponta para cuidar da sua saúde.
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div 
              key={index}
              className="group bg-card p-8 rounded-xl shadow-soft hover:shadow-card transition-all duration-300 hover:-translate-y-2 border border-border/50"
            >
              <div className="flex items-center justify-center w-16 h-16 bg-gradient-primary rounded-lg mb-6 group-hover:scale-110 transition-transform duration-300">
                <service.icon className="w-8 h-8 text-primary-foreground" />
              </div>
              
              <h3 className="font-heading text-xl font-semibold text-foreground mb-3">
                {service.title}
              </h3>
              
              <p className="text-muted-foreground leading-relaxed">
                {service.description}
              </p>
              
              <div className="mt-6">
                <button className="text-primary font-medium hover:text-primary-dark transition-colors">
                  Saiba mais →
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;