import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { ArrowRight, Bot, Mic, MessageCircle, Zap } from 'lucide-react';

export default function About() {
  const features = [
    {
      icon: <Bot className="h-8 w-8" />,
      title: "3D Avatar Interface",
      description: "Interactive 3D character with realistic animations and expressions that responds to conversations in real-time."
    },
    {
      icon: <MessageCircle className="h-8 w-8" />,
      title: "Intelligent Conversations",
      description: "Advanced AI chatbot capabilities with contextual understanding and natural language processing."
    },
    {
      icon: <Mic className="h-8 w-8" />,
      title: "Voice Recognition",
      description: "Speak directly to the avatar using advanced voice recognition technology for hands-free interaction."
    },
    {
      icon: <Zap className="h-8 w-8" />,
      title: "Real-time Responses",
      description: "Lightning-fast response times with text-to-speech synthesis for natural conversation flow."
    }
  ];

  const techStack = [
    "React Three Fiber",
    "Web Speech API",
    "TypeScript",
    "Tailwind CSS",
    "3D Graphics",
    "Voice Synthesis"
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="relative py-20 lg:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-8">
            <h1 className="text-4xl lg:text-7xl font-bold">
              <span className="bg-gradient-primary bg-clip-text text-transparent">
                AI Talking Avatar
              </span>
            </h1>
            <p className="text-xl lg:text-2xl text-muted-foreground max-w-4xl mx-auto leading-relaxed">
              Experience the future of AI conversation with our interactive 3D talking avatar. 
              Combining cutting-edge 3D graphics with advanced conversational AI for an 
              immersive chat experience.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Link to="/chat">
                <Button size="lg" className="bg-gradient-primary hover:opacity-90 text-lg px-8 py-6">
                  Start Chatting <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </Link>
              <Button 
                variant="outline" 
                size="lg" 
                className="glass-morphism text-lg px-8 py-6"
                onClick={() => {
                  document.getElementById('features-section')?.scrollIntoView({ 
                    behavior: 'smooth' 
                  });
                }}
              >
                Learn More
              </Button>
            </div>
          </div>
        </div>

        {/* Animated background elements */}
        <div className="absolute inset-0 -z-10 overflow-hidden">
          <div className="absolute -top-40 -right-32 w-80 h-80 bg-gradient-primary rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse"></div>
          <div className="absolute -bottom-40 -left-32 w-80 h-80 bg-gradient-accent rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse" style={{ animationDelay: '2s' }}></div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features-section" className="py-20 bg-secondary/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-5xl font-bold mb-4 text-foreground">
              Powerful Features
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Built with cutting-edge technology to deliver the most natural AI conversation experience
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {features.map((feature, index) => (
              <Card key={index} className="p-8 glass-morphism hover:neon-glow transition-all duration-300 group">
                <div className="flex items-start space-x-4">
                  <div className="flex-shrink-0 p-3 rounded-lg bg-gradient-primary text-primary-foreground group-hover:scale-110 transition-transform">
                    {feature.icon}
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold mb-3 text-foreground">{feature.title}</h3>
                    <p className="text-muted-foreground leading-relaxed">{feature.description}</p>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Technology Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-5xl font-bold mb-4 text-foreground">
              Built with Modern Tech
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Leveraging the latest web technologies for optimal performance and user experience
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {techStack.map((tech, index) => (
              <Card key={index} className="p-4 text-center glass-morphism hover:neon-glow transition-all duration-300">
                <span className="text-sm font-medium text-foreground">{tech}</span>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-primary/10">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl lg:text-5xl font-bold mb-6 text-foreground">
            Ready to Experience AI Conversation?
          </h2>
          <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
            Start chatting with our AI avatar and discover the future of human-computer interaction.
          </p>
          <Link to="/chat">
            <Button size="lg" className="bg-gradient-primary hover:opacity-90 text-lg px-12 py-6">
              Launch AI Chat <ArrowRight className="ml-2 h-6 w-6" />
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}