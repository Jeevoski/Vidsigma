import { motion } from 'motion/react';
import { Send, MoreVertical } from 'lucide-react';
import { useState } from 'react';

export function ChatPanel() {
  const [message, setMessage] = useState('');
  const [messages, setMessages] = useState([
    {
      id: 1,
      type: 'ai' as const,
      content: "Hello! I've analyzed the technical lecture. I can help clarify the attention mechanism or quiz you on the specific architectures mentioned. What's on your mind?"
    }
  ]);

  const handleSend = () => {
    if (message.trim()) {
      setMessages([...messages, {
        id: messages.length + 1,
        type: 'user' as const,
        content: message
      }]);
      setMessage('');

      // Simulate AI response
      setTimeout(() => {
        setMessages(prev => [...prev, {
          id: prev.length + 1,
          type: 'ai' as const,
          content: "I'm analyzing your question based on the transcript..."
        }]);
      }, 1000);
    }
  };

  return (
    <motion.div
      initial={{ x: 20, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      transition={{ duration: 0.5, delay: 0.3 }}
      className="w-80 h-full bg-white border-l border-slate-200 flex flex-col"
    >
      {/* Header */}
      <div className="p-4 border-b border-slate-200 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-green-500" />
          <h3 className="font-bold text-slate-800">SIGMA AI ASSISTANT</h3>
        </div>
        <button className="p-1 hover:bg-slate-100 rounded">
          <MoreVertical className="w-5 h-5 text-slate-600" />
        </button>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.map((msg) => (
          <motion.div
            key={msg.id}
            initial={{ y: 10, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.3 }}
            className={`flex ${msg.type === 'user' ? 'justify-end' : 'justify-start'}`}
          >
            <div className={`flex gap-2 max-w-[85%] ${msg.type === 'user' ? 'flex-row-reverse' : 'flex-row'}`}>
              <div
                className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${
                  msg.type === 'ai' 
                    ? 'bg-gradient-to-br from-cyan-400 to-blue-400' 
                    : 'bg-slate-800'
                }`}
              >
                <span className="text-white text-xs font-bold">
                  {msg.type === 'ai' ? 'AI' : 'U'}
                </span>
              </div>
              <div
                className={`rounded-2xl px-4 py-3 ${
                  msg.type === 'ai' 
                    ? 'bg-slate-50 text-slate-700' 
                    : 'bg-slate-800 text-white'
                }`}
              >
                <p className="text-sm leading-relaxed">{msg.content}</p>
              </div>
            </div>
          </motion.div>
        ))}

        {/* Typing indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="flex items-center gap-2"
        >
          <div className="flex gap-1">
            {[0, 1, 2].map((i) => (
              <motion.div
                key={i}
                animate={{
                  scale: [1, 1.3, 1],
                  opacity: [0.4, 1, 0.4]
                }}
                transition={{
                  duration: 1,
                  repeat: Infinity,
                  delay: i * 0.15
                }}
                className="w-1.5 h-1.5 rounded-full bg-slate-300"
              />
            ))}
          </div>
        </motion.div>
      </div>

      {/* Input */}
      <div className="p-4 border-t border-slate-200">
        <div className="flex items-center gap-2 bg-slate-50 rounded-full px-4 py-2">
          <input
            type="text"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleSend()}
            placeholder="Ask Sigma anything..."
            className="flex-1 bg-transparent text-sm outline-none text-slate-700 placeholder:text-slate-400"
          />
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={handleSend}
            className="w-8 h-8 rounded-full flex items-center justify-center"
            style={{
              backgroundImage: 'linear-gradient(135deg, rgb(109, 85, 134) 0%, rgb(177, 236, 248) 50%, rgb(253, 208, 234) 100%)'
            }}
          >
            <Send className="w-4 h-4 text-white" />
          </motion.button>
        </div>
        <p className="text-[10px] text-slate-400 text-center mt-2 uppercase tracking-wider">
          Sigma AI can provide insights based on transcript context
        </p>
      </div>
    </motion.div>
  );
}
