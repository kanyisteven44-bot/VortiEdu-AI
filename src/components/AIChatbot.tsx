import { useState, useRef, useEffect } from 'react';
import { X, Send, Bot, User, Minimize2, Maximize2, Sparkles } from 'lucide-react';
import { Card, Button } from './ui';

interface Message {
  id: string;
  content: string;
  role: 'user' | 'assistant';
  timestamp: Date;
}

interface SuggestedQuestion {
  text: string;
  category: string;
}

const suggestedQuestions: SuggestedQuestion[] = [
  { text: 'How can I improve student attendance?', category: 'Analytics' },
  { text: 'Show me the fee collection trend', category: 'Reports' },
  { text: 'Which students need attention?', category: 'Performance' },
  { text: 'Generate a performance report', category: 'Reports' },
];

const aiResponses: Record<string, string> = {
  'attendance': `Based on the data analysis:

1. **Identify Patterns**: Students with attendance below 85% often struggle academically. Focus on early intervention.

2. **Communication**: Send automated notifications to parents when attendance drops below the threshold.

3. **Incentives**: Implement a rewards system for students with 95%+ attendance.

4. **Root Cause Analysis**: Analyze reasons for absences. Common causes include:
   - Health issues
   - Transportation problems
   - Family circumstances

5. **Teacher Engagement**: Assign mentors to students with chronic absence.`,

  'fee collection': `Here's the fee collection analysis:

📊 **Current Collection Rate**: 72%
📈 **This Month**: KSh 2.3M collected out of KSh 3.2M expected

**Key Insights**:
- M-Pesa payments account for 65% of collections
- 45 students have pending payments
- Average collection time: 15 days after invoice

**Recommendations**:
1. Send fee reminders 5 days before due date
2. Offer flexible payment plans for struggling families
3. Consider early payment discounts (2-5%

**Projected**: If current trend continues, you'll reach 90% collection by end of term.`,

  'students need attention': `Based on performance analytics, here are students requiring attention:

🔴 **High Priority** (At Risk):
- John Kamau (Grade 5A): Math scores dropped 15%
- Mary Njeri (Grade 4B): Attendance at 72%

🟡 **Medium Priority** (Warning):
- Peter Otieno (Grade 6A): Consistent decline in Science
- Grace Wanjiku (Grade 5B): Missing assignments

**Recommended Actions**:
1. Schedule parent-teacher meetings
2. Assign peer tutoring support
3. Extra coaching sessions for weak subjects
4. Weekly progress tracking`,

  'performance report': `📊 Student Performance Report Generated

**Summary**:
- Average class performance: 78.5%
- Top performer: Grade 5A (Average: 85%)
- Subjects needing focus: Mathematics (72%), Kiswahili (70%)

**Grade Distribution**:
- A: 23% of students
- B: 35% of students
- C: 30% of students
- Below C: 12% of students

**Trend Analysis**:
- ↑ 5% improvement in English
- ↓ 3% decline in Mathematics
- → Stable performance in Sciences

**Action Items**:
1. Mathematics intervention program needed
2. Peer learning groups for low performers
3. Recognition for top achievers

Would you like me to export this report?`,
};

