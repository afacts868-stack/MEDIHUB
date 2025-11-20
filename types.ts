import React from 'react';

export enum Sender {
  User = 'user',
  Bot = 'bot'
}

export interface Message {
  id: string;
  text: string;
  sender: Sender;
  timestamp: Date;
}

export interface HealthMetric {
  date: string;
  value: number;
  unit: string;
  status: 'Normal' | 'Warning' | 'Critical';
}

export interface PatientData {
  heartRate: HealthMetric[];
  bloodPressure: { date: string; systolic: number; diastolic: number }[];
  sleepHours: HealthMetric[];
}

export interface BusinessModelSection {
  id: string;
  title: string;
  icon: React.ReactNode;
  content: string[];
  color: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  avatar?: string;
}