import React, { useState } from 'react';
import './App.css';
import { Button } from './components/ui/button';
import { Input } from './components/ui/input';
import { Label } from './components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './components/ui/select';
import { Checkbox } from './components/ui/checkbox';
import { Card, CardContent } from './components/ui/card';
import { Badge } from './components/ui/badge';
import { CheckCircle, Users, Target, TrendingUp, Heart } from 'lucide-react';
import mainImage from './assets/claudia_araujo_main_image.png';
import profileImage from './assets/claudia_araujo_profile_image.png';

function App() {
  const [formData, setFormData] = useState({
    nome: '',
    email: '',
    telefone: '',
    instagram: '',
    empresa: '',
    colaboradores: '',
    situacao: [],
    faturamento: '',
    prazo: ''
  });

  const handleInputChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleCheckboxChange = (value, checked) => {
    setFormData(prev => ({
      ...prev,
      situacao: checked 
        ? [...prev.situacao, value]
        : prev.situacao.filter(item => item !== value)
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    alert('Formulário enviado com sucesso! Nossa equipe entrará em contato em breve.');
  };

  return (
    <div className="min-h-screen bg-black text-white">
      {/* Header Banner */}
      <div className="bg-red-600 text-center py-3 px-4">
        <p className="text-sm font-medium">
          Exclusivo para Empresárias que faturam a partir de R$ 80.000/mês
        </p>
      </div>

      {/* Hero Section */}
      <section className="relative py-20 px-4 overflow-hidden">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <div>
              <h1 className="text-6xl font-bold text-yellow-400 mb-4">
                Empresária
              </h1>
              <h2 className="text-3xl font-bold mb-6">
                Sua empresa cresceu, mas a gestão ainda depende 100% de você?
              </h2>
              <p className="text-lg text-gray-300 mb-4">
                Você está sobrecarregada, sem tempo e presa no operacional?
              </p>
              <p className="text-xl font-semibold mb-6">
                Então essa sessão gratuita é para você.
              </p>
            </div>
            
            <div className="bg-gray-800 p-6 rounded-lg border-l-4 border-yellow-400">
              <p className="text-lg mb-4">
                Liderar não precisa ser solitário nem exaustivo.
              </p>
              <p className="text-xl font-bold">
                Em 50 minutos, você vai enxergar com clareza o que está travando sua empresa — e o que precisa mudar agora.
              </p>
            </div>

            <Button 
              size="lg" 
              className="bg-yellow-400 hover:bg-yellow-500 text-black font-bold py-4 px-8 text-lg rounded-full transition-all duration-300 transform hover:scale-105"
              onClick={() => document.getElementById('form-section').scrollIntoView({ behavior: 'smooth' })}
            >
              APLIQUE PARA UMA VAGA GRATUITA
            </Button>
          </div>

          <div className="relative">
            <img 
              src={mainImage} 
              alt="Cláudia Araújo - Empresária" 
              className="w-full max-w-md mx-auto rounded-lg shadow-2xl"
            />
            <div className="absolute bottom-4 right-4 bg-black/80 text-white px-3 py-1 rounded text-sm">
              Made with Manus
            </div>
          </div>
        </div>
      </section>

      {/* Target Audience Section */}
      <section className="py-20 px-4 bg-gray-900">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold text-center text-yellow-400 mb-16">
            A sessão estratégica é para empresárias que...
          </h2>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                icon: <Target className="w-8 h-8" />,
                title: "Estão presas no operacional",
                description: "Sobrecarregadas com o dia a dia e sem tempo para pensar estrategicamente no negócio."
              },
              {
                icon: <Heart className="w-8 h-8" />,
                title: "Não têm tempo para si",
                description: "Sentem que não têm tempo nem para pensar no negócio — e muito menos para cuidar de si mesmas."
              },
              {
                icon: <TrendingUp className="w-8 h-8" />,
                title: "Querem uma gestão estratégica",
                description: "Desejam contratar a pessoa certa para o lugar certo e liderar com assertividade."
              },
              {
                icon: <Users className="w-8 h-8" />,
                title: "Precisam estruturar a empresa",
                description: "Querem preparar a equipe para crescer com direção e consistência."
              }
            ].map((item, index) => (
              <Card key={index} className="bg-gray-800 border-gray-700 hover:border-yellow-400 transition-all duration-300">
                <CardContent className="p-6 text-center">
                  <div className="text-yellow-400 mb-4 flex justify-center">
                    {item.icon}
                  </div>
                  <h3 className="text-xl font-bold text-yellow-400 mb-3">
                    {item.title}
                  </h3>
                  <p className="text-gray-300">
                    {item.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="text-center mt-12">
            <Button 
              size="lg" 
              className="bg-yellow-400 hover:bg-yellow-500 text-black font-bold py-4 px-8 text-lg rounded-full transition-all duration-300 transform hover:scale-105"
              onClick={() => document.getElementById('form-section').scrollIntoView({ behavior: 'smooth' })}
            >
              APLIQUE PARA UMA VAGA GRATUITA
            </Button>
          </div>
        </div>
      </section>

      {/* How it Works Section */}
      <section className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold text-center text-yellow-400 mb-16">
            Como vai funcionar?
          </h2>
          
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                number: "1",
                title: "Preencha o formulário",
                description: "Solicite sua vaga na sessão estratégica gratuita preenchendo o formulário completo."
              },
              {
                number: "2",
                title: "Confirmação em 24h",
                description: "Nossa equipe entra em contato para confirmar o agendamento da sua sessão."
              },
              {
                number: "3",
                title: "Sessão estratégica",
                description: "Reunião online e gratuita onde analisamos sua empresa e entregamos um plano de ação prático e personalizado."
              }
            ].map((step, index) => (
              <Card key={index} className="bg-gray-800 border-gray-700 text-center">
                <CardContent className="p-8">
                  <div className="w-16 h-16 bg-yellow-400 text-black rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-6">
                    {step.number}
                  </div>
                  <h3 className="text-xl font-bold text-yellow-400 mb-4">
                    {step.title}
                  </h3>
                  <p className="text-gray-300">
                    {step.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="text-center mt-12">
            <Button 
              size="lg" 
              className="bg-yellow-400 hover:bg-yellow-500 text-black font-bold py-4 px-8 text-lg rounded-full transition-all duration-300 transform hover:scale-105"
              onClick={() => document.getElementById('form-section').scrollIntoView({ behavior: 'smooth' })}
            >
              APLIQUE PARA UMA VAGA GRATUITA
            </Button>
          </div>
        </div>
      </section>

      {/* Method Section */}
      <section className="py-20 px-4 bg-gray-900">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold text-center text-yellow-400 mb-16">
            Método Decola EMPRESÁRIA
          </h2>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                icon: <TrendingUp className="w-8 h-8" />,
                title: "Gestão Estratégica",
                description: "Chega de apagar incêndios! Aprenda a criar um planejamento simples e funcional para definir os Objetivos Estratégicos da sua empresa com clareza."
              },
              {
                icon: <Users className="w-8 h-8" />,
                title: "Contratação Inteligente",
                description: "Descubra como atrair e escolher pessoas certas, alinhadas à cultura e aos objetivos do seu negócio."
              },
              {
                icon: <Heart className="w-8 h-8" />,
                title: "Liderança Humanizada",
                description: "Liderar não é mandar. É inspirar. Aprenda a aplicar rituais de liderança, feedbacks eficazes e comunicação assertiva."
              },
              {
                icon: <Target className="w-8 h-8" />,
                title: "Time e Engajamento",
                description: "Cultura não é sorte, é estratégia. Construa um ambiente onde sua equipe realmente veste a camisa."
              }
            ].map((item, index) => (
              <Card key={index} className="bg-gray-800 border-gray-700 hover:border-yellow-400 transition-all duration-300">
                <CardContent className="p-6">
                  <div className="text-yellow-400 mb-4">
                    {item.icon}
                  </div>
                  <h3 className="text-xl font-bold text-yellow-400 mb-3">
                    {item.title}
                  </h3>
                  <p className="text-gray-300">
                    {item.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="text-center mt-12">
            <Button 
              size="lg" 
              className="bg-yellow-400 hover:bg-yellow-500 text-black font-bold py-4 px-8 text-lg rounded-full transition-all duration-300 transform hover:scale-105"
              onClick={() => document.getElementById('form-section').scrollIntoView({ behavior: 'smooth' })}
            >
              APLIQUE PARA UMA VAGA GRATUITA
            </Button>
          </div>
        </div>
      </section>

      {/* About Claudia Section */}
      <section className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold text-center text-yellow-400 mb-16">
            Quem é Cláudia Araújo?
          </h2>
          
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="relative">
              <img 
                src={profileImage} 
                alt="Cláudia Araújo" 
                className="w-full max-w-md mx-auto rounded-lg shadow-2xl"
              />
            </div>
            
            <div className="space-y-8">
              <div className="grid grid-cols-2 gap-4">
                <Badge variant="outline" className="text-yellow-400 border-yellow-400 text-center py-3">
                  <div>
                    <div className="text-2xl font-bold">+11</div>
                    <div className="text-sm">Anos de Mentoria Empresarial</div>
                  </div>
                </Badge>
                <Badge variant="outline" className="text-yellow-400 border-yellow-400 text-center py-3">
                  <div>
                    <div className="text-2xl font-bold">+200</div>
                    <div className="text-sm">Mulheres Impactadas</div>
                  </div>
                </Badge>
                <Badge variant="outline" className="text-yellow-400 border-yellow-400 text-center py-3">
                  <div>
                    <div className="text-lg font-bold">RH</div>
                    <div className="text-sm">Fundadora da RH Station</div>
                  </div>
                </Badge>
                <Badge variant="outline" className="text-yellow-400 border-yellow-400 text-center py-3">
                  <div>
                    <div className="text-lg font-bold">Expert</div>
                    <div className="text-sm">Especialista em Gestão Estratégica</div>
                  </div>
                </Badge>
              </div>
              
              <div className="space-y-4 text-gray-300">
                <p>
                  Mais de 11 anos atuando com gestão estratégica de pessoas e RH. Apoiou empresas de todos os tamanhos, de pequenas a grandes corporações.
                </p>
                <p>
                  Identificou padrão de mulheres empresárias talentosas, corajosas e dedicadas que se tornaram reféns da própria empresa por falta de método e estrutura.
                </p>
                <p>
                  Acredita que o que muitas donas de negócio precisam não é trabalhar mais, e sim liderar melhor. Com ferramentas, método e gestão, podem sair da sobrecarga e assumir o papel de Donas.
                </p>
              </div>
            </div>
          </div>

          <div className="text-center mt-12">
            <Button 
              size="lg" 
              className="bg-yellow-400 hover:bg-yellow-500 text-black font-bold py-4 px-8 text-lg rounded-full transition-all duration-300 transform hover:scale-105"
              onClick={() => document.getElementById('form-section').scrollIntoView({ behavior: 'smooth' })}
            >
              APLIQUE PARA UMA VAGA GRATUITA
            </Button>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 px-4 bg-gray-900">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold text-center text-yellow-400 mb-16">
            O que as empresárias dizem
          </h2>
          
          <div className="grid md:grid-cols-2 gap-8">
            <Card className="bg-gray-800 border-gray-700">
              <CardContent className="p-8">
                <div className="flex items-start space-x-4">
                  <div className="w-16 h-16 bg-yellow-400 rounded-full flex-shrink-0"></div>
                  <div>
                    <blockquote className="text-lg italic mb-4">
                      "Transformador, fortaleceu lideranças, estruturou gestão, colocou pessoas certas, criou rituais, impacto imenso no crescimento e time engajado."
                    </blockquote>
                    <cite className="text-yellow-400 font-semibold">
                      - Milena, Lafatie
                    </cite>
                  </div>
                </div>
              </CardContent>
            </Card>
            
            <Card className="bg-gray-800 border-gray-700">
              <CardContent className="p-8">
                <div className="flex items-start space-x-4">
                  <div className="w-16 h-16 bg-yellow-400 rounded-full flex-shrink-0"></div>
                  <div>
                    <blockquote className="text-lg italic mb-4">
                      "Saiu do operacional, focou na gestão, acompanhou métricas, contratou novo líder, trabalhou cultura, aumentou engajamento, delegou com segurança, tirou férias pela primeira vez em 9 anos."
                    </blockquote>
                    <cite className="text-yellow-400 font-semibold">
                      - Joana Martins, Indelix
                    </cite>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="text-center mt-12">
            <Button 
              size="lg" 
              className="bg-yellow-400 hover:bg-yellow-500 text-black font-bold py-4 px-8 text-lg rounded-full transition-all duration-300 transform hover:scale-105"
              onClick={() => document.getElementById('form-section').scrollIntoView({ behavior: 'smooth' })}
            >
              APLIQUE PARA UMA VAGA GRATUITA
            </Button>
          </div>
        </div>
      </section>

      {/* Form Section */}
      <section id="form-section" className="py-20 px-4">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl font-bold text-center text-yellow-400 mb-16">
            Aplique para sua vaga gratuita
          </h2>
          
          <Card className="bg-gray-800 border-gray-700">
            <CardContent className="p-8">
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <Label htmlFor="nome" className="text-yellow-400 font-semibold">
                      Nome completo: *
                    </Label>
                    <Input
                      id="nome"
                      value={formData.nome}
                      onChange={(e) => handleInputChange('nome', e.target.value)}
                      className="bg-gray-700 border-gray-600 text-white"
                      required
                    />
                  </div>
                  
                  <div>
                    <Label htmlFor="email" className="text-yellow-400 font-semibold">
                      E-mail: *
                    </Label>
                    <Input
                      id="email"
                      type="email"
                      value={formData.email}
                      onChange={(e) => handleInputChange('email', e.target.value)}
                      className="bg-gray-700 border-gray-600 text-white"
                      required
                    />
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <Label htmlFor="telefone" className="text-yellow-400 font-semibold">
                      Telefone (WhatsApp): *
                    </Label>
                    <Input
                      id="telefone"
                      value={formData.telefone}
                      onChange={(e) => handleInputChange('telefone', e.target.value)}
                      className="bg-gray-700 border-gray-600 text-white"
                      required
                    />
                  </div>
                  
                  <div>
                    <Label htmlFor="instagram" className="text-yellow-400 font-semibold">
                      Instagram:
                    </Label>
                    <Input
                      id="instagram"
                      value={formData.instagram}
                      onChange={(e) => handleInputChange('instagram', e.target.value)}
                      className="bg-gray-700 border-gray-600 text-white"
                    />
                  </div>
                </div>

                <div>
                  <Label htmlFor="empresa" className="text-yellow-400 font-semibold">
                    Qual o nome da sua empresa? *
                  </Label>
                  <Input
                    id="empresa"
                    value={formData.empresa}
                    onChange={(e) => handleInputChange('empresa', e.target.value)}
                    className="bg-gray-700 border-gray-600 text-white"
                    required
                  />
                </div>

                <div>
                  <Label className="text-yellow-400 font-semibold">
                    Quantos colaboradores sua empresa tem atualmente? (Não conte os sócios) *
                  </Label>
                  <Select onValueChange={(value) => handleInputChange('colaboradores', value)}>
                    <SelectTrigger className="bg-gray-700 border-gray-600 text-white">
                      <SelectValue placeholder="Selecione uma opção" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="7-15">Entre 7 e 15 colaboradores</SelectItem>
                      <SelectItem value="16-30">Entre 16 e 30 colaboradores</SelectItem>
                      <SelectItem value="31-50">Entre 31 e 50 colaboradores</SelectItem>
                      <SelectItem value="51-100">Entre 51 e 100 colaboradores</SelectItem>
                      <SelectItem value="100+">Mais de 100 colaboradores</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label className="text-yellow-400 font-semibold mb-4 block">
                    Qual sua situação atual? (Escolha uma ou mais opções) *
                  </Label>
                  <div className="space-y-3">
                    {[
                      "Estou sobrecarregada e faço tudo na empresa. Vivo apagando incêndios e não consigo pensar estrategicamente.",
                      "Já tenho uma equipe, mas tudo depende de mim.",
                      "Já tentei organizar, mas não tenho método ou rotina de gestão.",
                      "Meu negócio cresceu, mas estou perdendo o controle.",
                      "Quero sair do operacional e liderar com mais leveza, mas não sei por onde começar.",
                      "Tenho clareza de que preciso de ajuda para crescer com consistência."
                    ].map((option, index) => (
                      <div key={index} className="flex items-start space-x-3">
                        <Checkbox
                          id={`situacao-${index}`}
                          onCheckedChange={(checked) => handleCheckboxChange(option, checked)}
                          className="border-gray-600"
                        />
                        <Label 
                          htmlFor={`situacao-${index}`} 
                          className="text-sm text-gray-300 leading-relaxed cursor-pointer"
                        >
                          {option}
                        </Label>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <Label className="text-yellow-400 font-semibold">
                    Qual a faixa de faturamento mensal da sua empresa? *
                  </Label>
                  <Select onValueChange={(value) => handleInputChange('faturamento', value)}>
                    <SelectTrigger className="bg-gray-700 border-gray-600 text-white">
                      <SelectValue placeholder="Selecione uma opção" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="80-150k">Entre R$ 80.000 e R$ 150.000</SelectItem>
                      <SelectItem value="150-300k">Entre R$ 150.000 e R$ 300.000</SelectItem>
                      <SelectItem value="300-500k">Entre R$ 300.000 e R$ 500.000</SelectItem>
                      <SelectItem value="500k-1M">Entre R$ 500.000 e R$ 1.000.000</SelectItem>
                      <SelectItem value="1M+">Acima de R$ 1.000.000</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label className="text-yellow-400 font-semibold">
                    Quando você pretende sair do operacional e começar a liderar com mais estratégia? *
                  </Label>
                  <Select onValueChange={(value) => handleInputChange('prazo', value)}>
                    <SelectTrigger className="bg-gray-700 border-gray-600 text-white">
                      <SelectValue placeholder="Selecione uma opção" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="imediatamente">Imediatamente</SelectItem>
                      <SelectItem value="1-3-meses">Nos próximos 1-3 meses</SelectItem>
                      <SelectItem value="3-6-meses">Nos próximos 3-6 meses</SelectItem>
                      <SelectItem value="6-12-meses">Nos próximos 6-12 meses</SelectItem>
                      <SelectItem value="nao-sei">Ainda não sei</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <Button 
                  type="submit"
                  size="lg" 
                  className="w-full bg-yellow-400 hover:bg-yellow-500 text-black font-bold py-4 text-lg rounded-full transition-all duration-300 transform hover:scale-105"
                >
                  QUERO DESTRAVAR MINHA GESTÃO DONA AGORA
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>
      </section>
    </div>
  );
}

export default App;

