import { create } from 'zustand';
import { recentTransactions as initialTransactions } from '../data/mockData';

const useStore = create((set) => ({
  role: 'Viewer', // Default role
  setRole: (newRole) => set({ role: newRole }),
  
  transactions: initialTransactions,
  
  // Admin actions
  addTransaction: (tx) => set((state) => ({
    transactions: [{ id: Date.now(), ...tx }, ...state.transactions]
  })),
  
  deleteTransaction: (id) => set((state) => ({
    transactions: state.transactions.filter(tx => tx.id !== id)
  }))
}));

export default useStore;
