import React from 'react';

export interface ModuleProps {
  key?: React.Key;
  focusMode: boolean;
  isCompleted: boolean;
  onComplete: () => void;
  userName: string;
}
