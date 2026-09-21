import { useContext } from 'react';
import { DormContext } from './dormContextCore';

export const useDorm = () => {
  const context = useContext(DormContext);
  if (!context) {
    throw new Error('useDorm must be used within a DormProvider');
  }
  return context;
};
