import RootNavigation from './src/navigation';
import { NavigationContainer } from '@react-navigation/native';
import {
  useFonts,
  Nunito_400Regular,
  Nunito_500Medium,
  Nunito_600SemiBold,
  Nunito_700Bold,
} from '@expo-google-fonts/nunito';

// Dependency for Firebase
// npx expo install firebase
// npm install @react-navigation/native
// npm install @react-navigation/native-stack
// npx expo install react-native-screens react-native-safe-area-context
// npm install dotenv
// npm install @expo-google-fonts/nunito
// npm install @react-navigation/bottom-tabs

export default function App() {
  const [fontsLoaded] = useFonts({
    Nunito_400Regular,
    Nunito_500Medium,
    Nunito_600SemiBold,
    Nunito_700Bold,
  });
  if (!fontsLoaded) return null;
  return (
    <NavigationContainer>
      <RootNavigation />
    </NavigationContainer>
  );
}
