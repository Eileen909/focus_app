'use client';

import { useState, useEffect } from 'react';
import { Header, Button, Layout, Container } from '../../components';

export default function FeaturesPage() {
  const [mounted, setMounted] = useState(false);
  const [activeFeature, setActiveFeature] = useState(0);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return null;
  }

  const features = [
    {
      title: "Smart Focus Timer",
      icon: "🎯",
      description: "Adaptive sessions that grow with your focus flow",
      details: [
        "Default 1-hour sessions with customizable durations",
        "Focus Momentum: Sessions extend automatically when you're in deep flow",
        "Gentle extension prompts: 'You're in the zone! Continue for 15 more minutes?'",
        "Session pause/resume functionality",
        "Cross-device session continuity"
      ],
      color: "var(--color-primary)"
    },
    {
      title: "Intelligent Website Blocking",
      icon: "🚫",
      description: "Escalating intervention system that respects your agency",
      details: [
        "Gentle Nudge (3 attempts): 'Are you sure you want to visit YouTube?'",
        "Delay Phase: 10-second countdown with reflection prompt",
        "Strict Blocking: Complete block with motivational message",
        "Customizable blocked websites list",
        "Smart categorization (Social Media, Entertainment, News)"
      ],
      color: "var(--color-secondary)"
    },
    {
      title: "Assignment Integration",
      icon: "📝",
      description: "Connect your focus sessions with real coursework",
      details: [
        "Add upcoming assignments with due dates",
        "Priority levels (High, Medium, Low)",
        "Integration with focus sessions",
        "Deadline proximity alerts",
        "Study time allocation suggestions"
      ],
      color: "var(--color-accent)"
    },
    {
      title: "Productivity Analytics", 
      icon: "📊",
      description: "Smart insights to optimize your study patterns",
      details: [
        "Daily performance tracking",
        "Weekly/Monthly trends analysis",
        "Best focus time identification",
        "Smart recommendations based on your patterns",
        "Visual dashboards with beautiful charts"
      ],
      color: "var(--color-info)"
    },
    {
      title: "Relaxing Break Activities",
      icon: "🌸",
      description: "Recharge your mind with calming activities",
      details: [
        "Coloring activities with mandala patterns",
        "Word puzzles and vocabulary games",
        "Guided breathing exercises (4-7-8, Box breathing)",
        "Daily variety to prevent boredom",
        "Progress tracking for completed activities"
      ],
      color: "var(--color-accent)"
    },
    {
      title: "Cross-Device Sync",
      icon: "🔄",
      description: "Seamless experience across all your devices",
      details: [
        "Real-time session sync across devices",
        "Settings synchronization",
        "Analytics data sync",
        "Progressive Web App capabilities",
        "Offline functionality for basic timer features"
      ],
      color: "var(--color-success)"
    }
  ];

  return (
    <Layout>
      <Header />
      
      <Container>
        <div className="text-center mb-12">
          <h1 className="text-3xl font-light mb-4" style={{ color: 'var(--color-text-primary)' }}>
            Features
          </h1>
          <p className="text-lg font-light" style={{ color: 'var(--color-text-secondary)' }}>
            Everything you need to focus
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mb-12">
          {features.slice(0, 3).map((feature, index) => (
            <div 
              key={index}
              className="text-center p-6 rounded-lg"
              style={{ backgroundColor: 'var(--color-surface)' }}
            >
              <div className="text-3xl mb-4">{feature.icon}</div>
              <h3 className="text-lg font-medium mb-2" style={{ color: 'var(--color-text-primary)' }}>
                {feature.title}
              </h3>
              <p className="text-sm" style={{ color: 'var(--color-text-secondary)' }}>
                {feature.description}
              </p>
            </div>
          ))}
        </div>

        <div className="text-center">
          <Button href="/focus" size="large">
            Try Now
          </Button>
        </div>
      </Container>
    </Layout>
  );
}
