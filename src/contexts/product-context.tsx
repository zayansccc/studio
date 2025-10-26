"use client";

import React, { createContext, useContext, ReactNode, useMemo, useState, useEffect } from 'react';
import type { Product, Snapshot, StandardTask, Subtask } from '@/lib/types';
import { useLocalStorageState } from '@/hooks/use-local-storage-state';
import { STANDARD_CHECKLIST_TEMPLATE } from '@/lib/constants';
import { addDays, formatISO } from 'date-fns';
import { useToast } from '@/hooks/use-toast';

interface ProductContextType {
  products: Product[];
  snapshots: Snapshot[];
  loading: boolean;
  addProduct: () => void;
  updateProduct: (productId: string, updates: Partial<Product>) => void;
  removeProduct: (productId: string) => void;
  updateStandardTask: (productId: string, taskId: string, completed: boolean) => void;
  addSubtask: (productId: string) => void;
  updateSubtask: (productId: string, subtaskId: string, updates: Partial<Subtask>) => void;
  removeSubtask: (productId: string, subtaskId: string) => void;
  saveSnapshot: () => void;
  getCompletionPercentage: (product: Product) => number;
}

const ProductContext = createContext<ProductContextType | undefined>(undefined);

export function ProductProvider({ children }: { children: ReactNode }) {
  const [products, setProducts, isProductsLoading] = useLocalStorageState<Product[]>('products', []);
  const [snapshots, setSnapshots, isSnapshotsLoading] = useLocalStorageState<Snapshot[]>('snapshots', []);
  const { toast } = useToast();
  
  const loading = isProductsLoading || isSnapshotsLoading;

  const getCompletionPercentage = (product: Product): number => {
    const totalWeight = product.standardTasks.reduce((sum, task) => sum + task.weight, 0);
    if (totalWeight === 0) return 0;
    const completedWeight = product.standardTasks
      .filter(task => task.completed)
      .reduce((sum, task) => sum + task.weight, 0);
    return Math.round((completedWeight / totalWeight) * 100);
  };
  
  const addProduct = () => {
    const newProduct: Product = {
      id: `prod_${new Date().getTime()}`,
      name: 'New Product',
      startDate: formatISO(new Date()),
      endDate: formatISO(addDays(new Date(), 30)),
      standardTasks: STANDARD_CHECKLIST_TEMPLATE.map((task, index) => ({
        ...task,
        id: `std_task_${index + 1}`,
        completed: false,
      })),
      subtasks: [],
      notes: '',
      lastChange: formatISO(new Date()),
    };
    setProducts(prev => [newProduct, ...prev]);
    toast({ title: "Product Added", description: "A new product has been created." });
  };

  const updateProduct = (productId: string, updates: Partial<Product>) => {
    setProducts(prev =>
      prev.map(p =>
        p.id === productId ? { ...p, ...updates, lastChange: formatISO(new Date()) } : p
      )
    );
  };

  const removeProduct = (productId: string) => {
    setProducts(prev => prev.filter(p => p.id !== productId));
    toast({ title: "Product Removed", description: "The product has been deleted." });
  };

  const updateStandardTask = (productId: string, taskId: string, completed: boolean) => {
    setProducts(prev => prev.map(p => {
      if (p.id === productId) {
        const newTasks = p.standardTasks.map(t => t.id === taskId ? { ...t, completed } : t);
        return { ...p, standardTasks: newTasks, lastChange: formatISO(new Date()) };
      }
      return p;
    }));
  };

  const addSubtask = (productId: string) => {
    const newSubtask: Subtask = {
      id: `sub_${new Date().getTime()}`,
      label: 'New Subtask',
      completed: false
    };
    setProducts(prev => prev.map(p =>
      p.id === productId ? { ...p, subtasks: [...p.subtasks, newSubtask], lastChange: formatISO(new Date()) } : p
    ));
  };
  
  const updateSubtask = (productId: string, subtaskId: string, updates: Partial<Subtask>) => {
    setProducts(prev => prev.map(p => {
      if (p.id === productId) {
        const newSubtasks = p.subtasks.map(st => st.id === subtaskId ? { ...st, ...updates } : st);
        return { ...p, subtasks: newSubtasks, lastChange: formatISO(new Date()) };
      }
      return p;
    }));
  };

  const removeSubtask = (productId: string, subtaskId: string) => {
    setProducts(prev => prev.map(p =>
      p.id === productId ? { ...p, subtasks: p.subtasks.filter(st => st.id !== subtaskId), lastChange: formatISO(new Date()) } : p
    ));
  };

  const saveSnapshot = () => {
    const newSnapshot: Snapshot = {
      id: `snap_${new Date().getTime()}`,
      date: formatISO(new Date()),
      products: products.map(p => ({
        productId: p.id,
        completion: getCompletionPercentage(p),
      })),
    };
    setSnapshots(prev => [newSnapshot, ...prev]);
    toast({ title: "Snapshot Saved", description: "Weekly progress has been recorded." });
  };
  
  const value = useMemo(() => ({
    products,
    snapshots,
    loading,
    addProduct,
    updateProduct,
    removeProduct,
    updateStandardTask,
    addSubtask,
    updateSubtask,
    removeSubtask,
    saveSnapshot,
    getCompletionPercentage,
  }), [products, snapshots, loading]);

  return (
    <ProductContext.Provider value={value}>
      {children}
    </ProductContext.Provider>
  );
}

export function useProducts() {
  const context = useContext(ProductContext);
  if (context === undefined) {
    throw new Error('useProducts must be used within a ProductProvider');
  }
  return context;
}
