import { Redirect } from 'expo-router';

export default function Index() {
    // Instantly redirects the app to the About tab on launch
    return <Redirect href="/(tabs)/About" />;
}
