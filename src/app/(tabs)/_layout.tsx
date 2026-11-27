import { Tabs } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { globalTheme } from '../../styles/globalTheme';

export const unstable_settings = {
    // This tells Expo Router to land on About first
    initialRouteName: 'About',
};

export default function TabLayout() {
    return (
        <Tabs
            screenOptions={{
                tabBarActiveTintColor: globalTheme.colors.primary,
                tabBarInactiveTintColor: globalTheme.colors.textLight,
                headerStyle: { backgroundColor: globalTheme.colors.background },
                headerTintColor: globalTheme.colors.text,
            }}
        >
            <Tabs.Screen
                name="Home"
                options={{
                    title: 'Home',
                    headerShown: false,
                    tabBarIcon: ({ color, size, focused }) => (
                        <Ionicons
                            name={focused ? 'home' : 'home-outline'}
                            size={size}
                            color={color as string}
                        />
                    ),
                }}
            />
            <Tabs.Screen
                name="Transaction"
                options={{
                    title: 'Transaction',
                    headerShown: false,
                    tabBarIcon: ({ color, size, focused }) => (
                        <Ionicons
                            name={focused ? 'wallet' : 'wallet-outline'}
                            size={size}
                            color={color as string}
                        />
                    ),
                }}
            />
            <Tabs.Screen
                name="History"
                options={{
                    title: 'History',
                    headerShown: false,
                    tabBarIcon: ({ color, size, focused }) => (
                        <Ionicons
                            name={focused ? 'time' : 'time-outline'}
                            size={size}
                            color={color as string}
                        />
                    ),
                }}
            />
            {/* NEW: About Tab */}
            <Tabs.Screen
                name="About"
                options={{
                    title: 'About',
                    headerShown: false,
                    tabBarIcon: ({ color, size, focused }) => (
                        <Ionicons
                            name={focused ? 'people' : 'people-outline'}
                            size={size}
                            color={color as string}
                        />
                    ),
                }}
            />
        </Tabs>
    );
}
