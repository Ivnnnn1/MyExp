import { Tabs } from 'expo-router';
import { globalTheme } from '../../styles/globalTheme';

export default function TabLayout() {
    return (
        <Tabs
            initialRouteName="Home"
            screenOptions={{
                tabBarActiveTintColor: globalTheme.colors.primary,
                tabBarInactiveTintColor: globalTheme.colors.textLight,
                headerStyle: { backgroundColor: globalTheme.colors.background },
                headerTintColor: globalTheme.colors.text,
            }}
        >
            <Tabs.Screen
                name="Home"
                options={{ title: 'Home', headerShown: false }}
            />
            <Tabs.Screen
                name="Transaction"
                options={{ title: 'Transaction', headerShown: false }}
            />
            <Tabs.Screen
                name="History"
                options={{ title: 'History', headerShown: false }}
            />
        </Tabs>
    );
}