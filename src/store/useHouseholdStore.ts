import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export interface Transaction {
    id: string;
    date: string;
    amount: number;
    type: 'income' | 'expense';
    largeCategoryId: string;
    mediumCategoryId: string;
    smallCategoryId: string;
    merchant: string;
    note: string;
}

interface HouseholdStore {
    transactions: Transaction[];
    monthlyIncome: number;
    monthlyFixedBudget: number;
    monthlyVariableBudget: number;
    tuitionGoal: number;
    streak: number;
    lastEntryDate: string | null;

    addTransaction: (transaction: Omit<Transaction, 'id'>) => void;
    deleteTransaction: (id: string) => void;
    updateTransaction: (id: string, transaction: Partial<Omit<Transaction, 'id'>>) => void;
    updateMonthlyIncome: (amount: number) => void;
    checkStreak: () => void;
}

export const useHouseholdStore = create<HouseholdStore>()(
    persist(
        (set, get) => ({
            transactions: [],
            monthlyIncome: 2600000,
            monthlyFixedBudget: 600000,
            monthlyVariableBudget: 800000,
            tuitionGoal: 40000000, // 4천만원으로 상향 조정
            streak: 0,
            lastEntryDate: null,

            addTransaction: (transaction) => {
                const newTransaction = {
                    ...transaction,
                    id: crypto.randomUUID(),
                };
                const today = new Date().toISOString().split('T')[0];
                const lastDate = get().lastEntryDate;

                let newStreak = get().streak;
                if (lastDate !== today) {
                    if (lastDate === new Date(Date.now() - 86400000).toISOString().split('T')[0]) {
                        newStreak += 1;
                    } else if (!lastDate) {
                        newStreak = 1;
                    } else {
                        newStreak = 1;
                    }
                }

                set((state) => ({
                    transactions: [newTransaction, ...state.transactions],
                    streak: newStreak,
                    lastEntryDate: today,
                }));
            },

            deleteTransaction: (id) => {
                set((state) => ({
                    transactions: state.transactions.filter((t) => t.id !== id),
                }));
            },

            updateTransaction: (id, updatedData) => {
                set((state) => ({
                    transactions: state.transactions.map((t) =>
                        t.id === id ? { ...t, ...updatedData } : t
                    ),
                }));
            },

            updateMonthlyIncome: (amount) => set({ monthlyIncome: amount }),

            checkStreak: () => {
                const lastDate = get().lastEntryDate;
                if (lastDate && lastDate < new Date(Date.now() - 86400000).toISOString().split('T')[0]) {
                    set({ streak: 0 });
                }
            },
        }),
        {
            name: 'household-account-book-storage',
        }
    )
);
