import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import type { SvgProps } from 'react-native-svg';
import HomeScreen from '../screens/HomeScreen/HomeScreen';
import ProfileScreen from '../screens/ProfileScreen/ProfileScreen';
import HomeIcon from '../../assets/icons/HomeIcon.svg';
import ScanIcon from '../../assets/icons/ScanButtonIcon.svg';
import GardenIcon from '../../assets/icons/GardenIcon.svg';
import ProfileIcon from '../../assets/icons/PersonIcon.svg';
import HealthcareIcon from '../../assets/icons/HealthcareIcon.svg';
import { scale } from '../theme/responsive.ts';
import { View } from 'react-native';
import { COLORS } from '../theme/colors.ts';

export type TabParamList = {
  Home: undefined;
  Diagnose: undefined;
  Scan: undefined;
  MyGarden: undefined;
  Profile: undefined;
};

const Tab = createBottomTabNavigator();

type IconComp = React.FC<SvgProps>;
const Icons: Record<string, IconComp> = {
  Home: HomeIcon,
  Diagnose: HealthcareIcon,
  MyGarden: GardenIcon,
  Profile: ProfileIcon,
};

function renderIcon(routeName: string, focused: boolean) {
  if (routeName === 'Scan') {
    return (
      <View style={{ marginBottom: scale(50)}}>
        <ScanIcon width={80} height={80}  />
      </View>
    );
  }
  const Icon = Icons[routeName];
  if (!Icon) return null;
  return (
    <View style={{ marginBottom: scale(0)}}>
      <Icon width={24} height={24} opacity={focused ? 1 : 0.85} />
    </View>
  );
}

export default function TabNavigation() {
  return (
    <Tab.Navigator
      initialRouteName="Home"
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarShowLabel: true,
        tabBarHideOnKeyboard: true,
        tabBarActiveTintColor:COLORS.primary,
        tabBarIcon: ({ focused }) => renderIcon(route.name, focused),
        tabBarStyle: {
          height: scale(90),
          paddingTop: scale(15),
        },
        tabBarLabelStyle: { fontSize: scale(11), fontWeight: '600' },
      })}
    >
      <Tab.Screen name="Home" component={HomeScreen} />
      <Tab.Screen name="Diagnose" component={ProfileScreen} />
      <Tab.Screen name="Scan" component={ProfileScreen} />
      <Tab.Screen name="MyGarden" component={ProfileScreen} />
      <Tab.Screen name="Profile" component={ProfileScreen} />
    </Tab.Navigator>
  );
}
