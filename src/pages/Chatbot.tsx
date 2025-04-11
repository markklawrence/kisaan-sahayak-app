
import React, { useState, useRef, useEffect } from "react";
import { useLanguage } from "@/contexts/LanguageContext";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useAuth } from "@/contexts/AuthContext";
import { useToast } from "@/components/ui/use-toast";
import Navbar from "@/components/Navbar";
import { Send, Mic, PauseCircle } from "lucide-react";

// Example response data for the chatbot
const botResponses = {
  "wheat": "For wheat cultivation, the ideal sowing time is between October and December. Ensure proper irrigation at critical stages. Recommended varieties include HD-2967, HD-3086, and PBW-550.",
  "rice": "Rice cultivation requires proper water management. Transplant seedlings when they are 20-25 days old. Use SRI method for better yield. Popular varieties include IR-36, MTU-7029, and Pusa Basmati.",
  "fertilizer": "Apply balanced fertilizers based on soil test results. For most crops, NPK ratio of 4:2:1 is recommended. Consider using organic fertilizers like vermicompost for sustainable farming.",
  "pest": "Integrated Pest Management (IPM) is recommended. Use neem-based pesticides for organic control. Monitor your field regularly for early detection. Biological control agents like Trichogramma are effective.",
  "water": "Drip irrigation and sprinkler systems can save 30-50% water compared to flood irrigation. Consider rainwater harvesting structures. Mulching helps retain soil moisture.",
  "market": "Check the e-NAM (National Agriculture Market) platform for current prices. Consider forming or joining Farmer Producer Organizations for better market access. Store produce when prices are low if possible."
};

interface Message {
  id: number;
  text: string;
  sender: 'user' | 'bot';
  timestamp: Date;
}

// Sample frequently asked questions
const faqs = [
  "What's the best time to plant wheat?",
  "How to deal with pests in rice?",
  "Which fertilizer should I use for my crops?",
  "How can I get better prices for my produce?",
  "What government schemes are available for irrigation?"
];

