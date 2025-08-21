import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card } from '@/components/ui/card';
import { Send, Mic, MicOff } from 'lucide-react';

interface Message {
  id: string;
  text: string;
  isUser: boolean;
  timestamp: Date;
}

interface ChatInterfaceProps {
  messages: Message[];
  onSendMessage: (message: string) => void;
  isAvatarSpeaking: boolean;
  isListening: boolean;
  onToggleListening: () => void;
}

export default function ChatInterface({
  messages,
  onSendMessage,
  isAvatarSpeaking,
  isListening,
  onToggleListening
}: ChatInterfaceProps) {
  const [inputValue, setInputValue] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (inputValue.trim() && !isAvatarSpeaking) {
      onSendMessage(inputValue.trim());
      setInputValue('');
    }
  };

  return (
    <div className="flex flex-col h-full">
      {/* Chat Messages */}
      <div className="flex-1 overflow-y-auto space-y-4 p-4">
        {messages.length === 0 ? (
          <div className="text-center text-muted-foreground">
            <p className="text-lg">👋 Hello! I'm your AI avatar.</p>
            <p className="text-sm mt-2">Type a message and I'll repeat it back to you!</p>
          </div>
        ) : (
          messages.map((message) => (
            <div
              key={message.id}
              className={`flex ${message.isUser ? 'justify-end' : 'justify-start'}`}
            >
              <Card className={`max-w-xs lg:max-w-md p-3 glass-morphism ${
                message.isUser
                  ? 'bg-gradient-primary text-primary-foreground'
                  : 'bg-gradient-accent text-accent-foreground'
              }`}>
                <p className="text-sm">{message.text}</p>
                <p className="text-xs opacity-70 mt-1">
                  {message.timestamp.toLocaleTimeString()}
                </p>
              </Card>
            </div>
          ))
        )}
        
        {/* Typing Indicator */}
        {isAvatarSpeaking && (
          <div className="flex justify-start">
            <Card className="p-3 glass-morphism bg-gradient-accent">
              <div className="flex space-x-1">
                <div className="w-2 h-2 bg-accent rounded-full typing-indicator" style={{ animationDelay: '0ms' }}></div>
                <div className="w-2 h-2 bg-accent rounded-full typing-indicator" style={{ animationDelay: '160ms' }}></div>
                <div className="w-2 h-2 bg-accent rounded-full typing-indicator" style={{ animationDelay: '320ms' }}></div>
              </div>
            </Card>
          </div>
        )}
      </div>

      {/* Input Area */}
      <div className="p-4 border-t border-border/20">
        <form onSubmit={handleSubmit} className="flex gap-3">
          <Input
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            placeholder="Type your message..."
            disabled={isAvatarSpeaking}
            className="chat-input flex-1 bg-secondary/50 text-foreground placeholder:text-muted-foreground"
          />
          
          <Button
            type="button"
            onClick={onToggleListening}
            variant="outline"
            size="icon"
            className={`glass-morphism transition-all ${
              isListening 
                ? 'bg-accent text-accent-foreground neon-glow' 
                : 'hover:bg-accent/10 hover:border-accent/30'
            }`}
          >
            {isListening ? <Mic className="h-4 w-4" /> : <MicOff className="h-4 w-4" />}
          </Button>
          
          <Button
            type="submit"
            disabled={!inputValue.trim() || isAvatarSpeaking}
            className="bg-gradient-primary hover:opacity-90 transition-all disabled:opacity-50"
          >
            <Send className="h-4 w-4" />
          </Button>
        </form>
      </div>
    </div>
  );
}