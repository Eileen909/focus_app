'use client';

import { useState, useEffect } from 'react';
import { Header, StatCard, PeriodSelector, Button, PageTitle, Layout, Container } from '../../components';

export default function DashboardPage() {
  const [mounted, setMounted] = useState(false);
  const [selectedPeriod, setSelectedPeriod] = useState('week');

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return null;
  }

  // Mock data - in real app, this would come from your backend
  const mockStats = {
    today: {
      focusTime: 142, // minutes
      sessions: 3,
      distractionsBlocked: 12,
      productivity: 85
    },
    week: {
      focusTime: 680, // minutes
      sessions: 15,
      distractionsBlocked: 67,
      productivity: 78
    },
    month: {
      focusTime: 2340, // minutes
      sessions: 52,
      distractionsBlocked: 234,
      productivity: 82
    }
  };

  const mockAssignments = [
    { id: 1, title: 'Math Homework - Chapter 8', dueDate: '2025-08-05', priority: 'high', completed: false },
    { id: 2, title: 'English Essay - Shakespeare Analysis', dueDate: '2025-08-08', priority: 'medium', completed: false },
    { id: 3, title: 'CS Project - Web Development', dueDate: '2025-08-12', priority: 'high', completed: false },
    { id: 4, title: 'History Reading - World War II', dueDate: '2025-08-03', priority: 'low', completed: true },
  ];

  const mockRecentSessions = [
    { id: 1, duration: 45, completed: true, distractions: 3, subject: 'Math', date: '2025-08-01' },
    { id: 2, duration: 60, completed: true, distractions: 1, subject: 'English', date: '2025-08-01' },
    { id: 3, duration: 30, completed: false, distractions: 8, subject: 'CS', date: '2025-07-31' },
  ];

  const currentStats = mockStats[selectedPeriod];

  const formatTime = (minutes) => {
    const hours = Math.floor(minutes / 60);
    const mins = minutes % 60;
    if (hours > 0) {
      return `${hours}h ${mins}m`;
    }
    return `${mins}m`;
  };

  const getPriorityColor = (priority) => {
    switch(priority) {
      case 'high': return 'var(--color-error)';
      case 'medium': return 'var(--color-warning)';
      case 'low': return 'var(--color-info)';
      default: return 'var(--color-text-secondary)';
    }
  };

  const getDaysUntilDue = (dueDate) => {
    const today = new Date();
    const due = new Date(dueDate);
    const diffTime = due - today;
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays;
  };

  const periods = [
    { key: 'today', label: 'Today' },
    { key: 'week', label: 'This Week' },
    { key: 'month', label: 'This Month' }
  ];

  return (
    <Layout>
      <Header />
      
      <Container>
        <PageTitle>Dashboard</PageTitle>

        <PeriodSelector 
          selectedPeriod={selectedPeriod}
          onPeriodChange={setSelectedPeriod}
          periods={periods}
        />

        {/* Stats Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          <StatCard 
            value={formatTime(currentStats.focusTime)}
            label="Focus Time"
          />
          <StatCard 
            value={currentStats.sessions}
            label="Sessions"
          />
          <StatCard 
            value={currentStats.distractionsBlocked}
            label="Blocked"
          />
          <StatCard 
            value={`${currentStats.productivity}%`}
            label="Score"
          />
        </div>

        {/* Quick Actions */}
        <div className="text-center">
          <Button href="/focus" size="large">
            Start Focus Session
          </Button>
        </div>
      </Container>
    </Layout>
  );
}
