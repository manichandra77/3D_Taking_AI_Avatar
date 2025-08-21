# 3D Talking Avatar with Next.js

A professional interactive web application featuring a 3D talking avatar built with Next.js, React Three Fiber, and modern web technologies. The avatar echoes user messages with synchronized animations and text-to-speech functionality.

## 📸 Screenshots

<img width="1920" height="1080" alt="Screenshot (189)" src="https://github.com/user-attachments/assets/0e9ddb3e-af5e-4865-97d2-a0cd51be340c" />
<img width="1920" height="1080" alt="Screenshot (190)" src="https://github.com/user-attachments/assets/b501b7cb-83fe-49c9-8b55-546a7495c287" />
<img width="1920" height="1080" alt="Screenshot (191)" src="https://github.com/user-attachments/assets/3dfd1295-d134-494c-a42e-a0f402302f80" />
<img width="1920" height="1080" alt="Screenshot (192)" src="https://github.com/user-attachments/assets/c55ccefc-5270-4ff4-a9fa-c3d877b66a44" />
<img width="1920" height="1080" alt="Screenshot (193)" src="https://github.com/user-attachments/assets/eaeb43d1-c136-4652-b540-85e7f1718766" />

## 🚀 Features

### Core Functionality
- **Interactive 3D Avatar**: Fully animated 3D character with realistic movements
- **Text-to-Speech**: Integrated Web Speech API for audible responses
- **Real-time Chat Interface**: Professional chat UI with message history
- **Speech Recognition**: Optional voice input using Web Speech API

### 3D Avatar Animations
- **Idle Breathing**: Subtle breathing animation when not speaking
- **Talking Animation**: Synchronized mouth movements during speech
- **Blinking**: Realistic eye blinking at random intervals
- **Head Movement**: Natural head gestures while speaking
- **Interactive Controls**: Orbit controls for 3D navigation

### User Experience
- **Responsive Design**: Optimized for desktop, tablet, and mobile devices
- **Loading States**: Smooth loading animations and user feedback
- **Professional UI**: Modern dark theme with vibrant accent colors
- **Accessibility**: Keyboard navigation and screen reader support

## 🛠️ Tech Stack

- **Framework**: Next.js 13.5.1
- **Frontend**: React 18.2.0 with TypeScript
- **3D Rendering**: React Three Fiber & Drei
- **3D Library**: Three.js
- **Styling**: Tailwind CSS with shadcn/ui components
- **Icons**: Lucide React
- **Speech**: Web Speech API (Text-to-Speech & Speech Recognition)

## 📋 Prerequisites

- Node.js 16.x or higher
- npm or yarn package manager
- Modern web browser with WebGL support

## 🚀 Getting Started

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/manichandra77/3D_Taking_AI_Avatar
   cd 3d-talking-avatar
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

### Build for Production

```bash
# Build the application
npm run build

# Start production server
npm start
```

## 🎮 Usage

### Basic Interaction
1. **Type a message** in the chat input field
2. **Click Send** or press Enter to submit
3. **Watch the avatar** animate and speak your message
4. **Listen** to the text-to-speech output

### Voice Input (Optional)
1. **Click the microphone icon** to start voice recognition
2. **Speak your message** clearly
3. **The text will appear** in the input field automatically
4. **Submit** to have the avatar repeat it

## 🏗️ Project Structure

```
├── app/
│   ├── globals.css          # Global styles and Tailwind configuration
│   ├── layout.tsx           # Root layout with metadata
│   └── page.tsx             # Main application page
├── components/
│   ├── Avatar3D.tsx         # 3D avatar component with animations
│   ├── ChatInterface.tsx    # Chat UI and message handling
│   └── ui/                  # shadcn/ui components
├── lib/
│   └── utils.ts             # Utility functions
├── types/
│   └── speech.d.ts          # TypeScript definitions for Speech API
├── package.json             # Dependencies and scripts
├── tailwind.config.ts       # Tailwind CSS configuration
├── tsconfig.json            # TypeScript configuration
└── next.config.js           # Next.js configuration
```

## 🎨 Customization

### Chat Interface
Customize the chat UI in `components/ChatInterface.tsx`:
- **Theme**: Modify colors and styling
- **Layout**: Adjust message bubble appearance
- **Features**: Add new functionality like message persistence

### Styling
Update the visual design:
- **Colors**: Modify Tailwind color scheme in `tailwind.config.ts`
- **Typography**: Change fonts in `app/layout.tsx`
- **Animations**: Adjust CSS animations in `app/globals.css`

## 🔧 Configuration

### Text-to-Speech Settings
Adjust speech parameters in `app/page.tsx`:
```typescript
const utterance = new SpeechSynthesisUtterance(text);
utterance.rate = 0.9;      // Speech speed (0.1 - 10)
utterance.pitch = 1.1;     // Voice pitch (0 - 2)
utterance.volume = 0.8;    // Volume level (0 - 1)
```

## 🌐 Browser Compatibility

### Supported Browsers
- **Chrome**: 80+ (Full support)
- **Firefox**: 75+ (Full support)
- **Safari**: 14+ (Limited speech recognition)
- **Edge**: 80+ (Full support)

### Required Features
- WebGL 2.0 support for 3D rendering
- Web Speech API for text-to-speech
- ES6+ JavaScript support

## 🚨 Troubleshooting

### Common Issues

**3D Avatar not loading**
- Ensure WebGL is enabled in your browser
- Check browser console for Three.js errors
- Verify all dependencies are installed correctly

**Text-to-Speech not working**
- Check if Web Speech API is supported in your browser
- Ensure audio is not muted
- Try different browsers (Chrome has best support)

**Speech Recognition not available**
- Feature may not be supported in all browsers
- Requires HTTPS in production environments
- Check microphone permissions

### Performance Issues
- **Reduce 3D quality**: Lower geometry complexity in Avatar3D component
- **Disable animations**: Comment out animation loops for better performance
- **Optimize materials**: Use simpler materials with less shininess

## 📝 Development Notes

### State Management
The application uses React's built-in state management:
- `useState` for component-level state
- `useEffect` for side effects and lifecycle management
- `useRef` for DOM references and persistent values

### Animation System
3D animations are handled using:
- `useFrame` hook from React Three Fiber
- Custom animation state management
- Smooth interpolation for natural movements

### Code Quality
- **TypeScript**: Full type safety throughout the application
- **ESLint**: Code linting with Next.js recommended rules
- **Component Structure**: Clean separation of concerns
- **Performance**: Optimized rendering and state updates
