import React from 'react';
import { motion } from 'motion/react';
import { Card } from './UIComponents';

export const ModuleWrapper = ({ title, label, progress, narrationText, children }: { title: string, label: string, progress?: { current: number, total: number }, narrationText?: string, children: React.ReactNode }) => (
  <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }}>
    <Card label={label} title={title} focusMode={false} progress={progress} narrationText={narrationText}>
      {children}
    </Card>
  </motion.div>
);
