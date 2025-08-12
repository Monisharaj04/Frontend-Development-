export interface Model {
  id: string;
  name: string;
  provider: string;
  description: string;
}

export interface Template {
  id: string;
  name: string;
  content: string;
  category: string;
}

export interface Parameter {
  id: string;
  name: string;
  value: number;
  min: number;
  max: number;
  step: number;
  description: string;
}

export const mockModels: Model[] = [
  {
    id: 'gpt-4-turbo',
    name: 'GPT-4 Turbo',
    provider: 'OpenAI',
    description: 'Most capable model with improved instruction following and JSON mode'
  },
  {
    id: 'gpt-4',
    name: 'GPT-4',
    provider: 'OpenAI',
    description: 'More capable than any GPT-3.5 model, able to do more complex tasks'
  },
  {
    id: 'gpt-3.5-turbo',
    name: 'GPT-3.5 Turbo',
    provider: 'OpenAI',
    description: 'Fast and efficient model for many simple tasks'
  },
  {
    id: 'claude-3-opus',
    name: 'Claude 3 Opus',
    provider: 'Anthropic',
    description: 'Most powerful model for highly complex tasks'
  },
  {
    id: 'claude-3-sonnet',
    name: 'Claude 3 Sonnet',
    provider: 'Anthropic',
    description: 'Ideal balance of intelligence and speed'
  },
  {
    id: 'gemini-pro',
    name: 'Gemini Pro',
    provider: 'Google',
    description: 'Multimodal capabilities with strong reasoning'
  },
  {
    id: 'llama-2-70b',
    name: 'Llama 2 70B',
    provider: 'Meta',
    description: 'Open source model with strong performance'
  }
];

export const mockTemplates: Template[] = [
  {
    id: 'creative-writing',
    name: 'Creative Writing',
    category: 'Writing',
    content: 'Write a creative story about [TOPIC]. Make it engaging and include vivid descriptions. The story should be approximately [LENGTH] words long and target [AUDIENCE].'
  },
  {
    id: 'code-review',
    name: 'Code Review',
    category: 'Programming',
    content: 'Please review the following code for:\n- Bugs and potential issues\n- Performance improvements\n- Code style and best practices\n- Security concerns\n\n```\n[CODE_HERE]\n```'
  },
  {
    id: 'email-professional',
    name: 'Professional Email',
    category: 'Business',
    content: 'Compose a professional email with the following details:\n- To: [RECIPIENT]\n- Subject: [SUBJECT]\n- Purpose: [PURPOSE]\n- Tone: [FORMAL/FRIENDLY]\n\nKey points to include:\n- [POINT_1]\n- [POINT_2]\n- [POINT_3]'
  },
  {
    id: 'data-analysis',
    name: 'Data Analysis',
    category: 'Analytics',
    content: 'Analyze the following data and provide insights:\n\nData: [DATA_HERE]\n\nPlease provide:\n1. Summary statistics\n2. Key trends and patterns\n3. Actionable recommendations\n4. Potential limitations of the analysis'
  },
  {
    id: 'learning-plan',
    name: 'Learning Plan',
    category: 'Education',
    content: 'Create a comprehensive learning plan for [SKILL/SUBJECT]. I have [CURRENT_LEVEL] experience and want to reach [TARGET_LEVEL]. I can dedicate [TIME_AVAILABLE] per day/week to learning.\n\nPlease include:\n- Learning objectives\n- Recommended resources\n- Timeline with milestones\n- Practice exercises'
  },
  {
    id: 'brainstorming',
    name: 'Brainstorming Session',
    category: 'Creative',
    content: 'Let\'s brainstorm ideas for [PROJECT/PROBLEM]. Please generate creative and innovative solutions considering:\n\n- Budget: [BUDGET]\n- Timeline: [TIMELINE]\n- Target audience: [AUDIENCE]\n- Constraints: [CONSTRAINTS]\n\nProvide at least 10 diverse ideas with brief explanations.'
  }
];

export const mockParameters: Parameter[] = [
  {
    id: 'temperature',
    name: 'Temperature',
    value: 0.7,
    min: 0,
    max: 2,
    step: 0.1,
    description: 'Controls randomness: lower values for focused responses, higher for creative ones'
  },
  {
    id: 'max-tokens',
    name: 'Max Tokens',
    value: 1000,
    min: 1,
    max: 4000,
    step: 50,
    description: 'Maximum number of tokens in the response'
  },
  {
    id: 'top-p',
    name: 'Top-p',
    value: 1,
    min: 0,
    max: 1,
    step: 0.05,
    description: 'Nucleus sampling: considers only tokens with cumulative probability up to p'
  },
  {
    id: 'frequency-penalty',
    name: 'Frequency Penalty',
    value: 0,
    min: -2,
    max: 2,
    step: 0.1,
    description: 'Penalizes frequent tokens to reduce repetition'
  },
  {
    id: 'presence-penalty',
    name: 'Presence Penalty',
    value: 0,
    min: -2,
    max: 2,
    step: 0.1,
    description: 'Penalizes tokens based on their presence in the text so far'
  }
];

export const generateMockResponse = (prompt: string, delay: number = 1500): Promise<string> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      const responses = [
        `Based on your prompt "${prompt.substring(0, 50)}${prompt.length > 50 ? '...' : ''}", here's my analysis:\n\nThis is a comprehensive response that demonstrates various AI capabilities including reasoning, creativity, and structured thinking. The response adapts to the context and provides relevant insights.\n\nKey points:\n• Contextual understanding\n• Structured reasoning\n• Practical applications\n\nWould you like me to elaborate on any specific aspect?`,
        
        `Thank you for your interesting prompt about "${prompt.substring(0, 30)}${prompt.length > 30 ? '...' : ''}". Let me break this down:\n\n1. **Analysis**: The topic you've raised touches on several important concepts that deserve careful consideration.\n\n2. **Insights**: From my perspective, this involves multiple layers of complexity that we should address systematically.\n\n3. **Recommendations**: Based on this analysis, I would suggest focusing on the most impactful aspects first.\n\nWhat specific area would you like to explore further?`,
        
        `I find your prompt "${prompt.substring(0, 40)}${prompt.length > 40 ? '...' : ''}" quite thought-provoking. Here's my detailed response:\n\nThis question highlights the intersection of theory and practice in a way that requires both analytical thinking and creative problem-solving. The implications extend beyond the immediate scope to influence broader considerations.\n\nSome practical next steps might include:\n- Further research into related areas\n- Implementation planning\n- Stakeholder consultation\n\nHow would you like to proceed with this exploration?`
      ];
      
      const randomResponse = responses[Math.floor(Math.random() * responses.length)];
      resolve(randomResponse);
    }, delay);
  });
};