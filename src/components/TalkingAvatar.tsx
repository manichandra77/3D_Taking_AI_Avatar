import { useState, useCallback, useEffect } from 'react';
import Avatar3D from './Avatar3D';
import ChatInterface from './ChatInterface';
import { Card } from '@/components/ui/card';
import { toast } from 'sonner';
import { generateResponse } from '@/utils/chatbot';

interface Message {
  id: string;
  text: string;
  isUser: boolean;
  timestamp: Date;
}

export default function TalkingAvatar() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [isAvatarSpeaking, setIsAvatarSpeaking] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [recognition, setRecognition] = useState<any>(null);

  const generateId = () => Math.random().toString(36).substr(2, 9);

  // Initialize speech recognition
  useEffect(() => {
    if ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) {
      const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
      const recognitionInstance = new SpeechRecognition();
      
      recognitionInstance.continuous = false;
      recognitionInstance.interimResults = false;
      recognitionInstance.lang = 'en-US';
      
      setRecognition(recognitionInstance);
    }
  }, []);

  const speakText = useCallback((text: string) => {
    if ('speechSynthesis' in window) {
      // Stop any ongoing speech
      window.speechSynthesis.cancel();
      
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.rate = 0.9;
      utterance.pitch = 1.1;
      utterance.volume = 0.8;
      
      // Try to get a more natural voice
      const voices = window.speechSynthesis.getVoices();
      const preferredVoice = voices.find(voice => 
        voice.lang.startsWith('en') && 
        (voice.name.includes('Google') || voice.name.includes('Microsoft'))
      );
      if (preferredVoice) {
        utterance.voice = preferredVoice;
      }
      
      utterance.onstart = () => setIsAvatarSpeaking(true);
      utterance.onend = () => setIsAvatarSpeaking(false);
      utterance.onerror = () => {
        setIsAvatarSpeaking(false);
        toast.error('Speech synthesis failed');
      };
      
      window.speechSynthesis.speak(utterance);
    } else {
      toast.error('Speech synthesis not supported in this browser');
      setIsAvatarSpeaking(false);
    }
  }, []);

  const handleSendMessage = useCallback((messageText: string) => {
    // Add user message
    const userMessage: Message = {
      id: generateId(),
      text: messageText,
      isUser: true,
      timestamp: new Date()
    };
    
    setMessages(prev => [...prev, userMessage]);
    
    // Generate AI response
    setTimeout(() => {
      const aiResponseText = generateResponse(messageText);
      
      const avatarMessage: Message = {
        id: generateId(),
        text: aiResponseText,
        isUser: false,
        timestamp: new Date()
      };
      
      setMessages(prev => [...prev, avatarMessage]);
      
      // Speak the AI response after a brief delay
      setTimeout(() => {
        speakText(aiResponseText);
      }, 300);
      
    }, 800);
  }, [speakText]);

  const handleToggleListening = useCallback(() => {
    if (!recognition) {
      toast.error('Speech recognition not supported in this browser');
      return;
    }

    if (isListening) {
      recognition.stop();
      setIsListening(false);
      toast.info('Stopped listening');
      return;
    }

    recognition.onstart = () => {
      setIsListening(true);
      toast.info('Listening... Speak now!');
    };
    
    recognition.onresult = (event: any) => {
      const transcript = event.results[0][0].transcript;
      setIsListening(false);
      toast.success(`Heard: "${transcript}"`);
      handleSendMessage(transcript);
    };
    
    recognition.onerror = (event: any) => {
      setIsListening(false);
      console.error('Speech recognition error:', event.error);
      
      if (event.error === 'no-speech') {
        toast.error('No speech detected. Please try again.');
      } else if (event.error === 'audio-capture') {
        toast.error('Microphone not available. Please check permissions.');
      } else if (event.error === 'not-allowed') {
        toast.error('Microphone permission denied. Please allow microphone access.');
      } else {
        toast.error(`Speech recognition error: ${event.error}`);
      }
    };
    
    recognition.onend = () => {
      setIsListening(false);
    };
    
    try {
      recognition.start();
    } catch (error) {
      setIsListening(false);
      toast.error('Failed to start speech recognition');
      console.error('Recognition start error:', error);
    }
  }, [recognition, isListening, handleSendMessage]);

  // Load voices when they become available
  useEffect(() => {
    const loadVoices = () => {
      if ('speechSynthesis' in window) {
        window.speechSynthesis.getVoices();
      }
    };
    
    if ('speechSynthesis' in window) {
      loadVoices();
      window.speechSynthesis.onvoiceschanged = loadVoices;
    }
  }, []);

  return (
    <div className="min-h-screen bg-background p-4 lg:p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl lg:text-6xl font-bold bg-gradient-primary bg-clip-text text-transparent mb-4">
            AI Talking Avatar
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Experience intelligent conversation with our 3D AI avatar. 
            Type a message or use voice input for natural interaction.
          </p>
        </div>

        {/* Main Interface */}
        <div className="grid lg:grid-cols-2 gap-8 items-start">
          {/* Avatar Section */}
          <div className="space-y-4">
            <Avatar3D isSpeaking={isAvatarSpeaking} isListening={isListening} />
            
            <Card className="p-4 glass-morphism text-center">
              <h3 className="text-lg font-semibold mb-2 text-foreground">Avatar Status</h3>
              <div className="flex justify-center gap-4 text-sm">
                <span className={`px-3 py-1 rounded-full ${
                  isAvatarSpeaking 
                    ? 'bg-accent/20 text-accent border border-accent/30' 
                    : 'bg-muted text-muted-foreground'
                }`}>
                  {isAvatarSpeaking ? '🗣️ Speaking' : '😴 Idle'}
                </span>
                <span className={`px-3 py-1 rounded-full ${
                  isListening 
                    ? 'bg-primary/20 text-primary border border-primary/30' 
                    : 'bg-muted text-muted-foreground'
                }`}>
                  {isListening ? '👂 Listening' : '🔇 Not Listening'}
                </span>
              </div>
            </Card>
          </div>

          {/* Chat Section */}
          <Card className="h-[600px] glass-morphism">
            <ChatInterface
              messages={messages}
              onSendMessage={handleSendMessage}
              isAvatarSpeaking={isAvatarSpeaking}
              isListening={isListening}
              onToggleListening={handleToggleListening}
            />
          </Card>
        </div>

        {/* Features Info */}
        <div className="mt-12 grid md:grid-cols-3 gap-6">
          {[
            {
              title: "Smart Conversations",
              description: "AI-powered responses that understand context and provide engaging dialogue",
              icon: "🧠"
            },
            {
              title: "Voice Interaction",
              description: "Speak naturally and get voice responses for immersive conversation",
              icon: "🎙️"
            },
            {
              title: "3D Visualization",
              description: "Interactive 3D avatar with realistic animations and expressions",
              icon: "🎭"
            }
          ].map((feature, index) => (
            <Card key={index} className="p-6 glass-morphism text-center hover:neon-glow transition-all duration-300">
              <div className="text-3xl mb-3">{feature.icon}</div>
              <h3 className="text-lg font-semibold mb-2 text-foreground">{feature.title}</h3>
              <p className="text-sm text-muted-foreground">{feature.description}</p>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}