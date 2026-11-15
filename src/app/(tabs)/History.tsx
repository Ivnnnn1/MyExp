import { useState } from 'react';
import { View, Text, ScrollView, Pressable, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { globalStyles, globalTheme } from '../../styles/globalTheme';
import { useTransactions, TransactionType } from '../../context/TransactionContext';

const fmt = (n: number) =>
    '₱' + n.toLocaleString('en-PH', { minimumFractionDigits: 2, maximumFractionDigits: 2 });

type Filter = 'All' | TransactionType;

export default function HistoryScreen() {
    const { transactions, deleteTransaction, totalIncome, totalExpense } = useTransactions();
    const [filter, setFilter] = useState<Filter>('All');

    const filtered = filter === 'All' ? transactions : transactions.filter((t) => t.type === filter);

    const confirmDelete = (id: string) => {
        Alert.alert('Delete transaction', 'Are you sure?', [
            { text: 'Cancel', style: 'cancel' },
            { text: 'Delete', style: 'destructive', onPress: () => deleteTransaction(id) },
        ]);
    };

    return (
        <SafeAreaView style={globalStyles.screen}>
            <View style={globalStyles.homeHeader}>
                <Text style={globalStyles.subTitle}>History</Text>
            </View>

            {/* Summary */}
            <View style={globalStyles.historySummary}>
                <View style={{ flex: 1 }}>
                    <Text style={globalStyles.historySummaryLabel}>Income</Text>
                    <Text style={[globalStyles.historySummaryValue, { color: globalTheme.colors.success }]}>
                        + {fmt(totalIncome)}
                    </Text>
                </View>
                <View style={{ flex: 1, alignItems: 'flex-end' }}>
                    <Text style={globalStyles.historySummaryLabel}>Expense</Text>
                    <Text style={[globalStyles.historySummaryValue, { color: globalTheme.colors.danger }]}>
                        - {fmt(totalExpense)}
                    </Text>
                </View>
            </View>

            {/* Filters */}
            <View style={globalStyles.filterRow}>
                {(['All', 'Expense', 'Income'] as Filter[]).map((f) => (
                    <Pressable
                        key={f}
                        onPress={() => setFilter(f)}
                        style={[
                            globalStyles.filterButton,
                            filter === f && { backgroundColor: globalTheme.colors.primary },
                        ]}
                    >
                        <Text
                            style={{
                                color: filter === f ? '#fff' : globalTheme.colors.text,
                                fontWeight: '600',
                                fontSize: 13,
                            }}
                        >
                            {f}
                        </Text>
                    </Pressable>
                ))}
            </View>

            <ScrollView showsVerticalScrollIndicator={false}>
                {filtered.length === 0 ? (
                    <View style={{ marginTop: 40, alignItems: 'center' }}>
                        <Text style={{ color: globalTheme.colors.textLight }}>No transactions to show.</Text>
                    </View>
                ) : (
                    filtered.map((t) => (
                        <Pressable
                            key={t.id}
                            onLongPress={() => confirmDelete(t.id)}
                            style={globalStyles.recentTransaction}
                        >
                            <View style={globalStyles.transactionLeft}>
                                <View>
                                    <Text style={globalStyles.transactionTitle}>{t.description}</Text>
                                    <Text style={globalStyles.transactionSubtitle}>
                                        {t.category} · {new Date(t.date).toLocaleDateString('en-PH')}
                                    </Text>
                                </View>
                            </View>
                            <View style={globalStyles.transactionRight}>
                                <Text
                                    style={[
                                        globalStyles.transactionAmount,
                                        {
                                            color:
                                                t.type === 'Income'
                                                    ? globalTheme.colors.success
                                                    : globalTheme.colors.danger,
                                        },
                                    ]}
                                >
                                    {t.type === 'Income' ? '+' : '-'} {fmt(t.amount)}
                                </Text>
                            </View>
                        </Pressable>
                    ))
                )}
            </ScrollView>
        </SafeAreaView>
    );
}