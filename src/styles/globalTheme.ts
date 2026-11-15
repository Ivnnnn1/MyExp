import { StyleSheet } from 'react-native';

export const globalTheme = {
    colors: {
        primary: '#4F46E5', // Modern Indigo
        background: '#ffffff',
        surface: '#F3F4F6', // Softer gray background
        text: '#111827', // Near black for high readability
        textLight: '#6B7280', // Slate gray for subtitles
        border: '#E5E7EB',
        danger: '#EF4444',
        success: '#10B981',
        avatarBg: '#E0E7FF',
    },
    spacing: {
        xs: 4,
        s: 8,
        m: 16,
        l: 24,
        xl: 32,
        xxl: 48,
    },
};

export const globalStyles = StyleSheet.create({
    // ==========================================
    // Main Layout
    // ==========================================
    screen: {
        flex: 1,
        backgroundColor: globalTheme.colors.surface,
        padding: globalTheme.spacing.l,
    },

    // ==========================================
    // Typography
    // ==========================================
    headerContainer: {
        alignItems: 'center',
        marginBottom: globalTheme.spacing.xl,
    },
    eyebrow: {
        fontSize: 13,
        fontWeight: '700',
        color: globalTheme.colors.primary,
        textTransform: 'uppercase',
        letterSpacing: 1.2,
        marginBottom: globalTheme.spacing.s,
    },
    title: {
        fontSize: 32,
        fontWeight: '800',
        color: globalTheme.colors.text,
        letterSpacing: -0.5,
    },
    subTitle: {
        fontSize: 16,
        fontWeight: '700',
        color: globalTheme.colors.text,
    },

    // ==========================================
    // Welcome Screen (Members Card)
    // ==========================================
    card: {
        backgroundColor: globalTheme.colors.background,
        borderRadius: 24,
        padding: globalTheme.spacing.l,
        marginBottom: globalTheme.spacing.xl,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 8 },
        shadowOpacity: 0.05,
        shadowRadius: 16,
        elevation: 4,
    },
    cardTitle: {
        fontSize: 18,
        fontWeight: '700',
        color: globalTheme.colors.text,
        marginBottom: globalTheme.spacing.m,
    },
    memberItem: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingVertical: 14,
        borderBottomWidth: 1,
        borderBottomColor: globalTheme.colors.border,
    },
    memberItemLast: {
        borderBottomWidth: 0,
    },
    avatar: {
        width: 44,
        height: 44,
        borderRadius: 22,
        backgroundColor: globalTheme.colors.avatarBg,
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: globalTheme.spacing.m,
    },
    avatarText: {
        color: globalTheme.colors.primary,
        fontWeight: '800',
        fontSize: 16,
    },
    memberName: {
        fontSize: 16,
        fontWeight: '600',
        color: globalTheme.colors.text,
    },
    primaryButton: {
        backgroundColor: globalTheme.colors.primary,
        borderRadius: 16,
        paddingVertical: 18,
        alignItems: 'center',
        shadowColor: globalTheme.colors.primary,
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 8,
        elevation: 4,
    },
    primaryButtonText: {
        color: '#ffffff',
        fontSize: 17,
        fontWeight: '700',
    },

    // ==========================================
    // Home Screen
    // ==========================================
    homeHeader: {
        marginBottom: globalTheme.spacing.l,
    },
    homeCard: {
        backgroundColor: '#1E1B4B', // Deep Indigo
        borderRadius: 24,
        padding: globalTheme.spacing.l,
        marginBottom: globalTheme.spacing.xl,
        shadowColor: '#1E1B4B',
        shadowOffset: { width: 0, height: 10 },
        shadowOpacity: 0.3,
        shadowRadius: 20,
        elevation: 8,
    },
    homeCardNetworth: {
        fontSize: 15,
        fontWeight: '600',
        color: '#C7D2FE',
    },
    homeCardBalance: {
        marginTop: globalTheme.spacing.s,
        fontSize: 40,
        fontWeight: '800',
        color: '#ffffff',
        letterSpacing: -1,
    },
    homeCardPercentage: {
        marginTop: globalTheme.spacing.s,
        fontSize: 13,
        fontWeight: '700',
    },

    // ==========================================
    // Transaction Lists (Home & History)
    // ==========================================
    recentTransaction: {
        backgroundColor: globalTheme.colors.background,
        borderRadius: 20,
        padding: globalTheme.spacing.m,
        marginBottom: globalTheme.spacing.s,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.03,
        shadowRadius: 8,
        elevation: 2,
    },
    transactionLeft: {
        flexDirection: 'row',
        alignItems: 'center',
        flex: 1,
    },
    transactionTitle: {
        fontSize: 16,
        fontWeight: '700',
        color: globalTheme.colors.text,
        marginBottom: 2,
    },
    transactionSubtitle: {
        fontSize: 13,
        color: globalTheme.colors.textLight,
        fontWeight: '500',
    },
    transactionRight: {
        alignItems: 'flex-end',
    },
    transactionAmount: {
        fontSize: 16,
        fontWeight: '700',
        color: globalTheme.colors.text,
    },

    // ==========================================
    // Transaction Screen (Add New)
    // ==========================================
    transactionTypeCard: {
        backgroundColor: globalTheme.colors.background,
        borderRadius: 20,
        padding: 6,
        marginBottom: globalTheme.spacing.m,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.03,
        shadowRadius: 8,
        elevation: 2,
    },
    typeButton: {
        flex: 1,
        paddingVertical: 12,
        alignItems: 'center',
        borderRadius: 14,
    },
    activeText: {
        color: '#ffffff',
        fontWeight: '700',
    },
    inactiveText: {
        color: globalTheme.colors.textLight,
        fontWeight: '600',
    },

    transactionAmountCard: {
        backgroundColor: globalTheme.colors.background,
        borderRadius: 24,
        padding: globalTheme.spacing.l,
        paddingVertical: globalTheme.spacing.xl,
        marginBottom: globalTheme.spacing.m,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.03,
        shadowRadius: 8,
        elevation: 2,
    },
    amountBtn: {
        width: 48,
        height: 48,
        borderRadius: 24,
        backgroundColor: globalTheme.colors.surface,
        justifyContent: 'center',
        alignItems: 'center',
    },
    amountBtnText: {
        fontSize: 24,
        fontWeight: '600',
        color: globalTheme.colors.primary,
    },
    amountCardLabel: {
        fontSize: 12,
        color: globalTheme.colors.textLight,
        fontWeight: '700',
        marginBottom: 6,
        letterSpacing: 1.5,
    },
    amountCardValue: {
        fontSize: 32,
        fontWeight: '800',
        color: globalTheme.colors.text,
        letterSpacing: -1,
    },

    catagory: {
        fontSize: 13,
        fontWeight: '700',
        color: globalTheme.colors.textLight,
        marginTop: globalTheme.spacing.m,
        marginBottom: globalTheme.spacing.s,
    },
    catagorySelection: {
        backgroundColor: globalTheme.colors.background,
        borderRadius: 16,
        padding: 12,
        marginBottom: globalTheme.spacing.s,
        flexDirection: 'column',
        alignItems: 'center',
        flex: 1,
        borderWidth: 1,
        borderColor: globalTheme.colors.border,
    },
    catagoryColumn: {
        flexDirection: 'row',
        gap: 8,
    },
    categoryList: {
        justifyContent: 'space-evenly',
        alignItems: 'center',
    },

    descripText: {
        backgroundColor: globalTheme.colors.background,
        borderRadius: 16,
        padding: 16,
        marginTop: globalTheme.spacing.s,
        borderWidth: 1,
        borderColor: globalTheme.colors.border,
    },
    dateSelection: {
        flexDirection: 'row',
        gap: 8,
        marginTop: globalTheme.spacing.m,
    },
    dateBox: {
        backgroundColor: globalTheme.colors.background,
        borderRadius: 16,
        padding: 16,
        textAlign: 'center',
        flex: 1,
        borderWidth: 1,
        borderColor: globalTheme.colors.border,
    },
    saveTrans: {
        backgroundColor: globalTheme.colors.primary,
        borderRadius: 16,
        paddingVertical: 18,
        alignItems: 'center',
        marginTop: globalTheme.spacing.xl,
        shadowColor: globalTheme.colors.primary,
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 8,
        elevation: 4,
    },

    // ==========================================
    // History Screen
    // ==========================================
    historySummary: {
        backgroundColor: globalTheme.colors.background,
        borderRadius: 20,
        padding: globalTheme.spacing.m,
        flexDirection: 'row',
        marginBottom: globalTheme.spacing.m,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.03,
        shadowRadius: 8,
        elevation: 2,
    },
    historySummaryLabel: {
        fontSize: 13,
        color: globalTheme.colors.textLight,
        fontWeight: '700',
        marginBottom: 4,
        textTransform: 'uppercase',
    },
    historySummaryValue: {
        fontSize: 20,
        fontWeight: '800',
    },
    filterRow: {
        flexDirection: 'row',
        gap: 8,
        marginBottom: globalTheme.spacing.m,
    },
    filterButton: {
        flex: 1,
        paddingVertical: 10,
        borderRadius: 12,
        alignItems: 'center',
        backgroundColor: globalTheme.colors.background,
        borderWidth: 1,
        borderColor: globalTheme.colors.border,
    },
});