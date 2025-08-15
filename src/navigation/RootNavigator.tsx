import React from 'react';
import {NavigationContainer} from '@react-navigation/native';
import {createStackNavigator} from '@react-navigation/stack';
import OnboardingStack from './OnboardingStack';
import { useAppSelector } from '../redux/hooks.ts';
import TabNavigation from './TabNavigation.tsx';

const Root = createStackNavigator();

export default function RootNavigator() {
  const completed = useAppSelector(s => s.onboarding.completed);

  return (
    <NavigationContainer>
      <Root.Navigator screenOptions={{headerShown: false}}>
        {completed ? (
          <Root.Screen name="Tabs" component={TabNavigation} />
        ) : (
          <Root.Screen name="Onboarding" component={OnboardingStack} />
        )}
      </Root.Navigator>
    </NavigationContainer>
  );
}
