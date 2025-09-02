import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Calendar, Clock, User, Phone, Mail } from "lucide-react";

const Appointment = () => {
  return (
    <section id="agendamento" className="py-20 bg-gradient-to-br from-secondary/20 to-primary/5">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-foreground mb-4">
            Agende sua Consulta
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Preencha o formulário abaixo e nossa equipe entrará em contato 
            para confirmar seu agendamento no melhor horário para você.
          </p>
        </div>
        
        <div className="max-w-4xl mx-auto">
          <div className="bg-card rounded-2xl shadow-card p-8 border border-border/50">
            <form className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="name" className="flex items-center gap-2 text-foreground">
                    <User className="w-4 h-4" />
                    Nome Completo
                  </Label>
                  <Input 
                    id="name" 
                    placeholder="Digite seu nome completo"
                    className="h-12"
                  />
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="phone" className="flex items-center gap-2 text-foreground">
                    <Phone className="w-4 h-4" />
                    Telefone
                  </Label>
                  <Input 
                    id="phone" 
                    placeholder="(11) 9 9999-9999"
                    className="h-12"
                  />
                </div>
              </div>
              
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="email" className="flex items-center gap-2 text-foreground">
                    <Mail className="w-4 h-4" />
                    E-mail
                  </Label>
                  <Input 
                    id="email" 
                    type="email"
                    placeholder="seu@email.com"
                    className="h-12"
                  />
                </div>
                
                <div className="space-y-2">
                  <Label className="flex items-center gap-2 text-foreground">
                    <User className="w-4 h-4" />
                    Especialidade
                  </Label>
                  <Select>
                    <SelectTrigger className="h-12">
                      <SelectValue placeholder="Selecione a especialidade" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="cardiologia">Cardiologia</SelectItem>
                      <SelectItem value="oftalmologia">Oftalmologia</SelectItem>
                      <SelectItem value="ortopedia">Ortopedia</SelectItem>
                      <SelectItem value="clinica-geral">Clínica Geral</SelectItem>
                      <SelectItem value="neurologia">Neurologia</SelectItem>
                      <SelectItem value="pediatria">Pediatria</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label className="flex items-center gap-2 text-foreground">
                    <Calendar className="w-4 h-4" />
                    Data Preferencial
                  </Label>
                  <Input 
                    type="date"
                    className="h-12"
                  />
                </div>
                
                <div className="space-y-2">
                  <Label className="flex items-center gap-2 text-foreground">
                    <Clock className="w-4 h-4" />
                    Horário Preferencial
                  </Label>
                  <Select>
                    <SelectTrigger className="h-12">
                      <SelectValue placeholder="Selecione o horário" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="08:00">08:00</SelectItem>
                      <SelectItem value="09:00">09:00</SelectItem>
                      <SelectItem value="10:00">10:00</SelectItem>
                      <SelectItem value="11:00">11:00</SelectItem>
                      <SelectItem value="14:00">14:00</SelectItem>
                      <SelectItem value="15:00">15:00</SelectItem>
                      <SelectItem value="16:00">16:00</SelectItem>
                      <SelectItem value="17:00">17:00</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="message" className="text-foreground">
                  Observações (Opcional)
                </Label>
                <Textarea 
                  id="message"
                  placeholder="Descreva brevemente o motivo da consulta ou alguma observação importante"
                  className="min-h-[100px]"
                />
              </div>
              
              <div className="pt-4">
                <Button variant="appointment" size="xl" className="w-full md:w-auto" asChild>
                  <a href="/agendamento">
                    Ir para Agendamento Completo
                  </a>
                </Button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Appointment;