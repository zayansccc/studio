import type { StandardTask } from './types';

export const STANDARD_CHECKLIST_TEMPLATE: Omit<StandardTask, 'completed' | 'id'>[] = [
  { label: 'BC & Pricing', weight: 20 },
  { label: 'Contract & SLA', weight: 25 },
  { label: 'Cyber Approval', weight: 15 },
  { label: 'Technical Implementation', weight: 30 },
  { label: 'Marketing & Launch Plan', weight: 10 },
];
