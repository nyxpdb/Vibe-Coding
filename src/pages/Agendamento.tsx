import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Calendar, Clock, User, Phone, Mail, FileText, CheckCircle, ArrowLeft } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const specialties = [
  { value: "cardiologia", label: "Cardiologia", doctor: "Dra. Ana Silva", price: "R$ 350,00" },
  { value: "oftalmologia", label: "Oftalmologia", doctor: "Dr. Pedro Costa", price: "R$ 280,00" },
  { value: "ortopedia", label: "Ortopedia", doctor: "Dr. Carlos Oliveira", price: "R$ 320,00" },
  { value: "clinica-geral", label: "Clínica Geral", doctor: "Dr. João Santos", price: "R$ 250,00" },
  { value: "neurologia", label: "Neurologia", doctor: "Dra. Maria Santos", price: "R$ 400,00" },
  { value: "pediatria", label: "Pediatria", doctor: "Dra. Laura Lima", price: "R$ 280,00" }
];

const timeSlots = [
  "08:00", "08:30", "09:00", "09:30", "10:00", "10:30", "11:00", "11:30",
  "14:00", "14:30", "15:00", "15:30", "16:00", "16:30", "17:00", "17:30"
];

const Agendamento = () => {
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    specialty: "",
    date: "",
    time: "",
    message: "",
    convenio: "",
    cpf: ""
  });
  const { toast } = useToast();

  const selectedSpecialty = specialties.find(s => s.value === formData.specialty);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Validação simples
    if (!formData.name || !formData.email || !formData.phone || !formData.specialty || !formData.date || !formData.time) {
      toast({
        title: "Campos obrigatórios",
        description: "Por favor, preencha todos os campos obrigatórios.",
        variant: "destructive",
      });
      return;
    }

    toast({
      title: "Agendamento solicitado!",
      description: "Entraremos em contato em breve para confirmar sua consulta.",
    });
    
    setCurrentStep(4); // Página de sucesso
  };

  const nextStep = () => {
    if (currentStep === 1 && (!formData.name || !formData.email || !formData.phone || !formData.cpf)) {
      toast({
        title: "Complete os dados pessoais",
        description: "Preencha todos os campos para continuar.",
        variant: "destructive",
      });
      return;
    }
    
    if (currentStep === 2 && (!formData.specialty || !formData.convenio)) {
      toast({
        title: "Selecione a especialidade",
        description: "Escolha a especialidade e tipo de atendimento.",
        variant: "destructive",
      });
      return;
    }
    
    if (currentStep === 3 && (!formData.date || !formData.time)) {
      toast({
        title: "Selecione data e horário",
        description: "Escolha uma data e horário disponível.",
        variant: "destructive",
      });
      return;
    }
    
    setCurrentStep(currentStep + 1);
  };

  const prevStep = () => setCurrentStep(currentStep - 1);

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="py-12 bg-gradient-to-br from-secondary/20 to-primary/5">
        <div className="container mx-auto px-4">
          {/* Header */}
          <div className="text-center mb-12">
            <Button 
              variant="ghost" 
              onClick={() => window.history.back()} 
              className="mb-6 mx-auto flex items-center gap-2"
            >
              <ArrowLeft className="w-4 h-4" />
              Voltar
            </Button>
            
            <h1 className="font-heading text-3xl md:text-4xl font-bold text-foreground mb-4">
              Agendamento de Consulta
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Preencha os dados abaixo para agendar sua consulta. O processo é rápido e seguro.
            </p>
          </div>

          {/* Progress Steps */}
          <div className="max-w-4xl mx-auto mb-8">
            <div className="flex items-center justify-center gap-4 mb-8">
              {[1, 2, 3, 4].map((step) => (
                <div key={step} className="flex items-center">
                  <div 
                    className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                      step === currentStep 
                        ? 'bg-primary text-primary-foreground' 
                        : step < currentStep
                        ? 'bg-primary/20 text-primary'
                        : 'bg-muted text-muted-foreground'
                    }`}
                  >
                    {step < currentStep ? <CheckCircle className="w-5 h-5" /> : step}
                  </div>
                  {step < 4 && (
                    <div 
                      className={`w-12 h-0.5 mx-2 ${
                        step < currentStep ? 'bg-primary' : 'bg-muted'
                      }`}
                    />
                  )}
                </div>
              ))}
            </div>
            
            <div className="flex justify-center gap-8 text-sm text-muted-foreground">
              <span className={currentStep === 1 ? 'text-primary font-medium' : ''}>Dados Pessoais</span>
              <span className={currentStep === 2 ? 'text-primary font-medium' : ''}>Especialidade</span>
              <span className={currentStep === 3 ? 'text-primary font-medium' : ''}>Data & Horário</span>
              <span className={currentStep === 4 ? 'text-primary font-medium' : ''}>Confirmação</span>
            </div>
          </div>

          {/* Form Steps */}
          <div className="max-w-2xl mx-auto">
            <Card className="shadow-card border border-border/50">
              <CardHeader className="text-center">
                <CardTitle className="flex items-center justify-center gap-2">
                  {currentStep === 1 && <><User className="w-5 h-5" /> Dados Pessoais</>}
                  {currentStep === 2 && <><FileText className="w-5 h-5" /> Especialidade & Convênio</>}
                  {currentStep === 3 && <><Calendar className="w-5 h-5" /> Data & Horário</>}
                  {currentStep === 4 && <><CheckCircle className="w-5 h-5" /> Agendamento Confirmado</>}
                </CardTitle>
                {currentStep < 4 && (
                  <CardDescription>
                    Etapa {currentStep} de 3
                  </CardDescription>
                )}
              </CardHeader>
              
              <CardContent>
                {/* Step 1: Personal Data */}
                {currentStep === 1 && (
                  <div className="space-y-6">
                    <div className="space-y-2">
                      <Label htmlFor="name">Nome Completo *</Label>
                      <Input
                        id="name"
                        value={formData.name}
                        onChange={(e) => setFormData({...formData, name: e.target.value})}
                        placeholder="Digite seu nome completo"
                        className="h-12"
                      />
                    </div>
                    
                    <div className="grid md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="email">E-mail *</Label>
                        <Input
                          id="email"
                          type="email"
                          value={formData.email}
                          onChange={(e) => setFormData({...formData, email: e.target.value})}
                          placeholder="seu@email.com"
                          className="h-12"
                        />
                      </div>
                      
                      <div className="space-y-2">
                        <Label htmlFor="phone">Telefone *</Label>
                        <Input
                          id="phone"
                          value={formData.phone}
                          onChange={(e) => setFormData({...formData, phone: e.target.value})}
                          placeholder="(11) 9 9999-9999"
                          className="h-12"
                        />
                      </div>
                    </div>
                    
                    <div className="space-y-2">
                      <Label htmlFor="cpf">CPF *</Label>
                      <Input
                        id="cpf"
                        value={formData.cpf}
                        onChange={(e) => setFormData({...formData, cpf: e.target.value})}
                        placeholder="000.000.000-00"
                        className="h-12"
                      />
                    </div>
                  </div>
                )}

                {/* Step 2: Specialty & Insurance */}
                {currentStep === 2 && (
                  <div className="space-y-6">
                    <div className="space-y-2">
                      <Label>Especialidade *</Label>
                      <Select value={formData.specialty} onValueChange={(value) => setFormData({...formData, specialty: value})}>
                        <SelectTrigger className="h-12">
                          <SelectValue placeholder="Selecione a especialidade" />
                        </SelectTrigger>
                        <SelectContent>
                          {specialties.map((specialty) => (
                            <SelectItem key={specialty.value} value={specialty.value}>
                              <div className="flex justify-between items-center w-full">
                                <span>{specialty.label}</span>
                                <span className="text-muted-foreground ml-4">{specialty.price}</span>
                              </div>
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>

                    {selectedSpecialty && (
                      <Card className="bg-primary/5 border-primary/20">
                        <CardContent className="p-4">
                          <div className="flex justify-between items-center">
                            <div>
                              <h4 className="font-medium">{selectedSpecialty.label}</h4>
                              <p className="text-sm text-muted-foreground">{selectedSpecialty.doctor}</p>
                            </div>
                            <div className="text-right">
                              <p className="font-semibold text-primary">{selectedSpecialty.price}</p>
                              <p className="text-xs text-muted-foreground">Valor da consulta</p>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    )}

                    <div className="space-y-2">
                      <Label>Tipo de Atendimento *</Label>
                      <Select value={formData.convenio} onValueChange={(value) => setFormData({...formData, convenio: value})}>
                        <SelectTrigger className="h-12">
                          <SelectValue placeholder="Selecione o tipo de atendimento" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="particular">Particular</SelectItem>
                          <SelectItem value="unimed">Unimed</SelectItem>
                          <SelectItem value="bradesco">Bradesco Saúde</SelectItem>
                          <SelectItem value="amil">Amil</SelectItem>
                          <SelectItem value="sulamerica">SulAmérica</SelectItem>
                          <SelectItem value="outros">Outros convênios</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                )}

                {/* Step 3: Date & Time */}
                {currentStep === 3 && (
                  <div className="space-y-6">
                    <div className="space-y-2">
                      <Label>Data da Consulta *</Label>
                      <Input
                        type="date"
                        value={formData.date}
                        onChange={(e) => setFormData({...formData, date: e.target.value})}
                        min={new Date().toISOString().split('T')[0]}
                        className="h-12"
                      />
                    </div>

                    <div className="space-y-2">
                      <Label>Horário Disponível *</Label>
                      <div className="grid grid-cols-4 gap-3">
                        {timeSlots.map((time) => (
                          <Button
                            key={time}
                            type="button"
                            variant={formData.time === time ? "default" : "outline"}
                            onClick={() => setFormData({...formData, time})}
                            className="h-12"
                          >
                            {time}
                          </Button>
                        ))}
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="message">Observações (Opcional)</Label>
                      <Textarea
                        id="message"
                        value={formData.message}
                        onChange={(e) => setFormData({...formData, message: e.target.value})}
                        placeholder="Descreva brevemente o motivo da consulta ou alguma observação"
                        className="min-h-[100px]"
                      />
                    </div>

                    {/* Summary */}
                    <Card className="bg-secondary/30">
                      <CardHeader>
                        <CardTitle className="text-lg">Resumo do Agendamento</CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-2">
                        <div className="flex justify-between">
                          <span>Paciente:</span>
                          <span className="font-medium">{formData.name}</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Especialidade:</span>
                          <span className="font-medium">{selectedSpecialty?.label}</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Médico:</span>
                          <span className="font-medium">{selectedSpecialty?.doctor}</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Data:</span>
                          <span className="font-medium">
                            {formData.date ? new Date(formData.date + 'T00:00:00').toLocaleDateString('pt-BR') : '-'}
                          </span>
                        </div>
                        <div className="flex justify-between">
                          <span>Horário:</span>
                          <span className="font-medium">{formData.time}</span>
                        </div>
                        <div className="flex justify-between border-t pt-2">
                          <span>Valor:</span>
                          <span className="font-semibold text-primary">{selectedSpecialty?.price}</span>
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                )}

                {/* Step 4: Success */}
                {currentStep === 4 && (
                  <div className="text-center space-y-6">
                    <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto">
                      <CheckCircle className="w-10 h-10 text-green-600" />
                    </div>
                    
                    <div>
                      <h3 className="text-xl font-semibold text-foreground mb-2">
                        Agendamento Solicitado com Sucesso!
                      </h3>
                      <p className="text-muted-foreground">
                        Recebemos sua solicitação de agendamento. Nossa equipe entrará em contato 
                        em até 2 horas úteis para confirmar sua consulta.
                      </p>
                    </div>

                    <div className="bg-secondary/30 p-4 rounded-lg text-left">
                      <h4 className="font-semibold mb-3">Próximos Passos:</h4>
                      <ul className="space-y-2 text-sm text-muted-foreground">
                        <li>✓ Confirmação por telefone ou WhatsApp</li>
                        <li>✓ Envio do comprovante por e-mail</li>
                        <li>✓ Lembrete 24h antes da consulta</li>
                      </ul>
                    </div>

                    <Button 
                      variant="medical" 
                      size="lg"
                      onClick={() => window.location.href = '/'}
                      className="w-full"
                    >
                      Voltar ao Início
                    </Button>
                  </div>
                )}

                {/* Navigation Buttons */}
                {currentStep < 4 && (
                  <div className="flex gap-4 pt-6 border-t">
                    {currentStep > 1 && (
                      <Button variant="outline" onClick={prevStep} className="flex-1">
                        Voltar
                      </Button>
                    )}
                    
                    {currentStep < 3 && (
                      <Button variant="medical" onClick={nextStep} className="flex-1">
                        Continuar
                      </Button>
                    )}
                    
                    {currentStep === 3 && (
                      <Button variant="appointment" onClick={handleSubmit} className="flex-1">
                        Confirmar Agendamento
                      </Button>
                    )}
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
      
      <Footer />
    </div>
  );
};

export default Agendamento;