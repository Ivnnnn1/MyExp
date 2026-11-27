import { useState } from 'react';
import { View, Text, ScrollView, Pressable, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { globalStyles, globalTheme } from '../../styles/globalTheme';
import { useTransactions, TransactionType } from '../../context/TransactionContext';
import { CATEGORY_BY_KEY, UNKNOWN_CATEGORY } from '../../constant/categories';

const fmt = (n: number) =>
    '₱' + n.toLocaleString('en-PH', { minimumFractionDigits: 2, maximumFractionDigits: 2 });

type Filter = 'All' | TransactionType;

/** Filter definitions — label + icon together keeps the render loop simple. */
const FILTERS: { value: Filter; label: string; icon: keyof typeof Ionicons.glyphMap }[] = [
    { value: 'All', label: 'All', icon: 'list-outline' },
    { value: 'Expense', label: 'Expense', icon: 'arrow-up-circle-outline' }, // money out
    { value: 'Income', label: 'Income', icon: 'arrow-down-circle-outline' }, // money in
];

/** Friendly relative date; falls back to "12 Nov 2025" for older entries. */
function formatDate(iso: string): string {
    const d = new Date(iso);
    const diffDays = Math.floor((Date.now() - d.getTime()) / 86_400_000);
    if (diffDays === 0) return 'Today';
    if (diffDays === 1) return 'Yesterday';
    return d.toLocaleDateString('en-PH', { day: '2-digit', month: 'short', year: 'numeric' });
}

/**
 * HistoryScreen — full transaction log with income/expense filters.
 * Rows are not tappable to edit (no edit flow yet); long-press deletes
 * after a confirmation alert.
 */
export default function HistoryScreen() {
    const { transactions, deleteTransaction, totalIncome, totalExpense } = useTransactions();
    const [filter, setFilter] = useState<Filter>('All');

    const filtered =
        filter === 'All' ? transactions : transactions.filter((t) => t.type === filter);

    // Pre-compute counts so each pill can show "Expense (12)" without
    // re-filtering inside the render loop.
    const counts: Record<Filter, number> = {
        All: transactions.length,
        Expense: transactions.filter((t) => t.type === 'Expense').length,
        Income: transactions.filter((t) => t.type === 'Income').length,
    };

    /** Long-press delete: confirm first since there's no undo. */
    const confirmDelete = (id: string) => {
        Alert.alert('Delete transaction', 'This cannot be undone.', [
            { text: 'Cancel', style: 'cancel' },
            { text: 'Delete', style: 'destructive', onPress: () => deleteTransaction(id) },
        ]);
    };

    return (
        <SafeAreaView style={globalStyles.screen}>
            {/* ── Header ─────────────────────────────────────────────── */}
            <View style={globalStyles.homeHeader}>
                <Text style={globalStyles.subTitle}>History</Text>
                <View style={globalStyles.historyCountBadge}>
                    <Text style={globalStyles.historyCountText}>
                        {transactions.length}{' '}
                        {transactions.length === 1 ? 'transaction' : 'transactions'}
                    </Text>
                </View>
            </View>

            {/* ── Income / Expense totals ────────────────────────────── */}
            <View style={globalStyles.historySummary}>
                <View style={{ flex: 1 }}>
                    <Text style={globalStyles.historySummaryLabel}>Income</Text>
                    <Text
                        style={[
                            globalStyles.historySummaryValue,
                            { color: globalTheme.colors.success },
                        ]}
                    >
                        + {fmt(totalIncome)}
                    </Text>
                </View>
                <View style={{ flex: 1, alignItems: 'flex-end' }}>
                    <Text style={globalStyles.historySummaryLabel}>Expense</Text>
                    <Text
                        style={[
                            globalStyles.historySummaryValue,
                            { color: globalTheme.colors.danger },
                        ]}
                    >
                        - {fmt(totalExpense)}
                    </Text>
                </View>
            </View>

            {/* ── Filter pills ───────────────────────────────────────── */}
            <View style={globalStyles.filterRow}>
                {FILTERS.map((f) => {
                    const active = filter === f.value;
                    const fg = active ? '#fff' : globalTheme.colors.text;
                    return (
                        <Pressable
                            key={f.value}
                            onPress={() => setFilter(f.value)}
                            style={[
                                globalStyles.filterButton,
                                active && {
                                    backgroundColor: globalTheme.colors.primary,
                                    borderColor: globalTheme.colors.primary,
                                },
                            ]}
                        >
                            <View style={globalStyles.filterButtonInner}>
                                <Ionicons name={f.icon} size={14} color={fg} />
                                <Text style={[globalStyles.filterButtonText, { color: fg }]}>
                                    {f.label}
                                </Text>
                                <Text
                                    style={[
                                        globalStyles.filterButtonText,
                                        { color: fg, opacity: 0.6 },
                                    ]}
                                >
                                    {counts[f.value]}
                                </Text>
                            </View>
                        </Pressable>
                    );
                })}
            </View>

            {/* ── List ───────────────────────────────────────────────── */}
            <ScrollView
                showsVerticalScrollIndicator={false}
                contentContainerStyle={{ paddingBottom: 24 }}
            >
                {filtered.length === 0 ? (
                    <View style={globalStyles.emptyState}>
                        <Ionicons
                            name="receipt-outline"
                            size={44}
                            color={globalTheme.colors.textLight}
                        />
                        <Text style={globalStyles.emptyTitle}>
                            {filter === 'All'
                                ? 'No transactions yet'
                                : `No ${filter.toLowerCase()} transactions`}
                        </Text>
                        <Text style={globalStyles.emptyHint}>
                            {filter === 'All'
                                ? 'Add one from the Transaction tab'
                                : 'Try a different filter or add a new one'}
                        </Text>
                    </View>
                ) : (
                    <>
                        {filtered.map((t) => {
                            const cat = CATEGORY_BY_KEY.get(t.category) ?? UNKNOWN_CATEGORY;
                            const isIncome = t.type === 'Income';
                            return (
                                <Pressable
                                    key={t.id}
                                    onLongPress={() => confirmDelete(t.id)}
                                    style={globalStyles.recentTransaction}
                                >
                                    <View
                                        style={[
                                            globalStyles.transactionIcon,
                                            { backgroundColor: cat.color + '22' },
                                        ]}
                                    >
                                        <Ionicons name={cat.icon} size={20} color={cat.color} />
                                    </View>

                                    <View style={globalStyles.transactionDetails}>
                                        <Text
                                            style={globalStyles.transactionTitle}
                                            numberOfLines={1}
                                        >
                                            {t.description}
                                        </Text>
                                        <Text style={globalStyles.transactionSubtitle}>
                                            {cat.label} · {formatDate(t.date)}
                                        </Text>
                                    </View>

                                    <Text
                                        style={[
                                            globalStyles.transactionAmount,
                                            {
                                                color: isIncome
                                                    ? globalTheme.colors.success
                                                    : globalTheme.colors.danger,
                                            },
                                        ]}
                                    >
                                        {isIncome ? '+' : '-'} {fmt(t.amount)}
                                    </Text>
                                </Pressable>
                            );
                        })}
                        <Text style={globalStyles.listHint}>Long-press any row to delete</Text>
                    </>
                )}
            </ScrollView>
        </SafeAreaView>
    );
}
