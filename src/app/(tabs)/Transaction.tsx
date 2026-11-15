import { View, Text, Pressable, TextInput, Alert, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { globalStyles, globalTheme } from '../../styles/globalTheme';
import { useState } from 'react';
import { useTransactions, TransactionType } from '../../context/TransactionContext';

const CATEGORIES = ['FOOD', 'TRANS', 'SHOP', 'BILLS', 'GAMES', 'HEALTH', 'HOME', 'EDU'];

export default function TransactionScreen() {
    const { addTransaction } = useTransactions();

    const [transactionType, setTransactionType] = useState<TransactionType>('Expense');
    const [amount, setAmount] = useState<number>(0);
    const [category, setCategory] = useState<string>('');
    const [description, setDescription] = useState<string>('');

    const today = new Date();
    const [day, setDay] = useState<string>(String(today.getDate()));
    const [month, setMonth] = useState<string>(String(today.getMonth() + 1));
    const [year, setYear] = useState<string>(String(today.getFullYear()));

    const incrementAmount = () => setAmount(prev => prev + 1.5);
    const decrementAmount = () => setAmount(prev => (prev >= 1.0 ? prev - 1 : 0));

    const resetForm = () => {
        setAmount(0);
        setCategory('');
        setDescription('');
        const now = new Date();
        setDay(String(now.getDate()));
        setMonth(String(now.getMonth() + 1));
        setYear(String(now.getFullYear()));
    };

    const handleSave = async () => {
        if (amount <= 0) {
            Alert.alert('Invalid amount', 'Please enter an amount greater than 0.');
            return;
        }
        if (!category) {
            Alert.alert('No category', 'Please select a category.');
            return;
        }

        const d = Number(day);
        const m = Number(month);
        const y = Number(year);
        if (
            !d || !m || !y ||
            d < 1 || d > 31 ||
            m < 1 || m > 12 ||
            y < 2000 || y > 2100
        ) {
            Alert.alert('Invalid date', 'Please enter a valid date.');
            return;
        }

        const iso = new Date(y, m - 1, d).toISOString();

        await addTransaction({
            type: transactionType,
            amount,
            category,
            description: description.trim() || category,
            date: iso,
        });

        Alert.alert('Saved!', `${transactionType} of ₱${amount.toFixed(2)} saved.`);
        resetForm();
    };

    return (
        <SafeAreaView style={globalStyles.screen}>
            <ScrollView showsVerticalScrollIndicator={false}>
                <View style={globalStyles.homeHeader}>
                    <Text style={globalStyles.subTitle}>Transactions</Text>
                </View>

                {/* Transaction Type Selector */}
                <View style={globalStyles.transactionTypeCard}>
                    <Pressable
                        style={[
                            globalStyles.typeButton,
                            transactionType === 'Expense' && { backgroundColor: globalTheme.colors.danger },
                        ]}
                        onPress={() => setTransactionType('Expense')}
                    >
                        <Text style={transactionType === 'Expense' ? globalStyles.activeText : globalStyles.inactiveText}>
                            Expense
                        </Text>
                    </Pressable>

                    <Pressable
                        style={[
                            globalStyles.typeButton,
                            transactionType === 'Income' && { backgroundColor: globalTheme.colors.success },
                        ]}
                        onPress={() => setTransactionType('Income')}
                    >
                        <Text style={transactionType === 'Income' ? globalStyles.activeText : globalStyles.inactiveText}>
                            Income
                        </Text>
                    </Pressable>
                </View>

                {/* Dynamic Amount Card */}
                <View style={globalStyles.transactionAmountCard}>
                    <Pressable style={globalStyles.amountBtn} onPress={decrementAmount}>
                        <Text style={globalStyles.amountBtnText}>-</Text>
                    </Pressable>

                    <View style={{ alignItems: 'center' }}>
                        <Text style={globalStyles.amountCardLabel}>
                            {transactionType === 'Expense' ? 'AMOUNT SPENT' : 'AMOUNT EARNED'}
                        </Text>
                        <Text style={globalStyles.amountCardValue}>₱{amount.toFixed(2)}</Text>
                    </View>

                    <Pressable style={globalStyles.amountBtn} onPress={incrementAmount}>
                        <Text style={globalStyles.amountBtnText}>+</Text>
                    </Pressable>
                </View>

                <Text style={globalStyles.catagory}>SELECT CATEGORY</Text>

                <View style={globalStyles.categoryList}>
                    <View style={globalStyles.catagoryColumn}>
                        {CATEGORIES.slice(0, 4).map((c) => (
                            <Pressable
                                key={c}
                                onPress={() => setCategory(c)}
                                style={[
                                    globalStyles.catagorySelection,
                                    category === c && {
                                        backgroundColor: globalTheme.colors.primary,
                                    },
                                ]}
                            >
                                <Text
                                    style={{
                                        fontSize: 12,
                                        color: category === c ? '#fff' : globalTheme.colors.text,
                                        fontWeight: '600',
                                    }}
                                >
                                    {c}
                                </Text>
                            </Pressable>
                        ))}
                    </View>
                    <View style={globalStyles.catagoryColumn}>
                        {CATEGORIES.slice(4).map((c) => (
                            <Pressable
                                key={c}
                                onPress={() => setCategory(c)}
                                style={[
                                    globalStyles.catagorySelection,
                                    category === c && {
                                        backgroundColor: globalTheme.colors.primary,
                                    },
                                ]}
                            >
                                <Text
                                    style={{
                                        fontSize: 12,
                                        color: category === c ? '#fff' : globalTheme.colors.text,
                                        fontWeight: '600',
                                    }}
                                >
                                    {c}
                                </Text>
                            </Pressable>
                        ))}
                    </View>
                </View>

                <TextInput
                    style={globalStyles.descripText}
                    placeholder="Add Description"
                    value={description}
                    onChangeText={setDescription}
                />

                <View style={globalStyles.dateSelection}>
                    <TextInput
                        style={globalStyles.dateBox}
                        placeholder="Day"
                        keyboardType="number-pad"
                        value={day}
                        onChangeText={setDay}
                        maxLength={2}
                    />
                    <TextInput
                        style={globalStyles.dateBox}
                        placeholder="Month"
                        keyboardType="number-pad"
                        value={month}
                        onChangeText={setMonth}
                        maxLength={2}
                    />
                    <TextInput
                        style={globalStyles.dateBox}
                        placeholder="Year"
                        keyboardType="number-pad"
                        value={year}
                        onChangeText={setYear}
                        maxLength={4}
                    />
                </View>

                <Pressable style={globalStyles.saveTrans} onPress={handleSave}>
                    <Text style={{ color: '#fff', fontWeight: 'bold', fontSize: 16 }}>
                        Save transaction
                    </Text>
                </Pressable>
            </ScrollView>
        </SafeAreaView>
    );
}