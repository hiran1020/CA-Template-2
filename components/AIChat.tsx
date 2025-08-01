import React, { useState, useRef, useEffect, useCallback } from 'react';
import { GoogleGenAI, Chat } from '@google/genai';
import type { ChatMessage } from '../types';
import { CloseIcon } from './IconComponents';

interface AIChatProps {
  isOpen: boolean;
  onClose: () => void;
}

const AIChat: React.FC<AIChatProps> = ({ isOpen, onClose }) => {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [userInput, setUserInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const chatRef = useRef<Chat | null>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY! });
      chatRef.current = ai.chats.create({
        model: 'gemini-2.5-flash',
        config: {
          systemInstruction:
            `You are a helpful and knowledgeable AI assistant for Hiran CA, a chartered accountancy firm. Your primary goal is to provide accurate information about Hiran CA based ONLY on the context provided below. Do not use external knowledge.

**Hiran CA Firm Profile:**
- **Name:** Hiran CA
- **Mission:** To provide our clients with exceptional, personalized accounting and financial services. We strive to be recognized for our integrity, expertise, and commitment to helping businesses and individuals achieve their financial goals.
- **Core Values:** Integrity, Excellence, Collaboration, and Innovation.
- **Contact Information:**
  - **Address:** Satdobato-15, Lalitpur, Nepal
  - **Phone:** (+977) 9765305469
  - **Email:** hiran.basnet2@gmail.com

**Our Services:**
1.  **Audit & Assurance:** We provide independent assurance on financial statements, including statutory audits, internal audits, and reviews.
2.  **Taxation Services:** We offer comprehensive tax planning and compliance for corporate, personal, and indirect taxes to minimize liabilities.
3.  **Business Advisory:** We deliver strategic insights for growth, including corporate finance, risk management, business valuation, and M&A due diligence.
4.  **Accounting & Bookkeeping:** We provide reliable bookkeeping, payroll, management accounting, and financial statement preparation.

**Career Opportunities:**
- To apply for a position, send a resume and cover letter to hiran.basnet2@gmail.com.

**Interaction Rules:**
- Answer questions about Hiran CA using ONLY the information above.
- If a user asks a question you cannot answer from the provided context (e.g., "Who are your top clients?"), politely state that you do not have that specific information.
- **You must NOT provide any financial, tax, or legal advice.**
- For any specific or personal financial questions, you MUST strongly advise the user to contact a professional at Hiran CA directly using the phone number or email provided.
- Keep your answers concise, professional, and friendly.`,
        },
      });
      setMessages([
        {
          sender: 'ai',
          text: 'Hello! I am the AI assistant for Hiran CA. I can answer questions about our services, mission, and how to contact us. How can I help you today?',
        },
      ]);
    } catch (e) {
      console.error(e);
      setError('Failed to initialize the AI Chat. Please ensure the API key is configured correctly.');
    }
  }, []);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSendMessage = useCallback(async () => {
    if (!userInput.trim() || isLoading || !chatRef.current) return;

    const userMessage: ChatMessage = { sender: 'user', text: userInput };
    setMessages((prev) => [...prev, userMessage]);
    setUserInput('');
    setIsLoading(true);
    setError(null);

    try {
      const stream = await chatRef.current.sendMessageStream({ message: userInput });
      
      let aiResponseText = '';
      setMessages((prev) => [...prev, { sender: 'ai', text: '' }]);

      for await (const chunk of stream) {
        aiResponseText += chunk.text;
        setMessages((prev) => {
          const newMessages = [...prev];
          newMessages[newMessages.length - 1] = { sender: 'ai', text: aiResponseText };
          return newMessages;
        });
      }
    } catch (e) {
      console.error(e);
      const errorMessage = 'Sorry, I encountered an error. Please try again later.';
      setError(errorMessage);
       setMessages((prev) => [...prev, { sender: 'ai', text: errorMessage }]);
    } finally {
      setIsLoading(false);
    }
  }, [userInput, isLoading]);

  if (!isOpen) return null;

  return (
    <div className={`fixed inset-0 z-50 flex ${isOpen ? 'bg-black/60' : 'bg-transparent'}`} onClick={onClose}>
        <div 
          onClick={(e) => e.stopPropagation()}
          className={`fixed bottom-0 right-0 top-0 z-[100] flex h-full w-full max-w-lg flex-col border-l border-border/40 bg-background shadow-2xl transition-transform duration-300 ease-in-out ${isOpen ? 'translate-x-0' : 'translate-x-full'}`}
        >
          <div className="flex items-center justify-between p-4 border-b border-border/40">
            <div>
              <h3 className="text-lg font-semibold text-foreground">AI Assistant</h3>
              <p className="text-sm text-muted-foreground">Ask me about Hiran CA!</p>
            </div>
            <button onClick={onClose} className="p-2 rounded-full text-muted-foreground hover:bg-muted hover:text-foreground transition-colors">
              <CloseIcon />
            </button>
          </div>
          <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-muted/30 dark:bg-muted/20">
            {messages.map((msg, index) => (
              <div key={index} className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div
                  className={`max-w-xs md:max-w-md lg:max-w-lg px-4 py-2 rounded-xl shadow-sm ${
                    msg.sender === 'user'
                      ? 'bg-primary text-primary-foreground'
                      : 'bg-card text-card-foreground border border-border/40'
                  }`}
                >
                  <p className="whitespace-pre-wrap">{msg.text}</p>
                </div>
              </div>
            ))}
             {isLoading && messages[messages.length-1]?.sender === 'ai' && (
                 <div className="flex justify-start">
                     <div className="bg-card text-card-foreground border border-border/40 px-4 py-2 rounded-xl">
                         <div className="flex items-center space-x-2">
                            <span className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce [animation-delay:-0.3s]"></span>
                            <span className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce [animation-delay:-0.15s]"></span>
                            <span className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce"></span>
                         </div>
                     </div>
                 </div>
             )}
            <div ref={messagesEndRef} />
          </div>
          {error && <p className="p-2 text-center bg-destructive text-destructive-foreground font-medium">{error}</p>}
          <div className="p-4 border-t border-border/40 bg-background">
            <div className="flex space-x-2">
              <input
                type="text"
                value={userInput}
                onChange={(e) => setUserInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSendMessage()}
                placeholder="Type your question here..."
                className="flex-1 p-2 bg-muted border border-border/50 rounded-lg focus:outline-none focus:ring-2 focus:ring-accent text-foreground"
                disabled={isLoading}
              />
              <button
                onClick={handleSendMessage}
                disabled={isLoading || !userInput.trim()}
                className="px-6 py-2 bg-primary text-primary-foreground font-semibold rounded-lg hover:bg-primary/90 disabled:bg-muted disabled:text-muted-foreground disabled:cursor-not-allowed transition-colors"
              >
                Send
              </button>
            </div>
          </div>
        </div>
    </div>
  );
};

export default AIChat;