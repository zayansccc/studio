import type { StandardTask } from './types';

export const STANDARD_CHECKLIST_TEMPLATE: Omit<StandardTask, 'completed' | 'id'>[] = [
  { label: 'BC & Pricing', weight: 15 },
  { label: 'Contract & SLA', weight: 20 },
  { label: 'Cyber Approval', weight: 10 },
  { label: 'Test Environment', weight: 15 },
  { label: 'UAT for support channel', weight: 10 },
  { label: 'UAT Selling channel', weight: 10 },
  { label: 'Production environment', weight: 10 },
  { label: 'Marketing & Launch Plan', weight: 10 },
];
