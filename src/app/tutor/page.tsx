'use client';

import { useState, useTransition, useRef, useEffect } from 'react';
import type { FormEvent } from 'react';
import { Bot, Loader2, Send, Sparkles, User } from 'lucide-react';

import { getTutoringExplanation } from './actions';
import { AppLayout } from '@/components/layout/AppLayout';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { user } from '@/lib/data';
import Link from 'next/link';
import { Card, CardContent } from '@/components/ui/card';

type Message = {
  role: 'user' | 'assistant';
  content: string;
  resources?: string[];
  followUp?: string[];
};

export default function TutorPage() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [isPending, startTransition] = useTransition();
  const scrollAreaRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollAreaRef.current) {
      scrollAreaRef.current.scrollTo({
        top: scrollAreaRef.current.scrollHeight,
        behavior: 'smooth',
      });
    }
  }, [messages]);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!input.trim()) return;

    const userMessage: Message = { role: 'user', content: input };
    const newMessages = [...messages, userMessage];
    setMessages(newMessages);
    setInput('');

    startTransition(async () => {
      // Pass the whole conversation history for context.
      const conversationHistory = newMessages.map(msg => `${msg.role}: ${msg.content}`);
        
      const res = await getTutoringExplanation({
        topic: 'General Conversation', // The topic is now less important than the history
        studentLevel: 'intermediate',
        previousExplanations: conversationHistory,
        specificQuestion: input,
      });

      if (res.success && res.data) {
        const assistantMessage: Message = {
          role: 'assistant',
          content: res.data.explanation,
          resources: res.data.additionalResources,
          followUp: res.data.followUpQuestions,
        };
        setMessages((prev) => [...prev, assistantMessage]);
      } else {
        const errorMessage: Message = {
          role: 'assistant',
          content: 'Sorry, I had trouble processing that. Please try again.',
        };
        setMessages((prev) => [...prev, errorMessage]);
      }
    });
  };
  
  const getInitials = (name: string) => {
    return name.split(' ').map((n) => n[0]).join('');
  };


  return (
    <AppLayout>
      <div className="flex flex-col h-[calc(100vh-8rem)]">
        <div className="mb-4">
            <h1 className="text-3xl font-bold font-headline tracking-tight">AI Tutor</h1>
            <p className="text-muted-foreground">
            Ask me anything! What would you like to learn about today?
            </p>
        </div>

        <Card className="flex-grow flex flex-col">
            <CardContent className="p-0 flex-grow flex flex-col">
                <ScrollArea className="flex-grow p-4" ref={scrollAreaRef}>
                    <div className="space-y-6">
                    {messages.length === 0 && (
                        <div className="text-center text-muted-foreground pt-10">
                            <Sparkles className="mx-auto h-12 w-12 mb-2" />
                            <p>e.g., "Explain black holes" or "What is photosynthesis?"</p>
                        </div>
                    )}
                    {messages.map((message, index) => (
                        <div key={index} className={`flex items-start gap-4 ${message.role === 'user' ? 'justify-end' : ''}`}>
                        {message.role === 'assistant' && (
                            <Avatar className="h-8 w-8 border">
                                <AvatarFallback><Bot className="h-5 w-5"/></AvatarFallback>
                            </Avatar>
                        )}
                        <div className={`max-w-xl rounded-lg p-3 ${message.role === 'user' ? 'bg-primary text-primary-foreground' : 'bg-muted'}`}>
                            <p className="whitespace-pre-wrap">{message.content}</p>
                            {message.resources && message.resources.length > 0 && (
                                <div className="mt-4">
                                    <h4 className="font-semibold mb-2">Additional Resources:</h4>
                                    <ul className="list-disc list-inside space-y-1">
                                    {message.resources.map((res, i) => <li key={i}><Link href={res} target="_blank" className="text-primary underline">{res}</Link></li>)}
                                    </ul>
                                </div>
                            )}
                            {message.followUp && message.followUp.length > 0 && (
                                <div className="mt-4">
                                    <h4 className="font-semibold mb-2">Follow-up Questions:</h4>
                                    <ul className="list-decimal list-inside space-y-1">
                                    {message.followUp.map((q, i) => <li key={i}>{q}</li>)}
                                    </ul>
                                </div>
                            )}
                        </div>
                        {message.role === 'user' && (
                            <Avatar className="h-8 w-8">
                                <AvatarImage src={user.avatarUrl} />
                                <AvatarFallback>{getInitials(user.name)}</AvatarFallback>
                            </Avatar>
                        )}
                        </div>
                    ))}
                    {isPending && (
                        <div className="flex items-start gap-4">
                           <Avatar className="h-8 w-8 border">
                                <AvatarFallback><Bot className="h-5 w-5"/></AvatarFallback>
                            </Avatar>
                            <div className="max-w-xl rounded-lg p-3 bg-muted flex items-center">
                                <Loader2 className="h-5 w-5 animate-spin" />
                            </div>
                        </div>
                    )}
                    </div>
                </ScrollArea>

                <div className="border-t p-4 bg-card">
                    <form onSubmit={handleSubmit} className="flex items-center gap-2">
                    <Input
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                        placeholder="Type your question..."
                        className="flex-grow"
                        disabled={isPending}
                    />
                    <Button type="submit" size="icon" disabled={isPending || !input.trim()}>
                        <Send className="h-4 w-4" />
                    </Button>
                    </form>
                </div>
            </CardContent>
        </Card>
      </div>
    </AppLayout>
  );
}
