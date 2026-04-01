import React, { useState } from 'react';
import { motion } from 'motion/react';
import { BookOpen } from 'lucide-react';

export const IdentityScreen = ({ onUnlock }: { onUnlock: (name: string) => void }) => {
  const [name, setName] = useState('');

  return (
    <div className="fixed inset-0 bg-slate-50 z-50 flex flex-col items-center justify-center p-8 text-center">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-md w-full bg-white p-10 rounded-3xl shadow-2xl shadow-slate-200/50 ring-1 ring-slate-200"
      >
        <div className="mb-8 flex justify-center">
           <BookOpen className="w-16 h-16 text-indigo-600" />
        </div>
        <h1 className="text-3xl font-serif text-slate-800 mb-2 tracking-tight">ASPIRING ATTORNEYS</h1>
        <p className="text-slate-500 font-mono text-sm tracking-widest mb-8">LR FOUNDATION FIELD MANUAL</p>
        
        <input 
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && name.trim() && onUnlock(name.trim())}
          placeholder="Enter Your Name"
          aria-label="Enter your name"
          className="w-full p-4 bg-slate-50 border border-slate-200 rounded-xl text-center text-lg font-mono text-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-600 focus:border-transparent transition-all mb-6 tabular-nums"
        />
        
        <button 
          onClick={() => name.trim() && onUnlock(name.trim())}
          disabled={!name.trim()}
          aria-label="Start bootcamp"
          className="w-full py-4 bg-indigo-600 text-white rounded-xl font-bold tracking-wide uppercase disabled:opacity-50 disabled:cursor-not-allowed hover:bg-indigo-700 transition-colors"
        >
          Start Bootcamp
        </button>
      </motion.div>
    </div>
  );
};
