import React, { createContext, useContext, useEffect, useState, ReactNode, useRef } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

export type TransactionType = 'Expense' | 'Income';

export interface Transaction {
    id: string;
    type: TransactionType;
    amount: number;
    category: string;
    description: string;
    date: string;
}

interface TransactionContextValue {
    transactions: Transaction[];
    loading: boolean;
    addTransaction: (t: Omit<Transaction, 'id'>) => Promise<void>;
    deleteTransaction: (id: string) => Promise<void>;
    totalIncome: number;
    totalExpense: number;
    netWorth: number;
}

const STORAGE_KEY = '@expense_tracker:transactions';

const TransactionContext = createContext<TransactionContextValue | undefined>(undefined);

export function TransactionProvider({ children }: { children: ReactNode }) {
    const [transactions, setTransactions] = useState<Transaction[]>([]);
    const [loading, setLoading] = useState(true);

    // We use a ref to track if the initial load is done.
    // This prevents us from overwriting storage with an empty array before it loads!
    const isLoaded = useRef(false);

    // 1. Load data on mount
    useEffect(() => {
        (async () => {
            try {
                const raw = await AsyncStorage.getItem(STORAGE_KEY);
                if (raw) {
                    setTransactions(JSON.parse(raw));
                }
            } catch (e) {
                console.warn('Failed to load transactions', e);
            } finally {
                setLoading(false);
                isLoaded.current = true; // Mark as loaded
            }
        })();
    }, []);

    // 2. Automatically save whenever 'transactions' state changes
    useEffect(() => {
        // Don't save if we are still loading OR if the initial load hasn't finished
        if (loading || !isLoaded.current) return;

        const saveToStorage = async () => {
            try {
                await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(transactions));
                // console.log("Successfully saved to storage!"); // Uncomment to test
            } catch (e) {
                console.warn('Failed to save transactions', e);
            }
        };

        saveToStorage();
    }, [transactions, loading]);

    // 3. Actions
    const addTransaction = async (t: Omit<Transaction, 'id'>) => {
        const newTx: Transaction = {
            ...t,
            id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
        };

        // Functional update guarantees we get the most up-to-date previous state
        setTransactions((prev) => {
            return [newTx, ...prev].sort(
                (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime(),
            );
        });
    };

    const deleteTransaction = async (id: string) => {
        setTransactions((prev) => prev.filter((t) => t.id !== id));
    };

    // 4. Derived State
    const totalIncome = transactions
        .filter((t) => t.type === 'Income')
        .reduce((sum, t) => sum + t.amount, 0);

    const totalExpense = transactions
        .filter((t) => t.type === 'Expense')
        .reduce((sum, t) => sum + t.amount, 0);

    const netWorth = totalIncome - totalExpense;

    return (
        <TransactionContext.Provider
            value={{
                transactions,
                loading,
                addTransaction,
                deleteTransaction,
                totalIncome,
                totalExpense,
                netWorth,
            }}
        >
            {children}
        </TransactionContext.Provider>
    );
}

export function useTransactions() {
    const ctx = useContext(TransactionContext);
    if (!ctx) {
        throw new Error('useTransactions must be used inside TransactionProvider');
    }
    return ctx;
}
