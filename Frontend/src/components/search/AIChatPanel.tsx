
import { useState } from 'react';
import { Send } from 'lucide-react';

const AIChatPanel = () => {
    const [input, setInput] = useState('');

    const messages = [
        {
            role: 'system',
            content: "Hi there! Looking for the perfect Valentine's gift? I can help you compare prices or find something unique."
        },
        {
            role: 'user',
            content: "I need red roses under LKR 5,000."
        },
        {
            role: 'system',
            content: "Great choice! I found 12 options for you. Kapruka has the best deal right now at LKR 4,500. Would you like to see if they offer same-day delivery?"
        }
    ];

    return (
        <div className="bg-white border-l border-rose-100 flex flex-col justify-between h-[calc(100vh-64px)] fixed right-0 top-16 w-96 shadow-xl z-40 transform transition-transform duration-300">
            {/* Header */}
            <div className="bg-rose-500 p-4 shadow-sm flex items-center justify-between text-white">
                <div className="flex items-center gap-2">
                    <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center">
                        <span className="text-lg">🤖</span>
                    </div>
                    <div>
                        <h3 className="font-bold text-sm">Loveit Assistant</h3>
                        <div className="flex items-center gap-1 text-xs opacity-80">
                            <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></span>
                            Online
                        </div>
                    </div>
                </div>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-rose-50/30">
                {messages.map((msg, idx) => (
                    <div
                        key={idx}
                        className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                    >
                        <div
                            className={`max-w-[80%] p-3 rounded-2xl text-sm leading-relaxed shadow-sm ${msg.role === 'user'
                                ? 'bg-rose-500 text-white rounded-br-none'
                                : 'bg-white text-rose-950 border border-rose-100 rounded-bl-none'
                                }`}
                        >
                            <p>{msg.content}</p>
                        </div>
                    </div>
                ))}
            </div>

            {/* Suggestions */}
            <div className="p-4 border-t border-rose-100 bg-white">
                <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide mb-2">
                    <button className="whitespace-nowrap px-3 py-1.5 bg-rose-50 border border-rose-200 rounded-full text-xs text-rose-600 hover:bg-rose-100 transition-colors">
                        Gift for girlfriend under 5000
                    </button>
                    <button className="whitespace-nowrap px-3 py-1.5 bg-rose-50 border border-rose-200 rounded-full text-xs text-rose-600 hover:bg-rose-100 transition-colors">
                        Same-day delivery
                    </button>
                </div>

                {/* Input */}
                <div className="relative">
                    <input
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                        placeholder="Ask me anything..."
                        className="w-full bg-rose-50 border border-rose-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-rose-500/20 pr-10 hover:border-rose-300 transition-colors"
                    />
                    <button className="absolute right-2 top-1/2 -translate-y-1/2 p-2 text-rose-500 hover:text-rose-600 hover:bg-rose-100 rounded-full transition-all">
                        <Send size={16} />
                    </button>
                </div>
            </div>
        </div>
    );
};

export default AIChatPanel;