export default function AIChatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [isMinimized, setIsMinimized] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      content: "Hello! I'm VortiEdu AI Assistant. I can help you with:\n\n• Student performance analysis\n• Attendance insights\n• Fee collection trends\n• Report generation\n• Academic recommendations\n\nHow can I assist you today?",
      role: 'assistant',
      timestamp: new Date(),
    },
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const getAIResponse = (userMessage: string): string => {
    const lowerMessage = userMessage.toLowerCase();

    if (lowerMessage.includes('attendance')) {
      return aiResponses['attendance'];
    } else if (lowerMessage.includes('fee') || lowerMessage.includes('collection')) {
      return aiResponses['fee collection'];
    } else if (lowerMessage.includes('attention') || lowerMessage.includes('risk') || lowerMessage.includes('struggling')) {
      return aiResponses['students need attention'];
    } else if (lowerMessage.includes('report') || lowerMessage.includes('performance')) {
      return aiResponses['performance report'];
    } else if (lowerMessage.includes('hello') || lowerMessage.includes('hi')) {
      return "Hello! How can I help you today? I can assist with student analytics, attendance, fees, and report generation.";
    } else if (lowerMessage.includes('thank')) {
      return "You're welcome! Feel free to ask if you need anything else.";
    } else {
      return `I understand you're asking about "${userMessage}". Let me analyze the data and provide insights...

Based on the current system data:
- I can help you analyze specific metrics
- Generate customized reports
- Identify trends and patterns

Could you be more specific about what you'd like to know? For example:
- "Show me attendance trends for Grade 5"
- "Which students have fee balances?”
- "Compare performance across subjects"`;
    }
  };

  const handleSend = () => {
    if (!input.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      content: input,
      role: 'user',
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInput('');
    setIsTyping(true);

    // Simulate AI thinking
    setTimeout(() => {
      const aiResponse: Message = {
        id: (Date.now() + 1).toString(),
        content: getAIResponse(input),
        role: 'assistant',
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, aiResponse]);
      setIsTyping(false);
    }, 1500);
  };

  const handleSuggestion = (question: string) => {
    setInput(question);
    setTimeout(handleSend, 100);
  };

  if (!isOpen) {
    return (
      <button
        onClick={() => setIsOpen(true)}
        className="fixed bottom-6 right-6 w-14 h-14 bg-gradient-to-br from-primary-600 to-accent-600 rounded-full shadow-lg flex items-center justify-center text-white hover:scale-110 transition-transform z-50"
      >
        <Bot size={24} />
        <span className="absolute -top-1 -right-1 w-4 h-4 bg-success-500 rounded-full border-2 border-white"></span>
      </button>
    );
  }

  return (
    <div
      className={`fixed right-6 z-50 transition-all duration-300 ${
        isMinimized
          ? 'bottom-6'
          : 'bottom-6'
      }`}
    >
      <Card className={`shadow-2xl overflow-hidden ${isMinimized ? 'h-auto' : 'h-[500px] max-h-[80vh]'} w-80 sm:w-96`}>
        {/* Header */}
        <div className="bg-gradient-to-r from-primary-600 to-accent-600 p-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center">
              <Bot size={20} className="text-white" />
            </div>
            <div>
              <h3 className="font-semibold text-white">VortiEdu AI</h3>
              <p className="text-xs text-white/70">Always here to help</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={() => setIsMinimized(!isMinimized)}
              className="p-1.5 hover:bg-white/20 rounded-lg transition-colors"
            >
              {isMinimized ? <Maximize2 size={16} className="text-white" /> : <Minimize2 size={16} className="text-white" />}
            </button>
            <button
              onClick={() => setIsOpen(false)}
              className="p-1.5 hover:bg-white/20 rounded-lg transition-colors"
            >
              <X size={16} className="text-white" />
            </button>
          </div>
        </div>

        {!isMinimized && (
          <>
            {/* Messages */}
            <div className="h-64 sm:h-80 overflow-y-auto p-4 space-y-4">
              {messages.map((message) => (
                <div
                  key={message.id}
                  className={`flex ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-[85%] rounded-2xl px-4 py-2 ${
                      message.role === 'user'
                        ? 'bg-primary-600 text-white rounded-br-md'
                        : 'bg-gray-100 text-gray-800 rounded-bl-md'
                    }`}
                  >
                    {message.role === 'assistant' && (
                      <div className="flex items-center gap-2 mb-1">
                        <Sparkles size={12} className="text-accent-500" />
                        <span className="text-xs font-medium text-accent-600">AI Assistant</span>
                      </div>
                    )}
                    <p className="text-sm whitespace-pre-line">{message.content}</p>
                    <p className={`text-xs mt-1 ${message.role === 'user' ? 'text-white/70' : 'text-gray-400'}`}>
                      {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </p>
                  </div>
                </div>
              ))}
              {isTyping && (
                <div className="flex justify-start">
                  <div className="bg-gray-100 rounded-2xl rounded-bl-md px-4 py-3">
                    <div className="flex items-center gap-1">
                      <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                      <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                      <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                    </div>
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Suggested Questions */}
            {messages.length === 1 && (
              <div className="px-4 pb-2">
                <p className="text-xs text-gray-500 mb-2">Suggested questions:</p>
                <div className="flex flex-wrap gap-2">
                  {suggestedQuestions.slice(0, 3).map((q, i) => (
                    <button
                      key={i}
                      onClick={() => handleSuggestion(q.text)}
                      className="text-xs px-2 py-1 bg-primary-50 text-primary-600 rounded-full hover:bg-primary-100 transition-colors"
                    >
                      {q.text.length > 25 ? q.text.substring(0, 25) + '...' : q.text}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Input */}
            <div className="p-4 border-t border-gray-100">
              <div className="flex items-center gap-2">
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && handleSend()}
                  placeholder="Ask me anything..."
                  className="flex-1 px-4 py-2 bg-gray-50 border border-gray-200 rounded-full text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
                />
                <button
                  onClick={handleSend}
                  disabled={!input.trim()}
                  className="w-10 h-10 bg-primary-600 rounded-full flex items-center justify-center text-white hover:bg-primary-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <Send size={18} />
                </button>
              </div>
            </div>
          </>
        )}
      </Card>
    </div>
  );
}
