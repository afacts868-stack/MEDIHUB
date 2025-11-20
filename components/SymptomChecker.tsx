import React, { useState, useRef, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Send, User, Bot, AlertTriangle, RefreshCw, Loader2, Lock, Sparkles } from 'lucide-react';
import { Message, Sender } from '../types';
import { chatWithSymptomChecker } from '../services/geminiService';

const MAX_DAILY_QUESTIONS = 5;

const SymptomChecker: React.FC = () => {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      text: "Hello. I'm MediBot, your AI triage assistant. How are you feeling today? Please describe your main symptoms.",
      sender: Sender.Bot,
      timestamp: new Date()
    }
  ]);
  const [inputText, setInputText] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [dailyCount, setDailyCount] = useState(0);
  const [limitReached, setLimitReached] = useState(false);
  
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Keep track of conversation history for the API
  const [chatHistory, setChatHistory] = useState<{ role: string; parts: { text: string }[] }[]>([]);

  useEffect(() => {
    // Load usage from local storage
    const storedUsage = localStorage.getItem('medibot_usage');
    const today = new Date().toDateString();

    if (storedUsage) {
      try {
        const { date, count } = JSON.parse(storedUsage);
        if (date === today) {
          setDailyCount(count);
          if (count >= MAX_DAILY_QUESTIONS) {
            setLimitReached(true);
          }
        } else {
          // Reset for new day
          setDailyCount(0);
          localStorage.setItem('medibot_usage', JSON.stringify({ date: today, count: 0 }));
        }
      } catch (e) {
        // Fallback if JSON parse fails
        setDailyCount(0);
      }
    } else {
       localStorage.setItem('medibot_usage', JSON.stringify({ date: today, count: 0 }));
    }
  }, []);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSendMessage = async (e?: React.FormEvent) => {
    e?.preventDefault();
    if (!inputText.trim() || isLoading) return;

    if (dailyCount >= MAX_DAILY_QUESTIONS) {
        setLimitReached(true);
        return;
    }

    // Increment count logic
    const newCount = dailyCount + 1;
    setDailyCount(newCount);
    localStorage.setItem('medibot_usage', JSON.stringify({ 
        date: new Date().toDateString(), 
        count: newCount 
    }));
    
    if (newCount >= MAX_DAILY_QUESTIONS) {
        setLimitReached(true);
    }

    const userMsg: Message = {
      id: Date.now().toString(),
      text: inputText,
      sender: Sender.User,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMsg]);
    setInputText('');
    setIsLoading(true);

    try {
      const responseText = await chatWithSymptomChecker(userMsg.text, chatHistory);
      
      const botMsg: Message = {
        id: (Date.now() + 1).toString(),
        text: responseText,
        sender: Sender.Bot,
        timestamp: new Date()
      };

      setMessages(prev => [...prev, botMsg]);
      
      // Update history
      setChatHistory(prev => [
        ...prev,
        { role: 'user', parts: [{ text: userMsg.text }] },
        { role: 'model', parts: [{ text: responseText }] }
      ]);
      
    } catch (error) {
      console.error(error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleReset = () => {
    setMessages([{
        id: Date.now().toString(),
        text: "Hello. I'm MediBot, your AI triage assistant. How are you feeling today? Please describe your main symptoms.",
        sender: Sender.Bot,
        timestamp: new Date()
    }]);
    setChatHistory([]);
  };

  return (
    // Adjusted height for mobile (viewport - header - bottom nav)
    <div className="h-[calc(100vh-11rem)] md:h-[calc(100vh-140px)] max-h-[800px] flex flex-col bg-white rounded-2xl shadow-lg border border-gray-200 overflow-hidden animate-fade-in">
      {/* Header */}
      <div className="p-4 border-b border-gray-100 bg-brand-50 flex justify-between items-center flex-shrink-0">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-brand-100 flex items-center justify-center text-brand-600">
            <Bot size={20} />
          </div>
          <div>
            <h2 className="font-semibold text-gray-900">MediBot</h2>
            <p className="text-xs text-gray-500 flex items-center gap-1">
              <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
              Online
            </p>
          </div>
        </div>
        
        <div className="flex items-center gap-3">
           {/* Daily Limit Counter */}
           <div className={`px-3 py-1 rounded-full text-xs font-bold border ${
             limitReached 
             ? 'bg-red-50 text-red-600 border-red-100' 
             : 'bg-white text-brand-600 border-brand-100'
           }`}>
             {limitReached ? 'Limit Reached' : `${dailyCount}/${MAX_DAILY_QUESTIONS} Free`}
           </div>

           <button 
            onClick={handleReset}
            className="p-2 text-gray-400 hover:text-brand-600 hover:bg-white rounded-full transition-all"
            title="Reset Conversation"
          >
            <RefreshCw size={18} />
          </button>
        </div>
      </div>

      {/* Disclaimer */}
      <div className="bg-yellow-50 p-2 text-center text-xs text-yellow-800 border-b border-yellow-100 flex items-center justify-center gap-2 flex-shrink-0">
        <AlertTriangle size={14} className="flex-shrink-0" />
        <span className="truncate">Not medical advice. Call 911 for emergencies.</span>
      </div>

      {/* Messages Area */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-gray-50/50 relative">
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`flex w-full ${msg.sender === Sender.User ? 'justify-end' : 'justify-start'}`}
          >
            <div className={`flex gap-2 max-w-[85%] ${msg.sender === Sender.User ? 'flex-row-reverse' : 'flex-row'}`}>
              <div className={`w-8 h-8 rounded-full flex-shrink-0 flex items-center justify-center ${
                msg.sender === Sender.User ? 'bg-gray-200 text-gray-600' : 'bg-brand-600 text-white'
              }`}>
                {msg.sender === Sender.User ? <User size={16} /> : <Bot size={16} />}
              </div>
              <div
                className={`p-3 rounded-2xl text-sm shadow-sm ${
                  msg.sender === Sender.User
                    ? 'bg-gray-900 text-white rounded-tr-none'
                    : 'bg-white text-gray-800 border border-gray-100 rounded-tl-none'
                }`}
              >
                {msg.text}
                <span className={`text-[10px] block mt-1 opacity-70 ${msg.sender === Sender.User ? 'text-gray-300' : 'text-gray-400'}`}>
                  {msg.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                </span>
              </div>
            </div>
          </div>
        ))}
        {isLoading && (
          <div className="flex justify-start">
            <div className="flex gap-2 max-w-[80%]">
              <div className="w-8 h-8 rounded-full bg-brand-600 text-white flex-shrink-0 flex items-center justify-center">
                <Bot size={16} />
              </div>
              <div className="bg-white border border-gray-100 p-3 rounded-2xl rounded-tl-none shadow-sm flex items-center gap-2">
                <Loader2 size={16} className="animate-spin text-brand-600" />
                <span className="text-sm text-gray-500">Thinking...</span>
              </div>
            </div>
          </div>
        )}
        
        {limitReached && !isLoading && (
           <div className="flex justify-center my-4">
              <div className="bg-slate-900 text-white p-4 rounded-xl shadow-lg max-w-[90%] text-center space-y-3 border border-slate-700">
                 <div className="w-10 h-10 bg-slate-800 rounded-full flex items-center justify-center mx-auto text-amber-400">
                   <Lock size={20} />
                 </div>
                 <h3 className="font-bold">Daily Limit Reached</h3>
                 <Link to="/premium" className="block w-full py-2 bg-gradient-to-r from-amber-500 to-orange-600 rounded-lg font-bold text-sm hover:opacity-90 transition-opacity">
                   Upgrade Now
                 </Link>
              </div>
           </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Input Area */}
      <div className="p-3 bg-white border-t border-gray-100 flex-shrink-0">
        {limitReached ? (
           <div className="flex items-center justify-between gap-4 bg-gray-50 p-3 rounded-xl border border-gray-200">
             <div className="flex items-center gap-2 text-gray-500 text-xs font-medium">
                <Lock size={16} />
                <span>Limit Reached</span>
             </div>
             <Link to="/premium" className="flex items-center gap-1 text-xs font-bold text-amber-600 hover:text-amber-700">
               <Sparkles size={14} />
               Unlock
             </Link>
           </div>
        ) : (
          <form onSubmit={handleSendMessage} className="flex gap-2">
            <input
              type="text"
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              placeholder="Type symptoms..."
              className="flex-1 px-4 py-3 rounded-full border border-gray-200 focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-transparent bg-gray-50 focus:bg-white transition-all text-gray-900 placeholder-gray-400 text-sm"
              disabled={isLoading}
            />
            <button
              type="submit"
              disabled={!inputText.trim() || isLoading}
              className="p-3 bg-brand-600 text-white rounded-full hover:bg-brand-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors flex items-center justify-center shadow-lg shadow-brand-500/30"
            >
              <Send size={18} />
            </button>
          </form>
        )}
      </div>
    </div>
  );
};

export default SymptomChecker;