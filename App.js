import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { StatusBar } from 'expo-status-bar';
import './i18n';
import AstroDailyScreen from './screens/AstroDailyScreen';
import CupPhotoUploadScreen from './screens/CupPhotoUploadScreen';
import DailyLoveCompatibilityScreen from './screens/DailyLoveCompatibilityScreen';
import DailyMotivationScreen from './screens/DailyMotivationScreen';
import DreamInterpretationScreen from './screens/DreamInterpretationScreen';
import HomeScreen from './screens/HomeScreen';
import InboxScreen from './screens/InboxScreen';
import InformationScreen from './screens/Information';
import IntentionFortuneScreen from './screens/IntentionFortuneScreen';
import LoginScreen from './screens/LoginScreen';
import MainScreen from './screens/MainScreen';
import NatalChartScreen from './screens/NatalChartScreen';
import NotificationScreen from './screens/NotificationScreen';
import RegisterScreen from './screens/RegisterScreen';
const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
       <StatusBar style="light" translucent backgroundColor="transparent" />
      <Stack.Navigator initialRouteName="Home"  >
        <Stack.Screen name="Home" options={{ headerShown: false }} component={HomeScreen} />
        <Stack.Screen name="Login" options={{ headerShown: false }} component={LoginScreen} />
        <Stack.Screen name="Register" options={{ headerShown: false }} component={RegisterScreen} />
        <Stack.Screen name="Information" options={{ headerShown: false }} component={InformationScreen} />
        <Stack.Screen name="Main" options={{ headerShown: false }} component={MainScreen} />
        <Stack.Screen name="Inbox" component={InboxScreen} options={{ headerShown: false }} />
        <Stack.Screen name="Notification" component={NotificationScreen} options={{ headerShown: false }} />
        <Stack.Screen name="DreamInterpretation" component={DreamInterpretationScreen} options={{ headerShown: false }} />
        <Stack.Screen name="CupPhotoUpload" component={CupPhotoUploadScreen} options={{ headerShown: false }} />
        <Stack.Screen name="IntentionFortune" component={IntentionFortuneScreen} options={{ headerShown: false }} />
        <Stack.Screen name="AstroDaily" component={AstroDailyScreen} options={{ headerShown: false }} />
        <Stack.Screen name="NatalChart" component={NatalChartScreen} options={{ headerShown: false }} />
        <Stack.Screen name="DailyLoveCompatibility" component={DailyLoveCompatibilityScreen} options={{ headerShown: false }} />
        <Stack.Screen name="DailyMotivation" component={DailyMotivationScreen} options={{ headerShown: false }} />

      </Stack.Navigator>
    </NavigationContainer>
  );
}