const Chatbot = () => {
  const { t } = useLanguage();
  const { user } = useAuth();
  const { toast } = useToast();
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 1,
      text: `Hello ${user?.name || 'farmer'}! I'm your farming assistant. How can I help you today?`,
      sender: 'bot',
      timestamp: new Date()
    }
  ]);
  const [input, setInput] = useState('');
  const [isRecording, setIsRecording] = useState(false);
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  
  // Auto-scroll to the bottom when new messages appear
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);
  
  const handleSend = () => {
    if (!input.trim()) return;
    
    // Add user message
    const userMessage: Message = {
      id: messages.length + 1,
      text: input,
      sender: 'user',
      timestamp: new Date()
    };
    
    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsTyping(true);
    
    // Simulate bot thinking and typing
    setTimeout(() => {
      // Generate bot response
      let botResponse = "I don't have information about that yet. Please ask something about crop cultivation, fertilizers, pest management, water management, or market prices.";
      
      // Check for keywords in the user's message
      const userText = input.toLowerCase();
      if (userText.includes('wheat')) {
        botResponse = botResponses.wheat;
      } else if (userText.includes('rice')) {
        botResponse = botResponses.rice;
      } else if (userText.includes('fertilizer') || userText.includes('manure')) {
        botResponse = botResponses.fertilizer;
      } else if (userText.includes('pest') || userText.includes('insect') || userText.includes('disease')) {
        botResponse = botResponses.pest;
      } else if (userText.includes('water') || userText.includes('irrigation')) {
        botResponse = botResponses.water;
      } else if (userText.includes('market') || userText.includes('price') || userText.includes('sell')) {
        botResponse = botResponses.market;
      }
      
      const botMessage: Message = {
        id: messages.length + 2,
        text: botResponse,
        sender: 'bot',
        timestamp: new Date()
      };
      
      setIsTyping(false);
      setMessages(prev => [...prev, botMessage]);
    }, 1500);
  };
  
  const handleInputKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      handleSend();
    }
  };
  
  const handleFaqClick = (faq: string) => {
    setInput(faq);
  };
  
  const toggleRecording = () => {
    if (isRecording) {
      setIsRecording(false);
      toast({
        title: "Voice recording stopped",
        description: "Processing your question...",
      });
      
      // Simulate voice recognition
      setTimeout(() => {
        setInput("What's the best time to plant wheat?");
      }, 1000);
    } else {
      setIsRecording(true);
      toast({
        title: "Voice recording started",
        description: "Speak clearly into your microphone...",
      });
    }
  };
  
  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      
      <main className="container px-4 py-6">
        <h1 className="text-2xl font-bold mb-2">{t('chatbot')}</h1>
        <p className="text-gray-600 mb-6">
          Ask any farming related questions to get expert advice
        </p>
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Chat Area */}
          <div className="lg:col-span-2">
            <Card className="h-[calc(100vh-220px)] flex flex-col">
              <CardContent className="flex-1 flex flex-col h-full p-0">
                {/* Messages Container */}
                <div className="flex-1 overflow-y-auto p-4">
                  {messages.map(message => (
                    <div
                      key={message.id}
                      className={`mb-4 flex ${
                        message.sender === 'user' ? 'justify-end' : 'justify-start'
                      }`}
                    >
                      <div
                        className={`max-w-[80%] rounded-lg px-4 py-2 ${
                          message.sender === 'user'
                            ? 'bg-kisaan-primary text-white'
                            : 'bg-gray-100 text-gray-800'
                        }`}
                      >
                        <p>{message.text}</p>
                        <p className="text-xs opacity-70 mt-1 text-right">
                          {message.timestamp.toLocaleTimeString([], { 
                            hour: '2-digit', 
                            minute: '2-digit'
                          })}
                        </p>
                      </div>
                    </div>
                  ))}
                  
                  {isTyping && (
                    <div className="mb-4 flex justify-start">
                      <div className="max-w-[80%] rounded-lg px-4 py-2 bg-gray-100">
                        <div className="flex space-x-1">
                          <div className="w-2 h-2 rounded-full bg-gray-400 animate-bounce" style={{ animationDelay: '0ms' }}></div>
                          <div className="w-2 h-2 rounded-full bg-gray-400 animate-bounce" style={{ animationDelay: '150ms' }}></div>
                          <div className="w-2 h-2 rounded-full bg-gray-400 animate-bounce" style={{ animationDelay: '300ms' }}></div>
                        </div>
                      </div>
                    </div>
                  )}
                  
                  <div ref={messagesEndRef} />
                </div>
                
                {/* Input Area */}
                <div className="p-4 border-t">
                  <div className="flex items-center">
                    <Button
                      variant="ghost"
                      size="icon"
                      className="h-10 w-10 rounded-full"
                      onClick={toggleRecording}
                    >
                      {isRecording ? (
                        <PauseCircle className="h-6 w-6 text-red-500" />
                      ) : (
                        <Mic className="h-6 w-6" />
                      )}
                    </Button>
                    <Input
                      placeholder="Type your question..."
                      value={input}
                      onChange={(e) => setInput(e.target.value)}
                      onKeyDown={handleInputKeyDown}
                      className="flex-1 mx-2"
                    />
                    <Button
                      variant="default"
                      size="icon"
                      onClick={handleSend}
                      className="h-10 w-10 rounded-full bg-kisaan-primary hover:bg-kisaan-secondary"
                      disabled={!input.trim()}
                    >
                      <Send className="h-5 w-5" />
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
          
          {/* Suggested Questions */}
          <div className="lg:col-span-1">
            <Card>
              <CardContent className="pt-6">
                <h3 className="font-medium text-lg mb-4">Common Questions</h3>
                <div className="space-y-2">
                  {faqs.map((faq, index) => (
                    <div
                      key={index}
                      onClick={() => handleFaqClick(faq)}
                      className="p-3 border rounded-md cursor-pointer hover:bg-gray-50 hover:border-kisaan-primary transition-colors"
                    >
                      {faq}
                    </div>
                  ))}
                </div>
                
                <div className="mt-8">
                  <h3 className="font-medium text-lg mb-4">Tips</h3>
                  <ul className="space-y-2 list-disc list-inside text-gray-600">
                    <li>Ask specific questions for better answers</li>
                    <li>Try questions about crops, pests, or weather</li>
                    <li>You can ask in English or Hindi</li>
                    <li>Voice recording works better in quiet environments</li>
                  </ul>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Chatbot;
