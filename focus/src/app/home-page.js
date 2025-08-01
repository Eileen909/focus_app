'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';

export default function Home() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return null; // Prevent hydration mismatch
  }

  return (
    <div className="min-h-screen flex flex-col">
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-200 dark:bg-slate-900/80 dark:border-slate-700">
        <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 rounded-lg gradient-accent flex items-center justify-center">
              <span className="text-white font-bold text-lg">F</span>
            </div>
            <span className="text-xl font-semibold" style={{ color: 'var(--color-text-primary)' }}>
              FocusFlow
            </span>
          </div>
          
          <div className="flex items-center space-x-6">
            <Link 
              href="/dashboard" 
              className="text-sm font-medium hover:opacity-70 transition-opacity"
              style={{ color: 'var(--color-text-secondary)' }}
            >
              Dashboard
            </Link>
            <Link 
              href="/focus" 
              className="px-4 py-2 rounded-lg text-sm font-medium text-white transition-all hover:scale-105"
              style={{ backgroundColor: 'var(--color-accent)' }}
            >
              Start Focus
            </Link>
          </div>
        </nav>
      </header>

      {/* Main Content */}
      <main className="flex-1 pt-16">
        {/* Hero Section */}
        <section className="relative overflow-hidden py-20 sm:py-32">
          {/* Background gradient */}
          <div className="absolute inset-0 gradient-primary opacity-5"></div>
          
          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center animate-fade-in">
              {/* Badge */}
              <div className="inline-flex items-center px-4 py-2 rounded-full text-sm font-medium mb-8 border"
                   style={{ 
                     backgroundColor: 'var(--color-surface)', 
                     borderColor: 'var(--color-border)',
                     color: 'var(--color-accent)' 
                   }}>
                <span className="w-2 h-2 rounded-full mr-2" style={{ backgroundColor: 'var(--color-accent)' }}></span>
                Designed for College Students
              </div>

              {/* Main heading */}
              <h1 className="text-4xl sm:text-6xl lg:text-7xl font-bold tracking-tight mb-6">
                <span style={{ color: 'var(--color-text-primary)' }}>Focus Deep.</span>
                <br />
                <span style={{ color: 'var(--color-accent)' }}>Study Smart.</span>
              </h1>

              {/* Subtitle */}
              <p className="text-xl sm:text-2xl max-w-3xl mx-auto mb-10 leading-relaxed"
                 style={{ color: 'var(--color-text-secondary)' }}>
                An intelligent focus app that blocks distractions, adapts to your study patterns, 
                and helps you achieve deep focus with calming break activities.
              </p>

              {/* CTA buttons */}
              <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                <Link 
                  href="/focus"
                  className="px-8 py-4 rounded-xl text-lg font-semibold text-white transition-all hover:scale-105 hover:shadow-lg"
                  style={{ backgroundColor: 'var(--color-accent)' }}
                >
                  Start Your First Session
                </Link>
                <Link 
                  href="/features"
                  className="px-8 py-4 rounded-xl text-lg font-semibold border transition-all hover:scale-105"
                  style={{ 
                    color: 'var(--color-text-primary)', 
                    borderColor: 'var(--color-border)',
                    backgroundColor: 'var(--color-surface)' 
                  }}
                >
                  Explore Features
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Features Overview */}
        <section className="py-20" style={{ backgroundColor: 'var(--color-surface)' }}>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-3xl sm:text-4xl font-bold mb-4" style={{ color: 'var(--color-text-primary)' }}>
                Everything You Need to Focus
              </h2>
              <p className="text-xl max-w-2xl mx-auto" style={{ color: 'var(--color-text-secondary)' }}>
                Smart features designed specifically for the modern student's workflow
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              {/* Feature 1 */}
              <div className="text-center p-8 rounded-2xl transition-all hover:scale-105"
                   style={{ backgroundColor: 'var(--color-background)' }}>
                <div className="w-16 h-16 rounded-2xl gradient-primary mx-auto mb-6 flex items-center justify-center">
                  <span className="text-2xl">🎯</span>
                </div>
                <h3 className="text-xl font-semibold mb-4" style={{ color: 'var(--color-text-primary)' }}>
                  Smart Focus Timer
                </h3>
                <p style={{ color: 'var(--color-text-secondary)' }}>
                  Adaptive sessions that extend when you're in deep flow, with gentle prompts to keep you focused.
                </p>
              </div>

              {/* Feature 2 */}
              <div className="text-center p-8 rounded-2xl transition-all hover:scale-105"
                   style={{ backgroundColor: 'var(--color-background)' }}>
                <div className="w-16 h-16 rounded-2xl gradient-secondary mx-auto mb-6 flex items-center justify-center">
                  <span className="text-2xl">🚫</span>
                </div>
                <h3 className="text-xl font-semibold mb-4" style={{ color: 'var(--color-text-primary)' }}>
                  Intelligent Blocking
                </h3>
                <p style={{ color: 'var(--color-text-secondary)' }}>
                  Escalating intervention system that gently nudges you away from distractions before strict blocking.
                </p>
              </div>

              {/* Feature 3 */}
              <div className="text-center p-8 rounded-2xl transition-all hover:scale-105"
                   style={{ backgroundColor: 'var(--color-background)' }}>
                <div className="w-16 h-16 rounded-2xl gradient-accent mx-auto mb-6 flex items-center justify-center">
                  <span className="text-2xl">🌸</span>
                </div>
                <h3 className="text-xl font-semibold mb-4" style={{ color: 'var(--color-text-primary)' }}>
                  Calming Breaks
                </h3>
                <p style={{ color: 'var(--color-text-secondary)' }}>
                  Relaxing activities like coloring, word puzzles, and breathing exercises to recharge your mind.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Stats Section */}
        <section className="py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-3xl sm:text-4xl font-bold mb-4" style={{ color: 'var(--color-text-primary)' }}>
                Built for Student Success
              </h2>
            </div>

            <div className="grid sm:grid-cols-3 gap-8 text-center">
              <div>
                <div className="text-4xl sm:text-5xl font-bold mb-2" style={{ color: 'var(--color-accent)' }}>
                  80%
                </div>
                <p className="text-lg" style={{ color: 'var(--color-text-secondary)' }}>
                  Improvement in focus duration
                </p>
              </div>
              <div>
                <div className="text-4xl sm:text-5xl font-bold mb-2" style={{ color: 'var(--color-accent)' }}>
                  3x
                </div>
                <p className="text-lg" style={{ color: 'var(--color-text-secondary)' }}>
                  Fewer distractions per session
                </p>
              </div>
              <div>
                <div className="text-4xl sm:text-5xl font-bold mb-2" style={{ color: 'var(--color-accent)' }}>
                  90%
                </div>
                <p className="text-lg" style={{ color: 'var(--color-text-secondary)' }}>
                  Session completion rate
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="py-12 border-t" style={{ borderColor: 'var(--color-border)' }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row justify-between items-center">
            <div className="flex items-center space-x-2 mb-4 sm:mb-0">
              <div className="w-6 h-6 rounded gradient-accent flex items-center justify-center">
                <span className="text-white font-bold text-sm">F</span>
              </div>
              <span className="font-semibold" style={{ color: 'var(--color-text-primary)' }}>
                FocusFlow
              </span>
            </div>
            <p className="text-sm" style={{ color: 'var(--color-text-tertiary)' }}>
              © 2025 FocusFlow. Designed for student success.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
