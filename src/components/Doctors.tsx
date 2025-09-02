import doctor1 from "@/assets/doctor-1.jpg";
import doctor2 from "@/assets/doctor-2.jpg";
import doctor3 from "@/assets/doctor-3.jpg";

const doctors = [
  {
    name: "Dra. Ana Silva",
    specialty: "Cardiologista",
    experience: "15 anos de experiência",
    image: doctor1,
    description: "Especialista em cardiologia preventiva e intervencionista."
  },
  {
    name: "Dr. Carlos Oliveira",
    specialty: "Ortopedista",
    experience: "12 anos de experiência",
    image: doctor2,
    description: "Especialista em cirurgia ortopédica e medicina esportiva."
  },
  {
    name: "Dra. Maria Santos",
    specialty: "Neurologist",
    experience: "18 anos de experiência",
    image: doctor3,
    description: "Especialista em neurologia clínica e doenças neurodegenerativas."
  }
];

const Doctors = () => {
  return (
    <section id="especialistas" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-foreground mb-4">
            Nossos Especialistas
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Conheça nossa equipe de médicos altamente qualificados e experientes, 
            dedicados a oferecer o melhor atendimento para você.
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {doctors.map((doctor, index) => (
            <div 
              key={index}
              className="group bg-card rounded-xl shadow-soft hover:shadow-card transition-all duration-300 hover:-translate-y-2 overflow-hidden border border-border/50"
            >
              <div className="relative overflow-hidden">
                <img 
                  src={doctor.image} 
                  alt={`Foto de ${doctor.name}, ${doctor.specialty}`}
                  className="w-full h-80 object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </div>
              
              <div className="p-6">
                <h3 className="font-heading text-xl font-semibold text-foreground mb-1">
                  {doctor.name}
                </h3>
                
                <div className="text-primary font-medium mb-2">
                  {doctor.specialty}
                </div>
                
                <div className="text-sm text-muted-foreground mb-3">
                  {doctor.experience}
                </div>
                
                <p className="text-muted-foreground text-sm leading-relaxed mb-4">
                  {doctor.description}
                </p>
                
                <button className="text-primary font-medium hover:text-primary-dark transition-colors">
                  Ver perfil completo →
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Doctors;