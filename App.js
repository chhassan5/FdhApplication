import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';

import SplashScreen from './Screens/GeneralScreens/SplachScreen';
import SignInScreen from './Screens/GeneralScreens/SignInScreen';
import LogInScreen from './Screens/GeneralScreens/LogInScreen';
import RegisterScreen from './Screens/GeneralScreens/RegisterScreen';
import OtpScreen from './Screens/GeneralScreens/OtpScreen';
import CNICDetailsScreen from './Screens/GeneralScreens/CnicScreen';
import patients from './Screens/PatientScreens/PatientScreen';
// Drawer App (Admin Dashboard Navigation)
import DrawerApp from './DrawerApp';
import VerificationScreen from './Screens/GeneralScreens/VerificationScreen';

const Stack = createStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Splash" screenOptions={{ headerShown: false }}>
        <Stack.Screen name="Splash" component={SplashScreen} />
        <Stack.Screen name="SignIn" component={SignInScreen} />
        <Stack.Screen name="Login" component={LogInScreen} />
        <Stack.Screen name="Register" component={RegisterScreen} />
        <Stack.Screen name="OTPScreen" component={OtpScreen} />
        <Stack.Screen name="CNICDetails" component={CNICDetailsScreen} />
        <Stack.Screen name="PatientScreen" component={patients} />
           <Stack.Screen name="Verification" component={VerificationScreen} />

        {/* Admin Dashboard ko Drawer Navigation se replace kiya */}
        <Stack.Screen name="AdminDashboard" component={DrawerApp} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
