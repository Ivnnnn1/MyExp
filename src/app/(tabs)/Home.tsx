import { View, StyleSheet, Text, ScrollView, ActivityIndicator } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { globalStyles, globalTheme } from '../../styles/globalTheme';
import { useTransactions } from '../../context/TransactionContext';

const fmt = (n: number) =>
    '₱' + n.toLocaleString('en-PH', { minimumFractionDigits: 2, maximumFractionDigits: 2 });

const formatDate = (iso: string) => {
    const d = new Date(iso);
    const now = new Date();
    const diff = Math.floor((now.getTime() - d.getTime()) / (1000 * 60 * 60 * 24));
    if (diff === 0) return 'today';
    if (diff === 1) return 'yesterday';
    return d.toLocaleDateString('en-PH', { day: '2-digit', month: '2-digit', year: 'numeric' });
};

export default function HomeScreen() {
    const { transactions, loading, netWorth } = useTransactions();

    // Last 30 days net change %
    const now = Date.now();
    const monthAgo = now - 30 * 24 * 60 * 60 * 1000;
    const recent = transactions.filter((t) => new Date(t.date).getTime() >= monthAgo);
    const recentIncome = recent.filter((t) => t.type === 'Income').reduce((s, t) => s + t.amount, 0);
    const recentExpense = recent.filter((t) => t.type === 'Expense').reduce((s, t) => s + t.amount, 0);
    const netChange = recentIncome - recentExpense;
    const pct = netWorth - netChange !== 0
        ? (netChange / Math.abs(netWorth - netChange)) * 100
        : 0;

    const recentFive = transactions.slice(0, 5);

    return (
        <SafeAreaView style={globalStyles.screen}>
            <View style={globalStyles.homeHeader}>
                <Text style={globalStyles.subTitle}>Good Morning,</Text>
                <Text style={globalStyles.title}>Jeremy Lobos</Text>
            </View>

            {/* Net Worth Card */}
            <View style={globalStyles.homeCard}>
                <Text style={globalStyles.homeCardNetworth}>Net Worth</Text>
                <Text style={globalStyles.homeCardBalance}>{fmt(netWorth)}</Text>
                <Text
                    style={[
                        globalStyles.homeCardPercentage,
                        { color: pct >= 0 ? globalTheme.colors.success : globalTheme.colors.danger },
                    ]}
                >
                    {pct >= 0 ? '+' : ''}{pct.toFixed(1)}% this month
                </Text>
            </View>

            <Text style={globalStyles.subTitle}>Recent Transactions</Text>

            {loading ? (
                <ActivityIndicator style={{ marginTop: 20 }} color={globalTheme.colors.primary} />
            ) : recentFive.length === 0 ? (
                <View style={{ marginTop: 16, alignItems: 'center', padding: 20 }}>
                    <Text style={{ color: globalTheme.colors.textLight, fontSize: 14 }}>
                        No transactions yet. Add one from the Transaction tab!
                    </Text>
                </View>
            ) : (
                <ScrollView style={{ marginTop: 12 }} showsVerticalScrollIndicator={false}>
                    {recentFive.map((t) => (
                        <View key={t.id} style={globalStyles.recentTransaction}>
                            <View style={globalStyles.transactionLeft}>
                                <View>
                                    <Text style={globalStyles.transactionTitle}>{t.description}</Text>
                                    <Text style={globalStyles.transactionSubtitle}>
                                        {t.category} · {formatDate(t.date)}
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
                        </View>
                    ))}
                </ScrollView>
            )}
        </SafeAreaView>
    );
}