import React, { createContext, useContext } from 'react';
import { ModuleProps } from '../types';

const ModuleContext = createContext<Omit<ModuleProps, 'key'>>({
  focusMode: false,
  isCompleted: false,
  onComplete: () => {},
  userName: 'Student'
});

export const ModuleProvider = ModuleContext.Provider;
export const useModuleContext = () => useContext(ModuleContext);
