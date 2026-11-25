

import React from 'react';
import { ServiceItem, NavItem } from './types';

export const NAV_ITEMS: NavItem[] = [
  { label: 'Home', href: '#inicio' },
  { label: 'Services', href: '#servicios' },
  { label: 'AI & Future', href: '#ai' },
  { label: 'About Us', href: '#nosotros' },
  { label: 'Contact', href: '#contacto' },
];

export const SERVICES: ServiceItem[] = [
  {
    id: '1',
    title: 'Infrastructure Assessment',
    description: 'Comprehensive evaluation of your IT environments to identify bottlenecks, optimize resources, and ensure scalability.',
    icon: '🔍',
    category: 'Infrastructure',
  },
  {
    id: '2',
    title: 'App Architecture & Security',
    description: 'End-to-end design of applications, robust databases, and enterprise services with a "security-first" approach.',
    icon: '📐',
    category: 'Software Engineering',
  },
  {
    id: '3',
    title: 'Digital Presence & AI Agents',
    description: 'Complete ecosystem setup: web platforms, domains, custom local apps, and intelligent IVR voice agents.',
    icon: '🌐',
    category: 'Digital Strategy',
  },
  {
    id: '4',
    title: 'Data Analytics & BI Reporting',
    description: 'Transform raw data into actionable commercial insights with customized dashboards and comprehensive reports.',
    icon: '📊',
    category: 'Data & Analytics',
  },
  {
    id: '5',
    title: 'IT Project Implementation',
    description: 'Agile execution of technology projects spanning custom applications, databases, and integrated services.',
    icon: '🚀',
    category: 'Projects',
  },
  {
    id: '6',
    title: 'Continuous Maintenance',
    description: 'Proactive support and ongoing maintenance for applications and mission-critical infrastructure to guarantee maximum uptime.',
    icon: '⚙️',
    category: 'Support',
  },
];

