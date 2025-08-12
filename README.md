# AI Interaction Prototype - Frontend UI

A beautiful, production-ready React frontend inspired by leading AI platforms like OpenAI Playground, Claude AI, and Hugging Face Spaces. This prototype combines the best features from multiple AI tools into a single, polished interface.

## 🚀 Live Demo

[View Live Demo](https://your-demo-url.netlify.app) | [GitHub Repository](https://github.com/yourusername/ai-interaction-prototype)

## 📋 Project Overview

This project was built as a **Frontend & UI/UX Designer Assessment** to demonstrate proficiency in:
- Modern React.js development with TypeScript
- Advanced CSS styling with Tailwind CSS
- Responsive and accessible design principles
- Component-based architecture
- User experience optimization

## ✨ Features

### Core Functionality
- **🤖 Model Selector** - Choose between popular AI models (GPT-4, Claude, Gemini, etc.)
- **✍️ Advanced Prompt Editor** - Rich text editor with template system
- **🎛️ Parameters Panel** - Fine-tune AI settings with interactive sliders
- **💬 Chat Interface** - Real-time conversation with copy/export capabilities
- **🌙 Dark/Light Theme** - Persistent theme toggle with system preference detection
- **📱 Fully Responsive** - Optimized for mobile, tablet, and desktop

### Advanced Features
- **📄 Template System** - Save and load prompt templates with categories
- **📊 Parameter Tooltips** - Helpful explanations for each AI parameter
- **⬇️ Export Functionality** - Download chat history as JSON
- **♿ Accessibility** - ARIA labels, keyboard navigation, focus management
- **🎨 Micro-interactions** - Smooth animations and hover effects

## 🔍 Research & Inspiration

This prototype was inspired by analyzing the following AI platforms:

### OpenAI Playground
- **Adopted**: Parameter sliders, model selection dropdown, clean layout
- **Improved**: Added better visual feedback and mobile responsiveness

### Claude AI (Anthropic)
- **Adopted**: Conversational interface, message formatting
- **Improved**: Enhanced with copy functionality and better accessibility

### Hugging Face Spaces
- **Adopted**: Template system concept, export capabilities
- **Improved**: More intuitive template management and categorization

### Microsoft Copilot Lab
- **Adopted**: Parameter explanations, advanced settings panel
- **Improved**: Better visual design and interactive tooltips

## 🛠️ Tech Stack

- **Frontend**: React 18 with TypeScript
- **Styling**: Tailwind CSS with custom components
- **Icons**: Lucide React
- **Build Tool**: Vite
- **Code Quality**: ESLint, TypeScript strict mode
- **Deployment**: Netlify

## 🎨 Design System

### Color Palette
- **Primary**: Blue gradient (#3B82F6 to #1D4ED8)
- **Secondary**: Purple gradient (#8B5CF6 to #7C3AED)
- **Accent**: Teal (#14B8A6) and Orange (#F97316)
- **Neutral**: Comprehensive gray scale with dark mode support

### Typography
- **Headings**: 120% line height, semibold weight
- **Body**: 150% line height, regular weight
- **UI Elements**: Medium weight for labels

### Spacing
- **Base Unit**: 8px (0.5rem in Tailwind)
- **Consistent Scale**: 4px, 8px, 12px, 16px, 24px, 32px, 48px, 64px

## 🏗️ Architecture

```
src/
├── components/           # Reusable UI components
│   ├── ModelSelector.tsx
│   ├── ParametersPanel.tsx
│   ├── PromptEditor.tsx
│   ├── ChatInterface.tsx
│   └── ThemeToggle.tsx
├── hooks/               # Custom React hooks
│   ├── useTheme.ts
│   └── useLocalStorage.ts
├── data/               # Mock data and types
│   └── mockData.ts
└── App.tsx             # Main application component
```

## 🚀 Getting Started

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/ai-interaction-prototype.git
   cd ai-interaction-prototype
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start development server**
   ```bash
   npm run dev
   ```

4. **Build for production**
   ```bash
   npm run build
   ```

## ♿ Accessibility Features

- **Keyboard Navigation**: Full keyboard support for all interactive elements
- **Screen Reader Support**: Comprehensive ARIA labels and descriptions
- **Focus Management**: Visible focus indicators and logical tab order
- **Color Contrast**: WCAG AA compliant color combinations
- **Responsive Text**: Scalable fonts that work with browser zoom

## 📱 Responsive Design

- **Mobile First**: Optimized for small screens with touch-friendly interfaces
- **Breakpoints**: 
  - Mobile: < 768px
  - Tablet: 768px - 1024px
  - Desktop: > 1024px
- **Flexible Layouts**: CSS Grid and Flexbox for adaptive designs

## 🔮 Future Enhancements

- [ ] Real AI integration with API providers
- [ ] User authentication and saved sessions
- [ ] Advanced prompt history and favorites
- [ ] Collaborative features and sharing
- [ ] Plugin system for custom AI models
- [ ] Advanced export formats (PDF, Word, etc.)

## 📄 License

MIT License - feel free to use this code for your own projects!

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

---

**Built with ❤️ by [Your Name] as part of the Frontend & UI/UX Designer Assessment**