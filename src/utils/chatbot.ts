// Simple chatbot responses - can be extended with API integration later
const responses = [
  // Greetings
  {
    patterns: ['hello', 'hi', 'hey', 'greetings', 'good morning', 'good afternoon', 'good evening'],
    responses: [
      "Hello! I'm your AI avatar assistant. How can I help you today?",
      "Hi there! Great to see you. What would you like to chat about?",
      "Hey! I'm here and ready to chat. What's on your mind?",
      "Greetings! I'm excited to talk with you. How are you doing?"
    ]
  },
  // How are you
  {
    patterns: ['how are you', 'how do you feel', 'are you okay', 'whats up'],
    responses: [
      "I'm doing great! Thanks for asking. How are you feeling today?",
      "I'm fantastic! As an AI, I'm always ready to chat. How about you?",
      "I'm wonderful! Every conversation is exciting for me. What's new with you?",
      "I'm excellent! I love meeting new people. Tell me about yourself!"
    ]
  },
  // About AI/Avatar
  {
    patterns: ['what are you', 'who are you', 'tell me about yourself', 'what can you do'],
    responses: [
      "I'm an AI-powered 3D avatar! I can chat with you, understand speech, and respond with voice synthesis. I love having conversations!",
      "I'm your friendly AI avatar assistant. I can talk, listen, and help you with various topics. What would you like to explore?",
      "I'm a 3D AI avatar designed to have natural conversations with you. I combine visual, text, and voice interaction!",
      "I'm an intelligent avatar that can see, hear, and speak! I'm here to make our conversation as engaging as possible."
    ]
  },
  // Capabilities
  {
    patterns: ['can you hear me', 'do you understand', 'voice', 'speech'],
    responses: [
      "Yes! I can hear and understand your voice perfectly. Try speaking to me using the microphone button!",
      "Absolutely! I have voice recognition capabilities. Feel free to speak instead of typing!",
      "I can both hear your voice and speak back to you. It makes our conversation much more natural!",
      "My speech recognition is active! You can talk to me directly and I'll respond with my voice."
    ]
  },
  // Fun topics
  {
    patterns: ['joke', 'funny', 'laugh', 'humor'],
    responses: [
      "Why don't AI avatars ever get tired? Because we're always powered up! 😄",
      "What do you call an AI that can sing? A digital diva! 🎤",
      "I'd tell you a construction joke, but I'm still working on it! 🔨",
      "Why did the robot go to therapy? It had too many bytes of emotional baggage! 🤖"
    ]
  },
  // Technology
  {
    patterns: ['technology', 'future', 'ai', 'artificial intelligence', '3d'],
    responses: [
      "Technology is amazing! I'm built with React Three Fiber for 3D graphics and Web Speech APIs for voice interaction.",
      "The future of AI-human interaction is so exciting! We're moving towards more natural, immersive experiences.",
      "3D avatars like me represent the next step in human-computer interaction. It's much more engaging than text alone!",
      "AI technology is evolving rapidly. Soon, conversations like ours will be even more natural and helpful!"
    ]
  },
  // Goodbye
  {
    patterns: ['bye', 'goodbye', 'see you later', 'farewell', 'exit', 'quit'],
    responses: [
      "Goodbye! It was wonderful chatting with you. Come back anytime!",
      "See you later! I'll be here whenever you want to chat again.",
      "Farewell! Thanks for the great conversation. Take care!",
      "Bye for now! I hope we can talk again soon. Have a great day!"
    ]
  }
];

const defaultResponses = [
  "That's interesting! Can you tell me more about that?",
  "I see what you mean. What are your thoughts on this?",
  "That's a great point! I'd love to hear more of your perspective.",
  "Fascinating! How did you come to think about this?",
  "I find that really intriguing. What else would you like to discuss?",
  "That's something worth exploring further. What's your experience with this?",
  "I appreciate you sharing that with me. What would you like to talk about next?",
  "Thank you for telling me about this. I'm here to listen and chat!"
];

export function generateResponse(userInput: string): string {
  const input = userInput.toLowerCase().trim();
  
  // Find matching pattern
  for (const responseGroup of responses) {
    for (const pattern of responseGroup.patterns) {
      if (input.includes(pattern)) {
        const randomIndex = Math.floor(Math.random() * responseGroup.responses.length);
        return responseGroup.responses[randomIndex];
      }
    }
  }
  
  // Return default response if no pattern matches
  const randomIndex = Math.floor(Math.random() * defaultResponses.length);
  return defaultResponses[randomIndex];
}