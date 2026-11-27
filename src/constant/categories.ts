import { Ionicons } from '@expo/vector-icons';

/**
 * A category a transaction can be tagged with.
 * `key` is what's persisted to AsyncStorage — keep it stable.
 * `color` is used for the icon tint on the Home & History screens.
 */
export type Category = {
    key: string;
    label: string;
    icon: keyof typeof Ionicons.glyphMap;
    color: string;
};

export const EXPENSE_CATEGORIES: Category[] = [
    { key: 'FOOD', label: 'Food', icon: 'restaurant-outline', color: '#F97316' },
    { key: 'TRANS', label: 'Transport', icon: 'car-outline', color: '#3B82F6' },
    { key: 'SHOP', label: 'Shopping', icon: 'cart-outline', color: '#EC4899' },
    { key: 'BILLS', label: 'Bills', icon: 'receipt-outline', color: '#8B5CF6' },
    { key: 'GAMES', label: 'Games', icon: 'game-controller-outline', color: '#F43F5E' },
    { key: 'HEALTH', label: 'Health', icon: 'medkit-outline', color: '#10B981' },
    { key: 'HOME', label: 'Home', icon: 'home-outline', color: '#14B8A6' },
    { key: 'EDU', label: 'Education', icon: 'school-outline', color: '#6366F1' },
];

export const INCOME_CATEGORIES: Category[] = [
    { key: 'SALARY', label: 'Salary', icon: 'cash-outline', color: '#10B981' },
    { key: 'ALLOWANCE', label: 'Allowance', icon: 'wallet-outline', color: '#22C55E' },
    { key: 'FREELANCE', label: 'Freelance', icon: 'laptop-outline', color: '#06B6D4' },
    { key: 'BUSINESS', label: 'Business', icon: 'storefront-outline', color: '#8B5CF6' },
    { key: 'GIFT', label: 'Gift', icon: 'gift-outline', color: '#EC4899' },
    { key: 'REFUND', label: 'Refund', icon: 'return-down-back-outline', color: '#F59E0B' },
    { key: 'INVEST', label: 'Invest', icon: 'trending-up-outline', color: '#14B8A6' },
    { key: 'OTHER_IN', label: 'Other', icon: 'ellipsis-horizontal-outline', color: '#64748B' },
];

/**
 * Fast lookup by key. Used when rendering a saved transaction — we only
 * have the key string in storage, so we need to resolve it to an icon + color.
 */
export const CATEGORY_BY_KEY: Map<string, Category> = new Map(
    [...EXPENSE_CATEGORIES, ...INCOME_CATEGORIES].map((c) => [c.key, c]),
);

/** Fallback for categories that don't exist in the map (e.g. renamed keys, old data). */
export const UNKNOWN_CATEGORY: Category = {
    key: 'UNKNOWN',
    label: 'Unknown',
    icon: 'help-circle-outline',
    color: '#94A3B8',
};
