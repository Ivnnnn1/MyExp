import { View, Text, Pressable, TextInput, Alert, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { globalStyles, globalTheme } from '../../styles/globalTheme';
import React, { useRef, useState } from 'react';
import { useTransactions, TransactionType } from '../../context/TransactionContext';
import { EXPENSE_CATEGORIES, INCOME_CATEGORIES } from '../../constant/categories';

/** Strip non-digits and cap length. Used for Day/Month/Year fields. */
const onlyDigits = (text: string, max: number) => text.replace(/\D/g, '').slice(0, max);

export default function TransactionScreen() {
    const { addTransaction } = useTransactions();

    const [transactionType, setTransactionType] = useState<TransactionType>('Expense');
    const [amount, setAmount] = useState('');
    const [description, setDescription] = useState('');
    const [expenseCategory, setExpenseCategory] = useState('');
    const [incomeCategory, setIncomeCategory] = useState('');

    const today = new Date();
    const [day, setDay] = useState(String(today.getDate()));
    const [month, setMonth] = useState(String(today.getMonth() + 1));
    const [year, setYear] = useState(String(today.getFullYear()));

    // Refs for auto-advancing Day → Month → Year.
    const monthRef = useRef<React.ComponentRef<typeof TextInput>>(null);
    const yearRef = useRef<React.ComponentRef<typeof TextInput>>(null);

    const isExpense = transactionType === 'Expense';
    const categories = isExpense ? EXPENSE_CATEGORIES : INCOME_CATEGORIES;
    const selectedCategory = isExpense ? expenseCategory : incomeCategory;

    const pickCategory = (key: string) => {
        if (isExpense) setExpenseCategory(key);
        else setIncomeCategory(key);
    };

    const half = Math.ceil(categories.length / 2);
    const columns = [categories.slice(0, half), categories.slice(half)];

    const handleAmountChange = (text: string) => {
        const cleaned = text.replace(/[^0-9.]/g, '');
        const parts = cleaned.split('.');
        setAmount(parts.length > 2 ? `${parts[0]}.${parts.slice(1).join('')}` : cleaned);
    };

    // ── Date handlers with auto-advance ─────────────────────────
    const handleDayChange = (text: string) => {
        const digits = onlyDigits(text, 2);
        setDay(digits);
        if (digits.length === 2) monthRef.current?.focus();
    };
    const handleMonthChange = (text: string) => {
        const digits = onlyDigits(text, 2);
        setMonth(digits);
        if (digits.length === 2) yearRef.current?.focus();
    };
    const handleYearChange = (text: string) => setYear(onlyDigits(text, 4));

    const resetDateToToday = () => {
        const now = new Date();
        setDay(String(now.getDate()));
        setMonth(String(now.getMonth() + 1));
        setYear(String(now.getFullYear()));
    };

    // Live preview of the entered date — computed every render.
    const dNum = Number(day);
    const mNum = Number(month);
    const yNum = Number(year);
    const isDateValid =
        dNum >= 1 &&
        dNum <= 31 &&
        mNum >= 1 &&
        mNum <= 12 &&
        yNum >= 2000 &&
        yNum <= 2100 &&
        day !== '' &&
        month !== '' &&
        year.length === 4;
    const previewDate = new Date(yNum, mNum - 1, dNum);

    const resetForm = () => {
        setAmount('');
        setDescription('');
        setExpenseCategory('');
        setIncomeCategory('');
        resetDateToToday();
    };

    const handleSave = async () => {
        const numericAmount = parseFloat(amount);
        if (!numericAmount || numericAmount <= 0) {
            return Alert.alert('Invalid amount', 'Please enter an amount greater than 0.');
        }
        if (!selectedCategory) {
            return Alert.alert('No category', 'Please select a category.');
        }
        if (!isDateValid) {
            return Alert.alert('Invalid date', 'Please enter a valid date.');
        }

        await addTransaction({
            type: transactionType,
            amount: numericAmount,
            category: selectedCategory,
            description: description.trim() || selectedCategory,
            date: new Date(yNum, mNum - 1, dNum).toISOString(),
        });

        Alert.alert('Saved!', `${transactionType} of ₱${numericAmount.toFixed(2)} saved.`);
        resetForm();
    };

    return (
        <SafeAreaView style={globalStyles.screen}>
            <ScrollView showsVerticalScrollIndicator={false} keyboardShouldPersistTaps="handled">
                <View style={globalStyles.homeHeader}>
                    <Text style={globalStyles.subTitle}>Transactions</Text>
                </View>

                {/* Expense / Income toggle */}
                <View style={globalStyles.transactionTypeCard}>
                    <Pressable
                        style={[
                            globalStyles.typeButton,
                            isExpense && { backgroundColor: globalTheme.colors.danger },
                        ]}
                        onPress={() => setTransactionType('Expense')}
                    >
                        <Text
                            style={isExpense ? globalStyles.activeText : globalStyles.inactiveText}
                        >
                            Expense
                        </Text>
                    </Pressable>
                    <Pressable
                        style={[
                            globalStyles.typeButton,
                            !isExpense && { backgroundColor: globalTheme.colors.success },
                        ]}
                        onPress={() => setTransactionType('Income')}
                    >
                        <Text
                            style={!isExpense ? globalStyles.activeText : globalStyles.inactiveText}
                        >
                            Income
                        </Text>
                    </Pressable>
                </View>

                {/* Amount — taller input */}
                <View style={[globalStyles.transactionAmountCard, { flexDirection: 'column' }]}>
                    <Text style={globalStyles.amountCardLabel}>
                        {isExpense ? 'AMOUNT SPENT' : 'AMOUNT EARNED'}
                    </Text>
                    <View
                        style={{
                            flexDirection: 'row',
                            alignItems: 'center',
                            justifyContent: 'center',
                        }}
                    >
                        <Text style={globalStyles.amountCardValue}>₱</Text>
                        <TextInput
                            style={globalStyles.amountInputTall}
                            value={amount}
                            onChangeText={handleAmountChange}
                            keyboardType="decimal-pad"
                            placeholder="0.00"
                            placeholderTextColor={globalTheme.colors.textLight}
                        />
                    </View>
                </View>

                {/* Category grid */}
                <Text style={globalStyles.catagory}>
                    {isExpense ? 'SELECT EXPENSE CATEGORY' : 'SELECT INCOME CATEGORY'}
                </Text>
                <View style={globalStyles.categoryList}>
                    {columns.map((column, colIndex) => (
                        <View key={colIndex} style={globalStyles.catagoryColumn}>
                            {column.map((cat) => {
                                const selected = selectedCategory === cat.key;
                                return (
                                    <Pressable
                                        key={cat.key}
                                        onPress={() => pickCategory(cat.key)}
                                        style={[
                                            globalStyles.catagorySelection,
                                            {
                                                flexDirection: 'row',
                                                alignItems: 'center',
                                                justifyContent: 'center',
                                                gap: 6,
                                            },
                                            selected && {
                                                backgroundColor: globalTheme.colors.primary,
                                            },
                                        ]}
                                    >
                                        <Ionicons
                                            name={cat.icon}
                                            size={14}
                                            color={selected ? '#fff' : cat.color}
                                        />
                                        <Text
                                            style={{
                                                fontSize: 12,
                                                color: selected ? '#fff' : globalTheme.colors.text,
                                                fontWeight: '600',
                                            }}
                                        >
                                            {cat.label}
                                        </Text>
                                    </Pressable>
                                );
                            })}
                        </View>
                    ))}
                </View>

                {/* Description — taller multiline input */}
                <Text style={globalStyles.catagory}>DESCRIPTION</Text>
                <TextInput
                    style={globalStyles.descripTextTall}
                    placeholder="What was this for? (optional)"
                    placeholderTextColor={globalTheme.colors.textLight}
                    value={description}
                    onChangeText={setDescription}
                    multiline
                    textAlignVertical="top"
                />

                {/* Date — labeled boxes + today reset + preview */}
                <View style={globalStyles.dateSectionHeader}>
                    <Text style={[globalStyles.catagory, { marginTop: 0, marginBottom: 0 }]}>
                        DATE
                    </Text>
                    <Pressable
                        onPress={resetDateToToday}
                        style={globalStyles.todayButton}
                        accessibilityRole="button"
                        accessibilityLabel="Reset date to today"
                    >
                        <Ionicons
                            name="calendar-outline"
                            size={12}
                            color={globalTheme.colors.primary}
                        />
                        <Text style={globalStyles.todayButtonText}>Today</Text>
                    </Pressable>
                </View>

                <View style={globalStyles.dateSelection}>
                    <View style={globalStyles.dateFieldGroup}>
                        <Text style={globalStyles.dateFieldLabel}>DAY</Text>
                        <TextInput
                            style={globalStyles.dateBoxTall}
                            placeholder="DD"
                            placeholderTextColor={globalTheme.colors.textLight}
                            keyboardType="number-pad"
                            value={day}
                            onChangeText={handleDayChange}
                            maxLength={2}
                        />
                    </View>
                    <View style={globalStyles.dateFieldGroup}>
                        <Text style={globalStyles.dateFieldLabel}>MONTH</Text>
                        <TextInput
                            ref={monthRef}
                            style={globalStyles.dateBoxTall}
                            placeholder="MM"
                            placeholderTextColor={globalTheme.colors.textLight}
                            keyboardType="number-pad"
                            value={month}
                            onChangeText={handleMonthChange}
                            maxLength={2}
                        />
                    </View>
                    <View style={globalStyles.dateFieldGroup}>
                        <Text style={globalStyles.dateFieldLabel}>YEAR</Text>
                        <TextInput
                            ref={yearRef}
                            style={globalStyles.dateBoxTall}
                            placeholder="YYYY"
                            placeholderTextColor={globalTheme.colors.textLight}
                            keyboardType="number-pad"
                            value={year}
                            onChangeText={handleYearChange}
                            maxLength={4}
                        />
                    </View>
                </View>

                {/* Live preview so the user sees what will be saved */}
                <Text
                    style={isDateValid ? globalStyles.datePreview : globalStyles.datePreviewInvalid}
                >
                    {isDateValid
                        ? previewDate.toLocaleDateString('en-PH', {
                              weekday: 'long',
                              day: 'numeric',
                              month: 'long',
                              year: 'numeric',
                          })
                        : 'Enter a valid date'}
                </Text>

                {/* Save */}
                <Pressable style={globalStyles.saveTrans} onPress={handleSave}>
                    <Text style={{ color: '#fff', fontWeight: 'bold', fontSize: 16 }}>
                        Save transaction
                    </Text>
                </Pressable>
            </ScrollView>
        </SafeAreaView>
    );
}
