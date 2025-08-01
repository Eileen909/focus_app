'use client';

import { useState, useEffect } from 'react';
import { Header, DurationSelector, Button, ProgressCircle, PageTitle, Layout, Container } from '../../components';

export default function FocusPage() {
  const [mounted, setMounted] = useState(false);
  const [sessionTime, setSessionTime] = useState(60); // minutes
  const [isSessionActive, setIsSessionActive] = useState(false);
  const [timeRemaining, setTimeRemaining] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    let interval = null;
    if (isSessionActive && !isPaused && timeRemaining > 0) {
      interval = setInterval(() => {
        setTimeRemaining(timeRemaining => timeRemaining - 1);
      }, 1000);
    } else if (timeRemaining === 0 && isSessionActive) {
      setIsSessionActive(false);
      // Session completed - could show celebration here
    }
    return () => clearInterval(interval);
  }, [isSessionActive, isPaused, timeRemaining]);

  const startSession = () => {
    setTimeRemaining(sessionTime * 60); // Convert to seconds
    setIsSessionActive(true);
    setIsPaused(false);
  };

  const pauseSession = () => {
    setIsPaused(!isPaused);
  };

  const stopSession = () => {
    setIsSessionActive(false);
    setTimeRemaining(0);
    setIsPaused(false);
  };

  const formatTime = (seconds) => {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;
    return `${minutes.toString().padStart(2, '0')}:${remainingSeconds.toString().padStart(2, '0')}`;
  };

  const getProgressPercentage = () => {
    if (!isSessionActive || timeRemaining === 0) return 0;
    return ((sessionTime * 60 - timeRemaining) / (sessionTime * 60)) * 100;
  };

  if (!mounted) {
    return null;
  }

  return (
    <Layout>
      <Header />

      <Container>
        <PageTitle>Focus Session</PageTitle>

        {!isSessionActive ? (
          // Session Setup
          <div className="max-w-md mx-auto">
            <div className="p-8 rounded-2xl border" 
                 style={{ 
                   backgroundColor: 'var(--color-surface)', 
                   borderColor: 'var(--color-border)' 
                 }}>
              
              <DurationSelector 
                sessionTime={sessionTime}
                onSessionTimeChange={setSessionTime}
              />

              <Button onClick={startSession} className="w-full">
                Start Focus
              </Button>
            </div>
          </div>
        ) : (
          // Active Session
          <div className="max-w-lg mx-auto text-center">
            <ProgressCircle 
              timeRemaining={timeRemaining}
              sessionTime={sessionTime}
            />

            {/* Session Status */}
            <div className="mb-6">
              <h2 className="text-xl font-light mb-1" style={{ color: 'var(--color-text-primary)' }}>
                {isPaused ? 'Paused' : 'Focus Mode'}
              </h2>
            </div>

            {/* Control Buttons */}
            <div className="flex justify-center space-x-3">
              <Button 
                onClick={pauseSession}
                variant="secondary"
                size="medium"
              >
                {isPaused ? 'Resume' : 'Pause'}
              </Button>
              <Button 
                onClick={stopSession}
                className="px-4 py-2 rounded-lg font-medium transition-opacity hover:opacity-70"
                style={{
                  backgroundColor: 'var(--color-error)',
                  color: 'white'
                }}
              >
                Stop
              </Button>
            </div>
          </div>
        )}
      </Container>
    </Layout>
  );
}
