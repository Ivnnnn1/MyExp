import { View, Text, ScrollView, ActivityIndicator } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { globalStyles, globalTheme } from '../../styles/globalTheme';
import { useTransactions } from '../../context/TransactionContext';
import { CATEGORY_BY_KEY, UNKNOWN_CATEGORY } from '../../constant/categories';

// The signed-in user. Replace with a real value once you add auth.
const USER_NAME = 'Jeremy Lobos';

const fmt = (n: number) =>
    '₱' + n.toLocaleString('en-PH', { minimumFractionDigits: 2, maximumFractionDigits: 2 });

/** Returns a time-of-day greeting based on the device's local hour. */
function greeting(): string {
    const h = new Date().getHours();
    if (h < 12) return 'Good Morning,';
    if (h < 18) return 'Good Afternoon,';
    return 'Good Evening,';
}

/**
 * Human-readable date: "Today" / "Yesterday" / "12 Nov 2025".
 * Matches the phrasing users expect on a recency-focused feed.
 */
function relativeDate(iso: string): string {
    const d = new Date(iso);
    const diffDays = Math.floor((Date.now() - d.getTime()) / 86_400_000);
    if (diffDays === 0) return 'Today';
    if (diffDays === 1) return 'Yesterday';
    return d.toLocaleDateString('en-PH', { day: '2-digit', month: 'short', year: 'numeric' });
}

/**
 * HomeScreen — dashboard with net worth, 30-day change, and the 5 most
 * recent transactions. Everything scrolls together as one column.
 */
export default function HomeScreen() {
    const { transactions, loading, netWorth } = useTransactions();

    // ── 30-day change ──────────────────────────────────────────────────────
    // "Change" is net cash flow over the last 30 days. We express it as a
    // percentage of the net worth the user had 30 days ago, so "+5%" means
    // "net worth grew by 5% in the last month" regardless of absolute size.
    const cutoff = Date.now() - 30 * 86_400_000;
    const recent = transactions.filter((t) => new Date(t.date).getTime() >= cutoff);
    const income = recent.filter((t) => t.type === 'Income').reduce((s, t) => s + t.amount, 0);
    const expense = recent.filter((t) => t.type === 'Expense').reduce((s, t) => s + t.amount, 0);
    const netChange = income - expense;

    // Net worth 30 days ago = current − what changed in the last 30 days.
    const startingNetWorth = netWorth - netChange;
    const pct = startingNetWorth !== 0 ? (netChange / Math.abs(startingNetWorth)) * 100 : 0;
    const positive = pct >= 0;
    const accent = positive ? globalTheme.colors.success : globalTheme.colors.danger;
    const accentBg = positive ? 'rgba(16,185,129,0.18)' : 'rgba(239,68,68,0.18)';

    const recentFive = transactions.slice(0, 5);

    return (
        <SafeAreaView style={globalStyles.screen}>
            <ScrollView
                showsVerticalScrollIndicator={false}
                contentContainerStyle={{ paddingBottom: 24 }}
            >
                {/* ── Header ─────────────────────────────────────────────── */}
                <View style={globalStyles.homeHeader}>
                    <Text style={globalStyles.subTitle}>{greeting()}</Text>
                    <Text style={globalStyles.title}>{USER_NAME}</Text>
                </View>

                {/* ── Net Worth card ─────────────────────────────────────── */}
                <View style={globalStyles.homeCard}>
                    <Text style={globalStyles.homeCardNetworth}>Net Worth</Text>
                    <Text style={globalStyles.homeCardBalance}>{fmt(netWorth)}</Text>

                    <View style={[globalStyles.pctChip, { backgroundColor: accentBg }]}>
                        <Ionicons
                            name={positive ? 'trending-up' : 'trending-down'}
                            size={14}
                            color={accent}
                        />
                        <Text style={{ color: accent, fontWeight: '700', fontSize: 13 }}>
                            {positive ? '+' : ''}
                            {pct.toFixed(1)}% · last 30 days
                        </Text>
                    </View>
                </View>

                {/* ── Recent transactions ───────────────────────────────── */}
                <Text style={[globalStyles.subTitle, { marginBottom: 12 }]}>
                    Recent Transactions
                </Text>

                {loading ? (
                    <ActivityIndicator
                        style={{ marginTop: 32 }}
                        color={globalTheme.colors.primary}
                    />
                ) : recentFive.length === 0 ? (
                    <View style={globalStyles.emptyState}>
                        <Ionicons
                            name="receipt-outline"
                            size={44}
                            color={globalTheme.colors.textLight}
                        />
                        <Text style={globalStyles.emptyTitle}>No transactions yet</Text>
                        <Text style={globalStyles.emptyHint}>
                            Add your first one from the Transaction tab
                        </Text>
                    </View>
                ) : (
                    recentFive.map((t) => {
                        const cat = CATEGORY_BY_KEY.get(t.category) ?? UNKNOWN_CATEGORY;
                        const isIncome = t.type === 'Income';
                        return (
                            <View key={t.id} style={globalStyles.recentTransaction}>
                                <View
                                    style={[
                                        globalStyles.transactionIcon,
                                        { backgroundColor: cat.color + '22' }, // ~13% opacity tint
                                    ]}
                                >
                                    <Ionicons name={cat.icon} size={20} color={cat.color} />
                                </View>

                                <View style={globalStyles.transactionDetails}>
                                    <Text style={globalStyles.transactionTitle} numberOfLines={1}>
                                        {t.description}
                                    </Text>
                                    <Text style={globalStyles.transactionSubtitle}>
                                        {cat.label} · {relativeDate(t.date)}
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
                            </View>
                        );
                    })
                )}
            </ScrollView>
        </SafeAreaView>
    );
}
