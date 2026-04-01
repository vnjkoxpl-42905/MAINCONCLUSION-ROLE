/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { CheckCircle2, MessageSquare } from 'lucide-react';
import { IdentityScreen } from './components/IdentityScreen';
import { Sidebar, ModuleId, MODULES } from './components/Sidebar';
import { ModuleProvider } from './context/ModuleContext';
import { IntroModule } from './components/modules/IntroModule';
import { AnatomyModule } from './components/modules/AnatomyModule';
import { CoreModule } from './components/modules/CoreModule';
import { ComponentsModule } from './components/modules/ComponentsModule';
import { ProcessModule } from './components/modules/ProcessModule';
import { ContextModule } from './components/modules/ContextModule';
import { FeedbackModal } from './components/FeedbackModal';

export default function App() {
  const [userName, setUserName] = useState('');
  const [activeModule, setActiveModule] = useState<ModuleId>('intro');
  const [completedModules, setCompletedModules] = useState<Record<ModuleId, boolean>>({
    intro: false,
    anatomy: false,
    core: false,
    components: false,
    process: false,
    context: false,
  });
  const [focusMode, setFocusMode] = useState(false);
  const [isFeedbackOpen, setIsFeedbackOpen] = useState(false);

  React.useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      // Ignore if user is typing in an input
      if (event.target instanceof HTMLInputElement || event.target instanceof HTMLTextAreaElement) {
        return;
      }

      if (event.key === 'ArrowLeft') {
        const currentIndex = MODULES.findIndex(m => m.id === activeModule);
        if (currentIndex > 0) {
          setActiveModule(MODULES[currentIndex - 1].id as ModuleId);
        }
      } else if (event.key === 'ArrowRight') {
        const currentIndex = MODULES.findIndex(m => m.id === activeModule);
        if (currentIndex < MODULES.length - 1) {
          setActiveModule(MODULES[currentIndex + 1].id as ModuleId);
        }
      } else if (event.key.toLowerCase() === 'f') {
        setFocusMode(prev => !prev);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeModule]);

  const handleComplete = (id: ModuleId) => {
    setCompletedModules(prev => ({ ...prev, [id]: true }));

    // Find index of current module
    const currentIndex = MODULES.findIndex(m => m.id === id);

    // If there is a next module, navigate to it
    if (currentIndex !== -1 && currentIndex < MODULES.length - 1) {
      setActiveModule(MODULES[currentIndex + 1].id as ModuleId);
    }
  };

  if (!userName) {
    return <IdentityScreen onUnlock={setUserName} />;
  }

  return (
    <div className="flex h-screen bg-slate-50 text-slate-800 font-sans overflow-hidden">
      {/* Desktop Sidebar */}
      <div className="hidden md:block">
        <Sidebar 
          userName={userName} 
          activeModule={activeModule} 
          completedModules={completedModules} 
          onSelectModule={setActiveModule} 
        />
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col h-screen overflow-hidden relative">
        {/* Top HUD */}
        <div className="h-16 bg-white/80 backdrop-blur-md border-b border-slate-200 flex items-center justify-between px-6 md:px-10 z-50 flex-shrink-0">
          <div className="flex items-center gap-6">
            <button 
              onClick={() => setIsFeedbackOpen(true)}
              className="hidden md:flex items-center gap-2 px-4 py-1.5 rounded-full bg-slate-50 border border-slate-200 text-slate-500 font-mono text-[10px] font-bold tracking-widest hover:bg-slate-100 hover:text-slate-700 transition-all"
            >
              <MessageSquare className="w-3 h-3" />
              FEEDBACK
            </button>
          </div>
          
          <div className="flex items-center gap-4">
            <span className="font-mono text-xs font-bold text-slate-500 uppercase tracking-widest">Focus Mode</span>
            <button 
              onClick={() => setFocusMode(!focusMode)}
              className={`w-12 h-6 rounded-full p-1 transition-colors ${focusMode ? 'bg-indigo-600' : 'bg-slate-300'}`}
            >
              <motion.div 
                className="w-4 h-4 bg-white rounded-full shadow-sm"
                animate={{ x: focusMode ? 24 : 0 }}
                transition={{ type: "spring", stiffness: 500, damping: 30 }}
              />
            </button>
          </div>
        </div>

        {/* Mobile Navigation (Horizontal Scroll) */}
        <div className="md:hidden bg-white border-b border-slate-200 overflow-x-auto flex-shrink-0">
          <div className="flex p-2 gap-2 min-w-max">
            {MODULES.map(mod => (
              <button
                key={mod.id}
                onClick={() => setActiveModule(mod.id as ModuleId)}
                className={`px-4 py-2 rounded-lg text-sm font-semibold whitespace-nowrap flex items-center gap-2 ${
                  activeModule === mod.id ? 'bg-indigo-50 text-indigo-700' : 'text-slate-600'
                }`}
              >
                {mod.title}
                {completedModules[mod.id as ModuleId] && <CheckCircle2 className="w-4 h-4 text-emerald-500" />}
              </button>
            ))}
            <button 
              onClick={() => setIsFeedbackOpen(true)}
              className="px-4 py-2 rounded-lg text-sm font-semibold whitespace-nowrap flex items-center gap-2 text-slate-500 bg-slate-50 border border-slate-100"
            >
              <MessageSquare className="w-4 h-4" />
              FEEDBACK
            </button>
          </div>
        </div>

        {/* Viewport */}
        <div className="flex-1 overflow-y-auto p-6 md:p-12 scroll-smooth">
          <div className="max-w-3xl mx-auto pb-20">
            <ModuleProvider value={{ focusMode, isCompleted: completedModules[activeModule], onComplete: () => handleComplete(activeModule), userName }}>
              <AnimatePresence mode="wait">
                {activeModule === 'intro' && <IntroModule key="intro" />}
                {activeModule === 'anatomy' && <AnatomyModule key="anatomy" />}
                {activeModule === 'core' && <CoreModule key="core" />}
                {activeModule === 'components' && <ComponentsModule key="components" />}
                {activeModule === 'process' && <ProcessModule key="process" />}
                {activeModule === 'context' && <ContextModule key="context" />}
              </AnimatePresence>
            </ModuleProvider>
          </div>
        </div>
      </div>

      {/* Feedback Modal */}
      <FeedbackModal 
        isOpen={isFeedbackOpen} 
        onClose={() => setIsFeedbackOpen(false)} 
      />
    </div>
  );
}
