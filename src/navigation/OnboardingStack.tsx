import React from 'react';
import {createStackNavigator} from '@react-navigation/stack';
import WelcomeScreen from '../screens/WelcomeScreen/WelcomeScreen.tsx';
import PaywallScreen from '../screens/PaywallScreen/PaywallScreen.tsx';
import OnboardingScreen from '../screens/OnboardingScreen/OnboardingScreen.tsx';

export type OnboardingParamList = {
  Welcome: undefined;
  Onboard: undefined;
  Paywall: undefined;
};

const Stack = createStackNavigator<OnboardingParamList>();

export default function OnboardingStack() {
  return (
    <Stack.Navigator
      screenOptions={{headerShown: false}}
      initialRouteName="Welcome">
      <Stack.Screen name="Welcome" component={WelcomeScreen} />
      <Stack.Screen name="Onboard" component={OnboardingScreen} />
      <Stack.Screen name="Paywall" component={PaywallScreen} />
    </Stack.Navigator>
  );
}
