import { Star, Quote } from "lucide-react";

const testimonials = [
  {
    name: "Maria José",
    age: 45,
    treatment: "Cardiologia",
    rating: 5,
    comment: "Excelente atendimento! Dr. Ana foi muito atenciosa e explicou tudo detalhadamente. Me sinto muito mais tranquila após o tratamento.",
    date: "Há 2 meses"
  },
  {
    name: "João Silva",
    age: 38,
    treatment: "Ortopedia",
    rating: 5,
    comment: "Profissionais extremamente competentes. Dr. Carlos resolveu meu problema de joelho que me incomodava há anos. Recomendo!",
    date: "Há 3 meses"
  },
  {
    name: "Ana Paula",
    age: 52,
    treatment: "Neurologia",
    rating: 5,
    comment: "Clínica moderna e bem organizada. Dra. Maria é uma excelente profissional, muito dedicada e cuidadosa com os pacientes.",
    date: "Há 1 mês"
  },
  {
    name: "Roberto Lima",
    age: 61,
    treatment: "Clínica Geral",
    rating: 5,
    comment: "Atendimento humanizado e de qualidade. Toda a equipe é muito atenciosa e o ambiente é acolhedor. Parabéns pelo trabalho!",
    date: "Há 4 meses"
  }
];

const Testimonials = () => {
  return (
    <section id="depoimentos" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-foreground mb-4">
            O que nossos pacientes dizem
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Confira os depoimentos reais de pacientes que confiaram na nossa equipe 
            para cuidar da sua saúde e bem-estar.
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {testimonials.map((testimonial, index) => (
            <div 
              key={index}
              className="bg-card p-8 rounded-xl shadow-soft hover:shadow-card transition-all duration-300 border border-border/50 relative"
            >
              <div className="absolute top-6 right-6 opacity-10">
                <Quote className="w-12 h-12 text-primary" />
              </div>
              
              <div className="flex items-center gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star 
                    key={i} 
                    className={`w-5 h-5 ${
                      i < testimonial.rating 
                        ? 'text-yellow-400 fill-current' 
                        : 'text-muted-foreground/30'
                    }`} 
                  />
                ))}
              </div>
              
              <blockquote className="text-muted-foreground leading-relaxed mb-6 italic">
                "{testimonial.comment}"
              </blockquote>
              
              <div className="flex items-center justify-between">
                <div>
                  <div className="font-semibold text-foreground">
                    {testimonial.name}
                  </div>
                  <div className="text-sm text-muted-foreground">
                    {testimonial.age} anos • {testimonial.treatment}
                  </div>
                </div>
                <div className="text-xs text-muted-foreground">
                  {testimonial.date}
                </div>
              </div>
            </div>
          ))}
        </div>
        
        <div className="text-center mt-12">
          <div className="inline-flex items-center gap-4 bg-primary/5 px-6 py-4 rounded-xl border border-primary/10">
            <div className="flex items-center gap-1">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-5 h-5 text-yellow-400 fill-current" />
              ))}
            </div>
            <div>
              <div className="font-semibold text-foreground">4.9/5.0</div>
              <div className="text-sm text-muted-foreground">Baseado em 127+ avaliações</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;