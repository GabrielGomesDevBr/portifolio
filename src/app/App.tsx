import { MotionConfig } from 'motion/react';
import { AppProvider } from '@/context/AppContext';
import { AppRouter } from './router';

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <AppProvider>
        <AppRouter />
      </AppProvider>
    </MotionConfig>
  );
}
