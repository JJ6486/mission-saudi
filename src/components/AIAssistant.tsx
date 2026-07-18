import React, { useState, useEffect, useRef } from 'react';
import { Sheet, SheetContent, SheetHeader, SheetTitle } from './ui/sheet';
import { useMissionContext } from '../context/MissionContext';
import { aiService, type ChatMessage } from '../services/aiService';
import { Input } from './ui/input';
import { Button } from './ui/button';
import { Send, Bot, User } from 'lucide-react';
import { Avatar, AvatarFallback } from './ui/avatar';

export const AIAssistant: React.FC = () => {
  const { isAssistantOpen, closeAssistant } = useMissionContext();
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'init',
      role: 'assistant',
      content: 'Hi! I am your Mission Saudi guide. How can I assist you with your journey today?',
      timestamp: new Date()
    }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, isLoading]);

  const handleSend = async () => {
    if (!input.trim()) return;

    const userMessage: ChatMessage = {
      id: Date.now().toString(),
      role: 'user',
      content: input.trim(),
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);

    try {
      const responseContent = await aiService.getChatResponse([...messages, userMessage]);
      const assistantMessage: ChatMessage = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: responseContent,
        timestamp: new Date()
      };
      setMessages(prev => [...prev, assistantMessage]);
    } catch (error) {
      console.error("AI Error:", error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Sheet open={isAssistantOpen} onOpenChange={(open) => !open && closeAssistant()}>
      <SheetContent side="right" className="w-full sm:max-w-md p-0 flex flex-col border-l border-border bg-background shadow-2xl overflow-hidden">
        <SheetHeader className="shrink-0 p-4 border-b border-border bg-surface shadow-sm z-10">
          <SheetTitle className="flex items-center gap-2 text-primary font-semibold">
            <Bot className="w-5 h-5" />
            Mission Guide
          </SheetTitle>
        </SheetHeader>
        
        {/* Messages list — fills remaining space and scrolls */}
        <div className="flex-1 overflow-y-auto p-4 bg-muted/20 min-h-0">
          <div className="flex flex-col gap-4 pb-2">
            {messages.map((msg) => (
              <div 
                key={msg.id} 
                className={`flex gap-3 ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                {msg.role === 'assistant' && (
                  <Avatar className="w-8 h-8 shrink-0 bg-primary/10 text-primary">
                    <AvatarFallback><Bot size={16}/></AvatarFallback>
                  </Avatar>
                )}
                
                <div className={`max-w-[80%] rounded-2xl px-4 py-2.5 text-sm leading-relaxed ${
                  msg.role === 'user' 
                    ? 'bg-primary text-primary-foreground rounded-tr-sm shadow-md' 
                    : 'bg-surface border border-border text-foreground rounded-tl-sm shadow-sm'
                }`}>
                  {msg.content}
                </div>

                {msg.role === 'user' && (
                  <Avatar className="w-8 h-8 shrink-0 bg-secondary/10 text-secondary">
                    <AvatarFallback><User size={16}/></AvatarFallback>
                  </Avatar>
                )}
              </div>
            ))}
            {isLoading && (
              <div className="flex gap-3 justify-start">
                <Avatar className="w-8 h-8 shrink-0 bg-primary/10 text-primary">
                  <AvatarFallback><Bot size={16}/></AvatarFallback>
                </Avatar>
                <div className="bg-surface border border-border text-foreground rounded-2xl rounded-tl-sm px-4 py-2.5 shadow-sm flex items-center gap-1.5">
                  <div className="w-1.5 h-1.5 bg-primary/50 rounded-full animate-bounce"></div>
                  <div className="w-1.5 h-1.5 bg-primary/50 rounded-full animate-bounce [animation-delay:75ms]"></div>
                  <div className="w-1.5 h-1.5 bg-primary/50 rounded-full animate-bounce [animation-delay:150ms]"></div>
                </div>
              </div>
            )}
            {/* Scroll anchor */}
            <div ref={scrollRef} />
          </div>
        </div>

        {/* Pinned input bar */}
        <div className="shrink-0 p-4 border-t border-border bg-surface">
          <form 
            onSubmit={(e) => { e.preventDefault(); handleSend(); }}
            className="flex gap-2"
          >
            <Input 
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask anything about Saudi..."
              className="rounded-full bg-muted/50 border-border focus-visible:ring-primary shadow-inner"
            />
            <Button 
              type="submit" 
              size="icon" 
              disabled={!input.trim() || isLoading}
              className="rounded-full shadow-md hover:shadow-lg transition-shadow shrink-0"
            >
              <Send className="w-4 h-4" />
            </Button>
          </form>
        </div>
      </SheetContent>
    </Sheet>
  );
};
