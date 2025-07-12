import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { useSelector } from 'react-redux';

import './i18n';
import AstroDailyScreen from './screens/AstroDailyScreen';
import CupPhotoUploadScreen from './screens/CupPhotoUploadScreen';
import DailyLoveCompatibilityScreen from './screens/DailyLoveCompatibilityScreen';
import DailyMotivationScreen from './screens/DailyMotivationScreen';
import DreamInterpretationScreen from './screens/DreamInterpretationScreen';
import ForgotPasswordScreen from './screens/ForgotPasswordScreen';
import ForgotPasswordVerifyScreen from './screens/ForgotPasswordVerifyScreen';
import HomeScreen from './screens/HomeScreen';
import InboxScreen from './screens/InboxScreen';
import InformationScreen from './screens/Information';
import IntentionFortuneScreen from './screens/IntentionFortuneScreen';
import LoginScreen from './screens/LoginScreen';
import MainScreen from './screens/MainScreen';
import NatalChartScreen from './screens/NatalChartScreen';
import NotificationScreen from './screens/NotificationScreen';
import RegisterScreen from './screens/RegisterScreen';
import ResetPasswordScreen from './screens/ResetPasswordScreen';
import TarotDragScreen from './screens/TarotDragScreen';
const Stack = createNativeStackNavigator();

export default function AuthWrapper() {
  const token = useSelector((state) => state.auth.token);

  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      {/* Herkese açık olanlar */}
      <Stack.Screen name="Home" component={HomeScreen} />
      <Stack.Screen name="Login" component={LoginScreen} />
      <Stack.Screen name="Register" component={RegisterScreen} />
      <Stack.Screen name="Information" component={InformationScreen} />
      <Stack.Screen name="ForgotPassword" component={ForgotPasswordScreen} />
      <Stack.Screen name="ForgotPasswordVerify" component={ForgotPasswordVerifyScreen} />
      <Stack.Screen name="ResetPassword" component={ResetPasswordScreen} />

      {/* Giriş yapılmışsa açılabilecek olanlar */}
      {token && (
        <>
          <Stack.Screen name="Main" component={MainScreen} />
          <Stack.Screen name="Inbox" component={InboxScreen} />
          <Stack.Screen name="Notification" component={NotificationScreen} />
          <Stack.Screen name="DreamInterpretation" component={DreamInterpretationScreen} />
          <Stack.Screen name="CupPhotoUpload" component={CupPhotoUploadScreen} />
          <Stack.Screen name="IntentionFortune" component={IntentionFortuneScreen} />
          <Stack.Screen name="AstroDaily" component={AstroDailyScreen} />
          <Stack.Screen name="NatalChart" component={NatalChartScreen} />
          <Stack.Screen name="DailyLoveCompatibility" component={DailyLoveCompatibilityScreen} />
          <Stack.Screen name="DailyMotivation" component={DailyMotivationScreen} />
          <Stack.Screen name="Tarot" component={TarotDragScreen} />
        </>
      )}
    </Stack.Navigator>
  );
}
