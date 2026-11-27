import { View, Text } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { globalStyles, globalTheme } from '../../styles/globalTheme';
import { Ionicons } from '@expo/vector-icons';

const MEMBERS = [
    { initials: 'JL', name: 'Jeremy Lobos' },
    { initials: 'ET', name: 'Elesaldy Tarrayo' },
    { initials: 'JM', name: 'Jeorge Ivan Magbutay' },
    { initials: 'JS', name: 'Juliet Sarmiento' },
    { initials: 'SR', name: 'Sophia Rocima' },
];

export default function AboutScreen() {
    return (
        <SafeAreaView style={globalStyles.screen}>
            {/* Header Section */}
            <View style={globalStyles.headerContainer}>
                <Text style={globalStyles.eyebrow}>MCO 1 Group 4</Text>
                <Text style={globalStyles.title}>Expense Tracker</Text>
            </View>

            {/* App Introduction Card */}
            <View style={globalStyles.card}>
                <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 12 }}>
                    <Ionicons
                        name="wallet-outline"
                        size={24}
                        color={globalTheme.colors.primary}
                        style={{ marginRight: 8 }}
                    />
                    <Text style={[globalStyles.cardTitle, { marginBottom: 0 }]}>About the App</Text>
                </View>

                <Text
                    style={{
                        fontSize: 14,
                        color: globalTheme.colors.textLight,
                        lineHeight: 22,
                    }}
                >
                    Expense Tracker is a simple and intuitive mobile app designed to help you manage
                    your daily finances. Track your income and expenses, categorize your spending,
                    and see exactly where your money goes. Stay on top of your budget with a clean,
                    easy-to-use interface.
                </Text>
            </View>

            {/* Members Card */}
            <View style={globalStyles.card}>
                <Text style={globalStyles.cardTitle}>Meet the Developers</Text>

                {MEMBERS.map((member, index) => (
                    <View
                        key={member.name}
                        style={[
                            globalStyles.memberItem,
                            index === MEMBERS.length - 1 && globalStyles.memberItemLast,
                        ]}
                        accessible
                        accessibilityLabel={member.name}
                    >
                        <View style={globalStyles.avatar}>
                            <Text style={globalStyles.avatarText}>{member.initials}</Text>
                        </View>
                        <Text style={globalStyles.memberName}>{member.name}</Text>
                    </View>
                ))}
            </View>
        </SafeAreaView>
    );
}
