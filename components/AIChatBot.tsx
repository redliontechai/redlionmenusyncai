import React, { useState, useRef, useEffect } from 'react';

const AIChatBot: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    { sender: 'bot', text: 'Hello, I am your intelligent assistant. How can I support your tech infrastructure today?' }
  ]);
  const [inputValue, setInputValue] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    if (isOpen) scrollToBottom();
  }, [messages, isOpen]);

  const handleSend = (text: string = inputValue) => {
    if (!text.trim()) return;
    
    setMessages(prev => [...prev, { sender: 'user', text: text.trim() }]);
    setInputValue('');

    // Simulate AI response
    setTimeout(() => {
      let botResponse = "Thank you for reaching out to RED LION TECH SOLUTIONS, LLC. Our team of experts will contact you shortly to provide a customized solution.";
      const lowerText = text.toLowerCase();
      
      if (lowerText.includes('oracle')) {
        botResponse = "Our Oracle optimization experts can help you reduce query times by up to 40%. Would you like to schedule a free consultation?";
      } else if (lowerText.includes('network') || lowerText.includes('health')) {
        botResponse = "We implement self-healing network infrastructures that proactively detect and resolve bottlenecks. Can we review your current setup?";
      } else if (lowerText.includes('cloud') || lowerText.includes('migration')) {
        botResponse = "We specialize in secure and seamless Cloud migrations with zero downtime. Shall we discuss your current architecture?";
      } else if (lowerText.includes('voip') || lowerText.includes('support')) {
        botResponse = "From Asterisk to modern unified communications, we can streamline your VoIP systems. How many extensions do you currently manage?";
      }

      setMessages(prev => [...prev, { sender: 'bot', text: botResponse }]);
    }, 1200);
  };

  return (
    <div className="fixed bottom-8 right-8 z-[100]">
      {isOpen && (
        <div className="absolute bottom-20 right-0 w-80 sm:w-96 glass-card rounded-3xl border-red-500/20 shadow-2xl overflow-hidden animate-in zoom-in slide-in-from-bottom-10">

          <div className="p-6 bg-red-700 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center text-red-700 font-bold">AI</div>
              <div>
                <div className="text-white font-bold text-sm">RED LION Assistant</div>
                <div className="text-white/60 text-xs flex items-center gap-1">
                  <span className="w-1.5 h-1.5 bg-green-400 rounded-full animate-pulse"></span>
                  Online
                </div>
              </div>
            </div>
            <button onClick={() => setIsOpen(false)} className="text-white hover:text-black transition-colors">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          <div className="h-96 p-6 overflow-y-auto space-y-4 bg-black/40">
            {messages.map((msg, idx) => (
              <div key={idx} className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`p-4 rounded-2xl max-w-[85%] ${msg.sender === 'user' ? 'bg-red-700 text-white rounded-tr-none' : 'bg-white/10 border border-white/10 rounded-tl-none text-gray-300'}`}>
                  <p className="text-sm leading-relaxed">{msg.text}</p>
                </div>
              </div>
            ))}
            
            {messages.length === 1 && (
              <div className="grid grid-cols-2 gap-2 mt-4">
                <button onClick={() => handleSend('Optimize Oracle')} className="text-[10px] bg-red-700/10 border border-red-700/30 text-red-400 py-2 rounded-lg font-bold hover:bg-red-700 hover:text-white transition-all">Optimize Oracle</button>
                <button onClick={() => handleSend('Network Health')} className="text-[10px] bg-red-700/10 border border-red-700/30 text-red-400 py-2 rounded-lg font-bold hover:bg-red-700 hover:text-white transition-all">Network Health</button>
                <button onClick={() => handleSend('Cloud Migration')} className="text-[10px] bg-red-700/10 border border-red-700/30 text-red-400 py-2 rounded-lg font-bold hover:bg-red-700 hover:text-white transition-all">Cloud Migration</button>
                <button onClick={() => handleSend('VoIP Support')} className="text-[10px] bg-red-700/10 border border-red-700/30 text-red-400 py-2 rounded-lg font-bold hover:bg-red-700 hover:text-white transition-all">VoIP Support</button>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          <div className="p-4 border-t border-white/10 bg-black/60">
            <div className="relative flex items-center">
              <input
                type="text"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                placeholder="Type your query..."
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 pr-12 text-sm text-white focus:outline-none focus:border-red-700 transition-colors"
              />
              <button 
                onClick={() => handleSend()}
                className="absolute right-2 p-1.5 text-red-500 hover:text-white hover:bg-red-600 rounded-lg transition-all"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      )}

      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-16 h-16 bg-red-600 rounded-full flex items-center justify-center shadow-2xl shadow-red-600/40 hover:scale-110 active:scale-95 transition-all group relative"
      >
        <span className="absolute -inset-1 bg-red-600 rounded-full blur opacity-25 group-hover:opacity-60 transition animate-pulse"></span>
        <svg className="w-8 h-8 text-white relative z-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
        </svg>
      </button>
    </div>
  );
};

export default AIChatBot;
