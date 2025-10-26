export interface StandardTask {
  id: string;
  label: string;
  weight: number;
  completed: boolean;
}

export interface Subtask {
  id: string;
  label: string;
  completed: boolean;
}

export interface Product {
  id: string;
  name: string;
  startDate: string; // ISO string
  endDate: string; // ISO string
  standardTasks: StandardTask[];
  subtasks: Subtask[];
  notes: string;
  lastChange: string; // ISO string for activity feed
}

export interface ProductSnapshot {
  productId: string;
  completion: number;
}

export interface Snapshot {
  id: string;
  date: string; // ISO string
  products: ProductSnapshot[];
}
