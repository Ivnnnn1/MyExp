    import React, {
    createContext,
    useContext,
    useEffect,
    useState,
    ReactNode,
    } from "react";
    import AsyncStorage from "@react-native-async-storage/async-storage";

    export type TransactionType = "Expense" | "Income";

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
    addTransaction: (t: Omit<Transaction, "id">) => Promise<void>;
    deleteTransaction: (id: string) => Promise<void>;
    totalIncome: number;
    totalExpense: number;
    netWorth: number;
    }

    const STORAGE_KEY = "@expense_tracker:transactions";

    const TransactionContext = createContext<TransactionContextValue | undefined>(
    undefined,
    );

    // ⬇️ MUST have `export` keyword here
    export function TransactionProvider({ children }: { children: ReactNode }) {
    const [transactions, setTransactions] = useState<Transaction[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        (async () => {
        try {
            const raw = await AsyncStorage.getItem(STORAGE_KEY);
            if (raw) setTransactions(JSON.parse(raw));
        } catch (e) {
            console.warn("Failed to load transactions", e);
        } finally {
            setLoading(false);
        }
        })();
    }, []);

    const persist = async (next: Transaction[]) => {
        setTransactions(next);
        try {
        await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(next));
        } catch (e) {
        console.warn("Failed to save transactions", e);
        }
    };

    const addTransaction = async (t: Omit<Transaction, "id">) => {
        const newTx: Transaction = {
        ...t,
        id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
        };
        const next = [newTx, ...transactions].sort(
        (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime(),
        );
        await persist(next);
    };

    const deleteTransaction = async (id: string) => {
        await persist(transactions.filter((t) => t.id !== id));
    };

    const totalIncome = transactions
        .filter((t) => t.type === "Income")
        .reduce((sum, t) => sum + t.amount, 0);

    const totalExpense = transactions
        .filter((t) => t.type === "Expense")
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

    // ⬇️ MUST have `export` keyword here
    export function useTransactions() {
    const ctx = useContext(TransactionContext);
    if (!ctx) {
        throw new Error("useTransactions must be used inside TransactionProvider");
    }
    return ctx;
    }
